# Pecuvate Main Site — Context

## What this project is

Static Astro site at `pecuvate.com`. Introduces Pecuvate and hosts its blog at `/blog/`.

For copy, positioning, and entity descriptions — read the KB before writing any site content:
`~/projects/Pecuvate/AGENTS.md` (routes to the Pecuvate CNS, `company/`) → the workspace's `CONTEXT.md`

## Page sections

Homepage, in order (`src/src/pages/index.astro`). Copy rules and section jobs: the KB's `operations/public-positioning.md`.

1. **Hero** — what Pecuvate does, stranger test
2. **What We Do** — the three modes as one method, never a service menu
3. **Method** — Identify → Architect → Build
4. **What We Built** — disclosed Empowr case studies
5. **Thinking** — latest three blog posts (`Insights.astro`)
6. **Connect** — email and LinkedIn
7. **Footer**

Blog: `/blog/` index, `/blog/<slug>/` posts, `/rss.xml`. Posts are Markdown in `src/src/content/blog/`.

## Structure (post src/ migration, 2026-06-23)

```
Pecuvate Main Site/
  CONTEXT.md            This file
  netlify.toml          base = "src", publish = "dist"
  design-system/        Design record (MASTER.md): this site's own design choices
  planning/             Feature specs and ADRs
  ops/                  Deployment runbooks
  src/                  MWP src root
    astro.config.mjs
    package.json
    tailwind.config.mjs
    tsconfig.json
    public/             Static assets
    src/                Astro source (components, layouts, pages, styles)
    dist/               Build output (gitignored)
```

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Astro (static output) |
| Styling | Tailwind CSS |
| Deployment | Netlify — `pecuvate.com` |
| Content | Astro content collection (`src/src/content/blog/`), RSS + sitemap |

## Current phase

Live at `pecuvate.com` (confirmed 2026-06-23). Phase 1 complete.

## Cross-Workspace Flows

- **Blog** — posts are Markdown in `src/src/content/blog/`, scoped to the Pecuvate Mission (see the KB's `operations/public-positioning.md`); drafts are managed in the Notion Content Library and land here when published. Medium is syndication only, with canonical links pointing back here
- **Preview** — review locally with `bash ops/lan-preview.sh` (port 3106); Netlify never builds previews (`ops/netlify-ignore.sh`)
- **Ecosystem links** — outbound links to Zenium Studios and Resorz project sites; keep URLs in a constants file, never hardcode inline

## File Placement Rules

- Pages → `src/src/pages/`
- Components → `src/src/components/`
- Layouts → `src/src/layouts/`
- Static assets → `src/public/`
- Config → `src/` (astro.config.mjs, tailwind.config.mjs, tsconfig.json, package.json)
- Build output → `src/dist/` (gitignored)
- Netlify config → `netlify.toml` (project root)
- Architectural decisions → `planning/decisions/`
- Design decisions → `design-system/MASTER.md` · public copy rules → Pecuvate CNS `company/operations/public-positioning.md`

## Architecture Decisions (Settled)

| Decision | Choice | Reason |
|----------|--------|--------|
| Framework | Astro | Content-focused static site; no application complexity |
| Role | Gateway, not a platform | Owner 2026-10-26: management platforms are built as separate Next.js apps; this site stays Astro and links out to them |
| Deployment | Netlify — `pecuvate.com` | Git-connected, no server to manage |
| Page type | Landing page + `/blog/` + `/pals/` + `/contact/` | Landing page for presence; blog for the founder's writing; PALs for product customers (one page per PAL plus help pages, generated from `src/src/lib/pals.ts`; `/kits/*` redirects) — scope in the CNS `operations/public-positioning.md` § PALs surface |
| Blog | Astro content collection (Markdown in repo), RSS + sitemap | Owned, indexable, no third-party dependency; replaced the Medium RSS plan 2026-09-30 |
| Design aesthetic | Systems-thinking, architectural | Mirrors Pecuvate's methodology |
| Styling | Tailwind CSS | Agreed post-initial decisions |

Design constraints are rules: read `NON-NEGOTIABLES.md`.
