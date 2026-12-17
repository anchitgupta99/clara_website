import type { ReactNode } from "react";
import { Icon } from "@/components/icon";

/*
 * Pieces of the real Clara app, rebuilt for the homepage product cards.
 *
 * Markup, sizes and colours are copied from the Clara app (Claritel Dev
 * files/clara), so the cards show what customers see after they sign in:
 *  - KpiCard        components/dashboard/analytics/card-strip.tsx
 *  - MediaPlayer    analytics/call-records/_components/media-player.tsx
 *  - Bubble         analytics/call-records/_components/transcript-panel.tsx
 *  - Glance, InsightCard, IntentChip
 *                   analytics/call-records/_components/insights-panel.tsx
 *  - CampaignsTable components/campaigns/campaigns-table.tsx + dashboard/panel.tsx
 *  - FunctionsPane  app/functions/page.tsx
 *  - StatusPill     components/ui/status-pill.tsx
 * The hex values are the app's own (its DESIGN.md), not this site's tokens.
 * Data is the app's demo data. Everything is static and decorative.
 */

/* --- Shared atoms --------------------------------------------------------- */

export type Tone = "success" | "warning" | "neutral" | "info" | "error";

const PILL: Record<Tone, { bg: string; dot: string; text: string }> = {
  success: { bg: "bg-[#e8f6ee]", dot: "bg-[#2f9e63]", text: "text-[#1f7a4d]" },
  warning: { bg: "bg-[#fef5e7]", dot: "bg-[#d9a830]", text: "text-[#9a7520]" },
  neutral: { bg: "bg-[#f0f0f4]", dot: "bg-[#8a8a9e]", text: "text-[#6b6a86]" },
  info: { bg: "bg-[#e8eef8]", dot: "bg-[#4664b4]", text: "text-[#3a5090]" },
  error: { bg: "bg-[#fdecec]", dot: "bg-[#d9484b]", text: "text-[#b23336]" },
};

export function StatusPill({ tone, children }: { tone: Tone; children: ReactNode }) {
  const c = PILL[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${c.bg}`}>
      <span className={`size-1.5 shrink-0 rounded-full ${c.dot}`} />
      <span className={`text-xs font-medium ${c.text}`}>{children}</span>
    </span>
  );
}

/** The app's brand gradient, used on avatars, icon badges and the play button. */
export const BRAND_FILL =
  "bg-[linear-gradient(160deg,#a1a1ec_0%,#7373c5_100%)] border border-[#46468f] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]";

/** Page frame of every app screen (components/page-shell.tsx). */
export const WINDOW =
  "overflow-hidden rounded-[18px] border border-[#ece9f8] bg-white shadow-[0px_1px_3px_rgba(27,27,60,0.06),0px_10px_30px_-8px_rgba(70,70,143,0.16)]";

export const TABLE_HEAD =
  "bg-[linear-gradient(rgb(240,241,247)_0%,rgb(228,229,238)_100%)] border-b border-b-[#c6c7d8] text-[11px] font-semibold uppercase tracking-[0.6px] text-[#6b6a86]";
export const TABLE_ROW =
  "border-b border-b-[#e7e8f0] last:border-b-0 bg-[linear-gradient(rgb(252,252,254)_0%,rgb(247,248,251)_100%)]";

export const CARD = "overflow-hidden rounded-xl border border-[#ece9f8] bg-white shadow-[0_1px_2px_rgba(27,27,60,0.04)]";

/* --- Dashboard ------------------------------------------------------------ */

export function KpiCard({
  icon,
  label,
  value,
  sub,
  delta,
}: {
  icon: string;
  label: string;
  value: string;
  sub: string;
  delta?: { up: boolean; text: string; good: boolean };
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#ece9f8] bg-[linear-gradient(180deg,rgb(252,252,254)_0%,rgb(247,248,251)_100%)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0px_1px_3px_rgba(27,27,60,0.05)]">
      <div className="flex items-start justify-between gap-2">
        <div className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${BRAND_FILL}`}>
          <Icon name={icon} size={20} className="text-white" />
        </div>
        {delta && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
              delta.good ? "bg-[#e8f6ee] text-[#1f7a4d]" : "bg-[#fdecec] text-[#b23336]"
            }`}
          >
            <Icon name={delta.up ? "arrow_upward" : "arrow_downward"} size={12} />
            {delta.text}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[26px] font-extrabold leading-none tabular-nums text-[#23223a]">{value}</span>
        <span className="text-[12px] text-[#61676b]">{label}</span>
        <span className="text-[11px] text-[#9997b5]">{sub}</span>
      </div>
    </div>
  );
}

/* --- Call records: recording and transcript ------------------------------ */

export function MediaPlayer({ at = 38 }: { at?: number }) {
  return (
    <div className="rounded-xl border border-[#e2ddf3] bg-[linear-gradient(rgb(250,249,254)_0%,rgb(243,242,250)_100%)] p-3.5 shadow-[0_1px_2px_rgba(27,27,60,0.05),inset_0_1px_0_rgba(255,255,255,0.7)]">
      <div className="flex items-center gap-3.5">
        <span className="clara-brand-cta size-11! shrink-0 rounded-full! p-0!">
          <Icon name="pause" size={24} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="relative h-2 rounded-full bg-[#e0ddef]">
            <div className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#7373c5,#a1a1ec)]" style={{ width: `${at}%` }} />
            <div
              className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#7373c5] bg-white shadow-[0_1px_3px_rgba(27,27,60,0.3)]"
              style={{ left: `${at}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[11px] tabular-nums text-[#6b6a86]">
            <span>0:36</span>
            <span>1:34</span>
          </div>
        </div>
        <span className="flex h-8 min-w-[46px] shrink-0 items-center justify-center rounded-lg border border-[#ddd9f0] bg-white/70 px-2 text-[12px] font-bold tabular-nums text-[#46468f]">
          1×
        </span>
      </div>
    </div>
  );
}

export function Bubble({
  agent,
  time,
  active,
  label,
  children,
}: {
  agent?: boolean;
  time: string;
  active?: boolean;
  /** Speaker label; defaults to Agent / Caller. */
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex items-start gap-2.5 ${agent ? "justify-start" : "flex-row-reverse"}`}>
      <div
        className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border ${
          agent
            ? "border-[#5b52b0] bg-[linear-gradient(rgb(161,161,236)_0%,rgb(115,115,197)_100%)] shadow-[inset_0px_1px_0px_rgba(255,255,255,0.4)]"
            : "border-[#dcd8ef] bg-[#eceaf6]"
        }`}
      >
        <Icon name={agent ? "smart_toy" : "person"} size={14} className={agent ? "text-white" : "text-[#6b6a86]"} />
      </div>
      <div className={`flex min-w-0 max-w-[80%] flex-col ${agent ? "items-start" : "items-end"}`}>
        <div
          className={`px-3.5 py-2.5 text-[13px] leading-relaxed ${
            agent
              ? "rounded-[16px] rounded-tl-[5px] border border-[#ececf3] bg-[#f4f4f8] text-[#23223a]"
              : "rounded-[16px] rounded-tr-[5px] border border-[#ddd6f4] bg-[linear-gradient(135deg,#efedfb_0%,#e6e2f7_100%)] text-[#2c2a52]"
          } ${active ? "shadow-[0_4px_14px_-4px_rgba(115,115,197,0.5)] ring-2 ring-[#7373c5] ring-offset-2 ring-offset-white" : ""}`}
        >
          {children}
        </div>
        <div className="mt-1 flex items-center gap-1.5 px-1 text-[10.5px] text-[#9997b5]">
          <span className="font-semibold uppercase tracking-[0.3px]">{label ?? (agent ? "Agent" : "Caller")}</span>
          <span className="font-mono tabular-nums">{time}</span>
        </div>
      </div>
    </div>
  );
}

/* --- Call records: AI analysis -------------------------------------------- */

export function IntentChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#c9c4e4] px-2 py-1">
      <Icon name="auto_awesome" size={11} className="text-[#7373c5]" />
      <span className="text-[11px] font-medium text-[#5b52b0]">{children}</span>
      <span className="text-[9px] font-bold uppercase tracking-[0.5px] text-[#9a9abf]">AI</span>
    </span>
  );
}

export function Glance({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-[#e2ddf3] bg-[linear-gradient(rgb(250,249,254)_0%,rgb(244,243,251)_100%)] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
      <div className="mb-2.5 flex items-center gap-1.5">
        <Icon name="bolt" size={13} className="text-[#7373c5]" />
        <p className="text-[10px] font-bold uppercase tracking-[0.6px] text-[#8a8ab0]">At a glance</p>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">{children}</div>
    </div>
  );
}

export function InsightCard({
  icon,
  title,
  count,
  children,
}: {
  icon: string;
  title: string;
  count?: number;
  children: ReactNode;
}) {
  return (
    <div className={CARD}>
      <div className="flex items-center gap-2.5 px-3.5 py-2.5">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[#eeecfa]">
          <Icon name={icon} size={14} className="text-[#5b52b0]" />
        </span>
        <span className="text-[13px] font-semibold text-[#23223a]">{title}</span>
        {count != null && (
          <span className="min-w-[18px] rounded-full bg-[#f0f0f4] px-1.5 text-center text-[11px] font-semibold leading-[18px] text-[#8a8ab0]">
            {count}
          </span>
        )}
        <Icon name="expand_more" size={18} className="ml-auto rotate-180 text-[#b0afc9]" />
      </div>
      <div className="border-t border-[#f0eff7] px-3.5 pb-3.5 pt-2.5">{children}</div>
    </div>
  );
}

export function KeyPoint({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-[12.5px] leading-relaxed text-[#3a3956]">
      <span className="mt-[3px] flex size-4 shrink-0 items-center justify-center rounded-full bg-[#eeecfa]">
        <Icon name="check" size={11} className="text-[#5b52b0]" />
      </span>
      {children}
    </li>
  );
}

export function NextStep({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-[12.5px] leading-relaxed text-[#3a3956]">
      <Icon name="arrow_forward" size={14} className="mt-[3px] text-[#7373c5]" />
      {children}
    </li>
  );
}

export function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5">
      <span className="shrink-0 text-[12px] text-[#6b6a86]">{label}</span>
      <span className="text-right text-[12px] font-medium text-[#23223a]">{children}</span>
    </div>
  );
}

/** Header and tabs of the call-record drawer. */
const DRAWER_TABS: [string, string][] = [
  ["Record", "graphic_eq"],
  ["Analysis", "auto_awesome"],
  ["History", "history"],
];

export function RecordDrawerHeader({
  tab,
  compact,
  name = "Rahul Mehta",
  sub = "+91 98••• ••210 · Dec 12, 4:18 PM",
  channel = "Voice",
  tabs = DRAWER_TABS,
}: {
  tab: string;
  /** Tabs only. */
  compact?: boolean;
  name?: string;
  sub?: string;
  /** Channel badge next to the name. */
  channel?: string;
  /** [label, icon] pairs; defaults to Record / Analysis / History. */
  tabs?: [string, string][];
}) {
  return (
    <>
      {!compact && <div className="flex items-start justify-between gap-3 px-5 pb-3 pt-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[16px] font-bold text-[#23223a]">{name}</span>
            <span className="rounded-full bg-[#f0f0f4] px-2 py-0.5 text-[10px] font-semibold text-[#6b6a86]">{channel}</span>
          </div>
          <span className="text-[12px] text-[#9997b5]">{sub}</span>
        </div>
        <div className="flex items-center gap-1 text-[#6b6a86]">
          <Icon name="chevron_left" size={18} />
          <Icon name="chevron_right" size={18} />
          <Icon name="close" size={18} className="ml-1" />
        </div>
      </div>}
      <div className="flex border-b border-[#ece9f8] px-3">
        {tabs.map(([label, icon]) => (
          <span
            key={label}
            className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-[13px] font-medium ${
              label === tab ? "border-[#7373c5] text-[#46468f]" : "border-transparent text-[#6b6a86]"
            }`}
          >
            <Icon name={icon} size={15} />
            {label}
          </span>
        ))}
      </div>
    </>
  );
}

/* --- Page shells ---------------------------------------------------------- */

export function AppWindow({
  icon,
  title,
  action,
  className = "",
  children,
}: {
  icon?: string;
  title?: string;
  action?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${WINDOW} ${className}`}>
      {title && (
        <div className="flex items-center justify-between gap-3 px-6 py-5">
          <div className="flex items-center gap-2.5">
            {icon && <Icon name={icon} size={20} className="text-[#46468f]" />}
            <span className="text-xl font-bold text-[#2d2d5f]">{title}</span>
          </div>
          {action && (
            <span className="clara-brand-cta h-9! px-3.5! text-[13px]!">
              <Icon name="add" size={18} />
              {action}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

/* --- Campaigns ------------------------------------------------------------ */

const CAMPAIGNS: { name: string; list: string; agent: string; status: [Tone, string]; dialed: number; total: number; rate: number }[] = [
  { name: "Solar Q2 Outreach", list: "Solar warm leads", agent: "Arjun", status: ["success", "Running"], dialed: 540, total: 1240, rate: 38 },
  { name: "Renewals Reminder", list: "Renewals Q2", agent: "Siya", status: ["warning", "Paused"], dialed: 300, total: 860, rate: 44 },
  { name: "Collections 30+", list: "Collections 30+", agent: "Dev", status: ["success", "Running"], dialed: 1180, total: 2110, rate: 29 },
  { name: "NPS Survey", list: "NPS survey base", agent: "Maya", status: ["info", "Completed"], dialed: 540, total: 540, rate: 51 },
];

export function CampaignsTable() {
  return (
    <div className="mx-6 overflow-hidden rounded-lg border border-[#e7e8f0]">
      <table className="w-full border-collapse whitespace-nowrap text-left">
        <thead>
          <tr className={TABLE_HEAD}>
            {["Name", "Agent", "Status", "Progress", "Conn. rate"].map((h) => (
              <th key={h} className={`px-3 py-2.5 first:pl-4 last:pr-4 ${h === "Conn. rate" ? "text-right" : ""}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CAMPAIGNS.map((c) => {
            const pct = Math.round((c.dialed / c.total) * 100);
            return (
              <tr key={c.name} className={TABLE_ROW}>
                <td className="px-3 py-3 pl-4 text-[13px]">
                  <div className="flex flex-col">
                    <span className="font-medium text-[#181a1b]">{c.name}</span>
                    <span className="text-[11px] text-[#61676b]">{c.list}</span>
                  </div>
                </td>
                <td className="px-3 py-3 text-[13px] text-[#3a3956]">{c.agent}</td>
                <td className="px-3 py-3">
                  <StatusPill tone={c.status[0]}>{c.status[1]}</StatusPill>
                </td>
                <td className="px-3 py-3">
                  <div className="flex min-w-[120px] flex-col gap-1">
                    <span className="text-[11px] tabular-nums text-[#61676b]">
                      {c.dialed}/{c.total} · {pct}%
                    </span>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#f7f7f8]">
                      <div className="h-full rounded-full bg-[#b4b4ec]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 pr-4 text-right text-[13px] tabular-nums text-[#3a3956]">{c.rate}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* --- Functions ------------------------------------------------------------ */

const METHOD: Record<"GET" | "POST", string> = {
  GET: "bg-[#e8f6ee] text-[#1f7a4d]",
  POST: "bg-[#e8eef8] text-[#3a5090]",
};

const FUNCTIONS: { name: string; method: "GET" | "POST"; description: string; url: string; params: number }[] = [
  {
    name: "check_order_status",
    method: "GET",
    description: "Look up order shipment status in the Shopify database using the order identifier.",
    url: "https://api.mycompany.com/v1/orders/{order_id}",
    params: 2,
  },
  {
    name: "book_appointment",
    method: "POST",
    description: "Reserve a scheduling slot in Calendly for a customer follow-up call.",
    url: "https://api.calendly.com/v2/scheduled_events",
    params: 3,
  },
  {
    name: "human_handover",
    method: "POST",
    description: "Transfer the live call to a human agent with the conversation context.",
    url: "https://api.mycompany.com/v1/handover",
    params: 2,
  },
];

const PARAMS: [string, string, boolean, string][] = [
  ["customer_name", "string", true, "Full name of the customer"],
  ["email", "string", true, "Where the invite is sent"],
  ["slot_date", "string", true, "Chosen date and time"],
];

function FunctionItem({ fn, selected }: { fn: (typeof FUNCTIONS)[number]; selected?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-1.5 rounded-xl p-3 ${
        selected
          ? "border border-[#7373c5] bg-[#fdfdff] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_-2px_rgba(70,70,143,0.15)]"
          : "border border-[#ece9f8] bg-[rgba(255,255,255,0.6)]"
      }`}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className="truncate text-[13px] font-semibold text-[#23223a]">{fn.name}</span>
        <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${METHOD[fn.method]}`}>{fn.method}</span>
      </div>
      <p className="line-clamp-2 text-[11px] leading-relaxed text-[#6b6a86]">{fn.description}</p>
      <div className="mt-0.5 flex items-center justify-between text-[10px] text-[#9a9abf]">
        <span className="max-w-[170px] truncate font-mono text-[9px]">{fn.url}</span>
        <span className="flex shrink-0 items-center gap-0.5 font-medium">
          <Icon name="schema" size={12} />
          {fn.params} params
        </span>
      </div>
    </div>
  );
}

/** Function list: search, method filter and items. */
export function FunctionList({ selected = 1, count = 3 }: { selected?: number; count?: number }) {
  return (
    <div className="flex w-[300px] shrink-0 flex-col overflow-hidden rounded-xl border border-[#ece9f8] bg-[linear-gradient(180deg,rgb(248,249,252)_0%,rgb(238,239,247)_100%)] shadow-[0_1px_3px_rgba(70,70,143,0.06)]">
      <div className="border-b border-[#ddd9f0] bg-[rgba(255,255,255,0.5)] p-3">
        <div className="inline-flex h-9 w-full items-center gap-2 rounded-lg border border-[#ddd9f0] bg-[#f5f4fb] px-3 text-[13px] text-[#9a9abf]">
          <Icon name="search" size={16} />
          Search functions…
        </div>
      </div>
      <div className="flex gap-1 border-b border-[#ddd9f0] bg-[rgba(255,255,255,0.35)] px-2.5 py-1.5">
        {["ALL", "GET", "POST", "PUT", "DELETE"].map((m) => (
          <span
            key={m}
            className={
              m === "ALL"
                ? "clara-brand-cta h-auto! rounded-md! px-2.5! py-1! text-[11px]! font-bold!"
                : "rounded-md px-2.5 py-1 text-[11px] font-bold text-[#6b6a86]"
            }
          >
            {m}
          </span>
        ))}
      </div>
      <div className="space-y-1.5 p-2">
        {FUNCTIONS.slice(0, count).map((fn, i) => (
          <FunctionItem key={fn.name} fn={fn} selected={i === selected} />
        ))}
      </div>
    </div>
  );
}

/** Detail pane for book_appointment. */
export function FunctionDetail() {
  const fn = FUNCTIONS[1];
  return (
    <div className="flex min-w-0 flex-1 flex-col rounded-xl border border-[#ece9f8] bg-[#fdfdff] shadow-[0_1px_3px_rgba(70,70,143,0.06)]">
      <div className="flex items-start justify-between gap-4 border-b border-[#ece9f8] bg-[linear-gradient(180deg,rgba(255,255,255,0.6)_0%,transparent_100%)] px-5 py-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[17px] font-bold text-[#23223a]">{fn.name}</span>
            <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${METHOD[fn.method]}`}>{fn.method}</span>
          </div>
          <p className="text-[12px] leading-relaxed text-[#6b6a86]">{fn.description}</p>
        </div>
        <span className="clara-filters-btn inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold">
          <Icon name="edit" size={16} />
          Edit
        </span>
      </div>
      <div className="space-y-4 px-5 py-4">
        <div className="space-y-2">
          <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#6b6a86]">Endpoint details</h4>
          <div className="flex items-start gap-1.5 rounded-xl border border-[#ece9f8] bg-[#f5f4fb] p-3 min-w-0 font-mono text-[12px] text-[#23223a] shadow-[inset_0_1px_3px_rgba(70,70,143,0.04)]">
            <Icon name="link" size={14} className="mt-[1.5px] shrink-0 text-[#9a9abf]" />
            <span className="truncate">{fn.url}</span>
          </div>
        </div>
        <div className="space-y-2">
          <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#6b6a86]">Parameters schema</h4>
          <div className="overflow-hidden rounded-xl border border-[#ece9f8] bg-[#fdfdff]">
            <table className="w-full border-collapse text-left text-[12px]">
              <thead>
                <tr className={TABLE_HEAD}>
                  {["Key name", "Type", "Requirement"].map((h) => (
                    <th key={h} className="px-3 py-2">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ece9f8]">
                {PARAMS.map(([key, type, req]) => (
                  <tr key={key}>
                    <td className="px-3 py-2 font-mono font-semibold text-[#23223a]">{key}</td>
                    <td className="px-3 py-2 font-mono text-[#6b6a86]">{type}</td>
                    <td className="px-3 py-2">{req ? <StatusPill tone="info">Required</StatusPill> : "Optional"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
