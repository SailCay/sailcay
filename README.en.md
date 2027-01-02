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

**English | [中文](./README.md)**

**Lightweight, frontend-only B2B website template** built with Astro and Tailwind CSS. Fork it, replace the demo content, and deploy a fast static catalog + RFQ landing site anywhere.

**Live Demo**: [https://demo.sailcay.com/](https://demo.sailcay.com/) — the full SailCay Pro demo. The open-source edition has no separate hosted instance; run `npm run dev` to view it locally.

## Table of contents

- [Template screenshots](#template-screenshots)
- [What is included](#what-is-included)
- [Quick start](#quick-start)
- [Deploy to Cloudflare](#deploy-to-cloudflare)
- [Customize](#customize)
- [Project structure](#project-structure)
- [Contributing](#contributing)
- [Credit & license](#credit--license)
- [Upgrade to SailCay Pro](#upgrade-to-sailcay-pro)

## Template screenshots

![SailCay homepage](docs/screenshots/home-hardware.webp)

| Product catalog | Product detail |
| --- | --- |
| ![Product catalog](docs/screenshots/catalog-hardware.webp) | ![Product detail](docs/screenshots/product-hardware.webp) |

![RFQ inquiry list](docs/screenshots/inquiry-hardware.webp)

> Screenshots show the SailCay template pages with sample data; this repository ships the same base storefront style.

## What is included

- High-contrast hardware catalog responsive base template (charcoal + safety yellow, square utility components + design tokens)
- Home page: hero, product previews, factory photos, categories, buyer feedback (sample data), blog
- B2B catalog: all products, product detail pages, categories and collections
- Client-side RFQ inquiry list (`localStorage`) and static contact/inquiry demo forms
- Blog, FAQ, company content pages (`/page/about`, `/page/oem-odm`, `/page/quality`), privacy & terms
- SEO: canonical URLs, Open Graph, JSON-LD (Organization / Product / Breadcrumb), sitemap, robots.txt
- 100% static output — no server runtime or database required
- Frontend stack aligned with SailCay Pro: Astro 7 + Tailwind CSS v4 + strict TypeScript, self-hosted fonts (no external Google Fonts requests), Cloudflare static-assets Worker deployment

## Quick start

Requirements: Node.js >= 22.12.0 and npm.

```bash
npm install
npm run dev       # http://localhost:8100
npm run build     # static output in dist/
npm run preview
```

Optional environment variables: see [.env.example](./.env.example).

## Deploy to Cloudflare

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/SailCay/sailcay)

This repository is ready for the Cloudflare **Deploy to Cloudflare** button:

1. Click the button above
2. Authorize GitHub and Cloudflare
3. Cloudflare clones the repo to your account and provisions a Worker with static assets
4. Build command: `npm run build`
5. Deploy command: `npx wrangler deploy`

No D1, R2, KV or secrets are required. You can also deploy manually:

```bash
npm run build
npx wrangler deploy
```

`SITE_URL` is used for absolute URLs in canonical tags, Open Graph, JSON-LD and sitemap.xml. Set `SITE_URL` to your own origin in `.env` or the build environment, e.g. `SITE_URL=https://your-domain.com`. It falls back to the placeholder `https://example.com` when unset.

## Deploy with an AI prompt (no docs reading needed)

Copy this prompt into Claude Code / Codex / Cursor / OpenCode, or let the AI assistant run it:

```text
You are the SailCay installation assistant. Deploy this template for me directly.

First check my Cloudflare account:
1. Run `npx wrangler whoami`.
2. If I am not logged in, ask me whether I already have a Cloudflare account.
   - If NO: ask me to create a free account at https://dash.cloudflare.com/sign-up (email verification only, no credit card). Wait until I confirm I signed up before continuing.
   - If YES: run `npx wrangler login` and remind me to click Allow in the browser. If the browser cannot open, use `npx wrangler login --device`.
3. Run `npx wrangler whoami` again before continuing.

Then run:
  git clone https://github.com/SailCay/sailcay.git
  cd sailcay
  npm install
  npm run build
  npx wrangler deploy

This is the SailCay lightweight storefront template. Tell me the final deployed URL.
```

## Customize

| What | Where |
| --- | --- |
| Brand, contact email, WhatsApp, site URL, announcement | `store.config.ts` |
| Demo products, categories, collections, FAQs, testimonials, blog, pages | `src/data/demo-content.json` |
| Lead-gen links / UTM destination | `src/config/official.ts` |
| Shared UI copy | `src/i18n/en.ts` |
| Home page sections | `src/pages/index.astro` |
| Colors, spacing & tokens | `src/styles/global.css` |
| Images / logos | `public/images/`, `public/logos/` |

All people, companies, testimonials and product claims in the demo data are **fictional sample content** — replace them before using this project for a real business.

### Configure WhatsApp contact

Set `brand.whatsapp` in `store.config.ts` to a phone number with country code (e.g. `+86 138 0000 0000`; spaces, `+` and `-` are accepted) or a full `https://wa.me/...` link, then rebuild. Leave it empty to hide every WhatsApp entry point. When configured, WhatsApp links appear on the contact page, footer, home CTA and inquiry page, plus a floating chat button site-wide — no backend or third-party service required.

## Project structure

| Path | Description |
| --- | --- |
| `src/pages/` | Page routes (home, catalog, inquiry, blog, FAQ, privacy & terms, etc.) |
| `src/layouts/` | Global layout and page head |
| `src/modules/` | Reusable storefront components (icons, FAQ, testimonials, etc.) |
| `src/lib/` | Catalog, category, blog, media, SEO and inquiry state logic |
| `src/data/demo-content.json` | Sample products, categories, posts, FAQs and page content |
| `src/i18n/` | UI copy (English) |
| `src/styles/global.css` | Design tokens and global styles |
| `src/config/` | Official outbound links and public link config |
| `public/` | Images, logos, favicons and static assets |
| `store.config.ts` | Brand, site URL and feature flags |
| `wrangler.jsonc` | Cloudflare Workers static asset config |

## Contributing

Issues and pull requests are welcome:

1. Fork this repository and create a new branch.
2. Run `npm run build` to make sure the build passes.
3. Open a pull request describing what changed and how you verified it.

This repository stays **lightweight and frontend-only** — please do not submit backend, database, inquiry persistence, email or MCP features (those belong to SailCay Pro). If you find this project useful, a Star is appreciated ⭐.

## Credit & license

Code released under the [MIT License](./LICENSE). Demo photos are from Pexels (see [CREDITS.md](./CREDITS.md)); SailCay names, logos and brand assets remain the property of SailCay.

## Upgrade to SailCay Pro

> [!TIP]
> **This repository is the lightweight, frontend-only edition.** Need backend admin, inquiry persistence, email notifications, MCP, multi-theme support or extra frontend styles? Upgrade to **SailCay Pro** for the full feature set and commercial licensing.

[![Upgrade to SailCay Pro](https://img.shields.io/badge/Upgrade_to-SailCay_Pro-127de2?style=for-the-badge)](https://sailcay.com/pricing)

| Capability | Open source | SailCay Pro |
| --- | :---: | :---: |
| Static storefront templates & product catalog | ✅ | ✅ |
| RFQ inquiry list | Client-side `localStorage` | Persistent storage + admin inbox |
| Email notifications | — | ✅ |
| MCP / AI agent integration | — | ✅ |
| Multi-theme & extra frontend styles | — | ✅ |
| Commercial licensing & deployment support | — | ✅ |

- Pricing & upgrade: [https://sailcay.com/pricing](https://sailcay.com/pricing)
- Official site: [https://sailcay.com](https://sailcay.com)
- Contact: [contact@sailcay.com](mailto:contact@sailcay.com)
