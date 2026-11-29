# 网址转二维码 (URL to QR Code)

一个简洁、现代、响应式的网址与文本二维码生成工具。纯静态前端实现，所有二维码均在浏览器本地实时生成，无需依赖第三方在线接口，支持离线使用，可直接部署到 Cloudflare Pages 等静态托管平台。

## 功能特性

- **实时生成**：输入任意网址或文本即可即时生成二维码，内置粘贴、示例填充、清空以及网址格式提示与 `https://` 一键补全。
- **自定义参数**：
  - 导出尺寸调节（`128px` – `1024px`，附常用预设）
  - 边距调节（`0` – `10` 模块）
  - 容错等级切换（`L / M / Q / H`）
  - 前景色与背景色自定义、快捷配色主题及低对比度提醒
- **多格式导出**：支持下载高清 **PNG**、矢量 **SVG**，以及一键复制二维码图片到剪贴板。
- **隐私友好与离线可用**：基于本地打包的 `qrcode` 库在浏览器端完成渲染，不向任何外部服务器发送输入内容。

## 项目结构

```text
url-to-qr/
├── index.html          # 页面主结构
├── styles.css          # 响应式样式与主题设计
├── app.js              # 交互逻辑、参数控制与导出功能
├── favicon.svg         # 网站图标
├── vendor/
│   └── qrcode.min.js   # 本地二维码生成库（MIT License）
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
