"use client";

/*
 * Interactive sections borrowed from the Adapty-inspired redesign:
 *  - ShowcaseTabs     tabbed product window in the hero (hero/App.jsx)
 *  - FeatureAccordion list that swaps the visual beside it (outbound-engagement)
 *  - CardCarousel     numbered cards on a rail with progress + arrows (every-team)
 * Every animation stops under prefers-reduced-motion.
 */

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/icon";
import s from "./redesign.module.css";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/* ---------------------------------------------------------------------------
   Tabbed product window
   ------------------------------------------------------------------------- */

export type ShowcaseTab = { label: string; icon: string; content: ReactNode };

export function ShowcaseTabs({ tabs, duration = 9000 }: { tabs: ShowcaseTab[]; duration?: number }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (paused || reduced || tabs.length < 2) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % tabs.length), duration);
    return () => clearTimeout(t);
  }, [active, paused, reduced, duration, tabs.length]);

  return (
    <div
      className={s.window}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
    >
      <div className={s.windowInner}>
        <div role="tablist" className="flex overflow-x-auto">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`${i === active ? s.tabActive : s.tab} inline-flex items-center justify-center gap-2`}
              onClick={() => setActive(i)}
            >
              <Icon name={t.icon} size={16} />
              {t.label}
              {i === active && !paused && !reduced && tabs.length > 1 && (
                <span key={active} className={s.tabProgress} style={{ "--dur": `${duration}ms` } as React.CSSProperties} />
              )}
            </button>
          ))}
        </div>
        <div role="tabpanel" className={`${s.dots} flex min-h-[420px] items-center justify-center p-4 sm:p-8 lg:min-h-[520px]`}>
          <div key={active} className={`${s.stageItem} flex w-full justify-center`}>
            {tabs[active].content}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Feature accordion with a swapping visual
   ------------------------------------------------------------------------- */

export type AccordionItem = {
  eyebrow: string;
  title: string;
  icon: string;
  body: ReactNode;
  chips?: string[];
  visual: ReactNode;
};

export function FeatureAccordion({ items, dark = false }: { items: AccordionItem[]; dark?: boolean }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
      <ul>
        {items.map((it, i) => {
          const isOpen = i === open;
          return (
            <li key={it.title} className={`${s.accItem} ${isOpen ? s.accItemOpen : ""}`}>
              <button type="button" className={s.accButton} aria-expanded={isOpen} onClick={() => setOpen(i)}>
                <span className={s.accIcon}>
                  <Icon name={it.icon} size={19} />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-[11.5px] font-medium uppercase tracking-[0.04em] text-[#7373c5]">{it.eyebrow}</span>
                  <span className={`text-[17px] font-medium leading-snug ${dark ? "text-white" : "text-[#070706]"}`}>
                    {it.title}
                  </span>
                </span>
                <Icon
                  name="expand_more"
                  size={20}
                  className={`ml-auto shrink-0 text-[#a9a9de] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div className={s.accBody}>
                <div className="overflow-hidden">
                  <div className="pb-5 pl-[50px]">
                    <div className={`space-y-3 text-[15px] leading-relaxed ${dark ? "text-white/70" : "text-[#64645d]"}`}>
                      {it.body}
                    </div>
                    {it.chips && (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {it.chips.map((c) => (
                          <li key={c} className={s.chip}>
                            {c}
                          </li>
                        ))}
                      </ul>
                    )}
                    {/* Below lg the visual sits inside the open item. */}
                    <div className="mt-5 lg:hidden">{it.visual}</div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className={`${s.stage} ${s.dots} hidden min-h-[520px] items-center justify-center p-8 lg:sticky lg:top-28 lg:flex lg:self-start`}>
        <div key={open} className={`${s.stageItem} flex w-full justify-center`}>
          {items[open].visual}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Card carousel
   ------------------------------------------------------------------------- */

export type CarouselCard = { icon: string; title: string; body: string; href?: string };

const TILTS = [-4, 3, -2, 5, -3, 2];

export function CardCarousel({ cards, header }: { cards: CarouselCard[]; header?: ReactNode }) {
  const rail = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState<[boolean, boolean]>([true, false]);

  const measure = useCallback(() => {
    const r = rail.current;
    if (!r) return;
    const max = r.scrollWidth - r.clientWidth;
    setProgress(max > 0 ? r.scrollLeft / max : 1);
    setEdges([r.scrollLeft <= 2, r.scrollLeft >= max - 2]);
  }, []);

  useEffect(() => {
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const r = rail.current;
    if (!r) return;
    const card = r.querySelector("li");
    r.scrollBy({ left: dir * ((card?.clientWidth ?? 340) + 20), behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>{header}</div>
        <div className="flex items-center gap-4">
          <span className={s.railTrack} aria-hidden="true">
            <span className={s.railFill} style={{ width: `${Math.max(12, progress * 100)}%` }} />
          </span>
          <button type="button" className={s.railButton} aria-label="Previous" disabled={edges[0]} onClick={() => step(-1)}>
            <Icon name="arrow_back" size={16} />
          </button>
          <button type="button" className={s.railButton} aria-label="Next" disabled={edges[1]} onClick={() => step(1)}>
            <Icon name="arrow_forward" size={16} />
          </button>
        </div>
      </div>

      <ul
        ref={rail}
        onScroll={measure}
        className={`${s.rail} -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 pt-2 lg:-mx-[72px] lg:scroll-px-[72px] lg:px-[72px]`}
      >
        {cards.map((c, i) => (
          <li key={c.title} className={`${s.card} flex w-[300px] shrink-0 snap-start flex-col p-3 pb-6 sm:w-[340px]`}>
            <div className={`${s.dots} relative grid h-[180px] place-items-center overflow-hidden rounded-[14px]`} aria-hidden="true">
              <span className="absolute left-3.5 top-3 font-mono text-[13px] font-semibold tracking-[0.04em] text-[#7373c5]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={s.ring} style={{ width: 168, height: 168 }}>
                <i />
              </span>
              <span className={s.ringReverse} style={{ width: 112, height: 112 }}>
                <i />
              </span>
              <span className={s.tile} style={{ width: 68, height: 68, "--tilt": `${TILTS[i % TILTS.length]}deg` } as React.CSSProperties}>
                <span className={s.tileFace}>
                  <Icon name={c.icon} size={30} />
                </span>
              </span>
            </div>
            <h3 className="mt-6 px-3 text-lg font-medium leading-snug tracking-tight text-[#070706]">{c.title}</h3>
            <p className="mt-2 px-3 text-[14.5px] leading-relaxed text-[#5c5ca8]">{c.body}</p>
            {c.href && (
              <a href={c.href} className="mt-auto inline-flex items-center gap-1 px-3 pt-5 text-sm font-medium text-[#070706] hover:text-[#6767b8]">
                Learn more <Icon name="chevron_right" size={16} />
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
