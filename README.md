# 在线开发者工具集 / Online Developer Tools

一套纯前端、零构建、可离线运行的在线实用工具集合，全部支持 **中英双语（中文 / EN）** 切换、响应式布局（桌面端与移动端）及 Cloudflare Pages 静态部署。

A collection of 9 pure-frontend, zero-build, offline-capable web utilities — all featuring **Chinese / English (中文 / EN)** bilingual support, responsive desktop & mobile layouts, and static deployment on Cloudflare Pages.

> **统一入口 / Toolbox Hub**: https://tools.wuxinw.dpdns.org ([`toolbox-hub/`](./toolbox-hub))
>
> **开发人员 / Developer**: [wujiaxin](https://resume.wujiaxin.xyz/)

---

## 工具列表 / Tools Directory

| # | 工具名称 / Tool | 目录 / Folder | 在线地址 / Live HTTPS | 简介 / Description |
| :-: | --- | --- | --- | --- |
| 0 | 工具箱导航 / Toolbox Hub | [`toolbox-hub/`](./toolbox-hub) | https://tools.wuxinw.dpdns.org | 聚合全部 9 个工具的统一导航首页，支持实时搜索、分类筛选与中英双语联动 / Unified bilingual landing page for all 9 tools with live search & category filters |
| 1 | 网址转二维码 / URL to QR Code | [`url-to-qr/`](./url-to-qr) | https://qr.wuxinw.dpdns.org | 离线实时生成二维码，支持尺寸、边距、颜色、容错级别、PNG/SVG 导出与剪贴板复制 / Offline QR generator with size, margin, colors, ECC, PNG/SVG export & copy |
| 2 | JSON 格式化 / JSON Formatter | [`json-formatter/`](./json-formatter) | https://json.wuxinw.dpdns.org | JSON 美化/压缩、键排序、转义/反转义、行列报错校验、语法高亮与可折叠树视图 / Beautify, minify, sort keys, escape/unescape, validation, syntax highlight & tree view |
| 3 | Base64 编解码 / Base64 Tool | [`base64-tool/`](./base64-tool) | https://base64.wuxinw.dpdns.org | UTF-8 文本与 URL-Safe Base64 互转，支持文件/图片与 Data URI 互相转换预览 / UTF-8 & URL-Safe text encode/decode, file/image ↔ Data URI converter & preview |
| 4 | 时间戳转换 / Timestamp Converter | [`timestamp-converter/`](./timestamp-converter) | https://timestamp.wuxinw.dpdns.org | 实时 Unix 秒/毫秒时间戳、多时区双向转换、相对时间与批量转换 / Live Unix epoch (s/ms), timezone-aware bidirectional conversion, relative time & batch mode |
| 5 | UUID 生成 / UUID Generator | [`uuid-generator/`](./uuid-generator) | https://uuid.wuxinw.dpdns.org | 批量生成 UUID v4 / v7 / Nil，支持大小写、连字符、JSON 数组格式及解析校验 / Batch UUID v4/v7/Nil generator with format options, `.txt` export & validator/parser |
| 6 | Markdown 编辑器 / Markdown Editor | [`markdown-editor/`](./markdown-editor) | https://md.wuxinw.dpdns.org | 实时分屏预览、GFM 表格/任务列表、快捷工具栏、本地自动保存与 `.md`/`.html` 导出 / Live split-pane GFM editor, toolbar, auto-save, and `.md`/`.html` export |
| 7 | 图片压缩 / Image Compressor | [`image-compressor/`](./image-compressor) | https://img.wuxinw.dpdns.org | 纯浏览器本地 Canvas 批量压缩（不上传服务器），支持 JPEG/WebP/PNG、尺寸缩放与前后对比 / Privacy-first local Canvas batch compression, format/quality/resize & before/after compare |
| 8 | Robots.txt 生成 / Robots.txt Generator | [`robots-generator/`](./robots-generator) | https://robots.wuxinw.dpdns.org | 常用 SEO 预设（含屏蔽 AI 爬虫）、多 User-Agent 规则组、Sitemap 与 `.txt` 导出 / SEO presets (including AI bot blocking), multi-group rules, sitemaps & `.txt` export |
| 9 | Sitemap 生成 / Sitemap Generator | [`sitemap-generator/`](./sitemap-generator) | https://sitemap.wuxinw.dpdns.org | 可视化与批量导入生成标准 `sitemap.xml`（sitemaps.org 0.9），支持优先级与更新频率 / Visual & batch `sitemap.xml` (0.9) builder with deduplication, changefreq & priority |

---

## 共同特性 / Shared Features

- **零构建纯静态 / Zero-Build Static**: 每个子目录仅包含原生 HTML / CSS / JS（及必要的本地离线脚本），无需构建步骤即可直接部署。
- **100% 本地隐私 / 100% Client-Side**: 所有数据处理均在浏览器本地完成，不向任何第三方服务器上传数据。
- **中英双语 / Bilingual (ZH / EN)**: 顶部导航栏内置 `中文 / EN` 切换，支持 `?lang=zh` / `?lang=en` URL 参数与 `localStorage` 记忆，切换语言不丢失当前输入状态。

## 本地预览 / Local Preview

进入任意工具子目录，启动任意静态文件服务器即可预览：

```bash
cd url-to-qr
npx serve .
# 或 / or
python -m http.server 8080
```

## 单独部署子工具到 Cloudflare Pages / Deploy a Subfolder

```bash
wrangler pages deploy ./url-to-qr --project-name url-to-qr --branch main
```
