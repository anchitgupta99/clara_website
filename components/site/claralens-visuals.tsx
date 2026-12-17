/*
 * Artwork for the Claralens (auto quality) product page, drawn as screens of
 * the Clara app with the same pieces as the voice agent page (clara-ui.tsx):
 * call-record drawer, app window, KPI cards, data table, insight cards and
 * status pills. Scores, flags and batch numbers are illustrative.
 */
import type { ReactNode } from "react";
import { Icon } from "@/components/icon";
import {
  AppWindow,
  BRAND_FILL,
  Bubble,
  CARD,
  Glance,
  InsightCard,
  IntentChip,
  KpiCard,
  NextStep,
  RecordDrawerHeader,
  StatusPill,
  TABLE_HEAD,
  TABLE_ROW,
  WINDOW,
  type Tone,
} from "@/components/site/clara-ui";

const QUALITY_TABS: [string, string][] = [
  ["Record", "graphic_eq"],
  ["Quality", "fact_check"],
  ["History", "history"],
];

function Label({ children }: { children: ReactNode }) {
  return <p className="text-[10px] font-bold uppercase tracking-[0.6px] text-[#8a8ab0]">{children}</p>;
}

/** The app's progress bar (campaign progress), tinted by tone. */
function Bar({ value, tone = "brand" }: { value: number; tone?: "brand" | "error" | "warning" }) {
  const fill = tone === "error" ? "bg-[#e05a5d]" : tone === "warning" ? "bg-[#e8b955]" : "bg-[#b4b4ec]";
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#f0eff7]">
      <div className={`h-full rounded-full ${fill}`} style={{ width: `${Math.max(value, 3)}%` }} />
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Hero: a call record, open on its Quality tab
   ------------------------------------------------------------------------- */

const PARAMS: { name: string; score: number; tone?: "error" | "warning" }[] = [
  { name: "Greeting & verification", score: 100 },
  { name: "Mandatory disclosure", score: 0, tone: "error" },
  { name: "Objection handling", score: 78 },
  { name: "Empathy & tone", score: 92 },
  { name: "Payment commitment", score: 64, tone: "warning" },
];

export function QualityScorecard() {
  return (
    <AppWindow className="w-full max-w-md text-left shadow-[0_30px_80px_-20px_color-mix(in_srgb,var(--color-brand-5)_80%,transparent)]">
      <RecordDrawerHeader
        tab="Quality"
        tabs={QUALITY_TABS}
        name="Amit Verma"
        channel="Human agent"
        sub="Collections · Batch Dec-W2 · 4:06 min"
      />
      <div className="space-y-3 bg-[#fcfcfd] p-4">
        <Glance>
          <StatusPill tone="warning">Score 72/100</StatusPill>
          <StatusPill tone="error">1 ZTP breach</StatusPill>
          <StatusPill tone="neutral">CSAT 3.4 predicted</StatusPill>
          <IntentChip>Sentiment dipped</IntentChip>
        </Glance>

        <InsightCard icon="checklist" title="Parameter scores" count={PARAMS.length}>
          <ul className="space-y-2.5">
            {PARAMS.map((p) => (
              <li key={p.name}>
                <div className="mb-1 flex justify-between text-[12px]">
                  <span className="text-[#3a3956]">{p.name}</span>
                  <span className={`font-semibold tabular-nums ${p.tone === "error" ? "text-[#b23336]" : "text-[#23223a]"}`}>
                    {p.score}
                  </span>
                </div>
                <Bar value={p.score} tone={p.tone} />
              </li>
            ))}
          </ul>
        </InsightCard>

        <InsightCard icon="gpp_maybe" title="Critical flags" count={1}>
          <p className="text-[12.5px] font-medium text-[#b23336]">Mandatory disclosure not read out · 0:42</p>
          <ul className="mt-2 space-y-1.5">
            <NextStep>Sent to the human audit queue</NextStep>
          </ul>
        </InsightCard>
      </div>
    </AppWindow>
  );
}

/* ---------------------------------------------------------------------------
   Outcomes: the Quality reports screen
   ------------------------------------------------------------------------- */

const BATCH = [
  { name: "Dec-W3", calls: 4210, score: 84, ztp: 2, status: ["success", "Completed"] },
  { name: "Dec-W2", calls: 3980, score: 76, ztp: 9, status: ["success", "Completed"] },
  { name: "Dec-W1", calls: 4105, score: 81, ztp: 4, status: ["info", "In audit"] },
] as const;

export function BatchReport() {
  return (
    <AppWindow icon="monitoring" title="Quality reports" className="text-left">
      <div className="grid grid-cols-3 gap-3 px-6">
        <KpiCard icon="fact_check" label="Audit coverage" value="100%" sub="12,295 calls" />
        <KpiCard icon="star" label="Avg quality score" value="80" sub="Last 3 batches" delta={{ up: true, text: "8", good: true }} />
        <KpiCard icon="gpp_maybe" label="ZTP flags" value="15" sub="Sent for review" delta={{ up: false, text: "7", good: true }} />
      </div>
      <div className="m-6 overflow-x-auto rounded-lg border border-[#e7e8f0]">
        <table className="w-full border-collapse whitespace-nowrap text-left">
          <thead>
            <tr className={TABLE_HEAD}>
              {["Batch", "Calls", "Avg score", "ZTP", "Status"].map((h) => (
                <th key={h} className="px-3 py-2.5 first:pl-4 last:pr-4">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BATCH.map((b) => (
              <tr key={b.name} className={TABLE_ROW}>
                <td className="px-3 py-3 pl-4 text-[13px] font-medium text-[#181a1b]">{b.name}</td>
                <td className="px-3 py-3 text-[13px] tabular-nums text-[#3a3956]">{b.calls.toLocaleString("en-IN")}</td>
                <td className="px-3 py-3">
                  <div className="flex min-w-[90px] flex-col gap-1">
                    <span className="text-[11px] tabular-nums text-[#61676b]">{b.score}/100</span>
                    <Bar value={b.score} />
                  </div>
                </td>
                <td className="px-3 py-3 text-[13px] tabular-nums text-[#3a3956]">{b.ztp}</td>
                <td className="px-3 py-3 pr-4">
                  <StatusPill tone={b.status[0]}>{b.status[1]}</StatusPill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppWindow>
  );
}

/* ---------------------------------------------------------------------------
   Skepticism: 100 calls, manual sampling vs auto quality
   ------------------------------------------------------------------------- */

const SAMPLED = new Set([7, 23, 41, 66, 88]);

export function CoverageGrid() {
  return (
    <figure
      aria-label="Out of 100 calls, manual QA reviews about five. Claralens evaluates all 100."
      className="grid gap-4 sm:grid-cols-2"
    >
      {[
        { title: "Manual QA", sub: "~5 of 100 calls reviewed", auto: false },
        { title: "Claralens auto quality", sub: "100 of 100 calls evaluated", auto: true },
      ].map((g) => (
        <div
          key={g.title}
          className={`rounded-2xl border p-5 ${g.auto ? "border-brand-50/60 bg-surface-brand-subdued/10" : "border-border-subdued bg-surface-primary"}`}
        >
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <p className="font-medium text-content-primary">{g.title}</p>
            <p className="text-xs text-content-secondary">{g.sub}</p>
          </div>
          <div className="grid grid-cols-10 gap-1.5">
            {Array.from({ length: 100 }, (_, i) => {
              const on = g.auto || SAMPLED.has(i);
              const flagged = g.auto && (i === 12 || i === 57 || i === 79);
              return (
                <span
                  key={i}
                  className={`aspect-square rounded-[3px] ${flagged ? "bg-[#ff877a]" : on ? "bg-brand-50" : "bg-white/10"}`}
                />
              );
            })}
          </div>
          {g.auto && (
            <p className="mt-4 flex items-center gap-2 text-xs text-content-secondary">
              <span className="size-2.5 rounded-[2px] bg-[#ff877a]" /> Critical errors flagged for human review
            </p>
          )}
        </div>
      ))}
    </figure>
  );
}

/* ---------------------------------------------------------------------------
   How: human oversight and evaluation, as Clara cards
   ------------------------------------------------------------------------- */

const OVERSIGHT: { icon: string; title: string; body: string; tag: string }[] = [
  { icon: "fact_check", title: "Automated evaluation", tag: "Scored", body: "Claralens scores interactions against quality detectors and checkpoints." },
  { icon: "filter_alt", title: "Sampling rules", tag: "10% sampled", body: "Interactions are routed to the human audit queue by configured sampling percentages." },
  { icon: "manage_search", title: "Audit mode", tag: "In audit", body: "QA analysts review selected interactions and examine the evaluation results." },
  { icon: "forum", title: "Rebuttals", tag: "Disputed", body: "Disputed evaluations are raised through the rebuttals workflow for another look." },
  { icon: "balance", title: "Quality calibration", tag: "Calibrated", body: "Human reviews keep scoring consistent and aligned with your quality standards." },
];

const OVERSIGHT_TONE = ["success", "info", "info", "warning", "success"] as const;

export function OversightFlow() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {OVERSIGHT.map((s, i) => (
        <li key={s.title} className={`${CARD} relative overflow-visible! p-4 text-left`}>
          <div className="flex items-center justify-between">
            <span className={`flex size-9 items-center justify-center rounded-xl ${BRAND_FILL}`}>
              <Icon name={s.icon} size={18} className="text-white" />
            </span>
            <span className="font-mono text-[11px] text-[#9997b5]">0{i + 1}</span>
          </div>
          <p className="mt-3 text-[14px] font-semibold text-[#23223a]">{s.title}</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-[#61676b]">{s.body}</p>
          <div className="mt-3">
            <StatusPill tone={OVERSIGHT_TONE[i]}>{s.tag}</StatusPill>
          </div>
          {i < OVERSIGHT.length - 1 && (
            <span className="absolute -right-[15px] top-1/2 z-10 hidden size-6 -translate-y-1/2 items-center justify-center rounded-full border border-[#ece9f8] bg-white lg:flex">
              <Icon name="arrow_forward" size={14} className="text-[#7373c5]" />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

/* ---------------------------------------------------------------------------
   Custom prompts: the Detectors screen (list + detail, like Functions)
   ------------------------------------------------------------------------- */

const DETECTORS: { name: string; scope: string; fatal?: boolean }[] = [
  { name: "Mandatory disclosure read", scope: "BFSI collections", fatal: true },
  { name: "Refund estimate given", scope: "Refunds & cancellations" },
  { name: "Objection handled", scope: "Outbound sales" },
];

export function DetectorCard() {
  return (
    <AppWindow icon="tune" title="Detectors" action="New detector" className="text-left">
      <div className="flex gap-3 px-6 pb-6">
        <div className="hidden w-[210px] shrink-0 flex-col overflow-hidden rounded-xl border border-[#ece9f8] bg-[linear-gradient(180deg,rgb(248,249,252)_0%,rgb(238,239,247)_100%)] sm:flex">
          <div className="border-b border-[#ddd9f0] bg-[rgba(255,255,255,0.5)] p-2.5">
            <div className="inline-flex h-8 w-full items-center gap-2 rounded-lg border border-[#ddd9f0] bg-[#f5f4fb] px-2.5 text-[12px] text-[#9a9abf]">
              <Icon name="search" size={15} />
              Search detectors…
            </div>
          </div>
          <div className="space-y-1.5 p-2">
            {DETECTORS.map((d, i) => (
              <div
                key={d.name}
                className={`rounded-xl p-2.5 ${
                  i === 1
                    ? "border border-[#7373c5] bg-[#fdfdff] shadow-[0_2px_8px_-2px_rgba(70,70,143,0.15)]"
                    : "border border-[#ece9f8] bg-[rgba(255,255,255,0.6)]"
                }`}
              >
                <p className="text-[12px] font-semibold leading-snug text-[#23223a]">{d.name}</p>
                <p className="mt-0.5 flex items-center justify-between text-[10.5px] text-[#9a9abf]">
                  {d.scope}
                  {d.fatal && <span className="rounded bg-[#fdecec] px-1 py-0.5 text-[9px] font-bold text-[#b23336]">FATAL</span>}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 flex-1 rounded-xl border border-[#ece9f8] bg-[#fdfdff]">
          <div className="flex items-start justify-between gap-3 border-b border-[#ece9f8] px-4 py-3">
            <div>
              <p className="text-[15px] font-bold text-[#23223a]">Refund estimate given</p>
              <p className="text-[11.5px] text-[#6b6a86]">Refunds & cancellations template</p>
            </div>
            <StatusPill tone="success">Live</StatusPill>
          </div>
          <div className="space-y-3 p-4">
            <div className="space-y-1.5">
              <Label>Prompt</Label>
              <div className="rounded-xl border border-[#ece9f8] bg-[#f5f4fb] p-3 font-mono text-[11.5px] leading-relaxed text-[#23223a]">
                Did the agent tell the customer when the refund will reach them, with a date or number of working days?
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <IntentChip>Model per detector</IntentChip>
              <StatusPill tone="info">Weight 15%</StatusPill>
              <StatusPill tone="warning">Fatal if missed</StatusPill>
            </div>
            <div className="space-y-1.5">
              <Label>Evidence from the call</Label>
              <Bubble agent time="2:10">
                Your refund of ₹2,499 will be credited in 5 to 7 working days.
              </Bubble>
            </div>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}

/* ---------------------------------------------------------------------------
   Comparison: dialer-native QA vs Claralens, as a Clara data table
   ------------------------------------------------------------------------- */

const COMPARE: { aspect: string; dialer: string; lens: string }[] = [
  { aspect: "Evaluation", dialer: "Automated within platform capabilities", lens: "AI-powered evaluation of supported interactions" },
  { aspect: "Quality criteria", dialer: "Platform-supported criteria", lens: "Configurable quality framework" },
  { aspect: "Evidence", dialer: "Depends on platform capabilities", lens: "Evidence-backed evaluation where supported" },
  { aspect: "Coverage", dialer: "Within platform scope", lens: "Across configured, supported sources" },
  { aspect: "Critical checks", dialer: "Depends on platform capabilities", lens: "Configurable critical checks" },
  { aspect: "Configuration", dialer: "Platform-specific configuration", lens: "Custom quality requirements" },
];

const COLS = "grid grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)_minmax(0,1fr)]";

export function QaComparison() {
  return (
    <div className={`${WINDOW} break-words text-left`}>
      <div className={`${COLS} ${TABLE_HEAD}`}>
        <span className="px-4 py-3 sm:px-6">Aspect</span>
        <span className="flex items-center gap-1.5 px-4 py-3 sm:px-6">
          <Icon name="dialer_sip" size={15} /> Dialer-native QA
        </span>
        <span className="flex items-center gap-1.5 px-4 py-3 text-[#46468f] sm:px-6">
          <Icon name="verified" size={15} /> Claralens
        </span>
      </div>
      {COMPARE.map((r) => (
        <div key={r.aspect} className={`${COLS} ${TABLE_ROW} items-stretch text-[13px] sm:text-[14px]`}>
          <span className="px-4 py-4 font-semibold text-[#23223a] sm:px-6">{r.aspect}</span>
          <span className="flex items-start gap-2 px-4 py-4 text-[#6b6a86] sm:px-6">
            <Icon name="remove" size={16} className="mt-0.5 shrink-0 text-[#b0afc9]" />
            {r.dialer}
          </span>
          <span className="flex items-start gap-2 bg-[#f5f4fb] px-4 py-4 font-medium text-[#23223a] sm:px-6">
            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#eeecfa]">
              <Icon name="check" size={11} className="text-[#5b52b0]" />
            </span>
            {r.lens}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Accordion visuals for "How it works"
   ------------------------------------------------------------------------- */

const PANEL = "w-full max-w-[460px] text-left shadow-[0_24px_60px_-24px_rgba(70,70,143,0.35)]";

/** AI & speech intelligence: a transcript read for sentiment and intent. */
export function SentimentTranscript() {
  return (
    <AppWindow className={PANEL}>
      <RecordDrawerHeader tab="Quality" tabs={QUALITY_TABS} name="Ritu Sharma" channel="AI bot" sub="Customer care · 2:48 min" />
      <div className="space-y-3 bg-[#fcfcfd] p-4">
        <Bubble time="0:12">I was charged twice for the same order. This is the second time.</Bubble>
        <Bubble agent time="0:18">
          I&apos;m sorry about that. I can see both charges, and I&apos;ve raised a refund for the duplicate one.
        </Bubble>
        <Bubble time="0:31">Okay, thanks. How long will it take?</Bubble>
        <Glance>
          <StatusPill tone="error">Start: frustrated</StatusPill>
          <StatusPill tone="success">End: satisfied</StatusPill>
          <IntentChip>Duplicate charge</IntentChip>
          <StatusPill tone="neutral">Escalation risk low</StatusPill>
        </Glance>
      </div>
    </AppWindow>
  );
}

const TEMPLATE: [string, number, boolean][] = [
  ["Verification before disclosure", 20, true],
  ["Mandatory disclosure read", 20, true],
  ["Payment commitment captured", 25, false],
  ["Collection policy followed", 20, false],
  ["Tone & empathy", 15, false],
];

/** Custom frameworks: an evaluation template with weights and fatal checks. */
export function TemplateCard() {
  return (
    <AppWindow icon="rule" title="BFSI collections template" className={PANEL}>
      <div className="mx-6 mb-6 overflow-hidden rounded-lg border border-[#e7e8f0]">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className={TABLE_HEAD}>
              <th className="px-3 py-2.5 pl-4">Parameter</th>
              <th className="px-3 py-2.5">Weight</th>
              <th className="px-3 py-2.5 pr-4">Type</th>
            </tr>
          </thead>
          <tbody>
            {TEMPLATE.map(([name, w, fatal]) => (
              <tr key={name} className={TABLE_ROW}>
                <td className="px-3 py-2.5 pl-4 text-[12.5px] font-medium text-[#181a1b]">{name}</td>
                <td className="px-3 py-2.5 text-[12.5px] tabular-nums text-[#3a3956]">{w}%</td>
                <td className="px-3 py-2.5 pr-4">
                  {fatal ? <StatusPill tone="error">ZTP</StatusPill> : <StatusPill tone="neutral">Scored</StatusPill>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppWindow>
  );
}

const CHANNELS: [string, string, number, number][] = [
  ["Voice calls", "call", 82, 9120],
  ["WhatsApp", "chat", 88, 3410],
  ["Email", "mail", 79, 1260],
  ["RCS", "view_carousel", 85, 640],
];

/** Omnichannel: one framework, scores per channel. */
export function ChannelScores() {
  return (
    <AppWindow icon="hub" title="Quality by channel" className={PANEL}>
      <div className="space-y-2 px-6 pb-6">
        {CHANNELS.map(([name, icon, score, n]) => (
          <div key={name} className={`${CARD} flex items-center gap-3 px-3.5 py-3`}>
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${BRAND_FILL}`}>
              <Icon name={icon} size={16} className="text-white" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between text-[12.5px]">
                <span className="font-semibold text-[#23223a]">{name}</span>
                <span className="tabular-nums text-[#6b6a86]">{n.toLocaleString("en-IN")} evaluated</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <Bar value={score} />
                <span className="w-7 text-right text-[12px] font-semibold tabular-nums text-[#23223a]">{score}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppWindow>
  );
}

const DEPLOY: [string, string, string, Tone][] = [
  ["Your CRM", "database", "Scores written back to each record", "success"],
  ["Your dialer or recordings", "dialer_sip", "Calls pulled in by batch", "success"],
  ["Claritel voice & messaging", "graphic_eq", "Connected natively", "info"],
  ["Standalone", "web", "Upload and evaluate", "neutral"],
];

/** Flexible deployment: where Claralens plugs in. */
export function DeploymentCard() {
  return (
    <AppWindow icon="integration_instructions" title="Connections" className={PANEL}>
      <div className="space-y-2 px-6 pb-6">
        {DEPLOY.map(([name, icon, sub, tone]) => (
          <div key={name} className={`${CARD} flex items-center gap-3 px-3.5 py-3`}>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#eeecfa]">
              <Icon name={icon} size={16} className="text-[#5b52b0]" />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#23223a]">{name}</p>
              <p className="text-[11.5px] text-[#6b6a86]">{sub}</p>
            </div>
            <span className="ml-auto shrink-0">
              <StatusPill tone={tone}>{tone === "neutral" ? "Optional" : "Connected"}</StatusPill>
            </span>
          </div>
        ))}
      </div>
    </AppWindow>
  );
}

/** Human oversight: the five steps as a vertical audit trail. */
export function OversightList() {
  return (
    <AppWindow icon="manage_search" title="Audit trail" className={PANEL}>
      <ol className="relative px-6 pb-6">
        <span aria-hidden="true" className="absolute bottom-10 left-[41px] top-4 w-px bg-[#e2ddf3]" />
        {OVERSIGHT.map((st, i) => (
          <li key={st.title} className="relative flex gap-3 py-2">
            <span className={`relative z-10 flex size-9 shrink-0 items-center justify-center rounded-xl ${BRAND_FILL}`}>
              <Icon name={st.icon} size={17} className="text-white" />
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[13px] font-semibold text-[#23223a]">{st.title}</p>
                <StatusPill tone={OVERSIGHT_TONE[i]}>{st.tag}</StatusPill>
              </div>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#6b6a86]">{st.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </AppWindow>
  );
}
