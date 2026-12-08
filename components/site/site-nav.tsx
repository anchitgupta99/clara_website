"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/icon";

/* Absolute paths so the links work from every page, not only the homepage. */
const LINKS = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Product", href: "/ai-voice-agent" },
  { label: "How we work", href: "/#how-we-work" },
  { label: "Use cases", href: "/#use-cases" },
  { label: "FAQ", href: "/#faq" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="dark fixed inset-x-0 top-0 z-50 bg-surface-background/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-[72px]">
        <a href="/" aria-label="Clara home">
          <Image src="/logos/on_dark.svg" alt="Clara" width={102} height={30} priority />
        </a>

        <ul className="hidden items-center gap-8 lg:gap-10 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={link.href === pathname ? "page" : undefined}
                className={`text-[15px] transition-colors hover:text-content-primary ${
                  link.href === pathname ? "font-medium text-content-primary" : "text-content-secondary"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden items-center gap-2 text-sm font-medium uppercase tracking-wide text-content-primary md:inline-flex"
        >
          Talk to Clara
          <Icon name="arrow_forward" size={18} />
        </a>

        <button
          type="button"
          className="text-content-primary md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={28} />
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-border-subdued px-6 pb-6 pt-2 md:hidden">
          {[...LINKS, { label: "Talk to Clara", href: "#contact" }].map((link) => (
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
