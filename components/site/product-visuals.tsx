/*
 * Artwork for the AI Voice Agent product page, drawn in HTML/CSS so the page
 * needs no screenshots. Sample conversations are illustrative.
 */
import { Icon } from "@/components/icon";
import { meshStyle } from "@/components/site/ui";
import { Waveform } from "@/components/site/visuals";

const glass = "rounded-2xl border border-border-subdued bg-surface-overlay backdrop-blur";

/* ---------------------------------------------------------------------------
   Hero: a call Clara picked up
   ------------------------------------------------------------------------- */

export function LiveCallCard() {
  return (
    <div className={`${glass} w-full max-w-md p-5 shadow-[0_30px_80px_-20px_color-mix(in_srgb,var(--color-brand-5)_80%,transparent)] sm:p-6`}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="relative flex size-11 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand-50/30 motion-reduce:animate-none" />
            <span className="clara-orb relative flex size-11 items-center justify-center">
              <Icon name="call" size={20} className="text-content-brand" />
            </span>
          </span>
          <div>
            <p className="text-sm font-medium text-content-primary">Incoming call · 11:42 PM</p>
            <p className="text-xs text-content-secondary">After hours, answered by Clara</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-success-subdued px-2.5 py-1 text-xs font-medium text-content-success">
          <span className="size-1.5 rounded-full bg-current" />
          Live
        </span>
      </div>

      <Waveform bars={44} className="mt-5 h-10" barClassName="bg-brand-50/70" />

      <div className="mt-5 flex flex-col gap-3 text-sm">
        <p className="max-w-[85%] rounded-2xl rounded-tl-sm bg-surface-secondary px-4 py-2.5 text-content-primary">
          Hi, I saw your ad. Can someone tell me about the home loan offer?
        </p>
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-surface-brand-subdued px-4 py-2.5 text-content-primary">
          Of course. I can walk you through it right now. May I know the loan amount you have in mind?
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-border-subdued pt-4">
        {[
          { icon: "psychology", label: "Intent: Home loan inquiry" },
          { icon: "person_add", label: "Lead captured" },
          { icon: "event", label: "Callback booked" },
        ].map((c) => (
          <span
            key={c.label}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-subdued px-3 py-1 text-xs text-content-primary"
          >
            <Icon name={c.icon} size={14} className="text-brand-50" />
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Slider 2: priority-based escalation, as a branching workflow
   ------------------------------------------------------------------------- */

const CHECKS = [
  { icon: "psychology", label: "Understands intent" },
  { icon: "history", label: "Reads conversation context" },
  { icon: "priority_high", label: "Scores priority & sentiment" },
];

const BRANCHES = [
  {
    tone: "auto",
    icon: "task_alt",
    tag: "Routine query",
    title: "Resolved automatically by Clara",
    items: ["Policy or account status", "EMI and renewal dates", "Lead qualification", "Appointment booking"],
  },
  {
    tone: "human",
    icon: "support_agent",
    tag: "High stakes or complex",
    title: "Warm transfer to a human agent",
    items: ["Routed to the right team", "Full context passed via agent assist", "Customer never repeats themselves"],
  },
] as const;

function FlowNode({ icon, title, sub }: { icon: string; title: string; sub: string }) {
  return (
    <div className={`${glass} flex items-center gap-3 p-4`}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-secondary">
        <Icon name={icon} size={20} className="text-brand-50" />
      </span>
      <div>
        <p className="font-medium text-content-primary">{title}</p>
        <p className="text-sm text-content-secondary">{sub}</p>
      </div>
    </div>
  );
}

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
      className="flex flex-col lg:grid lg:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,1fr)_auto_minmax(0,1.25fr)] lg:items-stretch"
    >
      {/* Start */}
      <div className="flex flex-col justify-center">
        <FlowNode icon="ring_volume" title="Customer calls" sub="Inbound or outbound, any hour" />
      </div>

      <Connector />

      {/* Decision */}
      <div className="flex flex-col justify-center">
        <div className={`${glass} relative overflow-hidden p-5`}>
          <div className="flex items-center gap-3">
            <span className="clara-orb flex size-10 shrink-0 items-center justify-center">
              <Icon name="graphic_eq" size={20} className="text-content-brand" />
            </span>
            <p className="font-medium text-content-primary">Clara analyses the call</p>
          </div>
          <ul className="mt-4 flex flex-col gap-2">
            {CHECKS.map((c) => (
              <li key={c.label} className="flex items-center gap-2 text-sm text-content-secondary">
                <Icon name={c.icon} size={16} className="text-brand-50" />
                {c.label}
              </li>
            ))}
          </ul>
        </div>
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
            className={`${glass} p-5 ${b.tone === "human" ? "border-brand-50/50" : ""}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  b.tone === "auto"
                    ? "bg-surface-success-subdued text-content-success"
                    : "bg-surface-brand-subdued text-content-brand"
                }`}
              >
                {b.tag}
              </span>
              <Icon name={b.icon} size={22} className={b.tone === "auto" ? "text-content-success" : "text-brand-50"} />
            </div>
            <p className="mt-3 text-lg font-medium leading-snug text-content-primary">{b.title}</p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {b.items.map((it) => (
                <li key={it} className="flex items-start gap-2 text-sm text-content-secondary">
                  <Icon name="check" size={16} className="mt-0.5 text-content-secondary" />
                  {it}
                </li>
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

const TRANSCRIPT: { who: "caller" | "clara"; lang: string; text: string }[] = [
  { who: "caller", lang: "Hindi", text: "Hello, mujhe apni EMI ki date change karni hai." },
  { who: "clara", lang: "Hindi", text: "Bilkul. Aapki agli EMI 5 tareekh ko due hai. Aap kaunsi date prefer karenge?" },
  { who: "caller", lang: "English", text: "Can you make it the 15th? And send the details on WhatsApp." },
  { who: "clara", lang: "English", text: "Done. Your request for the 15th is raised, and the details are on WhatsApp." },
];

export function IntentTranscript() {
  return (
    <figure className="clara-card grid overflow-hidden lg:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-3 p-6 sm:p-8">
        <figcaption className="mb-2 flex items-center gap-2 text-sm text-content-secondary">
          <Icon name="translate" size={18} className="text-brand-25" />
          Sample call · Hindi ↔ English
        </figcaption>
        {TRANSCRIPT.map((line, i) => {
          const switched = i > 0 && TRANSCRIPT[i - 1].lang !== line.lang;
          return (
            <div key={line.text}>
              {switched && (
                <p className="my-2 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-brand-25">
                  <span className="h-px flex-1 bg-border-divider" />
                  Language switched mid-call
                  <span className="h-px flex-1 bg-border-divider" />
                </p>
              )}
              <div className={`flex flex-col gap-1 ${line.who === "clara" ? "items-end" : "items-start"}`}>
                <span className="text-xs text-content-secondary">
                  {line.who === "clara" ? "Clara" : "Customer"} · {line.lang}
                </span>
                <p
                  className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-[15px] ${
                    line.who === "clara"
                      ? "rounded-tr-sm bg-surface-brand text-content-on-brand"
                      : "rounded-tl-sm bg-surface-secondary text-content-primary"
                  }`}
                >
                  {line.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="clara-mesh dark flex flex-col gap-6 bg-surface-background p-6 text-content-primary sm:p-8"
        style={meshStyle("/backgrounds/panel-mesh.webp", { ratio: "6 / 5", size: "150%", y: "35%" })}
      >
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-50">Intent understood</p>
          <ul className="mt-3 flex flex-col gap-2">
            {["Change EMI date", "Share details on WhatsApp"].map((t) => (
              <li key={t} className={`${glass} flex items-center gap-2 px-3 py-2 text-sm`}>
                <Icon name="psychology" size={16} className="text-brand-50" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-50">Actions triggered</p>
          <ul className="mt-3 flex flex-col gap-2">
            {[
              { icon: "database", t: "Fetched the next due date" },
              { icon: "assignment", t: "Raised a service request" },
              { icon: "chat", t: "Sent a WhatsApp message" },
            ].map((a) => (
              <li key={a.t} className="flex items-center gap-2 text-sm text-content-secondary">
                <Icon name="check_circle" size={16} className="text-content-success" />
                {a.t}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-auto text-sm text-content-secondary">No keywords. No menu. No script.</p>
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

      <div
        className="clara-mesh dark flex flex-col rounded-3xl bg-surface-background p-7 text-content-primary"
        style={meshStyle("/backgrounds/card-mesh.webp", { ratio: "9 / 7", size: "70%" })}
      >
        <p className="flex items-center gap-2 text-sm font-medium text-brand-50">
          <Icon name="graphic_eq" size={18} />
          Clara, conversational AI voicebot
        </p>
        <div className="mt-6 flex flex-col gap-3 text-sm">
          <p className="max-w-[90%] rounded-2xl rounded-tl-sm bg-surface-secondary px-4 py-2.5">
            I need to get my car serviced this Saturday morning.
          </p>
          <p className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-surface-brand-subdued px-4 py-2.5">
            Saturday has 10:00 and 11:30 open. Shall I book 10:00 for you?
          </p>
        </div>
        <p className="mt-auto flex items-center gap-2 pt-6 text-sm">
          <Icon name="event_available" size={18} className="text-content-success" />
          Booked, confirmed, and updated in the CRM.
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Slider 5: one engine connecting CRM, telephony and workflows
   ------------------------------------------------------------------------- */

const HUB_SIDES: { title: string; items: { icon: string; label: string }[] }[] = [
  {
    title: "Customer data",
    items: [
      { icon: "cloud", label: "Salesforce" },
      { icon: "hub", label: "Zoho CRM" },
      { icon: "filter_alt", label: "LeadSquared" },
      { icon: "add_circle", label: "Your preferred CRM" },
    ],
  },
  {
    title: "Calling & workflows",
    items: [
      { icon: "cloud_sync", label: "Cloud telephony" },
      { icon: "dialpad", label: "Dialer" },
      { icon: "webhook", label: "APIs & webhooks" },
      { icon: "account_tree", label: "Business workflows" },
    ],
  },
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
            <ul className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {side.items.map((it) => (
                <li key={it.label} className={`flex items-center ${s === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                  <span className={`${glass} flex flex-1 items-center gap-2.5 px-4 py-3 text-sm font-medium ${s === 0 ? "" : "lg:flex-row"}`}>
                    <Icon name={it.icon} size={18} className="text-brand-50" />
                    {it.label}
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

      <ol className="mt-10 grid gap-3 border-t border-border-subdued pt-8 sm:grid-cols-4">
        {["First call", "Customer data fetched", "Workflow triggered", "Final resolution"].map((step, i) => (
          <li key={step} className="flex items-center gap-3 text-sm">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-secondary text-xs font-medium text-brand-50">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </figure>
  );
}
