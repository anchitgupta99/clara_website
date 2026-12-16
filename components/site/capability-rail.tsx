"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { Icon } from "@/components/icon";
import { CapabilityArt, CapabilityArtDefs, type ArtName } from "@/components/site/capability-art";

export type Capability = {
  eyebrow: string;
  title: string;
  body: string[];
  /** Drawing shown at the top of the card. */
  art: ArtName;
};

/**
 * Sideways row of capability cards for a dark panel. It is a native scroller
 * (swipe, trackpad, keyboard) with arrow buttons and mouse dragging on top.
 * `gutter` is the padding that lines the first card up with the heading; the
 * row itself runs to the panel's edges.
 */
export function CapabilityRail({ items, gutter }: { items: Capability[]; gutter: string }) {
  const rail = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 1);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (rail.current) ro.observe(rail.current);
    return () => ro.disconnect();
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    const [a, b] = el ? Array.from(el.children as HTMLCollectionOf<HTMLElement>) : [];
    if (el && a && b) el.scrollBy({ left: dir * (b.offsetLeft - a.offsetLeft), behavior: "smooth" });
  };

  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
  };
  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!dragging) {
      if (Math.abs(dx) < 5) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    e.currentTarget.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  const arrow =
    "flex size-11 items-center justify-center rounded-full border border-border-secondary text-content-primary transition-colors hover:border-brand-40 hover:bg-brand-25 disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <CapabilityArtDefs />

      <div className={`${gutter} mb-6 flex items-center justify-between gap-6`}>
        <span aria-hidden="true" className="h-0.5 w-full max-w-60 overflow-hidden rounded-full bg-border-secondary">
          <span
            className="block h-full origin-left rounded-full bg-linear-to-r from-brand-25 to-brand-50"
            style={{ transform: `scaleX(${0.15 + 0.85 * progress})` }}
          />
        </span>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous cards" className={arrow} disabled={progress <= 0.005} onClick={() => step(-1)}>
            <Icon name="arrow_back" size={20} />
          </button>
          <button type="button" aria-label="Next cards" className={arrow} disabled={progress >= 0.995} onClick={() => step(1)}>
            <Icon name="arrow_forward" size={20} />
          </button>
        </div>
      </div>

      <ul
        ref={rail}
        tabIndex={0}
        aria-label="What Clara does"
        onScroll={measure}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => !dragging && endDrag()}
        className={`${gutter} relative flex gap-4 overflow-x-auto overscroll-x-contain py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          dragging ? "cursor-grabbing select-none" : "snap-x snap-mandatory scroll-px-6 sm:scroll-px-12 lg:cursor-grab lg:scroll-px-16"
        }`}
      >
        {items.map((c) => (
          <li
            key={c.eyebrow}
            data-art-card
            className="group flex w-[min(400px,82vw)] shrink-0 snap-start flex-col rounded-3xl border border-border-subdued bg-surface-primary p-3 transition-colors duration-300 hover:border-brand-40"
          >
            <div className="relative h-52 overflow-hidden rounded-2xl bg-[#131516] bg-[radial-gradient(circle_at_50%_55%,color-mix(in_srgb,var(--color-brand-25)_20%,transparent),transparent_62%),radial-gradient(color-mix(in_srgb,#fff_10%,transparent)_1px,transparent_1.2px)] bg-[size:auto,14px_14px] px-2 py-3 sm:h-60">
              <CapabilityArt name={c.art} />
            </div>
            <div className="px-3 pb-5 pt-6">
              <p className="text-sm font-medium text-brand-40">{c.eyebrow}</p>
              <h3 className="mt-2 text-balance text-xl font-medium leading-snug tracking-tight text-content-primary">{c.title}</h3>
              {c.body.map((p) => (
                <p key={p} className="mt-3 text-[15px] leading-relaxed text-content-secondary">
                  {p}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
