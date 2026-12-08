"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="rounded-xl bg-surface-secondary px-5 py-4 sm:px-6">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 text-left text-base font-medium text-content-primary sm:text-lg"
            >
              {item.q}
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-primary text-content-primary transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <Icon name="keyboard_arrow_down" size={18} />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <p className="overflow-hidden pt-3 text-[15px] leading-relaxed text-content-secondary">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
