# AR Portfolio

独立 GitHub Pages 作品集，目标地址：<https://yuzhihan123.github.io/ar-portfolio/>。

这是可直接部署的静态站点，无需 npm 安装或构建。保留原站样式和 React 展示组件，入口为 `index.html`。项目内容：StageSync、AR Cocktail、AVM｜APA、Past Projects、About Me。

## 本地检查

```bash
python3 tools/check-migration.py
```

## 本地预览

在仓库的父目录启动 `python3 -m http.server 4174 --bind 127.0.0.1`，打开 `http://127.0.0.1:4174/ar-portfolio/`，确保测试的是子路径而非根路径。

## GitHub Pages

将内容推送到目标仓库 `yuzhihan123/ar-portfolio` 的 `main` 分支，在仓库 Settings → Pages 中选择从 `main` 的根目录发布。勿修改原仓库的发布配置。`.nojekyll` 必须保留。

## 媒体与维护

AR Cocktail 图片和原始 MOV 文件继续位于 `assets/images/ar-cocktail/`。当前使用 `01-tracking.mov`、`02a-opening-sequence.mov`、`02b-gesture-onboarding.mov`、`03-raycasting.mov`、`04-lighting.mov` 和 `3d-modeling-process.png`。

`assets/site-path.js` 将站点内路径转换为相对于当前页面的路径。新增页面必须提供正确的 `portfolio-root` 元信息，例如根页面 `./`，两层项目页面 `../../`。动态 JS 中用 `sitePath('assets/...')`，不要重新引入以 `/` 开头的本地资源地址。

`assets/static-pages.js` 只负责静态页面组件装配，`assets/static-entry.js` 初始化原展示组件；不要修改其 DOM/CSS 类名来调整布局。未来从旧站重新导出时，不应直接覆盖迁移后的入口、资源路径及元数据。

详见 [迁移自检报告](MIGRATION_REPORT.md)。
