# Future Tools — AI Tools Directory

A clone of [futuretools.io](https://futuretools.io) — a curated directory of
**4,000+ AI tools** across **29 categories**. Search, filter by pricing,
browse by category, and discover what's worth your time.

Built with [Next.js 16](https://nextjs.org) (App Router) and
[Tailwind CSS v4](https://tailwindcss.com).

## What's inside

- **Home** — full tool directory with search, pricing filters, category
  selector, sorting (newest / oldest / popular / A–Z), and paginated load-more.
- **/tools/[slug]** — tool detail pages with logo, description, pricing,
  upvotes, categories, and "Explore similar tools" recommendations.
- **/category/[slug]** — every one of the 29 categories has its own page.
- **/newly-added** — the freshest tools, sorted by publish date.
- **/news**, **/videos**, **/glossary**, **/faq**, **/newsletter**,
  **/submit-a-tool** — content pages for the full experience.
- **Dark + light theme** toggle, persisted in `localStorage`.

## Data

Tool metadata lives in [`data/tools.json`](./data/tools.json) — 4,300+ tools
with names, short descriptions, pricing tiers, categories, upvotes,
publish dates, and logo URLs. The 29 canonical categories are also
exported from there.

## Getting started

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
npm run start  # serve the production build
npm run lint   # ESLint
```

## Project layout

```
app/
  layout.tsx              # Root layout (header, footer, theme)
  page.tsx                # Home — AI Tools Database
  tools/[slug]/page.tsx   # Tool detail
  category/[slug]/page.tsx# Category page
  faq, news, videos, ... # Content pages
components/
  header.tsx              # Top nav (logo, links, theme toggle, subscribe)
  footer.tsx              # Site / Social / Legal columns
  tool-card.tsx           # Card used on the grid
  tools-explorer.tsx      # Client component: search, filter, sort, paginate
  pricing-badge.tsx, newsletter-callout.tsx, theme-toggle.tsx, logo.tsx
lib/
  tools.ts                # Typed helpers over data/tools.json
data/
  tools.json              # Tool dataset + categories map
```

## Notes

- All tool logos are remote (Supabase storage) and configured via
  `next.config.ts → images.remotePatterns`.
- The search, pricing filter, category filter, and pagination state all
  live in `components/tools-explorer.tsx` (client component).
- This is a design + UX clone — not affiliated with futuretools.io.
