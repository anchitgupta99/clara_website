# Clara rebrand brief for the captured sections

The homepage on this branch (`app/(redesign)/page.tsx`) renders 18 sections captured from a subscription-app
platform's site (`components/sections/<folder>/`). Layout, spacing, motion and interaction stay. **Everything that
says what the product is changes to Clara**: words, links, logos, product mockups, people and numbers.

A global pass has already been done: purple colours were mapped onto Clara's lavender ramp, Inter/Manrope were
replaced by Roboto (loaded in `app/(redesign)/layout.tsx`), and each section's CSS is wrapped in
`@scope (.<folder>-root)`. Keep those wrappers, the `@scope` block and the prefixed `@keyframes` names intact.

## Who Clara is

- **Clara** (Clara Voice) by **Claritel.ai**: an agentic AI voice agent, positioned as "your reliable AICXO". It runs
  inbound and outbound customer calls, takes actions during the call (bookings, CRM and database updates, follow-ups,
  webhooks, function calls), and hands off to a human with context when needed.
- Audience: enterprises in India and beyond, especially BFSI (banks, NBFCs, insurance), automobile, edtech, contact centres.
- Products: Inbound Voice AI · Outbound Voice Agent · Auto-Quality Management System (Claralens) · Conversational IVR ·
  Workflow Automation · Smart Integration. Wider suite: AI voice agent, IVR, cloud telephony, predictive calling,
  WhatsApp bot, Claralens quality management.
- Capabilities: ops efficiency (scale operations, not headcount) · multi-level orchestration (data retrieval, webhooks,
  function calls, conversation guardrails) · omnichannel (voice + messaging, context retained) · action-based voice AI ·
  global reach & 24/7 · inbound + outbound engagement · human hand-off with priority-based escalation and agent assist.
- Use cases: AI Customer Support · AI Sales Agent · AI Voice Agent · AI Reminder Agent · AI Appointment Agent ·
  AI Fintech Agent · AI Automation Agent · AI Collection Agent · AI Contact Center. Workflows: lead qualification,
  outbound call scheduling, service request checks, appointment booking, loan collection & EMI reminders,
  insurance renewals, edtech admissions, after-sales support.
- Compliance facts that can be stated: calling from Indian 1400, 1600 and 1601 series numbers; helps align with TRAI
  requirements; supports RBI-aligned collection practice (permitted calling hours, identity verification, no harassment,
  dispute escalation, Promise-to-Pay capture, secure payment links, call documentation, every call scored against checkpoints).
- How we work (4 steps): 1 workflow audit & opportunity identification · 2 build the system (prompt engineering,
  actions, workflows, APIs) · 3 testing and deployment · 4 continuously improve and scale.
- Voice: plain, confident, outcome-led. Sample lines from the current site:
  "Your team is capable. Your workload is relentless." · "Scale your operations, not your headcount" ·
  "Pass the conversation. Not the customer's burden" · "Every call has a next step." ·
  "Move your enterprise operations ahead with Clara" · "Let your business work smart with 99% uptime while slashing hard work."
- CTAs: primary **"Get a free demo"** → `#contact`; secondary **"Talk to Clara"** → `#contact`.
  Contact email: `hello@claritel.ai`.

## Hard rules

1. **Never invent facts.** No made-up metrics, revenue, customer counts, ratings, customer names, testimonials,
   certifications (no SOC 2 / ISO / GDPR / HIPAA badges), named third-party integrations, or pricing. The only numbers
   you may state are those above (1400/1600/1601, 24/7, 99% uptime, 4 steps, product counts). Where a design needs a
   number or a quote and we have none, either restructure the element around a capability, or show a placeholder that
   is obviously a placeholder (e.g. `[Client name]`, `Client One`, `—%`) with a `{/* PLACEHOLDER: ... */}` comment.
2. **No other company's brand.** Remove the source site's name, logo, product names (RevenueOS, Paywall Builder,
   Apple Ads, SDK names, etc.), links to its domain, its customers' logos/photos/names, and third-party brand logos
   (Firebase, Meta, Slack, App Store, Google Play, …). Grep your folder for the source brand (case-insensitive
   `adapty`) and its domain before finishing: zero hits.
3. **Images.** Remote images from `assets.21st.dev` that depict the old product UI, phones with paywalls, people,
   app/customer logos or third-party brands must go. Replace them with HTML/CSS mockups of Clara (live-call card with
   waveform, streaming transcript, intent/action chips, CRM record update, call score card, campaign list, booking
   confirmation, escalation card) or with Material Symbols icons. Purely decorative textures (noise, glows, abstract
   gradients) may stay. Clara assets you can use: `/logos/on_light.svg`, `/logos/on_dark.svg`, `/logos/black.svg`,
   `/logos/white.svg` (wordmark, 203×60), `/icons/icon_original.svg`, `/icons/icon_light_bg.svg`,
   `/icons/icon_dark_bg.svg` (square mark), `/backgrounds/*.webp` (lavender mesh art: hero-mesh, card-mesh, cta-mesh,
   panel-mesh, usecase-1…9). Icons: `<span className="material-symbols-rounded">graphic_eq</span>` (font is loaded).
4. **Keep the design.** Same structure, class names, grid, spacing, animation and interaction logic. Adjust CSS only
   where new content needs it (text length, new mockup elements). Keep the code style of the file (it is minified
   JSX; readable additions are fine). Keep `"use client";` at the top.
5. **Links.** Every link goes to a real anchor on this page or `#contact`: `#solutions`, `#product`, `#how-we-work`,
   `#use-cases`, `#contact`, or `/ai-voice-agent` (existing product page). No links to other domains except
   `mailto:hello@claritel.ai`.
6. **Stay in your folders.** Edit only the section folders you were given (plus new files inside them).
7. **Check your work** before reporting: from `C:\Users\Anchit\Desktop\clara_website-adapty` run
   `curl -s -o /dev/null -w "%{http_code}" http://localhost:3003/` (expect 200; a 500 means a compile error, and
   `curl -s http://localhost:3003/ | head -c 3000` shows it), and `grep -ril adapty components/sections/<folder>` (expect nothing).

## Section map

Anchors: put `id` on the section's outer element as listed.

| # | Folder | Clara section | Notes |
|---|---|---|---|
| 01 | revenueos-for-subscription | **Hero + site header.** H1 e.g. "The agentic AI voice agent for high-stakes conversations" (animated word slot may cycle through call types: "support", "sales", "collections", "bookings"). Subcopy from "Meet Clara: Your reliable AICXO". CTAs Get a free demo / Talk to Clara. Badge pill: "New · Claralens call quality" style, link `#product`. Header: Clara logo, nav Solutions · Product · How we work · Use cases (+ menus listing Clara products / use cases), "Talk to Clara" + "Get a free demo" buttons, no login/sign-up, drop language selector. Demo panel tabs → Inbound Voice AI · Outbound Voice Agent · Workflow Automation · Call Quality (Claralens) · Conversational IVR; the left "Your agent" chat becomes Clara's live call transcript, the canvas becomes the matching Clara mockup per tab. "Built for humans and their agents" chip → "Built for your team and your customers". | biggest section |
| 02 | trusted-by-app-publishers | **Client logo strip.** "Trusted by teams at …" with placeholder wordmarks `Client One … Client Eight` (same as current site), `PLACEHOLDER` comment. | |
| 03 | built-for-every-team | `id="solutions"`. **For every team behind your customer conversations**: Customer support · Sales · Collections · Operations / CX leaders (4 cards; keep the artwork motion, re-label). | |
| 04 | the-sdk-and-backend-that | `id="product"`. **"The voice infrastructure that keeps up with every call"**: bento of Inbound Voice AI, Outbound Voice Agent, Conversational IVR, real-time call events/webhooks, Smart Integration, 1400/1600/1601 series calling. | |
| 05 | adapty-at-scale | **Clara at scale**: headline like "Every customer call, answered and acted on". Replace the revenue/user/API counters with honest stats: `24/7` availability · `99%` uptime · `1400/1600/1601` number series · `6` products in one suite (or similar from the facts list). Icon cloud → Clara mark + Material Symbols tiles. | |
| 06 | build-and-test-your-purchase | **"Design and refine conversation flows without code"**: prompting, guardrails, extractable variables, knowledge base (RAG), campaign settings; mockups become a call-flow builder, guardrail toggles, A/B of two greetings. | |
| 07 | pricing-call-to-action | **CTA band**: "Start with one use case. Scale from there." + Get a free demo / Talk to Clara. No pricing. | |
| 08 | see-revenue-in-real-time | **Claralens: "See every conversation. Score every call."** Tabs: Call summaries · Sentiment & intent · Compliance checkpoints · Agent performance. Replace the customer testimonial with a non-quote fact strip (e.g. "Every call scored against your checkpoints" + link `#product`). | |
| 09 | glam-ai-testimonial | **Statement reveal** (not a customer quote): "Your team is capable. Your workload is relentless. Clara takes the routine calls so your people can take the ones that matter." Caption: Clara mark · "Clara by Claritel.ai". | |
| 10 | user-acquisition | **Outbound engagement: "Turn every lead into a next step"**: lead qualification, follow-up scheduling, reminders (EMI, renewals, appointments), campaign management; mockup = outbound campaign → call → booked/Promise-to-Pay outcome. | |
| 11 | more-ways-to-grow | **"More ways to put Clara to work"**: cards for AI Reminder Agent, AI Appointment Agent, AI Collection Agent (+ one wide card AI Contact Center). | |
| 12 | agent-workspace | **"Clara takes action while the customer is still on the line"**: windows = live call transcript (the chat), CRM record / booking confirmation (the phone), call analytics, campaign window. The scripted exchanges become a Clara call where it verifies the caller, books an appointment, updates CRM, schedules follow-up. | |
| 13 | sdk-integration-setup | `id="how-we-work"`. **"We don't start with deployment, we understand your workflow"**: the 4 steps. Code snippets become illustrative config panels (workflow definition, guardrail rules, webhook payload) clearly generic, no real-looking API keys or endpoints. Tabs (agent/manual) → "With our team" / "Your workflow". | |
| 14 | reliability-and-compliance | **"Reliable on every call. Compliant by design."** 99% uptime headline number, 24/7, TRAI-aligned 1400/1600/1601 series, RBI-aligned collections guardrails, identity verification, human escalation. Popover → explains priority-based escalation. No certification badges. | |
| 15 | integrations | **Smart Integration: "Connect Clara to the systems you already run"**: tile wall of generic system types with Material Symbols (CRM, Database, Webhooks, REST APIs, WhatsApp, SMS, Cloud telephony, Calendar, Payment links, Ticketing, Email, Analytics). | |
| 16 | customer-stories | `id="use-cases"`. **"One platform, multiple AI agents for getting more work done"**: cards for the 9 use cases using `/backgrounds/usecase-N.webp`; the large featured card = AI Collection Agent or AI Customer Support with its description (no quote, no person). | |
| 17 | revenueos-closing-call-to | `id="contact"`. **"Move your enterprise operations ahead with Clara"** + "Let your business work smart with 99% uptime while slashing hard work." + Get a free demo (`mailto:hello@claritel.ai`) / Talk to Clara. | |
| 18 | footer | Clara footer: columns Product (AI Voice Agent → `/ai-voice-agent`, Inbound Voice AI, Outbound Voice Agent, Conversational IVR, Smart Integration, Claralens), Use cases (the 9), Company (About, Careers, Contact → `#contact`), Resources (FAQ, Blog, Privacy, Terms → `#` for unknown pages). Particle wordmark uses `/logos/black.svg` (or `white.svg` on dark) instead of the old wordmark image; remove the language menu; `© 2026 Claritel.ai`. | |
