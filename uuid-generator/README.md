# UUID 生成 (UUID Generator & Parser)

一个简洁、现代、响应式的 UUID 在线生成与校验解析工具。纯静态前端实现，基于浏览器原生 Web Crypto API（`crypto.randomUUID` / `crypto.getRandomValues`）在本地安全生成，无需任何外部依赖，支持离线使用，可直接部署到 Cloudflare Pages 等静态托管平台。

## 功能特性

- **多版本生成**：
  - **UUID v4**：基于密码学安全随机数的标准随机 UUID
  - **UUID v7**：符合 RFC 9562 的时间有序 UUID（前 48 位为 Unix 毫秒时间戳，适合数据库主键索引）
  - **Nil UUID**：全零占位 UUID（`00000000-0000-0000-0000-000000000000`）
- **批量与格式定制**：
  - 支持一次批量生成 `1` – `100` 条 UUID（附快捷数量预设）
  - 支持大小写切换（小写 / 大写）
  - 支持连字符切换（保留 `-` / 去除 `-`）
  - 支持多种输出格式：纯文本、双引号包裹、单引号包裹、JSON 数组
- **便捷导出**：
  - 支持单条一键复制、一键复制全部、下载 `.txt` 文件
- **UUID 校验与解析**：
  - 自动校验任意 UUID（兼容带/不带连字符、`{...}`、`urn:uuid:` 前缀）
  - 解析版本号、变体（RFC 4122 / RFC 9562 等）以及 UUID v7 / v1 内嵌时间戳

## 项目结构

```text
uuid-generator/
├── index.html      # 页面主结构
├── styles.css      # 响应式样式与主题设计
├── app.js          # UUID v4/v7/Nil 生成、格式化、导出与解析逻辑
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
