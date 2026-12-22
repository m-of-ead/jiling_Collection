# 脊令 · 海外遗珍索引计划

[三维展厅](https://m-of-ead.github.io/jiling_Collection/) · [馆藏图录](https://m-of-ead.github.io/jiling_Collection/#catalog) · [馆藏地图](https://m-of-ead.github.io/jiling_Collection/#map)

通过同一视角下的三种状态，查看文物留存的痕迹、可能的缺损修补和初成面貌。修复与初成效果为数字推演。地图标记收藏机构，是否在展以馆方发布的信息为准。

| 藏品 | 收藏机构 | 馆藏号 |
| --- | --- | --- |
| [唐代鎏金铜莲花](https://m-of-ead.github.io/jiling_Collection/#lotus) | [纽约大都会艺术博物馆](https://www.metmuseum.org/art/collection/search/61114) | 22.79.11a, b |
| [西周青铜铙](https://m-of-ead.github.io/jiling_Collection/#nao) | [芝加哥艺术博物馆](https://www.artic.edu/artworks/12086/bell-nao) | 1924.243 |

## 新增藏品

**交给 Kimi 建模时，复制 [建模任务单](docs/model-handoff/KIMI.md)，附上馆藏页和参考照片。** 每件作品单独交付可编辑的 Blender 工程、按状态分开的 GLB 和馆藏资料。请先核对现状模型再做复原。

[完整交付规范](docs/model-handoff/README.md) · [馆藏信息模板](docs/model-handoff/metadata.template.json) · [GLB 预检脚本](docs/model-handoff/check.py)

## 查看网站

仓库根目录是 GitHub Pages 静态站点。在仓库根目录运行以下命令后，访问 [本地展厅](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

网站按需读取 `assets/` 和 `media/` 中的资源。新增模型还需要在站点源码中接入、优化并测试。请将大体积母版、未获公开授权的参考素材和未审核的交付包留在本地。
