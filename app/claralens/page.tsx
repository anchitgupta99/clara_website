import type { Metadata } from "next";
import { Icon } from "@/components/icon";
import { CARD, StatusPill, type Tone } from "@/components/site/clara-ui";
import {
  BatchReport,
  ChannelScores,
  CoverageGrid,
  DeploymentCard,
  DetectorCard,
  OversightList,
  QaComparison,
  QualityScorecard,
  SentimentTranscript,
  TemplateCard,
} from "@/components/site/claralens-visuals";
import { Accent, BentoCard, GlossyTile, ProductHero, SectionHead, StatsBand, WaveCta, rd } from "@/components/site/redesign";
import { CardCarousel, FeatureAccordion } from "@/components/site/redesign-client";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { container } from "@/components/site/ui";

/* ---------------------------------------------------------------------------
   Links: set these before launch
   ------------------------------------------------------------------------- */

/** "Watch Claralens": product video or demo. Brief: "Watch Claralens at Work", cut to two words. */
const DEMO_VIDEO_URL = "#contact";
const DEMO_URL = "mailto:hello@claritel.ai";

/* ---------------------------------------------------------------------------
   SEO
   ------------------------------------------------------------------------- */

const DESCRIPTION =
  "Claralens is enterprise auto quality for contact centers: automated call quality monitoring across human agents and AI bots, with custom detectors for quality, compliance and sentiment, ZTP flags, predicted CSAT and batch-wise reports.";

export const metadata: Metadata = {
  title: "Auto Quality & Call Quality Monitoring for Enterprises | Claralens",
  description: DESCRIPTION,
  keywords: [
    "auto quality",
    "automated call quality monitoring",
    "call quality monitoring tool",
    "AI call quality assurance",
    "conversation evaluation",
    "customer interaction analytics",
    "contact center quality management",
    "auto QA for BFSI collection calls",
    "ZTP compliance monitoring",
    "omnichannel quality intelligence",
    "predicted CSAT",
    "Convin alternative",
  ],
  alternates: { canonical: "/claralens" },
  openGraph: {
    title: "Claralens: Auto Quality for Enterprises at Scale",
    description: DESCRIPTION,
    type: "website",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Claralens Auto Quality",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: DESCRIPTION,
  provider: { "@type": "Organization", name: "Claritel.ai", url: "https://claritel.ai" },
  featureList: [
    "Automated evaluation of human agent and AI bot conversations",
    "Custom prompts, detectors and evaluation templates",
    "Zero Tolerance Policy (ZTP) and critical error flags",
    "Predicted CSAT, sentiment shifts and escalation risk",
    "Omnichannel evaluation across voice, WhatsApp, email and RCS",
    "Sampling rules, audit mode and rebuttals for human oversight",
    "Batch-wise and parameter-wise reports",
  ],
};

/* ---------------------------------------------------------------------------
   Content
   ------------------------------------------------------------------------- */

const OUTCOMES = [
  {
    icon: "trending_up",
    title: "Improves ROI",
    body: "Find missed sales opportunities, weaker outbound calls and agent performance gaps. Quality scores and parameter-wise reports show what is holding outcomes back.",
  },
  {
    icon: "savings",
    title: "Reduces operational overhead",
    body: "Manual reviews need time, dedicated QA teams, training and upkeep. Claralens automates evaluation for both AI and human agents.",
  },
  {
    icon: "gpp_maybe",
    title: "Quality assurance for high-stakes conversations",
    body: "A missed disclosure or a wrong commitment can become a compliance breach. Surface fatal errors, ZTP breaches and compliance gaps for human review.",
  },
  {
    icon: "sentiment_satisfied",
    title: "Better customer satisfaction and loyalty",
    body: "Reviewing 20 of 100 calls can't tell you how customers feel. Predicted CSAT, sentiment shifts and escalation risk show who needs attention.",
  },
  {
    icon: "monitoring",
    title: "Advanced analytics and actionable reporting",
    body: "Quality scores, agent performance, compliance and sentiment on one dashboard, with batch-wise and parameter-wise reports to spot trends.",
  },
];

const CAPABILITIES = [
  {
    eyebrow: "AI & speech intelligence",
    title: "Understand what goes on behind every conversation",
    icon: "neurology",
    chips: ["NLP", "Sentiment analysis", "Intent detection"],
    body: (
      <p>
        Claralens uses natural language processing, machine learning and sentiment analysis to read each conversation,
        find critical gaps and generate insights against your evaluation criteria.
      </p>
    ),
    visual: <SentimentTranscript />,
  },
  {
    eyebrow: "Custom prompts & frameworks",
    title: "Your quality benchmarks, not a generic checklist",
    icon: "tune",
    chips: ["Custom detectors", "Multiple AI models", "BFSI & non-BFSI templates"],
    body: (
      <p>
        Every enterprise has its own benchmarks. Set up custom prompts, choose from multiple AI models and create
        detectors, then configure parameters, templates and workflows.
      </p>
    ),
    visual: <TemplateCard />,
  },
  {
    eyebrow: "Omnichannel quality intelligence",
    title: "Evaluate every channel against the same criteria",
    icon: "hub",
    chips: ["Voice", "WhatsApp", "Email", "RCS"],
    body: (
      <p>
        Conversations go beyond voice calls. Evaluate WhatsApp, email and RCS against the same criteria, then compare
        performance and find gaps with omnichannel analytics.
      </p>
    ),
    visual: <ChannelScores />,
  },
  {
    eyebrow: "Flexible deployment",
    title: "Runs alone or inside the systems you already have",
    icon: "integration_instructions",
    chips: ["Standalone", "CRM", "Claritel suite"],
    body: (
      <p>
        Deploy Claralens as a standalone solution, inside your enterprise systems or CRM, or alongside Claritel&apos;s
        contact center suite, without overhauling operations.
      </p>
    ),
    visual: <DeploymentCard />,
  },
  {
    eyebrow: "Human oversight & evaluation",
    title: "A human look where the stakes are highest",
    icon: "manage_search",
    chips: ["Sampling rules", "Audit mode", "Rebuttals", "Calibration"],
    body: (
      <p>
        Sampling rules route selected interactions to human audits, rebuttals settle disputed scores, and human feedback
        keeps quality assessments accountable.
      </p>
    ),
    visual: <OversightList />,
  },
];

const USE_CASES: { icon: string; title: string; body: string; checks: [string, Tone, string][]; span: string; dark?: boolean }[] = [
  {
    icon: "account_balance",
    title: "BFSI collection calls",
    body: "Monitor verification, payment commitments, mandatory disclosures and collection policy; flag critical errors, ZTP and compliance breaches.",
    checks: [
      ["Identity verified", "success", "Pass"],
      ["Mandatory disclosure", "error", "ZTP"],
      ["Promise-to-pay captured", "success", "Pass"],
    ],
    span: "lg:col-span-3",
    dark: true,
  },
  {
    icon: "support_agent",
    title: "Customer care",
    body: "Assess query resolution, agent communication and escalation handling before gaps reach the customer.",
    checks: [
      ["Query resolved", "success", "Pass"],
      ["Escalation handled", "success", "Pass"],
      ["Empathy & tone", "warning", "3/5"],
    ],
    span: "lg:col-span-3",
  },
  {
    icon: "currency_exchange",
    title: "Refund and cancellation calls",
    body: "See how agents explain refund policies, share estimates and handle cancellation requests.",
    checks: [
      ["Policy explained", "success", "Pass"],
      ["Estimate shared", "warning", "Vague"],
    ],
    span: "lg:col-span-2",
  },
  {
    icon: "campaign",
    title: "Cold calling and outbound campaigns",
    body: "Check openings, pitch delivery, lead qualification and objection handling to find what moves conversions.",
    checks: [
      ["Opening", "success", "Pass"],
      ["Objection handling", "error", "Missed"],
    ],
    span: "lg:col-span-2",
  },
  {
    icon: "handshake",
    title: "Follow-up and sales calls",
    body: "Track how agents nurture leads, answer objections and guide next steps, and catch missed conversions.",
    checks: [
      ["Next step agreed", "success", "Pass"],
      ["Lead nurtured", "info", "82"],
    ],
    span: "lg:col-span-2",
  },
];

/** A use case's visual: its glossy tile over a short stack of Claralens checks. */
function UseCaseChecks({ icon, checks, tilt }: { icon: string; checks: [string, Tone, string][]; tilt: number }) {
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <GlossyTile icon={icon} size={56} tilt={tilt} />
      <ul className="w-full max-w-[300px] space-y-1.5">
        {checks.map(([label, tone, value]) => (
          <li key={label} className={`${CARD} flex items-center justify-between gap-3 px-3 py-2`}>
            <span className="text-[12.5px] font-medium text-[#23223a]">{label}</span>
            <StatusPill tone={tone}>{value}</StatusPill>
          </li>
        ))}
      </ul>
    </div>
  );
}

const WIDE = "w-full max-w-[780px] text-left";

/* ---------------------------------------------------------------------------
   Page
   ------------------------------------------------------------------------- */

export default function ClaralensPage() {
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
          badge={{ icon: "fact_check", label: "Claralens auto quality" }}
          title={
            <>
              Managing <Accent>auto quality</Accent> for enterprises at scale
            </>
          }
          description={
            <>
              <p>
                Evaluate customer conversations across human agents and AI bots with enterprise-grade automated call
                quality monitoring. Custom detectors assess quality, compliance and sentiment, flag critical errors, and
                turn interaction data into actionable insights.
              </p>
              <p className="text-[15px] text-[#64645d]">
                Deploy it within your existing systems or alongside Claritel&apos;s contact center solutions, and track
                audit coverage, ZTP flags and quality in batch-wise reports.
              </p>
            </>
          }
          cta={{ href: DEMO_VIDEO_URL, label: "Watch Claralens", icon: "play_arrow" }}
          aside="Human agents & AI bots"
          notch="Every conversation, scored."
          tabs={[
            { label: "Call scorecard", icon: "fact_check", content: <QualityScorecard /> },
            { label: "Quality reports", icon: "monitoring", content: <div className={WIDE}><BatchReport /></div> },
            { label: "Detectors", icon: "tune", content: <div className={WIDE}><DetectorCard /></div> },
          ]}
        />

        {/* 2 · Business outcomes */}
        <section id="outcomes" className={`${container} scroll-mt-20 py-24 lg:py-32`}>
          <CardCarousel
            cards={OUTCOMES}
            header={
              <SectionHead
                align="left"
                eyebrow="Call quality intelligence"
                title={
                  <>
                    Drive better business outcomes with <Accent>call quality intelligence</Accent>
                  </>
                }
                body={
                  <p className="max-w-2xl">
                    Forward-thinking enterprises monitor customer interactions to get the most out of them. Claralens uses
                    AI-automated call quality assurance to support better decisions in customer-facing operations.
                  </p>
                }
              />
            }
          />
        </section>

        {/* 3 · How it works */}
        <section id="how" className="scroll-mt-20 border-y border-[#e5e5df] bg-white py-24 lg:py-32">
          <div className={container}>
            <SectionHead
              eyebrow="Built for high-stakes conversations"
              title={
                <>
                  Trust Claralens call quality for <Accent>high-stakes conversations</Accent>
                </>
              }
              body="Five things make every score dependable, from how a conversation is read to who checks the result."
              className="mb-14"
            />
            <FeatureAccordion items={CAPABILITIES} />
          </div>
        </section>

        {/* 4 · Addressing skepticism */}
        <section id="why-auto-quality" className="scroll-mt-20 px-3 py-24 sm:px-6 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <StatsBand
              eyebrow="The blind spot"
              litIcon="visibility"
              title={
                <>
                  Manual QA reviews just 1–5% of calls. <Accent dark>What about the other 95%?</Accent>
                </>
              }
              body="Compliance breaches, coaching opportunities and CX issues go undetected on the calls nobody reviews."
              stats={[
                { value: "1–5%", label: "Calls reviewed by manual QA", note: "The rest are blind spots" },
                { value: "70–75%", label: "Queries resolved first time", note: "The rest risk satisfaction and loyalty" },
                { value: "+10%", label: "CSAT with auto call quality", note: "Higher scores across the board" },
                { value: "20–30%", label: "Lower QA costs", note: "With automated evaluation" },
              ]}
            >
              <div className="dark">
                <CoverageGrid />
              </div>
              <div className="mt-12 grid gap-6 border-t border-white/10 pt-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
                <p className="text-xl font-medium leading-snug text-white sm:text-2xl">
                  Dialers and voicebots scale your conversations.{" "}
                  <Accent dark>Auto quality makes sure every one of them is worth having.</Accent>
                </p>
                <p className="text-[15px] leading-relaxed text-white/60 lg:text-right">
                  67% of companies grew after monitoring customer feedback and improving how they collect it.
                </p>
              </div>
            </StatsBand>
          </div>
        </section>

        {/* 5 · Use cases */}
        <section id="use-cases" className={`${container} scroll-mt-20 pb-24 lg:pb-32`}>
          <SectionHead
            align="center"
            eyebrow="Auto quality for every conversation that matters"
            title={
              <>
                Different workflows, different standards, <Accent>one tool</Accent>
              </>
            }
            body="Every enterprise measures quality its own way. Claralens adapts its detectors and templates to the conversations you need to get right."
            className="mb-14"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {USE_CASES.map((u, i) => (
              <BentoCard
                key={u.title}
                className={u.span}
                dark={u.dark}
                title={u.title}
                body={u.body}
                visual={<UseCaseChecks icon={u.icon} checks={u.checks} tilt={[-4, 3, -2, 4, -3][i]} />}
              />
            ))}
          </div>
        </section>

        {/* 6 · CTA */}
        <section className={`${container} pb-24 lg:pb-32`}>
          <WaveCta
            title="Still weighing the revenue upside against the initial investment?"
            body="Don't let doubt hold you back. See Claralens score your own conversations."
            primary={{ href: DEMO_URL, label: "Book a free demo now" }}
            secondary={{ href: DEMO_VIDEO_URL, label: "Watch Claralens" }}
            footnote="Human agents and AI bots · BFSI and non-BFSI"
          />
        </section>

        {/* 7 · Claralens vs others */}
        <section id="compare" className="scroll-mt-20 border-t border-[#e5e5df] bg-white py-24 lg:py-32">
          <div className={container}>
            <SectionHead
              eyebrow="Claralens vs. others"
              title={
                <>
                  Is your dialer-integrated auto quality <Accent>holding back your analytics?</Accent>
                </>
              }
              body={
                <p>
                  A different approach to auto QA. Looking for a Convin alternative? See how Claralens approaches quality
                  intelligence.
                </p>
              }
              className="mb-12"
            />
            <QaComparison />
            <p className="mt-6 flex items-center gap-2 text-sm text-[#64645d]">
              <Icon name="info" size={16} className="text-[#7373c5]" />
              Capabilities depend on the platforms and sources you connect.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
