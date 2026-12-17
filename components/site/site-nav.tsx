"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/icon";

/* Absolute paths so the links work from every page, not only the homepage. */
type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string; icon: string; sub: string }[];
};

const LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Products", href: "/ai-voice-agent", children: [
    { label: "AI Voice Agent", href: "/ai-voice-agent", icon: "graphic_eq", sub: "Inbound and outbound AI calling" },
    { label: "Claralens", href: "/claralens", icon: "fact_check", sub: "Auto quality for every conversation" },
    { label: "Messaging Solutions", href: "/messaging-solutions", icon: "forum", sub: "WhatsApp, RCS and SMS" },
  ] },
  { label: "How we work", href: "/#how-we-work" },
  { label: "Use cases", href: "/#use-cases" },
  { label: "FAQ", href: "/#faq" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-surface-background/80 backdrop-blur-md">
      <nav className="relative mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-[72px]">
        <a href="/" aria-label="Clara home">
          <Image src="/logos/on_light.svg" alt="Clara" width={102} height={30} priority />
        </a>

        {/* Pill menu, centred on the page like the hero below it */}
        <ul className="absolute left-1/2 top-1/2 hidden h-11 -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 rounded-full bg-surface-background p-1 shadow-[inset_0_0_0_1px_var(--color-brand-90),0_1px_2px_rgba(27,27,60,0.04)] lg:flex">
          {LINKS.map((link) => {
            const active = link.children
              ? link.children.some((c) => c.href === pathname)
              : link.href === pathname;
            return (
              <li key={link.href} className={link.children ? "group/menu relative" : undefined}>
                <a
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-9 items-center whitespace-nowrap rounded-full px-3.5 text-sm font-medium tracking-[-0.01em] transition-colors lg:px-4 ${
                    active
                      ? "bg-white text-content-primary shadow-[0_1px_2px_rgba(27,27,60,0.08),0_4px_10px_-4px_rgba(27,27,60,0.12)]"
                      : "text-content-secondary hover:bg-brand-95 hover:text-content-primary"
                  }`}
                >
                  {link.label}
                  {link.children && (
                    <Icon name="expand_more" size={16} className="ml-0.5 transition-transform group-hover/menu:rotate-180" />
                  )}
                </a>
                {link.children && (
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150 group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:opacity-100">
                    <ul className="w-80 rounded-2xl border border-brand-90 bg-white p-2 shadow-[0_20px_40px_-16px_rgba(27,27,60,0.25)]">
                      {link.children.map((c) => (
                        <li key={c.href}>
                          <a
                            href={c.href}
                            aria-current={c.href === pathname ? "page" : undefined}
                            className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-95"
                          >
                            <span className="clara-orb flex size-9 shrink-0 items-center justify-center">
                              <Icon name={c.icon} size={18} className="text-white" />
                            </span>
                            <span>
                              <span className="block text-sm font-medium text-content-primary">{c.label}</span>
                              <span className="block text-xs text-content-secondary">{c.sub}</span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <a
          href="#contact"
          className="group hidden h-11 items-center gap-2 rounded-full bg-neutral-10 pl-5 pr-4 text-sm font-medium tracking-[-0.01em] text-white shadow-[0_10px_24px_-12px_rgba(27,27,60,0.6)] transition-colors hover:bg-brand-15 lg:inline-flex"
        >
          Talk to Clara
          <Icon name="north_east" size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>

        <button
          type="button"
          className="text-content-primary lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={28} />
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-border-subdued px-6 pb-6 pt-2 lg:hidden">
          {[
            ...LINKS.flatMap((l): { label: string; href: string }[] => l.children ?? [l]),
            { label: "Talk to Clara", href: "#contact" },
          ].map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-lg text-content-secondary hover:text-content-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
