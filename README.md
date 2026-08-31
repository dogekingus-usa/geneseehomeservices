# Genesee Home Services

Four trades. One reliable crew. — Lawn Care • Fencing • Power Washing • Remodels
Rochester, NY — https://geneseehomeservices.com

## Stack

- **Astro** (SSG, pre-rendered static output) — astro-specialist (Astra)
- **Tailwind CSS** (design tokens from BRAND-IDENTITY.md) — tailwind-specialist (Tali)
- **TypeScript** islands (quote form, image slider, mobile nav) — typescript-developer (Ty)
- **GitHub Actions → GitHub Pages** (zero-token CI/CD) — build-toolchain-specialist (Bolt)
- Integration/merge owner: web-integrator (Ira)

## Deploy

Push to `main` → GitHub Actions builds (`npm run build` → `dist/`) → deploys to GitHub Pages.
Custom domain via `CNAME` (repo file = single source of truth). Cloudflare DNS is grey-cloud A records only — no CF API tokens (DEPLOYMENT-STANDARD v1.0).

## Dev

```bash
npm ci
npm run dev
npm run build
```

## Gate

Deploy is gated: QA cert ≥ 9.0 (web-qa-tester) → website-architect (Willa) authorization → deploy by CWOC (Wren).
See shared/HARD-RULE-WEBSITE-GATEKEEP.md.
