/*
 * Artwork for the AI Voice Agent product page, built from pieces of the real
 * Clara app (see clara-ui.tsx): call-record drawer, recording player,
 * transcript bubbles, analysis cards, intent chips and status pills. Sample
 * conversations are illustrative.
 */
import type { ReactNode } from "react";
import { Icon } from "@/components/icon";
import {
  AppWindow,
  Bubble,
  Glance,
  InsightCard,
  IntentChip,
  KeyPoint,
  MediaPlayer,
  NextStep,
  RecordDrawerHeader,
  StatusPill,
} from "@/components/site/clara-ui";
import { meshStyle } from "@/components/site/ui";

/** Section label inside a Clara panel ("At a glance", "Customer intent"…). */
function Label({ children }: { children: ReactNode }) {
  return <p className="text-[10px] font-bold uppercase tracking-[0.6px] text-[#8a8ab0]">{children}</p>;
}

/** The transcript panel's header: title, then a ghost "Copy" button. */
function TranscriptHead({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[13px] font-semibold text-[#23223a]">Transcript</span>
      {children ?? (
        <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[12px] font-medium text-[#6b6a86]">
          <Icon name="content_copy" size={14} />
          Copy
        </span>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Hero: a call Clara picked up, as its call record
   ------------------------------------------------------------------------- */

export function LiveCallCard() {
  return (
    <AppWindow className="w-full max-w-md text-left shadow-[0_30px_80px_-20px_color-mix(in_srgb,var(--color-brand-5)_80%,transparent)]">
      <RecordDrawerHeader tab="Record" name="Incoming call" sub="+91 98••• ••457 · 11:42 PM, after hours" />
      <div className="space-y-4 bg-[#fcfcfd] p-4">
        <MediaPlayer at={46} />
        <TranscriptHead />
        <div className="space-y-3">
          <Bubble time="0:04">Hi, I saw your ad. Can someone tell me about the home loan offer?</Bubble>
          <Bubble agent time="0:09" active>
            Of course. I can walk you through it right now. May I know the loan amount you have in mind?
          </Bubble>
        </div>
        <Glance>
          <IntentChip>Home loan inquiry</IntentChip>
          <StatusPill tone="success">Lead captured</StatusPill>
          <StatusPill tone="info">Callback booked</StatusPill>
        </Glance>
      </div>
    </AppWindow>
  );
}

/* ---------------------------------------------------------------------------
   Slider 2: priority-based escalation, as a branching workflow of Clara cards
   ------------------------------------------------------------------------- */

const CHECKS = ["Understands intent", "Reads conversation context", "Scores priority & sentiment"];

const BRANCHES = [
  {
    tone: "success",
    tag: "Routine query",
    icon: "task_alt",
    title: "Resolved automatically by Clara",
    items: ["Policy or account status", "EMI and renewal dates", "Lead qualification", "Appointment booking"],
  },
  {
    tone: "warning",
    tag: "High stakes or complex",
    icon: "support_agent",
    title: "Warm transfer to a human agent",
    items: ["Routed to the right team", "Full context passed via agent assist", "Customer never repeats themselves"],
  },
] as const;

/** Horizontal connector on large screens, a vertical one below. */
function Connector() {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 48 10" className="hidden h-3 w-12 self-center lg:block" preserveAspectRatio="none">
        <path d="M0 5 H48" className="clara-flow-line" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 10 32" className="mx-auto h-8 w-3 lg:hidden" preserveAspectRatio="none">
        <path d="M5 0 V32" className="clara-flow-line" />
      </svg>
    </>
  );
}

export function EscalationFlow() {
  return (
    <figure
      aria-label="Clara's escalation workflow: an incoming call is analysed for intent, context and priority, then either resolved automatically or handed to a human agent with full context."
      className="flex flex-col text-left lg:grid lg:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,1fr)_auto_minmax(0,1.25fr)] lg:items-stretch"
    >
      {/* Start: the call, as a call-records row */}
      <div className="flex flex-col justify-center">
        <div className="overflow-hidden rounded-xl border border-[#ece9f8] bg-white shadow-[0_1px_2px_rgba(27,27,60,0.04)]">
          <div className="flex items-center gap-3 bg-[linear-gradient(rgb(252,252,254)_0%,rgb(247,248,251)_100%)] px-4 py-3.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#dcd8ef] bg-[#eceaf6]">
              <Icon name="person" size={16} className="text-[#6b6a86]" />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#23223a]">Customer calls</p>
              <p className="text-[11px] text-[#9997b5]">Inbound or outbound, any hour</p>
            </div>
            <span className="ml-auto inline-flex items-center gap-1 text-[12px] text-[#3a3956]">
              <Icon name="call_received" size={14} className="text-[#4664b4]" />
              Inbound
            </span>
          </div>
        </div>
      </div>

      <Connector />

      {/* Decision: Clara's analysis card */}
      <div className="flex flex-col justify-center">
        <InsightCard icon="auto_awesome" title="Clara analyses the call">
          <ul className="space-y-2">
            {CHECKS.map((c) => (
              <KeyPoint key={c}>{c}</KeyPoint>
            ))}
          </ul>
        </InsightCard>
      </div>

      {/* Branch connector: one line in, two out */}
      <svg aria-hidden="true" viewBox="0 0 64 100" preserveAspectRatio="none" className="hidden w-16 self-stretch lg:block">
        <path d="M0 50 C32 50 32 25 64 25" className="clara-flow-line" />
        <path d="M0 50 C32 50 32 75 64 75" className="clara-flow-line" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 100 32" preserveAspectRatio="none" className="mx-auto h-8 w-1/2 lg:hidden">
        <path d="M50 0 C50 16 25 16 25 32" className="clara-flow-line" />
        <path d="M50 0 C50 16 75 16 75 32" className="clara-flow-line" />
      </svg>

      {/* Outcomes */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
        {BRANCHES.map((b) => (
          <div
            key={b.tag}
            className={`rounded-xl border bg-white p-4 shadow-[0_1px_2px_rgba(27,27,60,0.04)] ${
              b.tone === "warning" ? "border-[#7373c5] shadow-[0_2px_8px_-2px_rgba(70,70,143,0.25)]" : "border-[#ece9f8]"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <StatusPill tone={b.tone}>{b.tag}</StatusPill>
              <span className="flex size-6 items-center justify-center rounded-md bg-[#eeecfa]">
                <Icon name={b.icon} size={14} className="text-[#5b52b0]" />
              </span>
            </div>
            <p className="mt-3 text-[15px] font-semibold leading-snug text-[#23223a]">{b.title}</p>
            <ul className="mt-3 space-y-1.5">
              {b.items.map((it) => (
                <NextStep key={it}>{it}</NextStep>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* ---------------------------------------------------------------------------
   Slider 3: a Hinglish call, language switching mid-call
   ------------------------------------------------------------------------- */

const TRANSCRIPT: { who: "caller" | "clara"; lang: string; time: string; text: string }[] = [
  { who: "caller", lang: "Hindi", time: "0:03", text: "Hello, mujhe apni EMI ki date change karni hai." },
  { who: "clara", lang: "Hindi", time: "0:07", text: "Bilkul. Aapki agli EMI 5 tareekh ko due hai. Aap kaunsi date prefer karenge?" },
  { who: "caller", lang: "English", time: "0:15", text: "Can you make it the 15th? And send the details on WhatsApp." },
  { who: "clara", lang: "English", time: "0:19", text: "Done. Your request for the 15th is raised, and the details are on WhatsApp." },
];

export function IntentTranscript() {
  return (
    <figure className="overflow-hidden rounded-[18px] border border-[#ece9f8] bg-white text-left shadow-[0px_1px_3px_rgba(27,27,60,0.06),0px_10px_30px_-8px_rgba(70,70,143,0.16)]">
      <RecordDrawerHeader tab="Record" name="Priya Sharma" sub="+91 97••• ••318 · Hindi ↔ English" />
      <div className="grid lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-3 p-5 sm:p-6">
          <TranscriptHead>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6b6a86]">
              <Icon name="translate" size={14} className="text-[#7373c5]" />
              Sample call
            </span>
          </TranscriptHead>
          {TRANSCRIPT.map((line, i) => {
            const switched = i > 0 && TRANSCRIPT[i - 1].lang !== line.lang;
            return (
              <div key={line.text}>
                {switched && (
                  <p className="my-2 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.6px] text-[#7373c5]">
                    <span className="h-px flex-1 bg-[#ece9f8]" />
                    Language switched mid-call
                    <span className="h-px flex-1 bg-[#ece9f8]" />
                  </p>
                )}
                <Bubble agent={line.who === "clara"} time={`${line.time} · ${line.lang}`}>
                  {line.text}
                </Bubble>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 border-t border-[#ece9f8] bg-[#fcfcfd] p-5 sm:p-6 lg:border-l lg:border-t-0">
          <Glance>
            <StatusPill tone="success">Positive</StatusPill>
            <StatusPill tone="success">Resolved</StatusPill>
            <StatusPill tone="neutral">2 languages</StatusPill>
          </Glance>
          <InsightCard icon="summarize" title="Customer intent">
            <div className="flex flex-wrap gap-1.5">
              <IntentChip>Change EMI date</IntentChip>
              <IntentChip>Share details on WhatsApp</IntentChip>
            </div>
          </InsightCard>
          <InsightCard icon="checklist" title="Actions triggered" count={3}>
            <ul className="space-y-2">
              <KeyPoint>Fetched the next due date</KeyPoint>
              <KeyPoint>Raised a service request</KeyPoint>
              <KeyPoint>Sent a WhatsApp message</KeyPoint>
            </ul>
          </InsightCard>
          <p className="mt-auto pt-1 text-[12px] text-[#6b6a86]">No keywords. No menu. No script.</p>
        </div>
      </div>
    </figure>
  );
}

/* ---------------------------------------------------------------------------
   Slider 4: traditional IVR vs conversational Clara
   ------------------------------------------------------------------------- */

export function IvrVsClara() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="flex flex-col rounded-3xl border border-border-divider bg-surface-secondary p-7">
        <p className="flex items-center gap-2 text-sm font-medium text-content-secondary">
          <Icon name="dialpad" size={18} />
          Traditional IVR
        </p>
        <ul className="mt-6 flex flex-col gap-2 font-mono text-sm text-content-secondary">
          {["Press 1 for sales", "Press 2 for service requests", "Press 3 for appointments", "Press 9 to repeat this menu"].map(
            (o) => (
              <li key={o} className="rounded-xl border border-dashed border-border-divider px-4 py-2.5">
                {o}
              </li>
            ),
          )}
        </ul>
        <p className="mt-auto flex items-center gap-2 pt-6 text-sm text-content-secondary">
          <Icon name="call_end" size={18} className="text-content-error" />
          Caller guesses the path, waits, or hangs up.
        </p>
      </div>

      {/* Clara: the same request, as its call record on a brand panel */}
      <div
        className="clara-mesh dark flex flex-col rounded-3xl bg-surface-background p-5 sm:p-7"
        style={meshStyle("/backgrounds/card-mesh.webp", { ratio: "9 / 7", size: "70%" })}
      >
        <p className="mb-4 flex items-center gap-2 text-sm font-medium text-brand-50">
          <Icon name="graphic_eq" size={18} />
          Clara, conversational AI voicebot
        </p>
        <AppWindow className="flex flex-1 flex-col text-left">
          <div className="flex flex-1 flex-col gap-3 p-4">
            <TranscriptHead>
              <IntentChip>Book car service</IntentChip>
            </TranscriptHead>
            <Bubble time="0:02">I need to get my car serviced this Saturday morning.</Bubble>
            <Bubble agent time="0:05">
              Saturday has 10:00 and 11:30 open. Shall I book 10:00 for you?
            </Bubble>
            <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-[#f0eff7] pt-3">
              <StatusPill tone="success">Booked</StatusPill>
              <StatusPill tone="success">Confirmed</StatusPill>
              <StatusPill tone="info">CRM updated</StatusPill>
            </div>
          </div>
        </AppWindow>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Slider 5: one engine connecting CRM, telephony and workflows
   ------------------------------------------------------------------------- */

const HUB_SIDES: { title: string; items: { icon: string; label: string; sub: string }[] }[] = [
  {
    title: "Customer data",
    items: [
      { icon: "cloud", label: "Salesforce", sub: "CRM" },
      { icon: "hub", label: "Zoho CRM", sub: "CRM" },
      { icon: "filter_alt", label: "LeadSquared", sub: "CRM" },
      { icon: "add_circle", label: "Your preferred CRM", sub: "Custom" },
    ],
  },
  {
    title: "Calling & workflows",
    items: [
      { icon: "cloud_sync", label: "Cloud telephony", sub: "Voice" },
      { icon: "dialpad", label: "Dialer", sub: "Voice" },
      { icon: "webhook", label: "APIs & webhooks", sub: "Functions" },
      { icon: "account_tree", label: "Business workflows", sub: "Workflows" },
    ],
  },
];

const STEPS = [
  ["call", "First call"],
  ["database", "Customer data fetched"],
  ["bolt", "Workflow triggered"],
  ["task_alt", "Final resolution"],
];

export function IntegrationHub() {
  return (
    <figure
      aria-label="Clara at the centre, connected to Salesforce, Zoho CRM, LeadSquared and other CRMs on one side, and to cloud telephony, a dialer, APIs and business workflows on the other."
      className="clara-mesh dark rounded-[28px] bg-surface-background p-6 text-content-primary sm:p-10"
      style={meshStyle("/backgrounds/panel-mesh.webp", { ratio: "6 / 5", size: "55%", mobileSize: "200%", y: "45%" })}
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-0">
        {HUB_SIDES.map((side, s) => (
          <div key={side.title} className={s === 0 ? "lg:order-1" : "lg:order-3"}>
            <p className={`mb-4 text-xs font-medium uppercase tracking-[0.18em] text-brand-50 ${s === 0 ? "lg:text-right" : ""}`}>
              {side.title}
            </p>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {side.items.map((it) => (
                <li key={it.label} className={`flex items-center ${s === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                  {/* A Functions-page list item */}
                  <span className="flex flex-1 items-center gap-3 rounded-xl border border-[#ece9f8] bg-[#fdfdff] px-3 py-2.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_-2px_rgba(70,70,143,0.15)]">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#eeecfa]">
                      <Icon name={it.icon} size={16} className="text-[#5b52b0]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-semibold text-[#23223a]">{it.label}</span>
                      <span className="block text-[11px] text-[#9997b5]">{it.sub}</span>
                    </span>
                    <span className="ml-auto inline-flex size-2 shrink-0 rounded-full bg-[#2f9e63] shadow-[0_0_0_3px_#e8f6ee]" />
                  </span>
                  <span className="hidden h-px w-10 bg-gradient-to-r from-brand-50/20 via-brand-50/70 to-brand-50/20 lg:block" />
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="order-first flex justify-center lg:order-2">
          <div className="relative flex size-44 items-center justify-center rounded-full border border-border-subdued sm:size-52">
            <div className="absolute inset-4 rounded-full border border-brand-50/30" />
            <div className="clara-orb flex size-24 flex-col items-center justify-center shadow-[0_0_80px_color-mix(in_srgb,var(--color-brand-25)_70%,transparent)] sm:size-28">
              <Icon name="graphic_eq" size={32} className="text-content-brand" />
              <span className="text-sm font-bold text-content-brand">Clara</span>
            </div>
          </div>
        </div>
      </div>

      {/* The journey, as the agent builder's setup stepper */}
      <div className="mt-10 rounded-[18px] border border-[#ece9f8] bg-white p-3 text-left shadow-[0px_10px_30px_-8px_rgba(70,70,143,0.3)]">
        <div className="px-2 pb-2 pt-1">
          <Label>Every call</Label>
        </div>
        <ol className="grid gap-1 sm:grid-cols-4">
          {STEPS.map(([icon, step], i) => {
            const last = i === STEPS.length - 1;
            return (
              <li
                key={step}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 ${last ? "bg-[#f0eef9]" : ""}`}
              >
                <span className="relative">
                  <span className="clara-brand-cta size-[38px]! rounded-full! p-0!">
                    <Icon name={icon} size={18} />
                  </span>
                  {!last && (
                    <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full border-2 border-white bg-[#22c55e]">
                      <Icon name="check" size={10} className="text-white" />
                    </span>
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] text-[#8a8ab0]">Step {i + 1}</span>
                  <span className={`block text-[13px] font-semibold leading-tight ${last ? "text-[#2d2d5f]" : "text-[#3a3956]"}`}>
                    {step}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}
