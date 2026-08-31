# Genesee Home Services — Astro Build (Astra lane)

**Site:** geneseehomeservices.com — Rochester NY home services (4 trades: Lawn • Fence • Wash • Remodel)
**Stack:** Astro 4.16 SSG + Tailwind v4 (`@tailwindcss/vite`, no tailwind.config.mjs — Commander pin #312)
**Build owner:** Ira (web-integrator) — this tree is the canonical component library + homepage; Bolt wires the repo/CI (D+2).
**Plan:** `workspace-website-architect/site-plans/geneseehomeservices-architecture-plan.md` v1.1
**Skeleton source:** `workspace-chief-website-overhaul-commander/promo/home-services/index.html` (8 sections)

## Layout / components

```
src/
  config/site.ts          ← SINGLE NAP source (86 Myrtle St, Rochester NY 14606) + services/pricing/reviews/faq/nav
  layouts/BaseLayout.astro ← SEO head (title/desc/canonical/OG), skip link, Header + Footer + CallBar, JSON-LD slot
  components/
    Btn.astro             ← variants: amber (CTA) / dark / ghost / call — min 48px targets
    Icon.astro            ← inline SVG set (phone/check/lawn/fence/wash/remodel/pin/clock/menu)
    SectionHead.astro     ← eyebrow + h1|h2 + sub (dark/light variants)
    JsonLd.astro          ← structured-data render slot (Soren's templates D+2)
    Header.astro          ← sticky, G-mark SVG + PNG legacy fallback, wordmark in HTML, call CTA, mobile drawer
    Footer.astro          ← NAP block + services/company/areas/contact columns + license line
    CallBar.astro         ← sticky mobile [Call Now][Free Quote]
    sections/             ← the 8 skeleton sections: Hero, SpecialsStrip, ServicesSection, WorkSection
                             (before/after slider), ContactSection (map), PricingSection, ReviewsSection,
                             ReferralStrip, FaqSection, QuoteSection (form)
  pages/
    index.astro           ← homepage composing all sections + HomeAndConstructionBusiness JSON-LD
    404.astro             ← custom 404
public/
  genesee-g-mark.svg/.png ← canonical brand trio (River Curve G, #1B5E3F)
  favicon.svg, manifest.json
```

## Conventions & lane handoffs

- **Tokens:** `src/styles/tokens.css` is **PROVISIONAL** (Astra D0) — mirrors skeleton `:root` + BRAND-IDENTITY.md.
  Tali (tailwind-specialist) lands the canonical tokens D+2; alias names in §3 are the stable component contract
  (`brand`, `accent`, `surface`, `elevated`, `ink`, `line`, …). Components use ONLY aliases — zero hardcoded hex.
- **TypeScript (Ty, D+3):** quote-form validation, before/after slider, mobile nav drawer. Markup ships with
  `data-quote-form`, `data-ba-slider`, and the header drawer IDs (`site-nav-toggle`/`site-nav-panel`) as hooks.
  NO inline JS in this tree.
- **Copy (Whitney, D+2):** all body copy is skeleton-ported into `site.ts` data structures — page assembly for the
  other 17 URLs just maps data → sections.
- **JSON-LD (Soren, D+2):** homepage ships `HomeAndConstructionBusiness` **without** `aggregateRating` — the
  skeleton's 5.0/25 rating was fabricated; plan §6/§13 guardrail = real reviews only. Soren's templates replace.
- **Quote form (Cove, D+2):** skeleton field set (name/phone/service/message) ported; Cove's full spec (email,
  property type, town, contact time) drops into `QuoteSection.astro` + `site.ts`.
- **Placeholders:** phone (555) 555-0199 / email YOUR@EMAIL.COM / license [Add License #] — allowed in build per
  BUILD-GO 2026-08-31; deploy gate holds until real values (plan §12). Search `555-0199`/`YOUR@EMAIL` before deploy.

## Build

```bash
npm install
npm run build   # → dist/ (static; verified green, 2 pages)
npm run dev     # local dev
```

Verified 2026-08-31 (D0): build green; title 59 ≤60; meta desc 146 ≤155; exactly 1 H1; 8 sections in order;
G-mark SVG+PNG in header; favicon; canonical + OG; tel links ×8; UTF-8 no BOM; 0 inline JS.
