# Homepage "why us", What we've built page, About reset (proposal, 2026-12-02)

Status: proposal for owner review. Nothing below is built yet except the line-animation component.

## What the owner said

- The "Rethinking what we do" piece reads like a blog post, not an About page. It is a guide to what we build for, so it belongs on a **What we've built** page, with a way to **request a demo**.
- The line-animation style (simple, grey line work with an orange accent) is liked: use it on the What we've built page and for blog diagrams.
- The homepage must show **why someone should choose us**, simply.

## Research (short)

B2B homepage guidance agrees on four points:
1. Run the page as an argument: problem → solution → proof → action.
2. Differentiation is carried by the hero, not a "Why us" block at the bottom.
3. Put proof next to the claim it supports, not in a separate testimonials block.
4. Repeat one clear next step (top, middle, bottom).

## Proposed homepage

Hero stays ("Solutions Built to Endure" + subtitle, per CNS 2026-12-02). Then:

| # | Section | Content |
|---|---|---|
| 1 | Hero | Unchanged; one button: "See what we've built" |
| 2 | Why Pecuvate | 4 reasons, one line each, each with a small line animation (same style) |
| 3 | Proof strip | 3 live systems as problem → what we built → what it does now, each linking to What we've built |
| 4 | Contact | "Tell us how your work runs today" → contact form |

Draft reasons (owner to approve wording):
- **Built around how you work.** We start from your process, not from a product's limits.
- **You own the control.** You decide what each tool and AI agent can see and do, and change it as roles change.
- **Lower running costs.** We build on infrastructure like Google Workspace and AWS instead of stacking subscriptions.
- **Changes in days, not quarters.** Because we built it, we can adjust it when your needs change.

## Proposed What we've built page (`/built/`)

- Intro line + the three stories from the About draft (inbox, AI agents over MCP, AWS), each with its animation.
- Each story ends with **"Request a demo"**, opening the contact form with the topic pre-filled (e.g. `/contact?topic=demo-inbox`).
- Later: add the other live systems (bookings and membership, waivers, freelancer workflow, donations, AI customer support) in the same layout. Empowr CIC is not named (CNS rule).
- Nav: About · What we've built · Blog.

## About page

Revert to hero, mission, philosophy, vision. Keep the new hero line ("Technology keeps changing what is possible…") unless the owner prefers the earlier one.

## Blog animations

Reuse the same SVG classes as a small shared stylesheet, so blog posts can embed animated diagrams. This replaces the open task for static SVG diagrams on the four posts that have none.

## Open for owner

1. Page name and URL: "What we've built" at `/built/`?
2. The four reasons: approve or rewrite.
3. Demo request: contact form with a pre-filled topic (no new system), OK?

## "See it in action" tool pages (plan, 2026-12-03)

- Each homepage "See what we've built" card gets a quiet text link, "See it in action →", to its own tool page. Start with the inbox; add the others as their pages exist.
- Pages: `/built/inbox/`, later `/built/members/` and `/built/freelancers/`; `/built/` lists them.
- Inbox page: problem → what we built → in action → how AI helps (staff check and send) → "If your team…" → "Request a demo" (`/contact/?topic=demo-inbox`).
- Naming (owner, 2026-12-03): the homepage Members card names Empowr CIC; tool pages do not name it.
- Open for owner: what "in action" shows (screenshots with demo data, a screen recording, or line-art diagrams); confirm `/built/` URLs and a "What we've built" nav link.
