import Image from "next/image";
import { Icon } from "@/components/icon";
import { CapabilityRail, type Capability } from "@/components/site/capability-rail";
import { Faq, type FaqItem } from "@/components/site/faq";
import { ProblemShowcase, type Problem } from "@/components/site/problem-showcase";
import { ProductBento, type Product } from "@/components/site/product-bento";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { container, h2, insetContainer, insetGutter } from "@/components/site/ui";
import { OrbitHero } from "@/components/ui/orbit-hero";
import { ProcessStepper, type ProcessStep } from "@/components/ui/process-stepper";
import { ScrollGradientReveal } from "@/components/ui/scroll-gradient-reveal";

/* ---------------------------------------------------------------------------
   Content
   ------------------------------------------------------------------------- */

/*
 * PLACEHOLDER client logos. Put the real files in /public/clients and set
 * `logo` to their paths; until then each slot shows the name as a wordmark.
 */
const CLIENTS: { name: string; logo?: string }[] = [
  { name: "Client One" },
  { name: "Client Two" },
  { name: "Client Three" },
  { name: "Client Four" },
  { name: "Client Five" },
  { name: "Client Six" },
  { name: "Client Seven" },
  { name: "Client Eight" },
];

/* Shown as tabs in the showcase, which has one scene per problem in this order. */
const PROBLEMS: Problem[] = [
  {
    icon: "trending_up",
    title: "Call volumes keep surging; your team does not.",
    body: [
      "More customer inquiries mean more calls to attend, requests to manage, and pressure for the sales team to keep up.",
    ],
  },
  {
    icon: "repeat",
    title: "Repetitive calls consume productive hours.",
    body: [
      "Teams spend valuable time answering routine questions. So, their productivity is consumed by generic conversations instead of those that drive value.",
    ],
  },
  {
    icon: "hub",
    title: "Scattered workflows across business systems",
    body: [
      "Customer details lie across different tools and systems. Your team ends up switching between them, searching for information and putting it together before taking action.",
    ],
  },
  {
    icon: "phone_missed",
    title: "Follow-ups get delayed, high stakes conversations get missed",
    body: [
      "Amid routine conversations, outbound follow-up calls get forgotten or delayed. Even high stakes conversations can be missed.",
    ],
  },
  {
    icon: "schedule",
    title: "Customers call beyond business hours",
    body: [
      "Different time zones, after-hours inquiries, and 24/7 availability make it challenging for a team without increasing costs.",
    ],
  },
  {
    icon: "public",
    title: "Scaling operations means scaling workload",
    body: [
      "Especially with cross-border expansion, teams have to deal with global clients and need efficient international calling.",
    ],
  },
];

const CAPABILITIES: Capability[] = [
  {
    eyebrow: "Ops Efficiency",
    title: "Scale Your Operations, Not Your Headcount",
    art: "ops",
    body: [
      "Your customer interactions grow while your headcount isn’t surging. Clara enables repeatable customer interactions and routine tasks. Your operations team can manage more work while focusing on high-stakes conversations, thus driving outcomes.",
    ],
  },
  {
    eyebrow: "Multi-Level Orchestration",
    title: "Orchestrate Every Step, Let Work Move Forward",
    art: "orchestration",
    body: [
      "Clara connects conversation with multi-level workflows and the actions needed to move them forward. This includes data retrieval, webhook triggering, and function calls for post-customer experience.",
    ],
  },
  {
    eyebrow: "Omnichannel Support",
    title: "One Customer, Every Channel, One Connected Experience",
    art: "channels",
    body: [
      "Clara’s omnichannel capabilities bring customer interactions together in a unified system. This provides a connected experience while retaining the context of conversations.",
    ],
  },
  {
    eyebrow: "Action-based Voice AI",
    title: "Conversational Agents For Business That Get The Work Done",
    art: "action",
    body: [
      "Clara does more than respond to customer queries. It triggers actions within defined workflows to help manage bookings, customer updates, and follow-ups, and updates the CRM and database. Thus, conversations lead to meaningful results.",
    ],
  },
  {
    eyebrow: "Global Reach & 24/7 Availability",
    title: "Expand Your Business Beyond Borders, Let It Work Round-The-Clock",
    art: "globe",
    body: [
      "Customers don’t call during your fixed working hours, especially when you’re dealing with international clients. Clara’s 24/7 availability builds customer loyalty, signals reliability, and thus enhances your business’s credibility and reputation.",
    ],
  },
  {
    eyebrow: "Customer Engagement",
    title: "Every Lead and Follow-Up Counts, Keep The Opportunity Moving",
    art: "funnel",
    body: [
      "Each missed call and delayed follow-up could mean lost revenue. Clara supports inbound and outbound customer engagement. This helps your business respond to inquiries, follow up with prospects, and keep the customer journey moving.",
    ],
  },
  {
    eyebrow: "Human Hand-off",
    title: "Pass The Conversation. Not The Customer’s Burden",
    art: "handoff",
    body: [
      "Clara recognizes when a conversation needs priority-based escalation to a human agent. It transfers the call to the right team, and the agent assist provides the necessary context to the human agent to efficiently take the conversation forward.",
    ],
  },
];

const PRODUCTS: Product[] = [
  {
    icon: "call_received",
    title: "Inbound Voice AI",
    body: "Handle customer inquiries, service requests, and routine conversations without adding every call to your team's workload. Based on sentiment analysis or complexity of the intent, it handles priority-based escalation and brings in human intervention as needed.",
    art: "inbound",
    feature: true,
  },
  {
    icon: "call_made",
    title: "Outbound Voice Agent",
    body: "Reach out to customers across different channels, follow up on leads, share updates, and keep the customer journey active at every stage.",
    art: "outbound",
    wide: true,
  },
  {
    icon: "fact_check",
    title: "Auto-Quality Management System",
    body: "Monitor every conversation with human and AI agents, have the agent analyze sentiment, and provide insights for informed decision-making accordingly.",
    art: "quality",
    wide: true,
  },
  {
    icon: "dialpad",
    title: "Conversational IVR",
    body: "Go beyond traditional menu-based interactions and choose conversational voice experiences that understand what your caller needs and act accordingly.",
    art: "ivr",
  },
  {
    icon: "conversion_path",
    title: "Workflow Automation",
    body: "Connect your conversations with defined business systems, databases, and workflows to trigger bookings, updates, follow-ups, and related actions.",
    art: "workflow",
  },
  {
    icon: "extension",
    title: "Smart Integration",
    body: "Clara can be integrated into your existing business system to coordinate various actions, such as messaging, CRM updates, calling functions, and API interactions.",
    art: "integration",
    wide: true,
  },
];

/* "What that means for your team": one step per implementation phase, in the scroll
   stepper. `short` names a step on the track; `labels` caption the step's drawing. */
const STEPS: ProcessStep[] = [
  {
    title: "Workflow audit and identification of opportunities for improvement",
    short: "Workflow audit",
    description:
      "We work with your team to understand recurring calls and manual tasks and identify hidden operational gaps where Clara can make a difference. Further, we discuss and assess your current systems, requirements, and integration needs.",
    labels: ["Workflows", "Integrations", "Gaps"],
    highlights: [
      { title: "Rigorous stability research", detail: "Context, language, latency" },
      { title: "Stronger POC confidence", detail: "See it work, then commit" },
      { title: "100+ integrations", detail: "Deep read and write-back" },
      { title: "Human-like conversations", detail: "With high intelligence" },
    ],
  },
  {
    title: "Build a state-of-the-art system",
    short: "Build the system",
    description:
      "We set up Clara around your custom business needs using advanced prompt engineering, defined actions, workflows, and APIs. This creates a system that suits your operations and works with existing software.",
    labels: ["Prompts", "Actions & APIs", "Workflows"],
    highlights: [
      { title: "Prompt caching", detail: "Lower AI cost per call" },
      { title: "99% transcript accuracy", detail: "Improved STT models" },
      { title: "Human-like conversations", detail: "With high intelligence" },
      { title: "Ultra-low-latency LLMs", detail: "Anthropic + Gemma 4 31B" },
    ],
  },
  {
    title: "Testing and deployment",
    short: "Test & deploy",
    description:
      "We collaborate with your team to integrate Clara. After configuration and testing, we deploy it into your operations or as a standalone, so you can begin handling the specific use case.",
    labels: ["Configure", "Test", "Deploy"],
    highlights: [
      { title: "Quick live call", detail: "One-click test, no phone" },
      { title: "Multi-turn context", detail: "Remembers the whole call" },
      { title: "Seamless language switch", detail: "Changes mid-call" },
      { title: "Auto campaign scheduling", detail: "Campaigns run themselves" },
    ],
  },
  {
    title: "Continuously improve and scale",
    short: "Improve & scale",
    description:
      "We don’t stop at deployment. We monitor performance, use business success metrics to find opportunities for improvement, and fine-tune it over time. This helps expand Clara's use cases across different conversations and improve ROI.",
    labels: ["Performance", "Metrics", "ROI"],
    highlights: [
      { title: "LMS integrations", detail: "Learning systems linked" },
      { title: "Complete DIY mode", detail: "Your team edits anytime" },
      { title: "Analytics dashboard", detail: "Every metric in one view" },
      { title: "HA architecture", detail: "No single point of failure" },
    ],
  },
];

const USE_CASES: { name: string; icon: string; subhead?: string; body: string; /** Recoloured art in /public/backgrounds. */ bg: string }[] = [
  {
    name: "AI Customer Support",
    icon: "headset_mic",
    subhead: "Resolve more, work and repeat less",
    body: "Clara AI handles routine customer inquiries, answers questions, and manages service requests. This gives your team more time for productive tasks.",
    bg: "/backgrounds/usecase-1.webp",
  },
  {
    name: "AI Sales Agent",
    icon: "trending_up",
    subhead: "Turn conversations into potential opportunities",
    body: "Engage with prospects, qualify leads, respond to queries, and coordinate follow-ups. This helps your sales team keep opportunities moving.",
    bg: "/backgrounds/usecase-2.webp",
  },
  {
    name: "AI Voice Agent",
    icon: "graphic_eq",
    subhead: "Every call has a next step.",
    body: "Manage inbound and outbound calls with conversational AI. It understands customer requests and takes action within defined workflows.",
    bg: "/backgrounds/usecase-3.webp",
  },
  {
    name: "AI Reminder Agent",
    icon: "notifications_active",
    subhead: "Reminds every moment on time.",
    body: "Automate reminders for appointments, payments, renewals, and pending tasks. Clara ensures that follow-ups reach customers on time without being an operational burden for human agents.",
    bg: "/backgrounds/usecase-4.webp",
  },
  {
    name: "AI Appointment Agent",
    icon: "event_available",
    subhead: "Turn conversations into confirmed appointments",
    body: "Enables customers to book, reschedule, or cancel appointments using natural voice conversation. Clara checks availability and supports booking workflows for scheduling appointments and managing relevant updates in your database.",
    bg: "/backgrounds/usecase-5.webp",
  },
  {
    name: "AI Fintech Agent",
    icon: "account_balance",
    body: "Support customer conversations around account inquiries, payment status, transactions, debt collection, and financial service requests. Clara fetches permitted information, triggers defined workflows with appropriate verification and escalation controls.",
    bg: "/backgrounds/usecase-6.webp",
  },
  {
    name: "AI Automation Agent",
    icon: "conversion_path",
    subhead: "Let conversations do the work.",
    body: "Connect customer interactions with business workflows, fetch relevant information, and trigger actions across connected systems.",
    bg: "/backgrounds/usecase-7.webp",
  },
  {
    name: "AI Collection Agent",
    icon: "payments",
    subhead: "Keep payment conversations moving.",
    body: "Automate payment reminders, connect with customers about outstanding dues, and support collection workflows promptly through conversational outreach.",
    bg: "/backgrounds/usecase-8.webp",
  },
  {
    name: "AI Contact Center",
    icon: "support_agent",
    subhead: "More conversations through one connected ecosystem.",
    body: "Bring voice automation, customer engagement, and operational workflows together. This helps your contact center manage growing interaction volumes.",
    bg: "/backgrounds/usecase-9.webp",
  },
];

const FAQ: FaqItem[] = [
  {
    q: "What actions can an AI voice agent perform during a live call?",
    a: "An AI voice agent that takes actions during a live call, like Clara, understands intent and calls external APIs. It further uses them to look up or update data in connected systems, trigger functions, and manage natural turn-taking in real time. It also uses sentiment analysis to determine the need for priority-based escalation to a human agent.",
  },
  {
    q: "How is an agentic AI voice agent different from a scripted voicebot or IVR?",
    a: "The main difference between an AI voicebot vs IVR is that an agentic voicebot focuses on conversation and intended interactions, while an IVR routes calls through menus. Clara, our agentic voice AI agent, takes autonomous actions in live business systems to resolve end-to-end queries, while an IVR follows scripted conversations through pre-recorded menus.",
  },
  {
    q: "Can one AI voice agent handle support, sales and collections calls together?",
    a: "Yes, Clara is a multi-purpose AI voice agent that handles support, sales, and collection calls through advanced prompting, extractable variables, advanced RAG for the knowledge base, campaign management settings, and compliance with TRAI rules, and it can be deployed in your business systems.",
  },
  {
    q: "How do AI voice agents handle debt-collection calls while remaining RBI- and TRAI-compliant?",
    a: "AI voice agents for debt collection in India help banks and NBFCs to automate recovery calls through configurable guardrails, approved scripts, and call monitoring. Claritel.ai provides capabilities for the 1400, 1600, and 1601 number series. This helps enterprises align with applicable TRAI needs. Clara also supports RBI compliance by enforcing permitted calling hours, verifying borrower identity, protecting personal information, avoiding harassment, and escalating disputes to human agents. It also supports EMI reminders, Promise-to-Pay capture, secure payment links, and call documentation for audit readiness. It scores and monitors every call based on various checkpoints and automatically identifies whether the agent has adhered to those rules.",
  },
  {
    q: "How does an AI voice agent verify a caller's identity before sharing account details?",
    a: "An AI voice agent verifies callers using registered mobile numbers, predefined security questions, or OTP-based authentication linked with secure customer records. It shares sensitive account details only after successfully verifying the caller, and transfers the call to a human agent if needed.",
  },
  {
    q: "When should an AI voice agent transfer a call to a human agent?",
    a: "An AI voice agent should transfer calls when a caller requests a human, becomes angry, is in distress, raises a complex query, fails verification, or there is a high stakes conversation. A warm transfer via priority-based escalation by an AI voice agent like Clara carries the customer context to the human agent via agent assist.",
  },
  {
    q: "Can an AI voice agent make calls from Indian 1400 or 1600 series numbers?",
    a: "Yes, voicebots support AI calling with Indian phone numbers through the 1400, 1600, and 1601 series numbers if they have the allotted numbers and are TRAI-compliant. Claritel.ai offers these features, allowing businesses to use these numbers for promotional, service, or transactional calls as needed.",
  },
];

/* ---------------------------------------------------------------------------
   Page
   ------------------------------------------------------------------------- */

/*
 * Colour rules on this page:
 *  - text and icons use `content-*` tokens (or a brand accent primitive),
 *  - backgrounds use `surface-*` tokens, brand gradients or the recoloured art,
 *  - borders use `border-*` tokens.
 * Dark areas add the theme's `dark` class, so the same tokens flip to their
 * dark values there.
 */

export default function Home() {
  return (
    <div id="top" className="bg-surface-background text-content-primary">
      <SiteNav />

      <main>
        {/* 1 · Above the fold */}
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_70%_55%_at_50%_70%,var(--color-brand-95),transparent_70%)] pt-20">
          <OrbitHero />

          {/* 2 · Client logo slider */}
          <div className="relative pb-24 pt-12 lg:pt-20">
            <p className="mb-6 text-center text-sm font-medium uppercase tracking-[0.18em] text-content-secondary">
              Trusted by teams at
            </p>
            <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
              <div className="clara-marquee [animation-duration:40s]">
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-16 pr-16">
                    {CLIENTS.map((c) => (
                      <li key={c.name} className="shrink-0">
                        {c.logo ? (
                          <Image src={c.logo} alt={c.name} width={140} height={40} className="h-9 w-auto opacity-70 grayscale" />
                        ) : (
                          <span className="flex items-center gap-2 text-xl font-bold tracking-tight text-content-secondary">
                            <span className="size-6 rounded-md bg-surface-disabled" />
                            {c.name}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3 · Problem */}
        <section id="problem" className="scroll-mt-20 pt-20 lg:pt-28">
          <div className={`${container} mb-14 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between`}>
            <h2 className={`${h2} max-w-3xl`}>
              Your team is capable.
              <br />
              <span className="bg-linear-to-r from-brand-15 to-brand-25 bg-clip-text text-transparent">
                Your workload is relentless.
              </span>
            </h2>
            <p className="max-w-md text-content-secondary">
              Every customer interaction leads to more work. It brings in bookings, updates, follow-ups, and tasks that
              someone has to complete.
            </p>
          </div>
          <ProblemShowcase items={PROBLEMS} note="Your team is expected to handle it all." />
        </section>

        {/* 4 · Solution. The heading holds still while a purple hill rises behind
            it and turns the screen dark, then scrolls on with the cards. */}
        <div id="solutions">
          <ScrollGradientReveal
            label="Meet Clara"
            className="overflow-clip rounded-b-[28px]"
            beforeColor="#fcfcfd"
            gradient={["#ececff", "#b4b4ec", "#7373c5", "#46468f"]}
            afterColor="#0c0d0d"
            scrollLength={2.2}
            waveWidth={0.45}
            beforeText=""
            beforeText2=""
            afterText=""
            afterText2=""
          >
            <div className="dark pb-14 lg:pb-20">
              <div className="pt-[30vh]">
                {/* Text turns from ink to white as the hill reaches it: subheading first, then heading. */}
                <div className="sticky top-[30vh] flex flex-col items-center gap-6 px-6 text-center">
                  <h2 className={h2} style={{ color: "color-mix(in srgb, #f2f2f3 clamp(0%, (var(--reveal, 0) - 0.35) * 5000%, 100%), #181a1b)" }}>
                    MEET CLARA
                    <br />
                    <span className="font-normal">Your reliable AICXO</span>
                  </h2>
                  <p
                    className="max-w-xl text-balance text-base leading-relaxed"
                    style={{ color: "color-mix(in srgb, #d9dbdc clamp(0%, (var(--reveal, 0) - 0.33) * 5000%, 100%), #3d4143)" }}
                  >
                    Your agentic AI voice agent, Clara, enables business automation for customer experiences like calls
                    and messaging, and for supporting outcomes.
                  </p>
                </div>
                <div aria-hidden="true" className="h-[85vh]" />
              </div>
              <div className="pt-12">
                <CapabilityRail items={CAPABILITIES} gutter={insetGutter} />
              </div>
            </div>
          </ScrollGradientReveal>
        </div>

        {/* 5 · Product */}
        <section id="product" className={`${insetContainer} scroll-mt-20 py-20 lg:py-28`}>
          <h2 className={`${h2} text-balance text-center`}>
            The agentic AI
            <br />
            for high stakes conversations
          </h2>
          <div className="mt-14">
            <ProductBento items={PRODUCTS} href="#contact" />
          </div>
        </section>

        {/* 6 · Implementation: a dark, scroll-driven stepper (sticky for 100svh + 3 × 60svh) */}
        <ProcessStepper
          id="how-we-work"
          className="dark"
          heading="What that means"
          headingMuted="for your team"
          headingClassName={`${h2} text-balance text-center`}
          steps={STEPS}
        />

        {/* 7 · Use cases */}
        <section id="use-cases" className={`${insetContainer} scroll-mt-20 py-20 lg:py-28`}>
          <div className="flex flex-col items-center gap-6 text-center">
            <h2 className={`${h2} max-w-3xl text-balance`}>One platform, multiple AI agents for getting more work done</h2>
            <p className="max-w-2xl text-balance text-content-secondary">
              Clara is deployed across different use cases, from sales, automation, and collection to appointment
              booking, real-time assistance, and AI recovery for BFSI.
            </p>
          </div>
        </section>

        {/* Use-case slider: scrolls on its own, pauses on hover, and each card
            reveals its description on hover (or keyboard focus / tap). */}
        <div className="-mt-6 overflow-hidden pb-20 lg:-mt-14 lg:pb-28">
          <div className="clara-marquee [animation-duration:70s]">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-5 pr-5">
                {USE_CASES.map((u) => (
                  <li
                    key={u.name}
                    tabIndex={copy === 1 ? -1 : 0}
                    className="group w-[290px] shrink-0 outline-none sm:w-[340px]"
                  >
                    <div
                      className="dark relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-surface-background bg-cover bg-center"
                      style={{ backgroundImage: `url(${u.bg})` }}
                    >
                      <div className="flex flex-col items-center gap-3 text-content-primary transition-all duration-300 group-hover:scale-95 group-hover:opacity-0 group-focus-visible:opacity-0">
                        <Icon name={u.icon} size={44} />
                        <span className="text-2xl font-medium tracking-tight">{u.name}</span>
                      </div>
                      <div className="absolute inset-0 flex translate-y-4 flex-col justify-end bg-surface-overlay p-5 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-6">
                        <Icon name={u.icon} size={28} className="mb-auto text-brand-50" />
                        <p className="text-lg font-medium text-content-primary">{u.name}</p>
                        <p className="mt-2 text-sm leading-relaxed text-content-secondary sm:text-[15px]">{u.body}</p>
                      </div>
                    </div>
                    <div className="mt-3 text-sm">
                      <p className="text-content-secondary">{u.subhead ?? "BFSI"}</p>
                      <p className="font-medium text-content-primary">{u.name}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* 8 · FAQ */}
        <section id="faq" className={`${insetContainer} scroll-mt-20 pb-20 lg:pb-28`}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className={h2}>
                Frequently asked
                <br />
                questions
              </h2>
              <p className="mt-6 max-w-xs text-content-secondary">
                Clear answers about how Clara works on live calls, compliance and handoffs.
              </p>
            </div>
            <Faq items={FAQ} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
