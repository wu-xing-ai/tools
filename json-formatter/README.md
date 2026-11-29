# JSON 格式化工具 (JSON Formatter)

一个简洁、现代、响应式的在线 JSON 格式化与校验工具。纯静态前端实现，所有解析、格式化与转换均在浏览器本地完成，无需上传数据，支持离线使用，可直接部署到 Cloudflare Pages。

## 功能特性

- **实时校验**：输入内容即时验证 JSON 语法，出错时精准提示行号与列号。
- **多种格式操作**：
  - 格式化 / 美化（支持 `2 空格`、`4 空格`、`Tab` 缩进）
  - 压缩 / 去空白（Minify）
  - 键名按字母升序递归排序（Sort Keys）
  - 字符串转义（Escape）与反转义（Unescape）
- **双视图浏览**：
  - **代码视图**：清晰的语法高亮展示，支持一键复制与下载 `.json` 文件。
  - **树形视图**：可折叠/展开的交互式 JSON 结构树，支持一键全部展开或全部折叠。
- **快捷输入**：支持粘贴剪贴板、填入示例 JSON、一键清空。

## 项目结构

```text
json-formatter/
├── index.html      # 页面主结构
├── styles.css      # 响应式样式与语法高亮主题
├── app.js          # JSON 解析、格式化、转义与树形视图逻辑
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
