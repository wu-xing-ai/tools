# Base64 编解码工具 (Base64 Tool)

一个简洁、现代、响应式的在线 Base64 编解码与文件/图片转换工具。纯静态前端实现，所有编解码和文件读取均在浏览器本地完成，支持离线使用，可直接部署到 Cloudflare Pages。

## 功能特性

- **文本 ↔ Base64 编解码**：
  - 完整 UTF-8 编码支持（完美兼容中文、特殊符号与 Emoji）。
  - 支持 **URL-Safe Base64**（`-` / `_` 替换 `+` / `/` 并去除尾部 `=`）。
  - 支持实时转换开关、输入输出一键互换、复制结果、填入示例与清空。
- **文件 / 图片 → Base64**：
  - 支持拖拽上传或文件选择器读取任意本地文件。
  - 图片文件自动显示缩略图与文件信息，支持一键复制完整 **Data URI** 或 **纯 Base64**。
- **Base64 Data URI → 图片预览与下载**：
  - 支持粘贴 `data:image/...;base64,...` 或纯 Base64（自动识别 PNG / JPEG / GIF / WebP / SVG 格式），实时预览图片尺寸并支持一键下载。

## 项目结构

```text
base64-tool/
├── index.html      # 页面主结构
├── styles.css      # 响应式样式与主题设计
├── app.js          # UTF-8 Base64 编解码与文件/图片转换逻辑
├── favicon.svg     # 网站图标
├── .gitignore
└── README.md
```

## 本地预览

```bash
# 使用 Node.js
npx serve .

# 或使用 Python
python -m http.server 8080
```

## 部署到 Cloudflare Pages

- **构建命令（Build command）**：留空
- **输出目录（Build output directory）**：`/`（根目录）

## 开发人员

- [开发人员主页](https://resume.wujiaxin.xyz/)
