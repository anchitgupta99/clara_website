# Homepage rebuild brief: Clara's own wording, redesign layout

The redesign homepage (`app/(redesign)/page.tsx`) is being rebuilt so that **the section flow and every word come from
Clara's existing homepage content**, presented with the captured section designs in `components/sections/<folder>/`.

**Source of truth for wording:** `app/(classic)/classic/page.tsx` (the data arrays `CLIENTS`, `PROBLEMS`,
`CAPABILITIES`, `PRODUCTS`, `STEPS`, `USE_CASES`, `FAQ` and the JSX headings) and `components/site/site-footer.tsx`.
Copy text **verbatim**: same sentences, same punctuation, same capitalisation. Do not shorten, paraphrase, merge or
"improve" it. Do not add new headlines, taglines, intro paragraphs, stats, or marketing lines that are not in the source.

Allowed small additions: UI labels inside interactive mockups/visuals (e.g. "Live call", "Inbound", a time stamp,
chip text taken from the capability's `chips`), step numbers (01, 02…), icons, aria-labels, and button labels that
already exist in the source ("Talk to Clara", "Get a free demo now", "Contact support").

## New section flow

| # | Content (source) | Component folder(s) | Anchor |
|---|---|---|---|
| 1 | Hero | `hero` | `#top` |
| 2 | Client logo slider | `client-logos` | — |
| 3 | Problem | `statement` (headline + intro) then `every-team` (6 problem cards) | `#problem` on statement |
| 4 | Solution: "Meet Clara: Your reliable AICXO" + 7 capabilities | `outbound-engagement` | `#solutions` |
| 5 | Product: 6 products | `voice-infrastructure` | `#product` |
| 6 | How we work: 4 steps | `how-we-work-steps` | `#how-we-work` |
| 7 | Use cases: 9 agents | `use-cases-showcase` | `#use-cases` |
| 8 | FAQ: 7 questions | new folder `faq` | `#faq` |
| 9 | Closing CTA | `closing-cta` | `#contact` |
| 10 | Footer | `footer` | — |

Sections not in this list (clara-at-scale, conversation-design, start-cta, claralens, ai-agents, clara-in-action,
reliability-and-compliance, integrations) are dropped from the page. Do not edit them; you may *read* them and copy
visual ideas or mockup markup from them into your own folder.

## Exact wording per section

### 1 · Hero
- H1: **Action-based Voice AI agents for high-stakes conversations**
- Paragraph: **Our voice AI for customer queries helps teams manage customer conversations at scale. The business voice
  agent understands requests, fetches information, and takes action across connected business systems. So, teams can
  focus more on productive tasks and manage complex workflows.**
- Primary button: **Talk to Clara** → `#contact`
- Small badge text: **Inbound & outbound, 24/7**
- Nav links (in the hero's header): Home `#top`, Solutions `#solutions`, Product `#product`, How we work
  `#how-we-work`, Use cases `#use-cases`, FAQ `#faq`; header button **Talk to Clara** → `#contact`.
- The existing interactive demo may stay, but its labels must use use-case names from `USE_CASES` and phrases from
  the source; no invented outcome numbers.

### 2 · Client logos
- Label: **Trusted by teams at**
- Logos: `CLIENTS` placeholders ("Client One" … "Client Eight") shown as wordmark placeholders, with a
  `PLACEHOLDER` comment.

### 3 · Problem
- H2: **Your team is capable.** / **Your workload is relentless.** (two lines)
- Intro: **Every customer interaction leads to more work. It brings in bookings, updates, follow-ups, and tasks that
  someone has to complete.** then emphasised: **Your team is expected to handle it all.**
- Six cards: `PROBLEMS` (icon, title, body), numbered 01–06.

### 4 · Solution
- Eyebrow: **The solution**
- H2: **Meet Clara: Your reliable AICXO**
- Intro: **Your agentic AI voice agent, Clara, enables business automation for customer experiences like calls and
  messaging, and for supporting outcomes.**
- Seven items: `CAPABILITIES` (eyebrow, title, icon, chips, body paragraphs — all paragraphs, verbatim).

### 5 · Product
- Eyebrow: **Product**
- H2: **Clara: The agentic AI for high-stakes conversations**
- Link: **Talk to Clara** → `#contact`
- Six cards: `PRODUCTS` (icon, title, body).

### 6 · How we work
- Eyebrow: **How we work**
- H2: **We don't start with deployment, we understand your workflow**
- Four steps: `STEPS` (title, body), numbered 01–04. Titles verbatim (e.g. "Build a state-of-the-art system",
  "Testing and deployment").

### 7 · Use cases
- Eyebrow: **Use cases**
- H2: **One platform, multiple AI agents for getting more work done**
- Intro: **Clara is deployed across different use cases, from sales, automation, and collection to appointment
  booking, real-time assistance, and AI recovery for BFSI.**
- Nine items: `USE_CASES` (name, icon, subhead — "BFSI" where subhead is missing —, body, bg image).

### 8 · FAQ
- Eyebrow: **Frequently asked questions**
- H2: **Frequently asked questions**
- Side text: **Clear answers about how Clara works on live calls, compliance and handoffs.**
- Aside card: **Still have questions?** + link **Talk to Clara** → `#contact`
- Seven Q&As: `FAQ` (q, a) verbatim, as an accessible accordion (button with `aria-expanded`, first item open).

### 9 · Closing CTA
- H2: **Move your enterprise operations ahead with Clara**
- Text: **Let your business work smart with 99% uptime while slashing hard work.**
- Button: **Get a free demo now** → `mailto:hello@claritel.ai`

### 10 · Footer
- Tagline: **Action-based Voice AI agents for high-stakes conversations.**
- Columns exactly as `FOOTER` in `site-footer.tsx` (Product / Company / Resources). Map `/#product` → `#product`,
  `/#faq` → `#faq`; keep `/ai-voice-agent` and `#` links.
- Bottom row: **© {year} Claritel.ai. All rights reserved.** and **Contact support** → `mailto:hello@claritel.ai`.

## Rules

1. **Wording is verbatim** from the sources above. Nothing invented: no metrics, quotes, customer names, certifications,
   third-party brand names or logos. Mockup visuals may show generic UI only (no fake numbers like "83%").
2. **Keep the design language** of your component: its layout, spacing, motion and interaction logic. Restructure
   markup as needed to fit the content (item counts change: e.g. 4 → 7 items, 5 → 6 cards). Add interactive
   touches where they fit (tabs, hover reveals, scroll-linked states), but the content order inside the section
   follows the source.
3. **Scoping conventions stay:** each `style.css` is wrapped in `@scope (.<folder>-root)`, root rules use `:scope`,
   `@keyframes` names are prefixed with the folder name. Keep `"use client";` at the top of each `App.jsx`.
   A new folder (`faq`) follows the same conventions: `components/sections/faq/App.jsx` + `style.css`.
4. **Colours and type:** Clara lavender ramp (`#F7F7FF #EEEEFF #DCDCF5 #C4C4EC #A9A9DE #8F8FD2 #7373C5 #5C5CA8
   #46468A #31316A #1B1B3C`), Roboto, Material Symbols Rounded via
   `<span className="material-symbols-rounded">icon_name</span>` (font already loaded).
5. **Images:** use only `/logos/*`, `/icons/*`, `/backgrounds/*.webp` (e.g. `usecase-1…9`, `card-mesh`, `cta-mesh`,
   `panel-mesh`, `hero-mesh`) and decorative textures already referenced in your folder. No new remote images.
6. **Stay in your folders.** Do not edit `app/(redesign)/page.tsx`, `sections.css`, layouts, or other sections; the
   lead assembles the page.
7. **Responsive:** must work at 1440px and 375px with no horizontal overflow.
8. **Check before finishing:** dev server runs at `http://localhost:3003` (do not start another). `curl -s -o /dev/null
   -w "%{http_code}" http://localhost:3003/` must be 200 after your edits. Grep your folder for any copy you wrote
   that is not in the sources.
