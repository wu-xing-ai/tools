<div align="center">

# 🛠️ 在线开发者工具箱 · Developer Toolbox Hub

**9 款纯前端、零构建、本地隐私优先的在线效率工具 + 统一导航门户**  
*9 Free, Privacy-First, Pure-Frontend Web Utilities + Unified Toolbox Hub*

<p>
  <a href="https://tools.wuxinw.dpdns.org" target="_blank">
    <img src="https://img.shields.io/badge/Cloudflare_Pages-Live_Demo-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white" alt="Cloudflare Pages Live" />
  </a>
  <img src="https://img.shields.io/badge/Pure_Frontend-Zero_Backend-10B981?style=for-the-badge&logo=html5&logoColor=white" alt="Pure Frontend / Zero Backend" />
  <img src="https://img.shields.io/badge/Bilingual-中文_%2F_EN-3B82F6?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Bilingual ZH & EN" />
  <a href="https://github.com/wu-xing-ai/tools/issues/new" target="_blank">
    <img src="https://img.shields.io/badge/Feature_Request-Open_Issue-8B5CF6?style=for-the-badge&logo=github&logoColor=white" alt="Request a Tool / Open Issue" />
  </a>
  <a href="https://resume.wujiaxin.xyz/" target="_blank">
    <img src="https://img.shields.io/badge/Developer-wujiaxin-6366F1?style=for-the-badge&logo=aboutdotme&logoColor=white" alt="Developer Resume" />
  </a>
</p>

<p>
  <a href="#-简体中文"><strong>🇨🇳 简体中文</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-english"><strong>🌐 English</strong></a>
</p>

</div>

---

## 🇨🇳 简体中文

### 🚀 统一工具导航门户（推荐入口）

> **✨ 在线工具箱总览（Toolbox Hub）**：[**https://tools.wuxinw.dpdns.org**](https://tools.wuxinw.dpdns.org)  
> 一站式聚合以下全部 9 款在线工具，支持实时中英文关键词搜索、按分类筛选，并自动携带 `?lang=zh` / `?lang=en` 语言偏好无缝跳转至各子工具。

### 🧰 工具列表

| # | 工具名称 | 核心功能简介 | 在线访问 | 源码目录 |
| :-: | --- | --- | --- | --- |
| 1 | 📱 **网址转二维码** | 离线实时生成二维码，支持尺寸、边距、配色、容错级别（L/M/Q/H）、PNG/SVG 导出与剪贴板复制 | [qr.wuxinw.dpdns.org](https://qr.wuxinw.dpdns.org) | [`./url-to-qr`](./url-to-qr) |
| 2 | 🧩 **JSON 格式化** | JSON 美化（2/4 空格、Tab）、压缩、键名排序、字符串转义/反转义、行列报错校验、语法高亮与可折叠树视图 | [json.wuxinw.dpdns.org](https://json.wuxinw.dpdns.org) | [`./json-formatter`](./json-formatter) |
| 3 | 🔐 **Base64 编解码** | 完整 UTF-8（中文/Emoji）与 URL-Safe Base64 文本互转，支持文件/图片与 Data URI 拖拽互转与实时预览 | [base64.wuxinw.dpdns.org](https://base64.wuxinw.dpdns.org) | [`./base64-tool`](./base64-tool) |
| 4 | ⏱️ **时间戳转换** | 实时 Unix 秒/毫秒时间戳（支持暂停与复制）、多时区双向转换、相对时间提示及多行批量转换 | [timestamp.wuxinw.dpdns.org](https://timestamp.wuxinw.dpdns.org) | [`./timestamp-converter`](./timestamp-converter) |
| 5 | 🆔 **UUID 生成** | 批量生成 1–100 个 UUID v4 / RFC 9562 v7 / Nil，支持大小写、连字符、JSON 数组格式、`.txt` 导出与解析校验 | [uuid.wuxinw.dpdns.org](https://uuid.wuxinw.dpdns.org) | [`./uuid-generator`](./uuid-generator) |
| 6 | 📝 **Markdown 编辑器** | 实时分屏预览与同步滚动、GFM 表格/任务列表/代码块、快捷工具栏、本地自动保存、XSS 过滤与 `.md`/`.html` 导出 | [md.wuxinw.dpdns.org](https://md.wuxinw.dpdns.org) | [`./markdown-editor`](./markdown-editor) |
| 7 | 🖼️ **图片压缩** | 基于 HTML5 Canvas 纯本地批量压缩 JPG/PNG/WebP（不上传服务器），支持质量调节、等比缩放与前后对比弹窗 | [img.wuxinw.dpdns.org](https://img.wuxinw.dpdns.org) | [`./image-compressor`](./image-compressor) |
| 8 | 🤖 **Robots.txt 生成** | 常用 SEO 预设模板（含一键屏蔽 AI 爬虫）、多 User-Agent 规则组、Sitemap 声明与 `robots.txt` 导出 | [robots.wuxinw.dpdns.org](https://robots.wuxinw.dpdns.org) | [`./robots-generator`](./robots-generator) |
| 9 | 🗺️ **Sitemap 生成** | 可视化与批量导入生成标准 `sitemap.xml`（sitemaps.org 0.9），支持自动去重、XML 转义、优先级与更新频率 | [sitemap.wuxinw.dpdns.org](https://sitemap.wuxinw.dpdns.org) | [`./sitemap-generator`](./sitemap-generator) |

### ✨ 核心亮点

- **🔒 100% 本地隐私优先**：所有计算、编解码与图片压缩均在浏览器本地完成，不上传任何数据到后端服务器。
- **⚡ 零构建、零外部依赖**：每个子目录均为纯原生 HTML / CSS / JS（必要库已本地内嵌），无需打包即可离线运行。
- **🌍 无缝中英双语体验**：所有站点顶部内置 `中文 / EN` 切换开关，支持 `?lang=zh` / `?lang=en` 跨子域名透传与 `localStorage` 持久化，切换语言不丢失当前输入状态。
- **📐 全端响应式设计**：统一现代视觉规范，在桌面宽屏与移动端小屏（如 390px）上均保持清晰排版与零横向溢出。

### 💡 工具需求与反馈

如果你需要其他纯前端实用小工具、有功能改进建议，或在使用过程中发现了任何 Bug，非常欢迎前往 [**GitHub Issues 提交反馈 / 需求**](https://github.com/wu-xing-ai/tools/issues/new) — 我会持续查看并补充新工具！

---

## 🌐 English

### 🚀 Unified Toolbox Hub (Recommended Entry)

> **✨ Toolbox Hub**: [**https://tools.wuxinw.dpdns.org**](https://tools.wuxinw.dpdns.org)  
> One-stop directory for all 9 browser utilities with instant bilingual search, category filtering, and automatic `?lang=zh` / `?lang=en` preference propagation across every tool subdomain.

### 🧰 Tools Directory

| # | Tool | Description | Live HTTPS | Source |
| :-: | --- | --- | --- | --- |
| 1 | 📱 **URL to QR Code** | Offline live QR generator with customizable size, margin, colors, error correction (L/M/Q/H), PNG/SVG export & clipboard copy | [qr.wuxinw.dpdns.org](https://qr.wuxinw.dpdns.org) | [`./url-to-qr`](./url-to-qr) |
| 2 | 🧩 **JSON Formatter** | Beautify (2/4 spaces, Tab), minify, recursive key sort, escape/unescape, line/column validation, syntax highlighting & collapsible tree view | [json.wuxinw.dpdns.org](https://json.wuxinw.dpdns.org) | [`./json-formatter`](./json-formatter) |
| 3 | 🔐 **Base64 Encoder & Decoder** | Full UTF-8 (CJK/Emoji) & URL-Safe text encode/decode, plus drag-and-drop file/image ↔ Data URI converter with live image preview | [base64.wuxinw.dpdns.org](https://base64.wuxinw.dpdns.org) | [`./base64-tool`](./base64-tool) |
| 4 | ⏱️ **Timestamp Converter** | Live Unix epoch (seconds/ms) with pause & copy, timezone-aware bidirectional conversion, relative time & batch converter | [timestamp.wuxinw.dpdns.org](https://timestamp.wuxinw.dpdns.org) | [`./timestamp-converter`](./timestamp-converter) |
| 5 | 🆔 **UUID Generator** | Batch-generate 1–100 UUID v4 / RFC 9562 v7 / Nil with uppercase, hyphen, JSON array formats, `.txt` export & validator/parser | [uuid.wuxinw.dpdns.org](https://uuid.wuxinw.dpdns.org) | [`./uuid-generator`](./uuid-generator) |
| 6 | 📝 **Markdown Editor** | Split-pane live GFM preview with scroll sync, formatting toolbar, local auto-save, XSS sanitization & `.md`/`.html` export | [md.wuxinw.dpdns.org](https://md.wuxinw.dpdns.org) | [`./markdown-editor`](./markdown-editor) |
| 7 | 🖼️ **Image Compressor** | Privacy-first local HTML5 Canvas batch compression (JPEG/WebP/PNG), quality & max-dimension resize, and side-by-side comparison modal | [img.wuxinw.dpdns.org](https://img.wuxinw.dpdns.org) | [`./image-compressor`](./image-compressor) |
| 8 | 🤖 **Robots.txt Generator** | Common SEO presets (including AI crawler blocking), multi-group User-Agent rules, Sitemap entries & `robots.txt` download | [robots.wuxinw.dpdns.org](https://robots.wuxinw.dpdns.org) | [`./robots-generator`](./robots-generator) |
| 9 | 🗺️ **Sitemap Generator** | Visual & batch `sitemap.xml` (sitemaps.org 0.9) builder with deduplication, XML escaping, `changefreq` & `priority` controls | [sitemap.wuxinw.dpdns.org](https://sitemap.wuxinw.dpdns.org) | [`./sitemap-generator`](./sitemap-generator) |

### ✨ Key Highlights

- **🔒 100% Client-Side Privacy**: All processing, encoding, and image compression run strictly inside your browser — zero server uploads.
- **⚡ Zero Build & Zero External CDN**: Pure static HTML / CSS / JS in every subfolder, ready for instant offline use or static hosting.
- **🌍 Seamless Bilingual UX**: Built-in `中文 / EN` toggle in every header with `?lang=zh` / `?lang=en` cross-subdomain propagation, `localStorage` persistence, and state preservation on switch.
- **📐 Responsive Desktop & Mobile**: Consistent modern UI tested across wide desktop viewports and 390px mobile screens with zero horizontal overflow.

### 💡 Tool Requests & Feedback

Need another browser-based utility, have a feature idea, or spotted a bug? Feel free to [**open a GitHub Issue**](https://github.com/wu-xing-ai/tools/issues/new) — suggestions and new tool requests are always welcome!

---

## 📁 项目结构 / Project Structure

```text
tools/
├── toolbox-hub/          # 统一导航门户 / Unified Hub (tools.wuxinw.dpdns.org)
├── url-to-qr/            # 网址转二维码 / URL to QR Code (qr.wuxinw.dpdns.org)
├── json-formatter/       # JSON 格式化 / JSON Formatter (json.wuxinw.dpdns.org)
├── base64-tool/          # Base64 编解码 / Base64 Tool (base64.wuxinw.dpdns.org)
├── timestamp-converter/  # 时间戳转换 / Timestamp Converter (timestamp.wuxinw.dpdns.org)
├── uuid-generator/       # UUID 生成 / UUID Generator (uuid.wuxinw.dpdns.org)
├── markdown-editor/      # Markdown 编辑器 / Markdown Editor (md.wuxinw.dpdns.org)
├── image-compressor/     # 图片压缩 / Image Compressor (img.wuxinw.dpdns.org)
├── robots-generator/     # Robots.txt 生成 / Robots.txt Generator (robots.wuxinw.dpdns.org)
├── sitemap-generator/    # Sitemap 生成 / Sitemap Generator (sitemap.wuxinw.dpdns.org)
├── .gitignore
└── README.md
```

---

## 💻 本地预览与部署 / Local Preview & Deployment

### 本地预览 / Local Preview

进入任意子目录，启动任意静态服务器即可预览（无需 `npm install`）：

```bash
cd toolbox-hub
npx serve .
# 或 / or
python -m http.server 8080
```

### 部署到 Cloudflare Pages / Deploy to Cloudflare Pages

每个子目录均可独立直接部署为 Cloudflare Pages 静态站点（构建命令留空，输出目录为对应子目录）：

```bash
# 示例：部署统一导航门户或任意单个工具 / Example: deploy hub or any tool
wrangler pages deploy ./toolbox-hub --project-name toolbox-hub --branch main
wrangler pages deploy ./url-to-qr --project-name url-to-qr --branch main
```

---

## 👨‍💻 开发人员 / Developer

- **个人主页 / Resume**: [https://resume.wujiaxin.xyz/](https://resume.wujiaxin.xyz/)
- **GitHub**: [@wu-xing-ai](https://github.com/wu-xing-ai)
