# Sitemap 生成工具 (Sitemap XML Generator)

一个简洁、现代、响应式的 `sitemap.xml` 在线可视化生成工具。遵循标准 `http://www.sitemaps.org/schemas/sitemap/0.9` 协议规范，纯静态前端实现，所有 XML 均在浏览器本地实时生成与转义，无需后端接口或外部 CDN，支持离线使用，可直接部署到 Cloudflare Pages 等静态托管平台。

## 功能特性

- **单个添加与批量导入**：
  - 支持逐条添加 URL 并指定独立参数
  - 支持多行文本批量导入（每行一条 URL），自动补全 `https://`、规范化地址、智能去重与格式校验，并清晰提示跳过的重复或无效条目
- **全局默认与逐条精细配置**：
  - 支持配置 `lastmod`（日期选择 / 一键设为今天）、`changefreq`（`always` / `hourly` / `daily` / `weekly` / `monthly` / `yearly` / `never`）与 `priority`（`0.0` – `1.0`）
  - 支持一键将全局默认值应用到全部已有 URL，也支持在列表中对单条 URL 实时微调
- **标准 XML 实时预览与转义**：
  - 严格对 `&`、`<`、`>`、`"`、`'` 等 XML 特殊字符进行实体转义，确保输出合法的 UTF-8 XML 文档
  - 带行号与语法高亮预览，支持格式化/压缩模式切换、URL 计数与协议限制提醒
- **便捷导出**：内置示例数据一键填充，支持一键复制 XML 及直接下载 `sitemap.xml` 文件。

## 项目结构

```text
sitemap-generator/
├── index.html      # 页面主结构
├── styles.css      # 响应式样式与主题设计
├── app.js          # URL 列表管理、批量导入、XML 生成与导出逻辑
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
