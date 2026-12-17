/*
 * Artwork for the Messaging Solutions page, drawn as screens of the Clara app
 * with the same pieces as the voice agent page (clara-ui.tsx): call-record
 * drawer, transcript bubbles, insight cards, KPI cards, data table and status
 * pills. Brands, numbers and messages are illustrative.
 */
import type { ReactNode } from "react";
import { Icon } from "@/components/icon";
import {
  AppWindow,
  Bubble,
  CARD,
  Glance,
  IntentChip,
  KpiCard,
  RecordDrawerHeader,
  StatusPill,
  TABLE_HEAD,
  TABLE_ROW,
  type Tone,
} from "@/components/site/clara-ui";

/** Quick-reply / action button, in the app's secondary button style. */
function ReplyButton({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-[#ddd9f0] bg-[linear-gradient(180deg,#f7f7ff_0%,#ececff_100%)] px-3 text-[12px] font-semibold text-[#46468f] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
      {children}
    </span>
  );
}

/** Divider label inside a thread ("Language switched mid-call" style). */
function ThreadDivider({ children }: { children: ReactNode }) {
  return (
    <p className="my-1 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.6px] text-[#7373c5]">
      <span className="h-px flex-1 bg-[#ece9f8]" />
      {children}
      <span className="h-px flex-1 bg-[#ece9f8]" />
    </p>
  );
}

/* ---------------------------------------------------------------------------
   Hero: a missed call that triggered a WhatsApp follow-up, as its record
   ------------------------------------------------------------------------- */

export function CallToWhatsApp() {
  return (
    <AppWindow className="w-full max-w-md text-left shadow-[0_30px_80px_-20px_color-mix(in_srgb,var(--color-brand-5)_80%,transparent)]">
      <RecordDrawerHeader
        tab="Record"
        name="Neha Kapoor"
        channel="WhatsApp"
        sub="+91 99••• ••204 · Follow-up to a missed call"
      />
      <div className="space-y-3 bg-[#fcfcfd] p-4">
        {/* The trigger, as a call-records row */}
        <div className={CARD}>
          <div className="flex items-center gap-3 bg-[linear-gradient(rgb(252,252,254)_0%,rgb(247,248,251)_100%)] px-3.5 py-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#f3c9c9] bg-[#fdecec]">
              <Icon name="phone_missed" size={16} className="text-[#b23336]" />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#23223a]">Missed call</p>
              <p className="text-[11px] text-[#9997b5]">Your dialer, IVR or voicebot · 7:52 PM</p>
            </div>
            <span className="ml-auto">
              <StatusPill tone="info">Trigger</StatusPill>
            </span>
          </div>
        </div>

        <ThreadDivider>WhatsApp follow-up sent · 7:53 PM</ThreadDivider>

        <Bubble agent label="AI agent" time="7:53">
          Hi Neha, sorry we missed your call! Were you asking about the home loan offer?
        </Bubble>
        <div className="flex flex-wrap gap-1.5 pl-9">
          <ReplyButton>Check eligibility</ReplyButton>
          <ReplyButton>Call me back</ReplyButton>
        </div>
        <Bubble label="Customer" time="7:54">Check eligibility</Bubble>

        <Glance>
          <StatusPill tone="success">Replied</StatusPill>
          <StatusPill tone="info">AI agent handling</StatusPill>
          <IntentChip>Home loan inquiry</IntentChip>
        </Glance>
      </div>
    </AppWindow>
  );
}

/* ---------------------------------------------------------------------------
   Channels: one Clara card per channel
   ------------------------------------------------------------------------- */

function ChannelCard({
  icon,
  sender,
  channel,
  footer,
  children,
}: {
  icon: string;
  sender: string;
  channel: string;
  footer: [Tone, string];
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-[#ece9f8] bg-white text-left shadow-[0px_1px_3px_rgba(27,27,60,0.06),0px_10px_30px_-8px_rgba(70,70,143,0.16)]">
      <div className="flex items-center gap-2.5 border-b border-[#ece9f8] px-4 py-3">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#eeecfa]">
          <Icon name={icon} size={15} className="text-[#5b52b0]" />
        </span>
        <span className="truncate text-[13px] font-semibold text-[#23223a]">{sender}</span>
        <span className="ml-auto shrink-0 rounded-full bg-[#f0f0f4] px-2 py-0.5 text-[10px] font-semibold text-[#6b6a86]">
          {channel}
        </span>
      </div>
      <div className="space-y-2.5 bg-[#fcfcfd] p-4">{children}</div>
      <div className="flex items-center justify-between border-t border-[#ece9f8] px-4 py-2.5">
        <span className="text-[11px] text-[#9997b5]">Status</span>
        <StatusPill tone={footer[0]}>{footer[1]}</StatusPill>
      </div>
    </div>
  );
}

/** A business message, in the app's agent-bubble style without the avatar. */
function Msg({ time, children }: { time: string; children: ReactNode }) {
  return (
    <div className="flex max-w-[94%] flex-col items-start">
      <div className="rounded-[16px] rounded-tl-[5px] border border-[#ececf3] bg-[#f4f4f8] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[#23223a]">
        {children}
      </div>
      <span className="mt-1 px-1 font-mono text-[10.5px] tabular-nums text-[#9997b5]">{time}</span>
    </div>
  );
}

export function PromoSmsMock() {
  return (
    <ChannelCard icon="campaign" sender="AX-ACMEHF" channel="Promotional SMS" footer={["success", "Delivered to 97%"]}>
      <Msg time="Scheduled · 10:00 AM">
        Festive offer: home loans from 8.4% p.a. and zero processing fee till 31 Dec. Check eligibility: acme.in/fl
      </Msg>
      <div className="flex flex-wrap gap-1.5">
        <StatusPill tone="neutral">12,480 recipients</StatusPill>
        <IntentChip>Personalised</IntentChip>
      </div>
    </ChannelCard>
  );
}

export function TransactionalSmsMock() {
  return (
    <ChannelCard icon="sms" sender="VM-ACMEHF-T" channel="Transactional SMS" footer={["success", "DLT approved"]}>
      <Msg time="4:18 PM">
        <span className="font-mono font-bold tracking-[2px]">482 913</span> is your OTP to confirm the EMI payment of
        ₹14,250. Valid for 5 minutes.
      </Msg>
      <Msg time="4:19 PM">Payment received. Your EMI for December is paid. Thank you!</Msg>
    </ChannelCard>
  );
}

export function WhatsAppMock() {
  return (
    <ChannelCard icon="chat" sender="Acme Home Finance" channel="WhatsApp" footer={["info", "Triggered by call event"]}>
      <Msg time="Template · 4:22 PM">
        Thanks for speaking with us today, Neha. Here is the document checklist we discussed.
        <span className="mt-2 flex items-center gap-2 rounded-lg border border-[#ddd9f0] bg-white px-2.5 py-2 text-[12px] font-medium text-[#46468f]">
          <Icon name="picture_as_pdf" size={16} /> Home-loan-checklist.pdf
        </span>
      </Msg>
      <div className="flex flex-wrap gap-1.5">
        <ReplyButton>Upload documents</ReplyButton>
        <ReplyButton>Book a visit</ReplyButton>
      </div>
    </ChannelCard>
  );
}

export function RcsMock() {
  return (
    <ChannelCard icon="view_carousel" sender="Acme Home Finance" channel="RCS" footer={["success", "Verified sender"]}>
      <div className="flex gap-2 overflow-hidden">
        {[
          ["Home loan", "From 8.4% p.a.", "home"],
          ["Car loan", "Approval in 24h", "directions_car"],
          ["Gold loan", "Same-day payout", "diamond"],
        ].map(([t, s, i]) => (
          <div key={t} className="w-[44%] shrink-0 overflow-hidden rounded-xl border border-[#ece9f8] bg-white">
            <div className="flex h-14 items-center justify-center bg-[linear-gradient(160deg,#a1a1ec_0%,#7373c5_100%)]">
              <Icon name={i} size={24} className="text-white" />
            </div>
            <div className="p-2.5">
              <p className="text-[12px] font-semibold text-[#23223a]">{t}</p>
              <p className="text-[10.5px] text-[#6b6a86]">{s}</p>
              <span className="clara-brand-cta mt-2 h-7! w-full justify-center px-2! text-[11px]!">Apply</span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        <ReplyButton>Compare rates</ReplyButton>
        <ReplyButton>Talk to us</ReplyButton>
      </div>
    </ChannelCard>
  );
}

/* ---------------------------------------------------------------------------
   How it works: the Campaigns screen with messaging KPIs
   ------------------------------------------------------------------------- */

const CAMPAIGNS: { name: string; list: string; channel: string; status: [Tone, string]; sent: number; total: number; reply: number }[] = [
  { name: "Missed-call follow-up", list: "Auto · call events", channel: "WhatsApp", status: ["success", "Running"], sent: 1840, total: 1840, reply: 46 },
  { name: "Festive home loan offer", list: "Warm leads Q4", channel: "RCS", status: ["success", "Running"], sent: 8200, total: 12480, reply: 18 },
  { name: "EMI due reminder", list: "Collections 0–30", channel: "SMS", status: ["warning", "Scheduled"], sent: 0, total: 6300, reply: 0 },
];

export function MessagingCampaigns() {
  return (
    <AppWindow icon="campaign" title="Campaigns" action="New campaign" className="text-left">
      <div className="grid grid-cols-2 gap-3 px-6 lg:grid-cols-4">
        <KpiCard icon="inbox" label="Incoming" value="4,812" sub="Last 7 days" delta={{ up: true, text: "12%", good: true }} />
        <KpiCard icon="forum" label="Active conversations" value="326" sub="Right now" />
        <KpiCard icon="hourglass_top" label="Queued" value="41" sub="Waiting for an agent" />
        <KpiCard icon="task_alt" label="Resolution rate" value="89%" sub="Last 7 days" delta={{ up: true, text: "4%", good: true }} />
      </div>
      <div className="m-6 overflow-x-auto rounded-lg border border-[#e7e8f0]">
        <table className="w-full border-collapse whitespace-nowrap text-left">
          <thead>
            <tr className={TABLE_HEAD}>
              {["Name", "Channel", "Status", "Progress", "Reply rate"].map((h) => (
                <th key={h} className={`px-3 py-2.5 first:pl-4 last:pr-4 ${h === "Reply rate" ? "text-right" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CAMPAIGNS.map((c) => {
              const pct = Math.round((c.sent / c.total) * 100);
              return (
                <tr key={c.name} className={TABLE_ROW}>
                  <td className="px-3 py-3 pl-4 text-[13px]">
                    <div className="flex flex-col">
                      <span className="font-medium text-[#181a1b]">{c.name}</span>
                      <span className="text-[11px] text-[#61676b]">{c.list}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[13px] text-[#3a3956]">{c.channel}</td>
                  <td className="px-3 py-3">
                    <StatusPill tone={c.status[0]}>{c.status[1]}</StatusPill>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex min-w-[120px] flex-col gap-1">
                      <span className="text-[11px] tabular-nums text-[#61676b]">
                        {c.sent.toLocaleString("en-IN")}/{c.total.toLocaleString("en-IN")} · {pct}%
                      </span>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#f7f7f8]">
                        <div className="h-full rounded-full bg-[#b4b4ec]" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 pr-4 text-right text-[13px] tabular-nums text-[#3a3956]">
                    {c.reply ? `${c.reply}%` : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppWindow>
  );
}

/* ---------------------------------------------------------------------------
   Support: an AI agent answering on WhatsApp, then handing over
   ------------------------------------------------------------------------- */

export function SupportThread() {
  return (
    <AppWindow className="w-full max-w-[460px] text-left shadow-[0_24px_60px_-24px_rgba(70,70,143,0.35)]">
      <RecordDrawerHeader tab="Record" name="Arjun Mehta" channel="WhatsApp" sub="Support · 11:40 PM · Hindi ↔ English" />
      <div className="space-y-3 bg-[#fcfcfd] p-4">
        <Bubble label="Customer" time="11:40">
          Mera refund abhi tak nahi aaya. Order #58213.
        </Bubble>
        <Bubble agent label="AI agent" time="11:40">
          I checked order #58213. The refund was approved on 12 Dec and should reach you by 19 Dec.
        </Bubble>
        <Bubble label="Customer" time="11:42">
          The bank says nothing has come. I want to talk to someone.
        </Bubble>
        <ThreadDivider>Handed to support · context attached</ThreadDivider>
        <Glance>
          <StatusPill tone="info">Routed to Payments</StatusPill>
          <StatusPill tone="neutral">Multilingual</StatusPill>
          <IntentChip>Refund status</IntentChip>
        </Glance>
      </div>
    </AppWindow>
  );
}
