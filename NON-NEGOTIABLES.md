# Pecuvate Main Site — Non-Negotiables

Read before any work in this repo. Also follow `../NON-NEGOTIABLES.md`.

## Rules

- **This repository is public** (`PecuvateOrg/pecuvate-main-site`). Never create `DEVLOG.md` or `memory.md` here: both are gitignored, so a copy is silently never committed. Write session entries to `../workspace-docs/pecuvate-main-site/` in the private Pecuvate hub.
- Never put live identifiers, unremediated security findings or commercial state in a tracked file. Before adding anything sensitive, read `../CONTEXT.md` and `~/projects/_config/guides/public-repo-collaboration.md`.
- One `<h1>` per page; semantic HTML throughout
- No bright gradients, bounce effects, glassmorphism, or agency aesthetics
- Tone: clear, confident, architectural — explains a system, not a service
- Never: "We help you grow", "Book a call", bullet lists of services

## Naming Conventions

- Components: PascalCase (`HeroSection.astro`)
- Pages: Astro file-based routing in `src/src/pages/`
- Styles: CSS custom properties for all design tokens — no magic numbers
- Design: `design-system/MASTER.md` (this site) on top of the Pecuvate brand kit; never restate brand values in this repo
