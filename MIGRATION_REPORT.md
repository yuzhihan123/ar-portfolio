# 迁移自检报告

目标：`https://yuzhihan123.github.io/ar-portfolio/`

参考版本：`yuzhihan123/yuzhihan123.github.io`，commit `a34ca55feac705da305358f24d2ee8d424c0f68e`。AR Cocktail 采用本次聊天完成的最新本地页面及媒体。

| 检查项 | 结果与证据 |
|---|---|
| 首页仅保留五项 | 通过。项目列表严格为 STAGESYNC、AR COCKTAIL、AVM｜APA、PAST PROJECTS、ABOUT ME。移除 Bristol 展示入口，原隐藏 DJI 项目数据也已去除。 |
| CSS 布局与视觉配置继承 | 通过代码比对。全部 CSS 在排除 `url(...)` 资源路径后与来源逐字一致，未改 Grid/Flex、间距、字体、颜色、卡片比例、动画或断点。四个既有详情页带 class 的节点及顺序与原版一致。字体、指定模块媒体通过 SHA-256 一致性检查。 |
| 页面跳转闭环 | 通过本地目标检查及 DOM 交互测试。五项均有详情入口，各详情可返回首页。首页原有滚轮／键盘切换、立体卡片与详情层逻辑保留。没有为原本不存在的上／下篇导航增加新布局；未留下指向已删页面的可见入口。 |
| 相对路径与元数据 | 通过。HTML、CSS、项目 JS 的本地资源引用改为文档或样式表相对路径；嵌套页面使用 `../`、`../../`。动态资源由 `sitePath()` 根据页面相对根目录生成。所有保留页面的 canonical、og:url 指向新子路径，原站自有分享图 URL 同步迁移；外部 HTTPS 媒体地址不变。 |

## 页面

- `./index.html`
- `./projects/stagesync/index.html`
- `./projects/ar-cocktail/index.html`
- `./avm-apa/index.html`
- `./projects/past-projects/index.html`
- `./about/index.html`

## 迁移中的必要处理

原站未包含 AR Cocktail 首页卡片；用其最新主视觉和项目资料替换 Bristol 项目内容，复用该位置的原 DOM 容器及全部样式类。Past Projects 原本是首页中的详情层，现将原组件增加为独立地址，详情内容与原样式保留，首页中的原详情层仍可通过立体卡片打开。

原仓库是 Vinext/React 的静态导出。为避免 `/` 根路由与 RSC 导航在 GitHub Pages 子路径下失效，使用 `assets/static-entry.js` 初始化原 React 组件，配合完整静态 HTML；没有重写展示组件或重新设计布局。StageSync 的返回链接改用普通锚点以支持静态导航。旧路由专用 `.rsc` 数据及无关项目 HTML 不参与新站；保留原全局脚本、样式和兼容依赖。

## 已执行验证

- `python3 tools/check-migration.py`：首页五项、CSS 不变、详情 class 顺序、资源哈希、本地链接、元数据与旧根路径扫描。
- jsdom 中对首页、StageSync、AVM、Past Projects、About Me 执行原组件 hydration：无 hydration 错误；检查首页项目切换、AVM 详情层打开／关闭及入场状态。
- 原始 AR 双样机、视频可见区域播放逻辑保留，媒体源已迁移为相对引用。
- 测试页面 URL 使用 `/ar-portfolio/` 前缀，非仅在根路径测试。

未进行真实浏览器逐像素截图比对，因此不将代码一致性表述为已完成像素级视觉验收。jsdom 不解码视频，视频播放与外部 Vimeo 可用性仍须以真实浏览器为准。

## 发布状态

本地迁移完成。目标 GitHub 仓库存在且初始为空；本次未推送或发布。GitHub Pages 可使用 `main` 分支根目录发布；`.nojekyll` 已保留。
