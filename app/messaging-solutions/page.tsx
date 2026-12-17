import type { Metadata } from "next";
import { Icon } from "@/components/icon";
import {
  CallToWhatsApp,
  MessagingCampaigns,
  PromoSmsMock,
  RcsMock,
  SupportThread,
  TransactionalSmsMock,
  WhatsAppMock,
} from "@/components/site/messaging-visuals";
import { Accent, BentoCard, GlossyTile, ProductHero, SectionHead, StatsBand, TextLink, WaveCta, rd } from "@/components/site/redesign";
import { CardCarousel, FeatureAccordion, type AccordionItem } from "@/components/site/redesign-client";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { container } from "@/components/site/ui";

/* ---------------------------------------------------------------------------
   Links: set these before launch
   ------------------------------------------------------------------------- */

const DEMO_URL = "mailto:hello@claritel.ai";

/* ---------------------------------------------------------------------------
   SEO
   ------------------------------------------------------------------------- */

const DESCRIPTION =
  "Claritel messaging solutions bring WhatsApp Business API, RCS and SMS together with voice. Trigger follow-ups from call events, run promotional and transactional SMS, and engage customers 24/7 with AI agents on your existing communication stack.";

export const metadata: Metadata = {
  title: "WhatsApp Business API, RCS & SMS Messaging Solutions | Claritel",
  description: DESCRIPTION,
  keywords: [
    "messaging solutions",
    "WhatsApp Business API",
    "RCS business messaging",
    "promotional SMS India",
    "transactional SMS API",
    "DLT-compliant SMS API",
    "bulk SMS service",
    "WhatsApp follow-up after missed call",
    "AI chatbot for WhatsApp",
    "omnichannel customer engagement",
  ],
  alternates: { canonical: "/messaging-solutions" },
  openGraph: {
    title: "Claritel Messaging: Connect and Engage Across Every Channel",
    description: DESCRIPTION,
    type: "website",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Claritel Messaging Solutions",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: DESCRIPTION,
  provider: { "@type": "Organization", name: "Claritel.ai", url: "https://claritel.ai" },
  featureList: [
    "WhatsApp Business API with call-triggered follow-ups",
    "RCS rich business messaging with cards, carousels and suggested replies",
    "Promotional and DLT-compliant transactional SMS",
    "AI chatbots and flow bots with human-agent handover",
    "Works with existing dialers, IVR, cloud telephony and CRMs",
  ],
};

/* ---------------------------------------------------------------------------
   Content
   ------------------------------------------------------------------------- */

const PERKS: { icon: string; title: string; body: string }[] = [
  { icon: "dns", title: "Existing infrastructure", body: "Deploy Claritel messaging into your current communication setup." },
  // Brief: "fallback and under review"; confirm the wording before launch.
  { icon: "call_split", title: "Connected interactions", body: "Use call-based triggers to start relevant follow-ups and workflows." },
  { icon: "forum", title: "Multiple messaging channels", body: "Reach customers on SMS, WhatsApp Business API, RCS and more." },
  { icon: "hub", title: "Flexible ecosystem", body: "Use Claritel end to end, or connect supported third-party platforms and CRMs." },
];

const STATS = [
  { value: "72%", label: "More likely to purchase", note: "From brands that offer messaging" },
  { value: "74.6%", label: "Greater business trust", note: "When customers can message a business" },
  { value: "66.8%", label: "Frustrated without it", note: "When messaging isn't a contact option" },
  { value: "67.7%", label: "Find AI chatbots useful", note: "Agree a chatbot response helps" },
];

const PHONE = "w-full max-w-[340px]";

const OUTCOMES: AccordionItem[] = [
  {
    eyebrow: "Follow-ups & lead engagement",
    title: "Don't let customer interest go cold",
    icon: "person_search",
    chips: ["Missed calls", "Inquiries", "Campaign responses"],
    body: (
      <p>
        Keep leads engaged after the first interaction. Follow up on missed calls, inquiries and campaign responses on
        WhatsApp and other channels, and nurture them towards conversion.
      </p>
    ),
    visual: <div className={PHONE}><WhatsAppMock /></div>,
  },
  {
    eyebrow: "Transactional messaging",
    title: "Keep customers informed of every action",
    icon: "notifications_active",
    chips: ["OTPs", "Payment alerts", "Bookings", "Reminders"],
    body: (
      <p>
        Send timely updates for BFSI and non-BFSI journeys from TRAI-compliant numbers: OTPs, payment alerts, booking
        confirmations, appointment reminders and service notifications.
      </p>
    ),
    visual: <div className={PHONE}><TransactionalSmsMock /></div>,
  },
  {
    eyebrow: "Promotions & re-engagement",
    title: "Reach the right audience with messages that matter",
    icon: "campaign",
    chips: ["Offers", "Launches", "Personalised"],
    body: (
      <p>
        Promote offers, announce products and reconnect with existing customers through targeted campaigns. Personalise
        each message so promotions feel relevant.
      </p>
    ),
    visual: <div className={PHONE}><PromoSmsMock /></div>,
  },
  {
    eyebrow: "Beyond plain text",
    title: "Make it easy for customers to take the next step",
    icon: "touch_app",
    chips: ["Buttons", "Rich media", "Conversational flows"],
    body: (
      <p>
        Move from one-way notifications to interactive WhatsApp and RCS. Customers can browse offers, reply and act
        through buttons, rich media and conversational flows.
      </p>
    ),
    visual: <div className={PHONE}><RcsMock /></div>,
  },
  {
    eyebrow: "Support & query resolution",
    title: "24/7 support on the channels customers prefer",
    icon: "support_agent",
    chips: [
      "Automated FAQ responses",
      "AI-powered assistance",
      "Multi-turn conversations",
      "Human-agent handover",
      "Multilingual support",
      "Multi-agent management",
    ],
    body: (
      <p>
        Answer FAQs and routine questions automatically, round the clock, and route complex ones to the right support
        team.
      </p>
    ),
    visual: <SupportThread />,
  },
];

const CHANNELS: { icon: string; name: string; stage: string; headline: string; body: string; caps: string[]; span: string; dark?: boolean }[] = [
  {
    icon: "chat",
    name: "WhatsApp Business API",
    stage: "Consideration and conversion",
    headline: "Don't let conversations end with the call",
    body: "Connect WhatsApp Business API to your existing stack, such as Exotel or similar dialers, to trigger follow-ups from supported call events and keep conversations going.",
    caps: ["Call-triggered follow-ups", "Missed-call recovery", "Approved templates", "Rich media", "Automated workflows"],
    span: "lg:col-span-4",
    dark: true,
  },
  {
    icon: "view_carousel",
    name: "RCS business messaging",
    stage: "Discovery and engagement",
    headline: "Give your brand a rich messaging experience",
    body: "Go beyond plain text with branded messages, visual content and interactive elements in supported inboxes.",
    caps: ["Rich cards", "Carousels", "Suggested replies", "Action buttons"],
    span: "lg:col-span-2",
  },
  {
    icon: "sms",
    name: "Transactional SMS",
    stage: "Purchase and service",
    headline: "Inform customers at every step",
    body: "Verification codes, payment confirmations and service notifications through a DLT-compliant transactional SMS API.",
    caps: ["OTP & verification", "Payment alerts", "Confirmations", "Reminders"],
    span: "lg:col-span-3",
  },
  {
    icon: "campaign",
    name: "Promotional SMS, India and abroad",
    stage: "Product discovery and desire",
    headline: "Reach more customers so every campaign counts",
    body: "Send offers, announcements and campaigns straight to customers' SMS inboxes, at scale and on time.",
    caps: ["Bulk campaigns", "Personalisation", "Scheduling", "Delivery tracking"],
    span: "lg:col-span-3",
  },
];

/** Bento art: the channel's tile with its capabilities orbiting as chips. */
function ChannelArt({ icon, caps, tilt, dark }: { icon: string; caps: string[]; tilt: number; dark?: boolean }) {
  return (
    <div className="relative flex w-full flex-col items-center gap-6 py-2">
      <span className="relative grid place-items-center">
        <span className={rd.ring} style={{ width: 150, height: 150 }}>
          <i />
        </span>
        <span className={rd.ringReverse} style={{ width: 104, height: 104 }}>
          <i />
        </span>
        <GlossyTile icon={icon} size={64} tilt={tilt} />
      </span>
      <ul className="flex max-w-[420px] flex-wrap justify-center gap-1.5">
        {caps.map((c) => (
          <li
            key={c}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium ${
              dark ? "bg-white/10 text-white/85" : "bg-white text-[#46468a] shadow-[0_1px_2px_rgba(10,10,46,0.08)]"
            }`}
          >
            <Icon name="check" size={13} className={dark ? "text-[#a9a9de]" : "text-[#7373c5]"} />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

const WHY = [
  {
    icon: "cable",
    title: "Multiple integrations",
    body: "Existing dialer, cloud telephony, IVR or business system: connect it to Claritel messaging without replacing the tools you use.",
  },
  {
    icon: "hub",
    title: "Omnichannel customer engagement",
    body: "Bring SMS, WhatsApp Business API, RCS and voice together for a consistent experience across channels.",
  },
  {
    icon: "account_tree",
    title: "Intelligent workflow automation",
    body: "Automate campaigns, notifications and follow-ups with configurable workflows tied to call events and triggers.",
  },
  {
    icon: "smart_toy",
    title: "AI-powered conversations",
    body: "Pair Claritel's AI communication ecosystem with messaging automation for smoother service journeys.",
  },
  {
    icon: "fact_check",
    title: "Conversation intelligence and quality",
    body: "Go past basic analytics with Claralens auto quality: evaluate conversations and find ways to improve agent performance.",
    href: "/claralens",
  },
];

const STEPS: { icon: string; title: string; body: string }[] = [
  {
    icon: "link",
    title: "Connect your channels",
    body: "Connect WhatsApp, SMS and other supported channels through Claritel, and plug in your existing dialer, IVR or voicebot.",
  },
  {
    icon: "smart_toy",
    title: "Build AI agents",
    body: "Create AI chatbots or flow bots, then set up prompts and knowledge bases around your business.",
  },
  {
    icon: "settings_suggest",
    title: "Set up automation",
    body: "Define automation rules, assign channels, set up message templates and decide how each journey should run.",
  },
  {
    icon: "rocket_launch",
    title: "Launch and manage campaigns",
    body: "Run campaigns, coordinate customer interactions and let workflows handle notifications, follow-ups and engagement.",
  },
  {
    icon: "monitoring",
    title: "Track, analyse and optimise",
    body: "Follow incoming, active, queued and resolved conversations, resolution rates and engagement trends in reports.",
  },
];

/* ---------------------------------------------------------------------------
   Page
   ------------------------------------------------------------------------- */

export default function MessagingSolutionsPage() {
  return (
    <div id="top" className={`${rd.canvas} text-[#070706]`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <SiteNav />

      <main>
        {/* 1 · Hero */}
        <ProductHero
          badge={{ icon: "forum", label: "WhatsApp, RCS & SMS messaging" }}
          title={
            <>
              Connect and engage across <Accent>every messaging channel</Accent>
            </>
          }
          description={
            <p>
              Connect voice and AI messaging without changing your communication stack. Use WhatsApp, RCS and SMS to
              automate follow-ups and engagement, and move prospects towards conversion with AI agents, 24/7.
            </p>
          }
          cta={{ href: DEMO_URL, label: "Book a free demo" }}
          aside="Works with your existing dialer"
          notch="No conversation ends with the call."
          tabs={[
            { label: "Missed-call follow-up", icon: "phone_missed", content: <CallToWhatsApp /> },
            {
              label: "Campaigns",
              icon: "campaign",
              content: (
                <div className="w-full max-w-[860px] text-left">
                  <MessagingCampaigns />
                </div>
              ),
            },
          ]}
          below={
            <ul className="mx-auto mt-14 grid max-w-[1160px] gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {PERKS.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-white/10 bg-white/5 text-[#c4c4ec]">
                    <Icon name={p.icon} size={18} />
                  </span>
                  <span>
                    <span className="block text-[15px] font-medium text-white">{p.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-white/55">{p.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          }
        />

        {/* 2 · Stats */}
        <section id="why-messaging" className="scroll-mt-20 px-3 py-24 sm:px-6 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <StatsBand
              eyebrow="Customers prefer messaging"
              litIcon="forum"
              title={
                <>
                  Customers are ready to talk. <Accent dark>Is your business set to respond?</Accent>
                </>
              }
              body="Customers would rather message. Use that to influence purchase decisions, build trust, strengthen relationships and bring in conversions."
              stats={STATS}
            />
          </div>
        </section>

        {/* 3 · Business outcomes */}
        <section id="outcomes" className="scroll-mt-20 border-y border-[#e5e5df] bg-white py-24 lg:py-32">
          <div className={container}>
            <SectionHead
              eyebrow="Business outcomes"
              title={
                <>
                  Turn conversations into <Accent>value-driven outcomes</Accent>
                </>
              }
              body="Messaging is more than notifications. Meet customers at every stage of their journey with automated follow-ups, timely updates, targeted campaigns and interactive experiences."
              className="mb-14"
            />
            <FeatureAccordion items={OUTCOMES} />
          </div>
        </section>

        {/* 4 · Channels */}
        <section id="channels" className={`${container} scroll-mt-20 py-24 lg:py-32`}>
          <SectionHead
            eyebrow="Rich customer experiences"
            title={
              <>
                One brand, <Accent>multiple ways</Accent> to create rich customer experiences
              </>
            }
            body="Not every interaction belongs on the same platform. Claritel brings SMS, WhatsApp Business API and RCS together, so one setup covers promotional campaigns, purchase alerts and two-way conversations."
            className="mb-14"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {CHANNELS.map((c, i) => (
              <BentoCard
                key={c.name}
                className={`${c.span} ${i === 0 ? "sm:col-span-2" : ""}`}
                dark={c.dark}
                icon={c.icon}
                title={c.name}
                tag={`Journey stage: ${c.stage}`}
                body={
                  <>
                    <span className={`block font-medium ${c.dark ? "text-white" : "text-[#070706]"}`}>{c.headline}</span>
                    <span className="mt-1 block">{c.body}</span>
                  </>
                }
                visual={<ChannelArt icon={c.icon} caps={c.caps} tilt={[-4, 3, -2, 4][i]} dark={c.dark} />}
              />
            ))}
          </div>
        </section>

        {/* 5 · Why Claritel */}
        <section id="why-claritel" className="scroll-mt-20 border-y border-[#e5e5df] bg-white py-24 lg:py-32">
          <div className={container}>
            <CardCarousel
              cards={WHY}
              header={
                <SectionHead
                  align="left"
                  eyebrow="Why Claritel"
                  title={
                    <>
                      Your existing dialer, <Accent>with more ways to connect</Accent>
                    </>
                  }
                />
              }
            />
          </div>
        </section>

        {/* 6 · How it works */}
        <section id="how-it-works" className={`${container} scroll-mt-20 py-24 lg:py-32`}>
          <SectionHead
            align="center"
            eyebrow="How Claritel works"
            title={
              <>
                From connected channels to <Accent>measurable engagement</Accent>
              </>
            }
            className="mb-14"
          />
          <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            <span
              aria-hidden="true"
              className="absolute left-[10%] right-[10%] top-[52px] hidden border-t border-dashed border-[#c4c4ec] lg:block"
            />
            {STEPS.map((st, i) => (
              <li key={st.title} className={`${rd.card} relative flex flex-col items-center p-6 text-center`}>
                <span className="font-mono text-[12px] font-semibold tracking-[0.04em] text-[#7373c5]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-3">
                  <GlossyTile icon={st.icon} size={52} tilt={[-4, 3, -2, 4, -3][i]} />
                </span>
                <h3 className="mt-5 text-[17px] font-medium leading-snug tracking-tight text-[#070706]">{st.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#64645d]">{st.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex justify-center">
            <TextLink href="/claralens">Measure conversation quality with Claralens</TextLink>
          </div>
        </section>

        {/* 7 · CTA */}
        <section className={`${container} pb-24 lg:pb-32`}>
          <WaveCta
            title="Bring every messaging channel into one conversation"
            body="Add WhatsApp, RCS and SMS to the stack you already run, and let AI agents keep every lead warm."
            primary={{ href: DEMO_URL, label: "Book a free demo" }}
            secondary={{ href: "/ai-voice-agent", label: "See the AI voice agent" }}
          />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
