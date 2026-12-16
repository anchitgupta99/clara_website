import type { Metadata } from "next";
import { Icon } from "@/components/icon";
import {
  EscalationFlow,
  IntegrationHub,
  IntentTranscript,
  IvrVsClara,
  LiveCallCard,
} from "@/components/site/product-visuals";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { ArrowButton, Pill, container, h2, meshStyle } from "@/components/site/ui";

/* ---------------------------------------------------------------------------
   Links: set these before launch
   ------------------------------------------------------------------------- */

/** "Try Clara": the official site where visitors can try the agent. */
const TRY_CLARA_URL = "https://claritel.ai";
/** "Watch an AI Voicebot Free Demo Video Instantly". */
const DEMO_VIDEO_URL = "#contact";

/* ---------------------------------------------------------------------------
   SEO
   ------------------------------------------------------------------------- */

const DESCRIPTION =
  "Clara is an agentic AI voicebot for businesses in India. A human-like AI voice agent for inbound and outbound calls, customer support, lead qualification and collections, with Hindi and Hinglish support, CRM integration and warm transfer to live agents.";

export const metadata: Metadata = {
  title: "AI Voice Agent for Businesses in India | Clara Agentic AI Voicebot",
  description: DESCRIPTION,
  keywords: [
    "AI voice agent for businesses in India",
    "AI voicebot for customer support in India",
    "AI voice agent for inbound and outbound calls",
    "human-like AI voice agent",
    "agentic AI voice agent for contact centers",
    "voicebot with live agent handoff",
    "voicebot warm transfer",
    "AI voice agent for insurance policy servicing",
    "AI voice agent for lead qualification",
    "multilingual voicebot for Indian languages",
    "Hindi voicebot for customer service",
    "Hinglish voicebot",
    "regional language AI calling",
    "replace IVR with AI voicebot",
    "conversational IVR vs traditional IVR",
    "voicebot vs IVR vs chatbot",
    "AI voice agent for appointment booking",
    "automated sales calling with AI voicebot",
    "voicebot integration with Salesforce, Zoho, LeadSquared",
    "voicebot with CRM integration",
    "AI voicebot with cloud telephony",
    "AI voicebot for loan collection",
    "EMI reminder calls",
    "AI voice agent for insurance policy renewal calls",
    "AI voicebot for edtech admissions",
    "AI voice agent for after-sales support",
    "AI calling agent for businesses in India",
    "conversational AI voicebot for enterprises",
    "AI voicebot free demo",
  ],
  alternates: { canonical: "/ai-voice-agent" },
  openGraph: {
    title: "Clara: Agentic AI Voice Agent for Businesses in India",
    description: DESCRIPTION,
    type: "website",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Clara AI Voice Agent",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: DESCRIPTION,
  provider: { "@type": "Organization", name: "Claritel.ai", url: "https://claritel.ai" },
  featureList: [
    "Inbound and outbound AI calling",
    "Priority-based escalation with warm transfer to human agents",
    "Hindi, English and Hinglish conversations with mid-call language switching",
    "Intent understanding without keywords",
    "CRM integration with Salesforce, Zoho and LeadSquared",
    "Cloud telephony and dialer integration",
  ],
};

/* ---------------------------------------------------------------------------
   Content
   ------------------------------------------------------------------------- */

/*
 * Alternate hero headline from the brief, kept for an A/B test:
 * "When Customers Call To Interact, Don't Let a Missed Call Become The Showstopper"
 */

const LANGUAGES = ["Hindi", "English", "Hinglish", "Regional languages"];

const WORKFLOWS: { icon: string; title: string; body: string }[] = [
  {
    icon: "person_search",
    title: "Lead qualification",
    body: "Asks the right questions, scores the lead and passes sales-ready prospects to your team.",
  },
  {
    icon: "call_made",
    title: "Outbound call scheduling",
    body: "Schedules and places follow-up calls so automated sales calling never stalls.",
  },
  {
    icon: "assignment",
    title: "Service request checks",
    body: "Looks up the status of a request and tells the customer exactly where it stands.",
  },
  {
    icon: "event_available",
    title: "Appointment booking",
    body: "Checks availability, then books, reschedules or cancels appointments in one conversation.",
  },
];

const OUTCOMES: { icon: string; title: string; body: string; bg: string }[] = [
  {
    icon: "payments",
    title: "Loan collection & EMI reminders",
    body: "Timely EMI reminder calls, promise-to-pay capture and payment links for banks and NBFCs.",
    bg: "/backgrounds/usecase-8.webp",
  },
  {
    icon: "verified_user",
    title: "Insurance policy renewals",
    body: "Renewal reminders and policy servicing calls that keep policies active.",
    bg: "/backgrounds/usecase-6.webp",
  },
  {
    icon: "school",
    title: "Edtech admissions",
    body: "Calls every inquiry, answers course questions and books counselling sessions.",
    bg: "/backgrounds/usecase-5.webp",
  },
  {
    icon: "build",
    title: "After-sales support",
    body: "Service bookings, warranty questions and feedback calls after every purchase.",
    bg: "/backgrounds/usecase-1.webp",
  },
  {
    icon: "trending_up",
    title: "Lead qualification",
    body: "Qualifies leads on the first call and makes outbound follow-ups on time.",
    bg: "/backgrounds/usecase-2.webp",
  },
  {
    icon: "support_agent",
    title: "Escalated conversations",
    body: "Hands high stakes calls to a human agent, with the full context, when it matters.",
    bg: "/backgrounds/usecase-9.webp",
  },
];

const SUITE: { icon: string; title: string; start?: boolean }[] = [
  { icon: "graphic_eq", title: "AI voice agent", start: true },
  { icon: "dialpad", title: "IVR" },
  { icon: "cloud_sync", title: "Cloud telephony" },
  { icon: "phone_forwarded", title: "Predictive calling" },
  { icon: "chat", title: "WhatsApp bot" },
  { icon: "fact_check", title: "Claralens quality management" },
];

/* ---------------------------------------------------------------------------
   Page
   ------------------------------------------------------------------------- */

export default function AiVoiceAgentPage() {
  return (
    <div id="top" className="bg-surface-background text-content-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <SiteNav />

      <main>
        {/* 1 · Hero: missed calls are lost customers */}
        <section className="clara-hero-bg relative overflow-hidden pt-20">
          <div className={`${container} dark relative pb-32 pt-20 sm:pt-24 lg:pb-48`}>
            <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
              <div>
                <Pill icon="graphic_eq">AI voice agent for businesses in India</Pill>
                <h1 className="mt-6 text-[44px] font-bold leading-[1.08] tracking-[-0.02em] text-content-primary sm:text-6xl lg:text-[72px]">
                  Don&apos;t let a missed call become a lost customer
                </h1>

                <div className="mt-8 flex max-w-xl items-center gap-5 border-l-2 border-brand-50 pl-5">
                  <p className="text-5xl font-bold tracking-tight text-brand-50">77%</p>
                  <p className="text-[15px] leading-snug text-content-primary">
                    of customers expect to interact with someone immediately when they contact a company.
                    <span className="mt-1 block text-xs text-content-secondary">Source: Salesforce</span>
                  </p>
                </div>

                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-content-primary">
                  Every missed inquiry, delayed follow-up, and unresolved customer query gives your competitors a hidden
                  edge. Clara, an AI voice agent for businesses, ensures your business conversations don&apos;t stop at
                  unanswered calls.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <ArrowButton href={TRY_CLARA_URL} label="Try Clara" external />
                  <p className="flex items-center gap-2 text-sm text-content-secondary">
                    <Icon name="swap_calls" size={18} className="text-brand-50" />
                    Inbound &amp; outbound calls, 24/7
                  </p>
                </div>
              </div>

              <div className="flex justify-center lg:justify-end">
                <LiveCallCard />
              </div>
            </div>
          </div>
        </section>

        {/* 2 · Priority-based escalation */}
        <section id="escalation" className="scroll-mt-20 px-3 sm:px-6">
          <div
            className="clara-mesh dark mx-auto max-w-[1400px] rounded-[28px] bg-surface-background px-6 py-14 text-content-primary sm:px-12 lg:px-16 lg:py-20"
            style={meshStyle("/backgrounds/panel-mesh.webp", { ratio: "6 / 5", size: "62%", mobileSize: "200%", x: "58%" })}
          >
            <Pill icon="call_split">Voicebot with live agent handoff</Pill>
            <div className="mb-14 mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 className={`${h2} max-w-2xl`}>
                All customers don&apos;t need an agent. But each one deserves the right response.
              </h2>
              <p className="max-w-md text-base leading-relaxed text-content-secondary">
                Clara understands customer intent, understands conversation context, and analyzes priority-based
                escalation workflows. It resolves routine queries automatically, while high stakes or complex
                conversations are routed to a human for handoff.
              </p>
            </div>
            <EscalationFlow />
          </div>
        </section>

        {/* 3 · Multilingual intent */}
        <section id="multilingual" className={`${container} scroll-mt-20 py-20 lg:py-28`}>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-16">
            <div>
              <Pill icon="translate">Multilingual voicebot for Indian languages</Pill>
              <h2 className={`${h2} mt-5`}>Your customers speak naturally, Clara understands intent without keywords</h2>
              <p className="mt-6 text-lg leading-relaxed text-content-secondary">
                Unlike other bots that rely on keywords, Clara understands customer intent through analysis. It
                retrieves relevant information, executes the trigger&apos;s setup as needed, and responds without
                scripted responses.
              </p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {LANGUAGES.map((l) => (
                  <li key={l} className="rounded-full border border-border-divider px-4 py-1.5 text-sm text-content-primary">
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <IntentTranscript />
          </div>
        </section>

        {/* 4 · Workflows, not IVR menus */}
        <section id="workflows" className="clara-lavender-band scroll-mt-20 py-20 lg:py-28">
          <div className={container}>
            <Pill icon="dialpad">Replace IVR with an AI voicebot</Pill>
            <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 className={`${h2} max-w-3xl`}>
                Don&apos;t wait for customers to figure out the next step. Our AI voice agent handles the workflow.
              </h2>
              <p className="max-w-md text-content-secondary">
                Clara AI for customer support lets the conversations flow. Whether it&apos;s about lead qualification,
                scheduling an outbound call, checking a service request, or using an AI voice agent for appointment
                booking, Clara has you covered. It follows the configured rules and triggers actions as needed.
              </p>
            </div>

            <div className="mt-14">
              <IvrVsClara />
            </div>

            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOWS.map((w) => (
                <li key={w.title} className="clara-card flex flex-col p-7">
                  <span className="clara-orb flex size-12 items-center justify-center">
                    <Icon name={w.icon} size={22} className="text-content-invert" />
                  </span>
                  <h3 className="mt-6 text-lg font-medium tracking-tight text-content-primary">{w.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-content-secondary">{w.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5 · Integrations */}
        <section id="integrations" className={`${container} scroll-mt-20 py-20 lg:py-28`}>
          <Pill icon="extension">Voicebot with CRM integration</Pill>
          <div className="mb-14 mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className={`${h2} max-w-2xl`}>Get a unified workflow instead of random jigsaw pieces</h2>
            <p className="max-w-md text-content-secondary">
              Clara connects conversations, customer data, business workflows, and integrations in a unified AI
              conversation engine. The voicebot integration with Salesforce, Zoho, LeadSquared, or other preferred CRMs
              makes it easier. From the first call to the final solution, Clara simplifies using an AI voicebot with
              cloud telephony and a dialer.
            </p>
          </div>
          <IntegrationHub />
        </section>

        {/* 6 · Business outcomes */}
        <section id="outcomes" className="scroll-mt-20 px-3 sm:px-6">
          <div className="dark mx-auto max-w-[1400px] rounded-[28px] bg-surface-background px-6 py-14 text-content-primary sm:px-12 lg:px-16 lg:py-20">
            <Pill icon="target">AI calling agent for businesses in India</Pill>
            <div className="mb-14 mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 className={`${h2} max-w-2xl`}>Turn AI automated calls into meaningful business outcomes</h2>
              <p className="max-w-md text-base leading-relaxed text-content-secondary">
                Unlike traditional voicebots, Clara does more than answer calls. Clara can qualify leads, make outbound
                calls, and handle escalated conversations when human intervention is needed.
              </p>
            </div>

            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {OUTCOMES.map((o) => (
                <li
                  key={o.title}
                  className="clara-mesh group flex min-h-[260px] flex-col justify-end rounded-2xl bg-surface-secondary p-6"
                  style={meshStyle(o.bg, { size: "78%", y: "38%" })}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-background via-surface-background/70 to-transparent" />
                  <div className="relative">
                    <span className="flex size-11 items-center justify-center rounded-xl border border-border-subdued bg-surface-overlay backdrop-blur">
                      <Icon name={o.icon} size={22} className="text-brand-50" />
                    </span>
                    <h3 className="mt-5 text-xl font-medium tracking-tight text-content-primary">{o.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-content-secondary">{o.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7 · Enterprise scale */}
        <section id="scale" className={`${container} scroll-mt-20 py-20 lg:py-28`}>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <Pill icon="domain">Conversational AI voicebot for enterprises</Pill>
              <h2 className={`${h2} mt-5`}>Scalable conversational AI voicebot for enterprises without scaling complexity</h2>
              <p className="mt-6 text-lg leading-relaxed text-content-secondary">
                Clara AICXO scales with your business needs. Begin by automating customer conversations with an AI voice
                agent for contact centers.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-content-secondary">
                Further, if you already use a voicebot agent, get an IVR, cloud telephony, predictive calling, a WhatsApp
                bot, or Claralens quality management to reduce investment by 3x.
              </p>
              <div className="mt-10">
                <ArrowButton href={DEMO_VIDEO_URL} label="Watch an AI voicebot free demo video instantly" icon="play_arrow" />
              </div>
            </div>

            <div className="clara-card flex flex-col p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-border-divider pb-6">
                <p className="text-sm font-medium text-content-secondary">One platform, add as you grow</p>
                <p className="text-right">
                  <span className="text-4xl font-bold tracking-tight text-content-brand">3x</span>
                  <span className="block text-xs text-content-secondary">lower investment</span>
                </p>
              </div>
              <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                {SUITE.map((s) => (
                  <li
                    key={s.title}
                    className={`flex items-center gap-3 rounded-2xl p-4 ${
                      s.start ? "bg-surface-brand-subdued sm:col-span-2" : "bg-surface-secondary"
                    }`}
                  >
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                        s.start ? "clara-orb" : "bg-surface-primary"
                      }`}
                    >
                      <Icon name={s.icon} size={20} className={s.start ? "text-content-invert" : "text-brand-25"} />
                    </span>
                    <span className="font-medium text-content-primary">{s.title}</span>
                    {s.start && (
                      <span className="ml-auto rounded-full bg-surface-primary px-2.5 py-1 text-xs font-medium text-content-brand">
                        Start here
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
