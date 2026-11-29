# 时间戳转换 (Unix Timestamp Converter)

一个简洁、现代、响应式的 Unix 时间戳与日期时间双向转换工具。纯静态前端实现，所有计算均在浏览器本地完成，无需任何外部依赖，支持离线使用，可直接部署到 Cloudflare Pages 等静态托管平台。

## 功能特性

- **实时 Unix 时间戳**：
  - 每秒/毫秒级实时显示当前 Unix 时间戳（秒 / 毫秒）、本地时间与 UTC 时间
  - 支持一键暂停/继续刷新、一键复制秒/毫秒/ISO 8601、以及一键填入下方转换器
- **时间戳 → 日期时间**：
  - 自动识别秒（10 位）与毫秒（13 位）时间戳，也支持手动切换单位
  - 内置本地时区、UTC、`Asia/Shanghai`、`Asia/Tokyo`、`America/New_York`、`Europe/London` 等常用时区切换
  - 输出格式化日期时间、ISO 8601、UTC 时间、中文相对时间（如“3 分钟前”、“2 天后”）以及星期与年中第几天
  - 提供常用快捷预设：`当前时间`、`今日 00:00`、`+1 小时`、`+1 天`、`+7 天`
- **日期时间 → 时间戳**：
  - 支持可视化日期时间选择器（精确到秒与毫秒）以及自由文本日期时间解析
  - 支持按所选时区精确换算为秒级与毫秒级 Unix 时间戳
- **批量转换**：
  - 支持按行批量输入多个时间戳或日期字符串，一次性输出对应转换结果并支持一键复制

## 项目结构

```text
timestamp-converter/
├── index.html      # 页面主结构
├── styles.css      # 响应式样式与主题设计
├── app.js          # 时间戳双向换算、时区处理与批量转换逻辑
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
