#!/usr/bin/env python3
"""离线初检模型包。只读 work/*.glb，不访问外部资源。"""
import hashlib, json, math, struct, sys
from pathlib import Path

def require(ok, message):
    if not ok:
        raise ValueError(message)

def item(items, i, label):
    require(isinstance(items, list) and type(i) is int and 0 <= i < len(items), f'{label} 引用越界')
    return items[i]

def fields(value):
    if isinstance(value, dict):
        for key, child in value.items():
            yield key, child
            if key != 'extras':
                yield from fields(child)
    elif isinstance(value, list):
        for child in value:
            yield from fields(child)

def check(data):
    warnings = set()
    require(len(data) >= 28, '文件过短，缺少 GLB 头或数据块')
    magic, version, size, length, tag = struct.unpack_from('<4sIII4s', data)
    require((magic, version, size, tag) == (b'glTF', 2, len(data), b'JSON') and length % 4 == 0,
            '文件头、版本、长度或 JSON 块有误')
    end = 20 + length
    require(end + 8 < len(data), '缺少完整 JSON 或 BIN 块')
    doc = json.loads(data[20:end].decode('utf8'))
    require(doc['asset']['version'] == '2.0', '需要 glTF 2.0')
    size, tag = struct.unpack_from('<I4s', data, end)
    binary = memoryview(data)[end + 8:]
    require(tag == b'BIN\0' and size == len(binary) and size % 4 == 0, '需要一个完整的 BIN 块')
    require(len(doc['buffers']) == 1, '必须只有一个内嵌缓冲区')
    used = doc['buffers'][0]['byteLength']
    require(0 < used <= size < used + 4, 'BIN 与缓冲区长度不符')
    extensions = set(doc.get('extensionsUsed', [])) | set(doc.get('extensionsRequired', []))
    for key, value in fields(doc):
        require(key != 'uri', '请移除 URI 引用，缓冲和图片都应内嵌在 BIN 中')
        if key == 'extensions':
            extensions.update(value)
    require(not any(s in e.lower() for e in extensions for s in ('draco', 'meshopt', 'basisu', 'ktx')),
            '请导出未压缩的几何和 PNG/JPEG 图片')
    require(not doc.get('animations') and not doc.get('skins'), '请将动画、骨骼烘焙成静态模型')
    def view(i):
        v = item(doc['bufferViews'], i, 'bufferView')
        start, length = v.get('byteOffset', 0), v['byteLength']
        require(v['buffer'] == 0 and start >= 0 and length > 0 and start + length <= used, '缓冲视图越界')
        if 'byteStride' in v:
            warnings.add('有 byteStride，网页打包前需把各顶点属性拆开连续存储')
        return binary[start:start + length], v.get('byteStride')
    def accessor(i, kind, count=None):
        a = item(doc['accessors'], i, kind)
        mode, types, fmt = {'位置': ('VEC3', [5126], '<3f'), '法线': ('VEC3', [5126], '<3f'),
                            'UV': ('VEC2', [5126, 5121, 5123], '<2f'), '索引': ('SCALAR', [5123, 5125], '<H')}[kind]
        t, n = a['componentType'], a['count']
        require(a['type'] == mode and t in types and type(n) is int and n > 0 and count in (None, n),
                f'{kind} 的数据类型、分量或数量不符')
        if kind == 'UV' and t != 5126:
            require(a.get('normalized'), '整数 UV 需要归一化')
            warnings.add('整数 UV 在网页打包前应转为 Float32')
            fmt = '<2B' if t == 5121 else '<2H'
        fmt = '<I' if t == 5125 else fmt
        if 'sparse' in a:
            sparse = a['sparse']
            require(0 < sparse['count'] <= n, '稀疏数据数量异常')
            for name in ('indices', 'values'):
                view(sparse[name]['bufferView'])
            warnings.add('有 sparse，需展开后复核数据及范围')
            return n, None
        b, stride = view(a['bufferView'])
        width, start = struct.calcsize(fmt), a.get('byteOffset', 0)
        step = width if stride is None else stride
        require(start >= 0 and step >= width and start + (n-1)*step + width <= len(b), f'{kind} 数据越界')
        return n, (struct.unpack_from(fmt, b, start + j*step) for j in range(n))
    images, textures = doc.get('images', []), doc.get('textures', [])
    for image in images:
        blob, _ = view(image['bufferView'])
        signature = {'image/png': b'\x89PNG\r\n\x1a\n', 'image/jpeg': b'\xff\xd8\xff'}.get(image['mimeType'])
        require(signature and blob[:len(signature)] == signature, '图片须为内嵌 PNG/JPEG，且文件头与类型一致')
    for texture in textures:
        item(images, texture['source'], '图片')
    meshes, nodes = doc['meshes'], doc['nodes']
    require(meshes and any('mesh' in node for node in nodes), '缺少网格或对应节点')
    for node in nodes:
        if 'mesh' in node:
            item(meshes, node['mesh'], '网格')
        if set(node) & {'rotation', 'translation', 'scale', 'matrix'}:
            warnings.add('有节点变换，网页打包前请应用变换，包围盒仅按局部坐标统计')
    lo, hi, triangles = [math.inf]*3, [-math.inf]*3, 0
    for mesh in meshes:
        require(mesh['primitives'], '空网格')
        for p in mesh['primitives']:
            require(p.get('mode', 4) == 4 and not p.get('targets'), '请提供静态三角面，移除形态键')
            attr = p['attributes']
            n, vertices = accessor(attr['POSITION'], '位置')
            _, normals = accessor(attr['NORMAL'], '法线', n)
            require(all(math.isfinite(v) for row in normals or () for v in row), '法线包含无效数值')
            m, indices = accessor(p['indices'], '索引')
            require(m % 3 == 0 and (indices is None or all(i < n for i, in indices)), '三角面索引不完整或越界')
            triangles += m // 3
            mat = item(doc['materials'], p['material'], '材质') if 'material' in p else {}
            for key, tex in fields(mat):
                if key.endswith('Texture'):
                    item(textures, tex['index'], '纹理')
                    require(tex.get('texCoord', 0) == 0 and 'TEXCOORD_0' in attr, '贴图需要 TEXCOORD_0')
            if 'TEXCOORD_0' in attr:
                _, coords = accessor(attr['TEXCOORD_0'], 'UV', n)
                require(all(math.isfinite(v) for row in coords or () for v in row), 'UV 包含无效数值')
            for xyz in vertices or ():
                for j, x in enumerate(xyz):
                    require(math.isfinite(x), '位置包含无效数值')
                    lo[j], hi[j] = min(lo[j], x), max(hi[j], x)
    dims = ' × '.join(f'{(b-a)*100:.3f}' for a, b in zip(lo, hi))
    if any('sparse' in w for w in warnings):
        dims = '待展开复核'
    print(f'{len(data)/1e6:.2f} MB，{triangles:,} 三角面，包围盒 X×Y×Z（厘米，包含文件中全部网格）{dims}')
    for message in sorted(warnings):
        print('  提醒　', message)

def main(root):
    seen, failed = {}, False
    for state in (1, 2, 3):
        path = root / 'work' / f'{state}.glb'
        print(f'{path.name}  ', end='')
        if not path.is_file():
            failed |= state == 1
            print('错误　必须提供馆藏现状' if state == 1 else '提醒　本次未交此态，请说明原因，勿复制或臆造')
            continue
        try:
            data = path.read_bytes()
            h = hashlib.sha256(data).digest()
            if h in seen:
                print(f'提醒　与 {seen[h]} 文件完全相同，请核实状态差异')
            seen.setdefault(h, path.name)
            check(data)
        except (OSError, ValueError, OverflowError, TypeError, KeyError, AttributeError, IndexError, struct.error, RecursionError) as e:
            print('错误　', f'缺少字段 {e}' if isinstance(e, KeyError) else str(e)[:150])
            failed = True
    print(f'按文件内容去重后共 {len(seen)} 份。')
    print('仅做结构初检，实际尺度、朝向、材质及复原依据仍需人工核对。')
    return int(failed)

if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('用法　python3 check.py /path/to/package')
    sys.exit(main(Path(sys.argv[1])))
