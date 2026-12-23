# 脊令 · 海外遗珍索引计划

[三维展厅](https://m-of-ead.github.io/jiling_Collection/) · [馆藏图录](https://m-of-ead.github.io/jiling_Collection/#catalog) · [馆藏地图](https://m-of-ead.github.io/jiling_Collection/#map)

拖动展品可 360° 旋转，在同一视角下切换补配方案或设色。标有 **WIP** 的数字模型仍在修订。所有复原方案均为脊令的研究推演。地图标记收藏机构，是否在展以馆方发布的信息为准。

| 藏品 | 收藏机构 | 馆藏号 |
| --- | --- | --- |
| [观音坐像 · WIP](https://m-of-ead.github.io/jiling_Collection/guanyin-seated/) | [芝加哥艺术博物馆](https://www.artic.edu/artworks/9259/seated-guanyin) | 1923.921 |
| [十一面观音菩萨 · WIP](https://m-of-ead.github.io/jiling_Collection/guanyin-standing/) | [克利夫兰艺术博物馆](https://www.clevelandart.org/art/1981.53) | 1981.53 |
| [唐代鎏金铜莲花](https://m-of-ead.github.io/jiling_Collection/#lotus) | [纽约大都会艺术博物馆](https://www.metmuseum.org/art/collection/search/61114) | 22.79.11a, b |
| [西周青铜铙](https://m-of-ead.github.io/jiling_Collection/#nao) | [芝加哥艺术博物馆](https://www.artic.edu/artworks/12086/bell-nao) | 1924.243 |

## 观音造像 · Work in Progress

- **观音坐像 V10**　依据芝加哥艺术博物馆的多角度照片及[馆方专题](https://www.artic.edu/interactive-features/uncovering-the-many-faces-of-guanyin)重建。可在[旧彩修复](https://m-of-ead.github.io/jiling_Collection/guanyin-seated/?state=0)与[补色焕新](https://m-of-ead.github.io/jiling_Collection/guanyin-seated/?state=1)之间切换。两版共用同一造型和长方形木展座，像高 158 厘米，现代展座另计。宋代原始设色仍待考。The Art Institute of Chicago, Lucy Maud Buckingham Collection, 1923.921。
- **十一面观音菩萨立像 V06**　[馆藏现状](https://m-of-ead.github.io/jiling_Collection/guanyin-standing/?state=0)与 [A 持莲瓶](https://m-of-ead.github.io/jiling_Collection/guanyin-standing/?state=1)、[B 右手举](https://m-of-ead.github.io/jiling_Collection/guanyin-standing/?state=2)、[C 左手举](https://m-of-ead.github.io/jiling_Collection/guanyin-standing/?state=3)为独立状态。手势、披帛、背部衣纹、白毫和部分冠饰为推测。馆藏照片和[扫描模型](https://sketchfab.com/3d-models/198153-eleven-headed-guanyin-a8581040a43346718e1daadca397f3d0)来自 The Cleveland Museum of Art, Purchase from the J. H. Wade Fund, 1981.53（CC0）。补配手部使用 [MakeHuman Community hm08](https://github.com/makehumancommunity/makehuman/blob/master/makehuman/data/3dobjs/base.obj) 的基础网格和权重（CC0）。
- 展厅使用轻量预览，进入详情才下载对应方案。地图中，芝加哥艺术博物馆的卡片可切换观音坐像和青铜铙。克利夫兰[街区数据](media/cleveland.json)含来源与许可说明，地图使用 [OpenFreeMap](https://openfreemap.org/) 和 [© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)的数据。

## 新增藏品

**交给 Kimi 建模时，复制 [建模任务单](docs/model-handoff/KIMI.md)，附上馆藏页和参考照片。** 每件作品单独交付可编辑的 Blender 工程、按状态分开的 GLB 和馆藏资料。请先核对现状模型再做复原。

[完整交付规范](docs/model-handoff/README.md) · [馆藏信息模板](docs/model-handoff/metadata.template.json) · [GLB 预检脚本](docs/model-handoff/check.py)

## 查看网站

仓库根目录是 GitHub Pages 静态站点。在仓库根目录运行以下命令后，访问 [本地展厅](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

网站按需读取 `assets/`、`media/`、`guanyin-seated/` 与 `guanyin-standing/` 中的资源。新增模型还需要在站点源码中接入、优化并测试。请将大体积母版、未获公开授权的参考素材和未审核的交付包留在本地。
