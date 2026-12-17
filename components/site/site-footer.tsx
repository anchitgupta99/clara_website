import Image from "next/image";
import { Icon } from "@/components/icon";
import { ArrowButton, container } from "@/components/site/ui";

const FOOTER: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "AI Voice Agent", href: "/ai-voice-agent" },
      { label: "Claralens Auto Quality", href: "/claralens" },
      { label: "Messaging Solutions", href: "/messaging-solutions" },
      { label: "Inbound Voice AI", href: "/#product" },
      { label: "Conversational IVR", href: "/#product" },
      { label: "Smart Integration", href: "/#product" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "/#faq" },
      { label: "Blog", href: "#" },
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

/** Closing CTA band + footer, shared by every marketing page. */
export function SiteFooter({
  title = "Move your enterprise operations ahead with Clara",
  subtitle = "Let your business work smart with 99% uptime while slashing hard work.",
  cta = { href: "mailto:hello@claritel.ai", label: "Get a free demo now" },
}: {
  title?: string;
  subtitle?: string;
  cta?: { href: string; label: string };
}) {
  return (
    <footer id="contact" className="scroll-mt-20">
      <div className="clara-cta-bg">
        <div className={`${container} dark pb-24 pt-80 sm:pt-[26rem]`}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-content-primary sm:text-[52px] sm:leading-[60px]">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-content-secondary">{subtitle}</p>
            </div>
            <ArrowButton href={cta.href} label={cta.label} />
          </div>
        </div>
      </div>

      <div className="dark bg-surface-background text-content-primary">
        <div className={container}>
          <div className="grid gap-12 border-t border-border-subdued pt-14 lg:grid-cols-[1.4fr_2fr]">
            <div>
              <Image src="/logos/on_dark.svg" alt="Clara" width={102} height={30} />
              <p className="mt-6 max-w-xs text-lg font-medium leading-snug">
                Action based Voice AI agents for high stakes conversations.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              {FOOTER.map((col) => (
                <div key={col.title}>
                  <p className="text-sm text-content-secondary">{col.title}</p>
                  <ul className="mt-5 flex flex-col gap-3">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a href={l.href} className="text-content-primary transition-colors hover:text-brand-50">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-border-subdued py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-content-secondary">© {new Date().getFullYear()} Claritel.ai. All rights reserved.</p>
            <a
              href="mailto:hello@claritel.ai"
              className="inline-flex items-center gap-2 font-medium uppercase text-content-primary"
            >
              Contact support <Icon name="arrow_forward" size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
