# PALs overview copy and layout plan

Draft for implementation · 2026-12-01

## Goal

Help visitors understand what a PAL does, find the product that fits their task and see what they can use today. Update the overview and reconcile conflicting claims on the product pages.

## Page order and proposed copy

### Hero

**Give the AI app you already use a real job to do.**

PALs connect to compatible AI apps and give them tools for specific tasks, from checking bank transactions to sending a PDF for signature. Ask in your own words, review the result and confirm before the PAL sends or files anything.

Link **Explore the PALs** to the cards immediately below.

### Product cards

Use two equal columns on desktop and stack the cards on mobile. Show availability on both cards. Add the verified deployment model, app requirements and a short data-handling line to each card.

**Finance PAL** · In development

Check bank transactions against your balance and prepare draft year-end accounts and corporation tax figures. The Finance Kit is available now for preparing drafts.

Example request — “Check this bank statement against my books and flag anything that doesn’t match.”

Links — **Explore Finance PAL** and **Try the Finance Kit for draft accounts**.

**PecuSign** · In development

Start with a finished PDF and a list of signers. Review who’ll receive it before sending. PecuSign collects the signatures and returns a sealed PDF with a record of the signing.

Example request — “Prepare this PDF for signature and show me who’ll receive it before sending.”

Link — **Explore PecuSign**.

### How it works

Connect a PAL to a compatible AI app and ask it to do a task. The PAL runs the checks built for that task. You review the result and confirm before anything is sent or filed.

Fold the explanation of why PALs exist into this section. Keep the Finance detail page’s distinction between software and an accountancy service.

### Where your data goes

Explain where processing happens, what reaches the AI app or Pecuvate, and when files are deleted. Keep the full terms on each product page.

### Feedback

**What would you like your AI app to do?**  
**Suggest a PAL** links to the contact page.

## Implementation and publication checks

1. Update the PALs overview in src/src/pages/pals/index.astro and the shared catalogue in src/src/lib/pals.ts. Use the site’s design tokens and reuse the Finance Kit link from the catalogue.
2. Check the current launch model for each PAL. Verify supported apps and devices before naming them, and use “compatible AI apps” in the overview.
3. Confirm Finance filing status. The available Finance Kit prepares drafts. Label any planned filing capability as such, including on the detail page and in metadata.
4. Verify PecuSign retention and paid storage terms. The overview’s no-copy claim conflicts with the detail page’s stated 30-day deletion window. Publish the verified rule consistently, and check that approval wording matches each workflow.
5. Build and review the overview and detail pages at desktop and mobile widths. Check reading order, keyboard focus, links and availability labels. Test the supported connector and approval flows before publishing those claims.

The reviewed preview returned HTTP 200 for the overview, both product pages and contact. The review covered HTML, source and copy. Browser layout and connector flows remain to be tested.
