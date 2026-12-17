import type { Metadata } from "next";
import { Icon } from "@/components/icon";
import { AppWindow, CampaignsTable, FunctionDetail, FunctionList } from "@/components/site/clara-ui";
import {
  EscalationFlow,
  IntegrationHub,
  IntentTranscript,
  IvrVsClara,
  LiveCallCard,
} from "@/components/site/product-visuals";
import { Accent, ProductHero, SectionHead, StatsBand, WaveCta, rd } from "@/components/site/redesign";
import { CardCarousel, FeatureAccordion, type AccordionItem } from "@/components/site/redesign-client";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { container } from "@/components/site/ui";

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

const WORKFLOWS: AccordionItem[] = [
  {
    eyebrow: "Instead of press 1, press 2",
    title: "Customers say what they need. Clara takes it from there",
    icon: "dialpad",
    chips: ["No menus", "No keywords", "Configured rules"],
    body: (
      <p>
        Clara AI for customer support lets the conversation flow. It follows the rules you configure and triggers
        actions as needed, so callers never have to work out the next step.
      </p>
    ),
    visual: <IvrVsClara />,
  },
  {
    eyebrow: "Lead qualification",
    title: "Score the lead on the first call",
    icon: "person_search",
    chips: ["Qualifying questions", "Lead score", "CRM update"],
    body: <p>Asks the right questions, scores the lead and passes sales-ready prospects to your team.</p>,
    visual: <FunctionsWindow selected={0} />,
  },
  {
    eyebrow: "Outbound call scheduling",
    title: "Follow-up calls that never stall",
    icon: "call_made",
    chips: ["Campaigns", "Retries", "Call windows"],
    body: <p>Schedules and places follow-up calls so automated sales calling keeps moving.</p>,
    visual: <CampaignsWindow />,
  },
  {
    eyebrow: "Service request checks",
    title: "Tell customers exactly where things stand",
    icon: "assignment",
    chips: ["Live lookups", "Status updates"],
    body: <p>Looks up the status of a request mid-call and tells the customer exactly where it stands.</p>,
    visual: <FunctionsWindow selected={1} />,
  },
  {
    eyebrow: "Appointment booking",
    title: "Book, reschedule or cancel in one conversation",
    icon: "event_available",
    chips: ["Availability", "Booking", "Reminders"],
    body: <p>Checks availability, then books, reschedules or cancels appointments without a hand-off.</p>,
    visual: <FunctionsWindow selected={2} />,
  },
];

const OUTCOMES = [
  {
    icon: "payments",
    title: "Loan collection & EMI reminders",
    body: "Timely EMI reminder calls, promise-to-pay capture and payment links for banks and NBFCs.",
  },
  {
    icon: "verified_user",
    title: "Insurance policy renewals",
    body: "Renewal reminders and policy servicing calls that keep policies active.",
  },
  {
    icon: "school",
    title: "Edtech admissions",
    body: "Calls every inquiry, answers course questions and books counselling sessions.",
  },
  {
    icon: "build",
    title: "After-sales support",
    body: "Service bookings, warranty questions and feedback calls after every purchase.",
  },
  {
    icon: "trending_up",
    title: "Lead qualification",
    body: "Qualifies leads on the first call and makes outbound follow-ups on time.",
  },
  {
    icon: "support_agent",
    title: "Escalated conversations",
    body: "Hands high-stakes calls to a human agent, with the full context, when it matters.",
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
   Product screens
   ------------------------------------------------------------------------- */

const SCREEN = "w-full max-w-[860px] text-left";

/** Campaigns page from the Clara app. */
function CampaignsWindow() {
  return (
    <div className={SCREEN}>
      <AppWindow icon="campaign" title="Campaigns" action="New Campaign">
        <CampaignsTable />
      </AppWindow>
    </div>
  );
}

/** Functions page: the APIs Clara can call mid-conversation. */
function FunctionsWindow({ selected = 1 }: { selected?: number }) {
  return (
    <div className={`${SCREEN} flex flex-col gap-2 sm:flex-row`}>
      <FunctionList selected={selected} />
      <FunctionDetail />
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Page
   ------------------------------------------------------------------------- */

export default function AiVoiceAgentPage() {
  return (
    <div id="top" className={`${rd.canvas} text-[#070706]`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <SiteNav />

      <main>
        {/* 1 · Hero: missed calls are lost customers */}
        <ProductHero
          badge={{ icon: "graphic_eq", label: "AI voice agent for businesses in India" }}
          title={
            <>
              Don&apos;t let a missed call become a <Accent>lost customer</Accent>
            </>
          }
          description={
            <p>
              Every missed inquiry, delayed follow-up and unresolved query gives your competitors a hidden edge. Clara,
              an AI voice agent for businesses, makes sure your conversations don&apos;t stop at unanswered calls.
            </p>
          }
          cta={{ href: TRY_CLARA_URL, label: "Try Clara", external: true }}
          aside="Inbound & outbound calls, 24/7"
          notch="Every call has a next step."
          tabs={[
            { label: "Inbound call", icon: "call_received", content: <LiveCallCard /> },
            { label: "Outbound campaigns", icon: "campaign", content: <CampaignsWindow /> },
            { label: "Mid-call actions", icon: "bolt", content: <FunctionsWindow /> },
          ]}
        />

        {/* 2 · The 77% stat */}
        <section className="px-3 pt-24 sm:px-6 lg:pt-32">
          <div className="mx-auto max-w-[1400px]">
            <StatsBand
              eyebrow="Customers won't wait"
              litIcon="phone_in_talk"
              title={
                <>
                  77% of customers expect to talk to someone <Accent dark>the moment they call</Accent>
                </>
              }
              body="Clara picks up every call, in the customer's language, and keeps the conversation moving until there's an outcome."
              stats={[
                { value: "77%", label: "Expect an immediate response", note: "Source: Salesforce" },
                { value: "24/7", label: "Inbound and outbound", note: "No missed calls after hours" },
                { value: "3", label: "Languages, mid-call", note: "Hindi, English and Hinglish" },
                { value: "3x", label: "Lower investment", note: "When you add the rest of the suite" },
              ]}
            />
          </div>
        </section>

        {/* 3 · Priority-based escalation */}
        <section id="escalation" className={`${container} scroll-mt-20 py-24 lg:py-32`}>
          <SectionHead
            eyebrow="Voicebot with live agent handoff"
            title={
              <>
                All customers don&apos;t need an agent. <Accent>Each one deserves the right response.</Accent>
              </>
            }
            body="Clara reads intent and context, then follows priority-based escalation rules. Routine queries are resolved automatically; high-stakes or complex conversations go to a human with a warm transfer."
            className="mb-14"
          />
          <div className={`${rd.stage} ${rd.dots} p-4 sm:p-8`}>
            <EscalationFlow />
          </div>
        </section>

        {/* 4 · Multilingual intent */}
        <section id="multilingual" className="scroll-mt-20 border-y border-[#e5e5df] bg-white py-24 lg:py-32">
          <div className={`${container} grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-16`}>
            <div>
              <SectionHead
                align="left"
                eyebrow="Multilingual voicebot for Indian languages"
                title={
                  <>
                    Your customers speak naturally. <Accent>Clara understands intent</Accent>, not keywords
                  </>
                }
                body="Unlike bots that rely on keywords, Clara works out what the caller means, retrieves the right information, runs the actions you've set up and replies without a script."
              />
              <ul className="mt-8 flex flex-wrap gap-2">
                {LANGUAGES.map((l) => (
                  <li key={l} className={`${rd.chip} inline-flex items-center gap-1.5`}>
                    <Icon name="translate" size={14} />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${rd.stage} ${rd.dots} flex justify-center p-4 sm:p-8`}>
              <IntentTranscript />
            </div>
          </div>
        </section>

        {/* 5 · Workflows, not IVR menus */}
        <section id="workflows" className={`${container} scroll-mt-20 py-24 lg:py-32`}>
          <SectionHead
            eyebrow="Replace IVR with an AI voicebot"
            title={
              <>
                Don&apos;t make customers find the next step. <Accent>Clara handles the workflow.</Accent>
              </>
            }
            body="Lead qualification, outbound scheduling, service request checks or appointment booking: Clara follows the configured rules and triggers actions as needed."
            className="mb-14"
          />
          <FeatureAccordion items={WORKFLOWS} />
        </section>

        {/* 6 · Integrations */}
        <section id="integrations" className="scroll-mt-20 border-y border-[#e5e5df] bg-white py-24 lg:py-32">
          <div className={container}>
            <SectionHead
              eyebrow="Voicebot with CRM integration"
              title={
                <>
                  A unified workflow, <Accent>not random jigsaw pieces</Accent>
                </>
              }
              body="Clara connects conversations, customer data and workflows in one AI conversation engine, with Salesforce, Zoho, LeadSquared or your preferred CRM, plus cloud telephony and your dialer."
              className="mb-14"
            />
            <IntegrationHub />
          </div>
        </section>

        {/* 7 · Business outcomes */}
        <section id="outcomes" className={`${container} scroll-mt-20 py-24 lg:py-32`}>
          <CardCarousel
            cards={OUTCOMES}
            header={
              <SectionHead
                align="left"
                eyebrow="AI calling agent for businesses in India"
                title={
                  <>
                    Turn automated calls into <Accent>business outcomes</Accent>
                  </>
                }
                body={
                  <p className="max-w-2xl">
                    Clara does more than answer calls. It qualifies leads, makes outbound calls and hands escalated
                    conversations to a person when human judgement is needed.
                  </p>
                }
              />
            }
          />
        </section>

        {/* 8 · Enterprise scale */}
        <section id="scale" className={`${container} scroll-mt-20 pb-24 lg:pb-32`}>
          <WaveCta
            title="Scale your voicebot, not your complexity"
            body={
              <>
                <p>
                  Start by automating customer conversations with an AI voice agent. Add IVR, cloud telephony,
                  predictive calling, a WhatsApp bot or Claralens quality management as you grow, and cut investment by
                  3x.
                </p>
                <ul className="mt-6 flex flex-wrap justify-center gap-2">
                  {SUITE.map((st) => (
                    <li
                      key={st.title}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium ${
                        st.start ? "bg-white text-[#46468a]" : "bg-white/15 text-white"
                      }`}
                    >
                      <Icon name={st.icon} size={15} />
                      {st.title}
                      {st.start && <span className="text-[11px] text-[#7373c5]">· start here</span>}
                    </li>
                  ))}
                </ul>
              </>
            }
            primary={{ href: DEMO_VIDEO_URL, label: "Watch an AI voicebot free demo video instantly" }}
            secondary={{ href: TRY_CLARA_URL, label: "Try Clara" }}
          />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

