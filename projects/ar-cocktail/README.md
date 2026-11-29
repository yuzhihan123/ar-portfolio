# AR Cocktail Menu

详情页路径：`/projects/ar-cocktail/`。静态 HTML/CSS/JS，适配当前 GitHub Pages 发布仓库，无需构建。

## 本地预览

在仓库根目录运行 `python3 -m http.server 4173 --bind 127.0.0.1`，访问 `http://127.0.0.1:4173/projects/ar-cocktail/`。

## 设计继承

复用 `/assets/index-BNdk592v.css` 中的 `--ink: #070707`、`--paper: #f2f0ea`、Helvetica 正文和本地 Archivo Black 标题字体。导航与 footer 遵循现有 StageSync 详情页的返回、身份标识、联系链接结构。新增样式限于独立页面，使用 `cubic-bezier(.22,1,.36,1)`、琥珀色点缀和细线边框。

该仓库是导出的站点；未来整体重新导出时，请保留本目录和相关媒体，并检查全局 CSS 的哈希文件名是否变化。未修改生成的 React 首页及其 hydration 数据；可直接访问本页，首页项目入口需在原始应用源码中接入此 URL。

## 替换图片

- `assets/images/ar-cocktail/hero-mockup.png`：手机屏幕内容，9:19.5；未提供时显示 SVG 酒杯线框。图片应为屏幕内容，不含另一层手机边框。
- `assets/images/ar-cocktail/pain-point-menu.jpg`：16:10 场景图。
- `assets/images/ar-cocktail/product-definition-ar.jpg`：16:9 AR 场景图。

两张已提供的 JPG 为内置 imagegen 生成的概念图，非真实产品截图，页面有“概念示意”标识。替换成真实照片后，可相应修改 figcaption 与 alt。HUD 标注位置位于 HTML 的 `.hud` SVG 与 CSS 的 `.glare` / `.load`，更换构图后可微调。

## 替换演示

每组优先加载 MP4，不存在时尝试 GIF；无资源时显示静态 SVG 占位。MP4 放入 `assets/videos/ar-cocktail/`，GIF 放入 `assets/images/ar-cocktail/`。

| 模块 | 文件名（扩展名选 mp4 或 gif） |
|---|---|
| Tracking | 01-tracking |
| Onboarding | 02-onboarding |
| Raycasting | 03-raycasting |
| Lighting | 04-lighting |
| 3D Modeling | 05-modeling |

建议 MP4 使用 H.264，9:19.5，静音。保留模板中的 autoplay / loop / muted / playsinline。系统开启“减少动态效果”时不会自动播放。用户可用按钮播放或暂停。成功加载后可移除对应 Demo GIF Slot 编辑提示。当前所有演示均为占位，不代表可运行 AR。

## 生成图片记录

方式：内置 imagegen，输出 PNG 转 JPEG，质量 84。

Pain point prompt:
> Photorealistic editorial photo, landscape 16:10. Dim premium cocktail bar, dark wood tabletop, dense small-print cream paper cocktail menu in foreground lower right, small amber glass table lamp upper left, dark bottles in background. Warm amber and near black palette, cinematic real photography, authentic paper texture, no graphics, no overlays, no watermark. Website case study concept scene.

Product definition prompt:
> Photorealistic concept product photograph landscape 16:9. Dim warm premium cocktail bar dark wood tabletop. Hand holding vertical smartphone at right-center scanning circular bamboo coaster on table. On screen an amber cocktail in coupe glass anchored precisely to coaster, with tiny frosted translucent four-axis flavor radar UI beside the glass inside screen only. Outside phone screen coaster empty. Realistic AR compositing, convincing contact shadows, elegant cinematic amber lighting, charcoal background, no branding or watermark.

## 验证范围

已检查 JavaScript 语法、HTML 的章节目标与资源路径、SVG XML 及唯一 ID、5 个演示位、9:19.5 样机比例，并验证本地 HTTP 200。未完成真实浏览器桌面/手机截图验收，尚未 push 或部署。
