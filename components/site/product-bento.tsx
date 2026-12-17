"use client";

import type { PointerEvent, ReactNode } from "react";
import {
  AppWindow,
  Bubble,
  CampaignsTable,
  DetailRow,
  FunctionDetail,
  FunctionList,
  Glance,
  InsightCard,
  IntentChip,
  KeyPoint,
  KpiCard,
  MediaPlayer,
  NextStep,
  RecordDrawerHeader,
  StatusPill,
} from "./clara-ui";
import s from "./product-bento.module.css";

export type Product = {
  icon: string;
  title: string;
  body: string;
  /** Illustration shown at the top of the card. */
  art: keyof typeof ART;
  /** Takes two thirds of the row on desktop instead of one. */
  wide?: boolean;
  /** Purple card; use it once, for the lead product. */
  feature?: boolean;
};

/** Looks up several module classes at once: cx("card wide"). */
const cx = (names: string) => names.split(" ").map((n) => s[n]).join(" ");

/** Icon whose size comes from the stylesheet, so it scales with the artwork. */
function Sym({ children }: { children: string }) {
  return <span className={`material-symbols-rounded ${s.sym}`}>{children}</span>;
}

/* --- Artwork: screens from the real Clara app (see clara-ui.tsx). Each is
   laid out on a fixed-size stage and scaled in CSS. ------------------------ */

/** Dashboard KPIs over a call recording. */
const inbound = (
  <div className={cx("stage ui-stage")}>
    <div className="grid grid-cols-2 gap-3">
      <KpiCard icon="call" label="Total Calls" value="1,284" sub="↓ In 1,036 · ↑ Out 248" delta={{ up: true, text: "12.4%", good: true }} />
      <KpiCard icon="support_agent" label="Escalated" value="4.2%" sub="Of connected calls" delta={{ up: false, text: "1.8%", good: true }} />
    </div>
    <div className="mt-3">
      <MediaPlayer />
    </div>
  </div>
);

/** Campaigns page. */
const outbound = (
  <div className={cx("stage ui-stage")}>
    <AppWindow icon="campaign" title="Campaigns" action="New Campaign">
      <CampaignsTable />
    </AppWindow>
    <div className={s["art-fade"]} />
  </div>
);

/** Call record drawer, Analysis tab. */
const quality = (
  <div className={cx("stage ui-stage")}>
    <AppWindow>
      <RecordDrawerHeader tab="Analysis" compact />
      <div className="grid grid-cols-[1.15fr_1fr] gap-3 p-4">
        <div className="space-y-3">
          <Glance>
            <StatusPill tone="success">Positive</StatusPill>
            <StatusPill tone="success">Good</StatusPill>
            <StatusPill tone="success">Interested</StatusPill>
          </Glance>
          <InsightCard icon="summarize" title="Summary">
            <p className="text-[12.5px] leading-relaxed text-[#3a3956]">
              Caller asked about rooftop solar for a 3BHK and agreed to a 30-minute consultation on Friday.
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.6px] text-[#8a8ab0]">Customer intent</span>
              <IntentChip>Book consultation</IntentChip>
            </div>
          </InsightCard>
        </div>
        <InsightCard icon="format_list_bulleted" title="Key points" count={3}>
          <ul className="space-y-2">
            <KeyPoint>Owns the home; roof is about 600 sq ft</KeyPoint>
            <KeyPoint>Monthly bill around ₹4,500</KeyPoint>
            <KeyPoint>Prefers a call after 3 PM</KeyPoint>
          </ul>
        </InsightCard>
      </div>
    </AppWindow>
    <div className={s["art-fade"]} />
  </div>
);

/** Call transcript, with the AI-read intent. */
const ivr = (
  <div className={cx("stage ui-stage")}>
    <AppWindow>
      <div className="flex items-center justify-between px-4 pb-1 pt-3.5">
        <span className="text-[13px] font-semibold text-[#23223a]">Transcript</span>
        <IntentChip>Reschedule appointment</IntentChip>
      </div>
      <div className="space-y-3 px-4 pb-4 pt-2">
        <Bubble time="0:12">I need to move my service appointment to Friday.</Bubble>
        <Bubble agent time="0:15" active>
          Sure. I can see two slots on Friday. Morning or afternoon?
        </Bubble>
      </div>
    </AppWindow>
  </div>
);

/** What the call set in motion: next steps and the call's details. */
const workflow = (
  <div className={cx("stage ui-stage")}>
    <div className="space-y-3">
      <InsightCard icon="checklist" title="Next steps" count={3}>
        <ul className="space-y-1.5">
          <NextStep>Book consultation for Fri, 3:00 PM</NextStep>
          <NextStep>Send quote on WhatsApp</NextStep>
          <NextStep>Update lead status in CRM</NextStep>
        </ul>
      </InsightCard>
      <InsightCard icon="receipt_long" title="Call details">
        <DetailRow label="Campaign">Solar Q2 Outreach</DetailRow>
        <DetailRow label="Direction">Outbound</DetailRow>
      </InsightCard>
    </div>
  </div>
);

/** Functions page: the APIs Clara can call mid-conversation. */
const integration = (
  <div className={cx("stage ui-stage")}>
    <div className="flex gap-2">
      <FunctionList />
      <FunctionDetail />
    </div>
    <div className={s["art-fade"]} />
  </div>
);

const ART = { inbound, outbound, quality, ivr, workflow, integration } satisfies Record<string, ReactNode>;

/* --- Cards ---------------------------------------------------------------- */

/** Moves the highlight on the card's edge to the pointer. */
function trackPointer(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
}

/** Illustrated product cards, alternating one-third and two-third widths. */
export function ProductBento({ items, href }: { items: Product[]; href: string }) {
  return (
    <div className={s.cards}>
      {items.map((p) => (
        <a
          key={p.title}
          href={href}
          onPointerMove={trackPointer}
          className={cx(["card", p.wide && "wide", p.feature && "feature"].filter(Boolean).join(" "))}
        >
          <div className={s.surface}><div className={s.ring} /></div>
          <div aria-hidden="true" className={s.art}>{ART[p.art]}</div>
          <span aria-hidden="true" className={s.arrow}><svg viewBox="0 0 12 12"><path d="M3 9L9 3M9 7V3H5" /></svg></span>
          <div className={s.caption}>
            <h3><span aria-hidden="true" className={s["card-icon"]}><Sym>{p.icon}</Sym></span>{p.title}</h3>
            <p>{p.body}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
