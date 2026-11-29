# 图片压缩 (Image Compressor)

一个简洁、现代、隐私优先的纯前端图片压缩工具。基于 HTML5 Canvas 在浏览器本地完成图片压缩、格式转换与等比缩放，图片完全在本地浏览器处理，不上传服务器，支持离线使用，可直接部署到 Cloudflare Pages 等静态托管平台。

## 功能特性

- **100% 本地隐私处理**：图片完全在本地浏览器通过 HTML5 Canvas 压缩与导出，绝不上传至任何服务器。
- **拖拽与批量上传**：支持点击选择、拖拽上传及剪贴板粘贴单张或多张图片（支持 JPG / PNG / WebP）。
- **灵活压缩参数**：
  - **输出格式**：保持原格式 / JPEG / WebP / PNG
  - **压缩质量**：`10%` – `100%` 精细调节（附快捷档位预设）
  - **尺寸缩放**：可选设置最大宽度 / 最大高度，自动保持原始宽高比且不放大原图
- **实时效果对比与导出**：
  - 卡片清晰展示原图大小、压缩后大小、压缩率（%）、原始与输出分辨率
  - 支持点击预览原图与压缩后画质对比
  - 支持单张一键下载、批量「全部下载」与「清空全部」

## 项目结构

```text
image-compressor/
├── index.html      # 页面主结构
├── styles.css      # 响应式样式与卡片布局
├── app.js          # Canvas 压缩引擎、批量管理与下载逻辑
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
