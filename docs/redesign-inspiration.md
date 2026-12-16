# Clara website — redesign inspiration (Envato Elements, 2026-12-09)

Inspiration only. Nothing here is licensed or downloaded; we borrow patterns, not assets or layouts wholesale.
All visuals must stay on Clara's own tokens (`docs/ui-style-guide.md`, `app/theme.css`): Roboto, lavender brand ramp (core `#7373C5`), metallic surfaces, lavender gradients.

## References worth opening

| Template | Why it's relevant | Link |
|---|---|---|
| Customer Support AI SaaS Landing Page (Pitchlook) | Closest category match: support AI, product UI in hero | https://elements.envato.com/customer-support-ai-saas-landing-page-template-YAAMYJ3 |
| AI Customer Service Tool Landing Page UI (pylos) | Purple/indigo palette close to ours; logo strip right under hero; testimonial grid with faces | https://elements.envato.com/ai-customer-service-tool-landing-page-ui-45F9V52 |
| Conversational AI Platform – Nokat AI (PickolabStudio) | Real product screen as the hero visual instead of an abstract illustration | https://elements.envato.com/conversational-ai-platform-nokat-ai-KDBY9VL |
| AI Call Agent Mobile App (DraStudio90) | Call-screen UI patterns: live waveform, call state, transcript | https://elements.envato.com/ai-call-agent-mobile-app-M8RSQ7S |
| Centra – Call Center Dashboard (mockulab) | Metric tiles / call-analytics visuals for a "results" section | https://elements.envato.com/centra-call-center-dashboard-figma-4ZBDRJP |
| AI SaaS Platform Landing Page (Stylinstd) | General section rhythm and pacing | https://elements.envato.com/ai-saas-platform-landing-page-WSBKGTB |
| NexusAI – AI SaaS Landing Page (jannat_themes) | Feature-section interaction patterns | https://elements.envato.com/nexusai-ai-saas-landing-page-html-template-UHNEVHD |

## Patterns that recur — and what they mean for Clara

1. **The product is the hero.** Every strong reference shows a real product surface next to the headline, not abstract art. → Clara hero: a live call card (caller, waveform, streaming transcript, "intent detected / action taken" chips) the visitor can **play**.
2. **Proof right under the fold.** A logo strip + 3 hard numbers directly below the hero. → Add a proof band (logos, resolution rate, avg. handle time, languages). Use clearly-marked placeholders until real numbers are supplied — never invent metrics.
3. **Outcomes as dashboards.** Metric tiles and mini charts make "AI CX" concrete. → Turn the product section into an interactive "what happens after the call" panel (summary, CRM update, escalation).
4. **Testimonials with faces and roles**, in a grid, not a single carousel. → Placeholder structure only until real quotes exist.
5. **One repeated CTA** ("Book a demo" / "Hear Clara") on every section end, plus a closing CTA band before the FAQ.

## Interaction + substance to add (Stitch brief)

- **Hero:** play a sample call → waveform animates, transcript types in sync, intent/action chips appear.
- **Solutions tabs:** each tab swaps a mini live-call scenario (banking, healthcare, collections…) rather than static text.
- **How we work:** scroll-driven step timeline (discover → design → pilot → scale) with what the customer gets at each step.
- **Use cases:** "before Clara → after Clara" cards with one metric each; hover/expand for detail.
- **Results / ROI:** small calculator (monthly calls × handle time → hours saved). Formula visible, no fake claims.
- **Respect `prefers-reduced-motion`**; every animation must have a static fallback.
