# Robots.txt 生成工具 (Robots.txt Generator)

一个简洁、现代、响应式的 `robots.txt` 可视化在线生成工具。纯静态前端实现，所有规则均在浏览器本地实时生成与校验，无需依赖任何后端接口或外部 CDN，支持离线使用，可直接部署到 Cloudflare Pages 等静态托管平台。

## 功能特性

- **一键预设模板**：内置「允许全部抓取」「禁止全部抓取」「常见博客与后台屏蔽」「AI 爬虫屏蔽」四种常用场景模板，快速上手。
- **可视化规则组管理**：
  - 支持自由添加、编辑、上下排序、复制和删除多个 `User-agent` 规则组
  - 内置 `*`、`Googlebot`、`Baiduspider`、`Bingbot`、`GPTBot`、`ClaudeBot`、`Bytespider` 等常见爬虫快捷选择，也支持自定义爬虫名称
  - 支持每组自由配置多条 `Disallow` / `Allow` 路径规则与可选 `Crawl-delay` 抓取延迟
- **多 Sitemap 管理**：支持添加和管理多个 `Sitemap` 地址，自动校验 URL 格式。
- **实时高亮预览与校验**：右侧实时展示带行号和语法高亮的 `robots.txt` 内容，自动检测语法风险（如空路径、重复 User-agent、全站屏蔽提醒、无效 Sitemap 地址等）。
- **便捷导出**：支持一键复制内容及直接下载标准 `robots.txt` 文件。

## 项目结构

```text
robots-generator/
├── index.html      # 页面主结构
├── styles.css      # 响应式样式与主题设计
├── app.js          # 规则管理、实时渲染、语法校验与导出逻辑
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
