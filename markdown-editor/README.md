# Markdown 编辑器 (Markdown Editor)

一个简洁、现代、响应式的在线 Markdown 实时编辑器。纯静态前端实现，内置零依赖 GFM（GitHub Flavored Markdown）解析引擎，所有编辑与渲染均在浏览器本地完成，支持离线使用，可直接部署到 Cloudflare Pages 等静态托管平台。

## 功能特性

- **实时分屏预览**：支持「编辑 / 分屏 / 预览」三种视图切换，桌面端默认双栏分屏，移动端自动切换为标签页视图，支持同步滚动。
- **快捷格式工具栏**：一键插入标题（H1/H2/H3）、粗体、斜体、删除线、行内代码、代码块、引用、无序列表、有序列表、任务列表、链接、表格与分割线，支持 `Ctrl/Cmd + B / I / K` 快捷键与 `Tab` 缩进。
- **完整 GFM 语法与安全过滤**：原生支持标题、表格对齐、围栏代码块、任务列表、嵌套列表与引用、链接与图片渲染，并自动过滤危险脚本协议，防止 XSS。
- **实时统计与自动保存**：实时显示字数、字符数、行数及预计阅读时间；内容自动保存到浏览器 `localStorage`，刷新页面不丢失；内置示例文档模板。
- **多格式复制与导出**：支持一键复制 Markdown 源码、复制渲染后的 HTML 代码，以及导出 `.md` 文件和带完整样式的独立 `.html` 网页文件。

## 项目结构

```text
markdown-editor/
├── index.html      # 页面主结构
├── styles.css      # 响应式样式与 Markdown 排版主题
├── markdown.js     # 零依赖 GFM Markdown 解析与安全渲染器
├── app.js          # 编辑器交互、工具栏、自动保存与导出逻辑
├── favicon.svg     # 网站图标
├── .gitignore
└── README.md
```

## 本地预览

本项目为纯静态站点，无需构建步骤，使用任意静态服务器即可预览：

```bash
# 使用 Node.js
npx serve .

# 或使用 Python
python -m http.server 8080
```

然后在浏览器中打开提示的本地地址即可。

## 部署到 Cloudflare Pages

- **构建命令（Build command）**：留空
- **输出目录（Build output directory）**：`/`（根目录）
- 或使用 Wrangler 直接部署：`npx wrangler pages deploy .`

## 开发人员

- [开发人员主页](https://resume.wujiaxin.xyz/)
