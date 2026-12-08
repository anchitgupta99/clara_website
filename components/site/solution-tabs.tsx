"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";
import { Waveform } from "@/components/site/visuals";

export type Capability = {
  eyebrow: string;
  title: string;
  body: string[];
  icon: string;
  /** Short labels shown on the visual panel. */
  chips: string[];
};

/** Dark accordion on the left, a visual for the open item on the right. */
export function SolutionTabs({ items }: { items: Capability[] }) {
  const [active, setActive] = useState(0);
  const item = items[active];

  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div className="flex flex-col">
        {items.map((c, i) => {
          const isOpen = i === active;
          return (
            <div key={c.eyebrow} className="border-b border-border-subdued py-5 first:pt-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActive(i)}
                className={`flex w-full items-center justify-between gap-4 text-left text-xl font-medium transition-colors sm:text-2xl ${
                  isOpen ? "text-content-primary" : "text-content-secondary hover:text-content-primary"
                }`}
              >
                {c.eyebrow}
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-secondary text-content-primary transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <Icon name="keyboard_arrow_down" size={20} />
                </span>
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-300 ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <h3 className="pt-4 text-lg font-medium text-brand-50">{c.title}</h3>
                  {c.body.map((p) => (
                    <p key={p} className="pt-3 text-base leading-relaxed text-content-secondary">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-3xl bg-surface-background bg-[url(/backgrounds/panel-mesh.webp)] bg-cover bg-center p-8 lg:sticky lg:top-28 lg:self-start">
        <div key={active} className="relative flex w-full max-w-sm animate-[clara-fade_400ms_ease-out] flex-col items-center text-center">
          <div className="clara-orb mb-6 flex size-24 items-center justify-center shadow-[0_0_80px_color-mix(in_srgb,var(--color-brand-25)_70%,transparent)]">
            <Icon name={item.icon} size={40} className="text-content-brand" />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-50">{item.eyebrow}</p>
          <div className="mt-6 flex flex-col items-center gap-2">
            {item.chips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-2 rounded-full border border-border-subdued bg-surface-overlay px-4 py-2 text-sm text-content-primary backdrop-blur"
              >
                <Icon name="check_circle" size={16} className="text-content-success" />
                {chip}
              </span>
            ))}
          </div>
          <Waveform bars={36} className="mt-8 h-10" barClassName="bg-brand-50/70" />
        </div>
      </div>
    </div>
  );
}
