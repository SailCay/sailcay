<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logos/logo-dark.svg">
    <img src="public/logos/logo-light.svg" alt="SailCay" width="220">
  </picture>
</p>

# SailCay

<p align="center">
  <a href="https://demo.sailcay.com/"><img alt="Live Demo" src="https://img.shields.io/badge/Live_Demo-demo.sailcay.com-2ea44f?style=flat-square"></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square"></a>
  <a href="https://github.com/SailCay/sailcay/issues"><img alt="PRs Welcome" src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square"></a>
</p>

**轻量、纯前台的 B2B 外贸网站模板**，基于 Astro + Tailwind CSS 构建。Fork 后替换示例内容，即可部署一个高速的静态产品目录 + RFQ 落地站。

**中文 | [English](./README.en.md)**

**在线预览**：[https://demo.sailcay.com/](https://demo.sailcay.com/)（SailCay Pro 完整版演示；开源版本身没有独立线上实例，`npm run dev` 即可本地查看）

## 目录

- [模板截图](#模板截图)
- [包含什么](#包含什么)
- [快速开始](#快速开始)
- [部署到 Cloudflare](#部署到-cloudflare)
- [自定义](#自定义)
- [项目结构](#项目结构)
- [参与贡献](#参与贡献)
- [协议与署名](#协议与署名)
- [升级 SailCay Pro](#升级-sailcay-pro)

## 模板截图

![SailCay 首页](docs/screenshots/home-hardware.webp)

| 产品目录 | 产品详情 |
| --- | --- |
| ![产品目录](docs/screenshots/catalog-hardware.webp) | ![产品详情](docs/screenshots/product-hardware.webp) |

![RFQ 询盘清单](docs/screenshots/inquiry-hardware.webp)

> 截图为 SailCay 模板页面示例（含示例数据）；本仓库提供同一套基础前台样式。

## 包含什么

- 五金工具风高对比响应式基础模板（炭黑 + 安全黄、方形高密度组件 + 设计 tokens）
- 首页：Hero、产品预览、工厂实拍、分类、买家评价（示例数据）、博客
- B2B 产品目录：全部产品、产品详情页、分类和合集
- 客户端 RFQ 询盘清单（`localStorage`）以及静态联系 / 询盘演示表单
- 博客、FAQ、公司内容页（`/page/about`、`/page/oem-odm`、`/page/quality`）、隐私政策与服务条款
- SEO：canonical、Open Graph、JSON-LD（Organization / Product / Breadcrumb）、sitemap、robots.txt
- 100% 静态输出——不需要服务器运行时或数据库
- 技术栈与 SailCay Pro 前台对齐：Astro 7 + Tailwind CSS v4 + TypeScript 严格模式、字体自托管（无外部 Google Fonts 请求）、Cloudflare 静态资源 Worker 部署

## 快速开始

环境要求：Node.js >= 22.12.0 和 npm。

```bash
npm install
npm run dev       # http://localhost:8100
npm run build     # 静态产物输出到 dist/
npm run preview
```

可选环境变量见 [.env.example](./.env.example)。

## 部署到 Cloudflare

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/SailCay/sailcay)

### 方式一：Deploy to Cloudflare 按钮

1. 点击上方 Deploy to Cloudflare 按钮
2. 授权 GitHub 和 Cloudflare
3. Cloudflare 会在你的账号下复制仓库，并自动创建静态资源 Worker
4. Build command：`npm run build`
5. Deploy command：`npx wrangler deploy`

不需要 D1、R2、KV 或 secrets。也可以手动部署：

```bash
npm run build
npx wrangler deploy
```

`SITE_URL` 用于生成 canonical、Open Graph、JSON-LD 和 sitemap 中的绝对地址。可在 `.env` 或构建环境中将 `SITE_URL` 设为你的实际访问域名，例如 `SITE_URL=https://your-domain.com`；未设置时会使用占位域名 `https://example.com`。

### 方式二：复制中文 Prompt 给 AI Agent 自动部署

可以把下面这段 Prompt 直接粘贴到 **Claude Code、Codex、Cursor、OpenCode、WorkBuddy、CodeBuddy、Trae、Qwen Code、Kimi、DeepSeek** 等可以执行终端命令的 AI Agent：

```text
你是 SailCay 模板安装助手。请直接帮我部署，不要让我阅读文档。

先确认我是否有 Cloudflare 账号：
1. 运行 `npx wrangler whoami`。
2. 如果我还没有登录，先问我："你已经有 Cloudflare 账号了吗？"
   - 如果我没有账号：请让我打开 https://dash.cloudflare.com/sign-up 用邮箱注册免费 Cloudflare 账号（Free plan，不需要信用卡），等我完成邮箱验证并回复"注册好了"之后再继续。在我说可以之前不要继续。
   - 如果我有账号：运行 `npx wrangler login`，浏览器打开授权页时提醒我点击 Allow；如果浏览器打不开，改用 `npx wrangler login --device` 并把链接和验证码告诉我。
3. 再次运行 `npx wrangler whoami`，确认登录成功后再继续。

然后执行：
git clone https://github.com/SailCay/sailcay.git
cd sailcay
npm install
npm run build
npx wrangler deploy

注意：这是 SailCay 轻量前台模板。部署完成后告诉我最终访问地址。
```

## 自定义

| 修改内容 | 文件位置 |
| --- | --- |
| 品牌、联系邮箱、WhatsApp、站点 URL、公告 | `store.config.ts` |
| 示例产品、分类、合集、FAQ、评价、博客、页面 | `src/data/demo-content.json` |
| 引流链接 / UTM 目标 | `src/config/official.ts` |
| 公共 UI 文案 | `src/i18n/en.ts` |
| 首页区块 | `src/pages/index.astro` |
| 颜色、间距 & tokens | `src/styles/global.css` |
| 图片 / Logo | `public/images/`、`public/logos/` |

示例数据中的人物、公司、评价和产品描述均为**虚构示例内容**，用于真实业务前请替换。

### 配置 WhatsApp 联系

在 `store.config.ts` 的 `brand.whatsapp` 填入带国家区号的号码（如 `+86 138 0000 0000`，空格、`+`、`-` 均可）或完整的 `https://wa.me/...` 链接，重新构建后生效；留空则隐藏所有 WhatsApp 入口。配置后会在联系页、页脚、首页 CTA 和询盘页展示 WhatsApp 链接，并在全站右下角显示浮动聊天按钮，无需后端或第三方服务。

## 项目结构

| 路径 | 说明 |
| --- | --- |
| `src/pages/` | 页面路由（首页、产品目录、询盘、博客、FAQ、隐私政策与服务条款等） |
| `src/layouts/` | 全局布局与页面 head |
| `src/modules/` | 可复用前台组件（图标、FAQ、买家评价等） |
| `src/lib/` | 目录、分类、博客、媒体、SEO 与询盘状态逻辑 |
| `src/data/demo-content.json` | 示例产品、分类、文章、FAQ 与页面内容 |
| `src/i18n/` | 界面文案（英文） |
| `src/styles/global.css` | 设计 tokens 与全局样式 |
| `src/config/` | 官网站外链接与公开链接配置 |
| `public/` | 图片、Logo、favicon 与静态资源 |
| `store.config.ts` | 品牌、站点 URL 与功能开关 |
| `wrangler.jsonc` | Cloudflare Workers 静态资源配置 |

## 参与贡献

欢迎通过 Issue 和 Pull Request 改进 SailCay：

1. Fork 本仓库并创建新分支。
2. 修改后运行 `npm run build`，确认构建通过。
3. 提交 Pull Request，并说明改动内容和验证结果。

本仓库专注于**轻量、纯前台**的静态模板，请勿提交后台、数据库、询盘持久化、邮件或 MCP 等完整版能力。如果这个项目对你有帮助，欢迎点一个 Star ⭐。

## 协议与署名

代码基于 [MIT License](./LICENSE) 发布。示例照片来自 Pexels（见 [CREDITS.md](./CREDITS.md)）；SailCay 名称、Logo 和品牌素材归 SailCay 所有。

## 升级 SailCay Pro

> [!TIP]
> **本仓库只是轻量纯前台版。** 需要后台管理、询盘持久化、邮箱通知、MCP、多主题切换或更多前台样式？请升级 **SailCay Pro** 获取完整能力与商业授权。

[![Upgrade to SailCay Pro](https://img.shields.io/badge/Upgrade_to-SailCay_Pro-127de2?style=for-the-badge)](https://sailcay.com/zh/pricing)

| 能力 | 开源版 | SailCay Pro |
| --- | :---: | :---: |
| 静态前台模板与产品目录 | ✅ | ✅ |
| RFQ 询盘清单 | 客户端 `localStorage` | 持久化存储 + 后台收件箱 |
| 邮箱通知 | — | ✅ |
| MCP / AI Agent 集成 | — | ✅ |
| 多主题与更多前台样式 | — | ✅ |
| 商业授权与部署支持 | — | ✅ |

- 定价与升级：[https://sailcay.com/zh/pricing](https://sailcay.com/zh/pricing)
- 官方网站：[https://sailcay.com](https://sailcay.com)
- 联系邮箱：[contact@sailcay.com](mailto:contact@sailcay.com)
