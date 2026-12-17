/*
 * Static sections borrowed from the Adapty-inspired redesign, rebuilt on this
 * site's layout: product hero (split headline + dark band with a tabbed
 * window), section heading, glossy tile, numbers band, wave CTA and bento card.
 */
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/icon";
import { ShowcaseTabs, type ShowcaseTab } from "@/components/site/redesign-client";
import { container } from "@/components/site/ui";
import s from "./redesign.module.css";

export { s as rd };

/* ---------------------------------------------------------------------------
   Product hero
   ------------------------------------------------------------------------- */

export function ProductHero({
  badge,
  title,
  description,
  cta,
  aside,
  notch,
  tabs,
  below,
}: {
  badge: { icon: string; label: string };
  /** Headline; wrap the key phrase in <Accent>. */
  title: ReactNode;
  description: ReactNode;
  cta: { href: string; label: string; icon?: string; external?: boolean };
  /** Small line next to the CTA. */
  aside?: ReactNode;
  /** Label on the notch that hangs into the dark band. */
  notch: string;
  tabs: ShowcaseTab[];
  /** Extra content under the window, inside the dark band. */
  below?: ReactNode;
}) {
  return (
    <section>
      <div className={`${s.canvas} pt-20`}>
        <div className={`${container} grid gap-10 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16 lg:pb-20`}>
          <div>
            <span className="inline-flex items-center gap-2 rounded-lg border border-[#dcdcf5] bg-[#f7f7ff] px-3 py-1.5 text-[13px] font-medium text-[#5c5ca8]">
              <Icon name={badge.icon} size={16} />
              {badge.label}
            </span>
            <h1 className="mt-6 text-[42px] font-bold leading-[1.06] tracking-[-0.025em] text-[#070706] sm:text-[56px] lg:text-[64px]">
              {title}
            </h1>
          </div>
          <div className="lg:pb-2">
            <div className="space-y-4 text-[17px] leading-relaxed text-[#4d4d4d]">{description}</div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={cta.href}
                className={s.heroCta}
                {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {cta.label}
                <Icon name={cta.icon ?? "arrow_forward"} size={18} />
              </a>
              {aside && <span className="text-sm text-[#64645d]">{aside}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className={s.darkBand}>
        <div className="flex justify-center">
          <span className={s.notch}>
            <Icon name="auto_awesome" size={18} className="text-[#6767b8]" />
            {notch}
          </span>
        </div>
        <div className={`${container} pb-20 pt-12 lg:pb-28`}>
          <div className="mx-auto max-w-[1160px]">
            <ShowcaseTabs tabs={tabs} />
          </div>
          {below}
        </div>
      </div>
    </section>
  );
}

export function Accent({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={dark ? s.accentDark : s.accent}>{children}</span>;
}

/* ---------------------------------------------------------------------------
   Section heading
   ------------------------------------------------------------------------- */

export function SectionHead({
  eyebrow,
  title,
  body,
  align = "split",
  dark = false,
  action,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "split" | "center" | "left";
  dark?: boolean;
  action?: ReactNode;
  className?: string;
}) {
  const titleCls = `mt-3 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[44px] ${dark ? "text-white" : "text-[#070706]"}`;
  const bodyCls = `text-[16px] leading-relaxed ${dark ? "text-white/65" : "text-[#64645d]"}`;
  const eyebrowCls = dark ? s.eyebrowDark : s.eyebrow;

  if (align === "center") {
    return (
      <div className={`mx-auto max-w-3xl text-center ${className}`}>
        <span className={eyebrowCls}>{eyebrow}</span>
        <h2 className={titleCls}>{title}</h2>
        {body && <div className={`mx-auto mt-5 max-w-2xl ${bodyCls}`}>{body}</div>}
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
    );
  }
  if (align === "left") {
    return (
      <div className={className}>
        <span className={eyebrowCls}>{eyebrow}</span>
        <h2 className={titleCls}>{title}</h2>
        {body && <div className={`mt-5 ${bodyCls}`}>{body}</div>}
        {action && <div className="mt-6">{action}</div>}
      </div>
    );
  }
  return (
    <div className={`flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16 ${className}`}>
      <div className="max-w-2xl">
        <span className={eyebrowCls}>{eyebrow}</span>
        <h2 className={titleCls}>{title}</h2>
      </div>
      {(body || action) && (
        <div className="max-w-md">
          {body && <div className={bodyCls}>{body}</div>}
          {action && <div className="mt-5">{action}</div>}
        </div>
      )}
    </div>
  );
}

/** Text link with a chevron ("Explore Claralens ›"). */
export function TextLink({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-1 text-[15px] font-medium ${dark ? "text-white hover:text-[#c4c4ec]" : "text-[#070706] hover:text-[#6767b8]"}`}
    >
      {children}
      <Icon name="chevron_right" size={18} />
    </a>
  );
}

/* ---------------------------------------------------------------------------
   Glossy tile
   ------------------------------------------------------------------------- */

export function GlossyTile({ icon, size = 56, tilt = 0 }: { icon: string; size?: number; tilt?: number }) {
  return (
    <span className={s.tile} style={{ width: size, height: size, "--tilt": `${tilt}deg` } as CSSProperties}>
      <span className={s.tileFace}>
        <Icon name={icon} size={Math.round(size * 0.44)} />
      </span>
    </span>
  );
}

/* ---------------------------------------------------------------------------
   Numbers band (dark, with a lit icon grid)
   ------------------------------------------------------------------------- */

const GRID_ICONS = [
  "headset_mic", "call", "event_available", "speed", "forum", "hub", "verified",
  "dialpad", "phone_in_talk", "north_east", "", "database", "shield", "schedule",
  "chat", "notifications", "share", "contact_page", "task_alt", "graphic_eq", "payments",
];

export function StatsBand({
  eyebrow,
  title,
  body,
  stats,
  litIcon = "graphic_eq",
  footnote,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  stats: { value: string; label: string; note?: string }[];
  /** Icon on the bright centre tile. */
  litIcon?: string;
  footnote?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className={`${s.statsBand} px-6 pb-14 pt-12 sm:px-12 lg:px-16 lg:pb-20`}>
      <div
        aria-hidden="true"
        className="mx-auto grid max-w-[640px] grid-cols-7 gap-3 [mask-image:radial-gradient(closest-side,#000_45%,transparent_100%)]"
      >
        {GRID_ICONS.map((ic, i) =>
          i === 10 ? (
            <span key={i} className={s.ghostTileLit}>
              <Icon name={litIcon} size={26} />
            </span>
          ) : (
            <span key={i} className={s.ghostTile}>
              <Icon name={ic} size={22} />
            </span>
          ),
        )}
      </div>

      <div className="mx-auto mt-8 max-w-3xl text-center">
        {eyebrow && <span className={s.eyebrowDark}>{eyebrow}</span>}
        <h2 className="mt-3 text-[32px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px]">{title}</h2>
        {body && <div className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/65">{body}</div>}
      </div>

      <dl className={`mt-12 grid gap-y-8 sm:grid-cols-2 ${stats.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {stats.map((st) => (
          <div key={st.label} className="border-white/10 px-2 sm:px-6 lg:border-l lg:first:border-l-0">
            <dt className="sr-only">{st.label}</dt>
            <dd className="text-[46px] font-bold leading-none tracking-[-0.03em] text-white sm:text-[54px]">{st.value}</dd>
            <dd className="mt-3 text-[15px] font-medium text-white">{st.label}</dd>
            {st.note && <dd className="mt-1 text-[13.5px] leading-snug text-white/55">{st.note}</dd>}
          </div>
        ))}
      </dl>

      {children && <div className="mt-14">{children}</div>}
      {footnote && <p className="mt-10 text-center text-xs text-white/40">{footnote}</p>}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Wave CTA
   ------------------------------------------------------------------------- */

export function WaveCta({
  title,
  body,
  primary,
  secondary,
  footnote,
}: {
  title: ReactNode;
  body?: ReactNode;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  footnote?: ReactNode;
}) {
  return (
    <div className={`${s.waveCta} px-6 py-16 text-center sm:px-12 lg:py-20`}>
      <svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="wave-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#9191e4" stopOpacity="0.75" />
            <stop offset="1" stopColor="#6363b2" stopOpacity="0" />
          </linearGradient>
          <pattern id="wave-lines" width="14" height="400" patternUnits="userSpaceOnUse">
            <rect width="1" height="400" fill="#ffffff" opacity="0.08" />
          </pattern>
        </defs>
        <path
          d="M0 300 C120 260 160 180 260 200 C360 220 380 320 500 300 C620 280 640 140 760 120 C860 104 880 20 960 30 C1040 40 1060 220 1200 160 L1200 400 L0 400 Z"
          fill="url(#wave-fill)"
        />
        <path
          d="M0 300 C120 260 160 180 260 200 C360 220 380 320 500 300 C620 280 640 140 760 120 C860 104 880 20 960 30 C1040 40 1060 220 1200 160 L1200 400 L0 400 Z"
          fill="url(#wave-lines)"
        />
        <path
          d="M0 300 C120 260 160 180 260 200 C360 220 380 320 500 300 C620 280 640 140 760 120 C860 104 880 20 960 30 C1040 40 1060 220 1200 160"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <circle cx="960" cy="30" r="7" fill="#fff" fillOpacity="0.3" stroke="#fff" strokeWidth="2" />
      </svg>

      <h2 className="mx-auto max-w-3xl text-[32px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[44px]">{title}</h2>
      {body && <div className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-white/85">{body}</div>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={primary.href} className={s.ctaPrimary}>
          {primary.label}
        </a>
        {secondary && (
          <a href={secondary.href} className={s.ctaGhost}>
            {secondary.label}
          </a>
        )}
      </div>
      {footnote && <div className="mt-5 text-[13px] text-white/75">{footnote}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Bento card
   ------------------------------------------------------------------------- */

export function BentoCard({
  visual,
  icon,
  title,
  body,
  chips,
  tag,
  className = "",
  dark = false,
}: {
  visual?: ReactNode;
  icon?: string;
  title: string;
  body: ReactNode;
  chips?: string[];
  tag?: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`${s.card} flex flex-col overflow-hidden ${
        dark ? "border-[#31316a]! bg-[linear-gradient(180deg,#2c2840_0%,#070706_100%)]! text-white" : ""
      } ${className}`}
    >
      <span className={s.cornerArrow} aria-hidden="true">
        <Icon name="north_east" size={16} />
      </span>
      {visual && (
        <div className={`${dark ? "" : s.dots} m-2 mb-0 flex min-h-[200px] flex-1 items-center justify-center rounded-[14px] p-6`}>
          {visual}
        </div>
      )}
      <div className="p-6 pt-5">
        <div className="flex items-center gap-2.5">
          {icon && (
            <span className="flex size-8 items-center justify-center rounded-[9px] bg-[linear-gradient(180deg,#c4c4ec,#5c5ca8)] text-white">
              <Icon name={icon} size={17} />
            </span>
          )}
          <h3 className={`text-[18px] font-medium tracking-tight ${dark ? "text-white" : "text-[#070706]"}`}>{title}</h3>
        </div>
        {tag && (
          <span className="mt-3 inline-block rounded-md bg-[#eeeeff] px-2 py-0.5 text-[11.5px] font-medium text-[#46468a]">
            {tag}
          </span>
        )}
        <div className={`mt-2.5 text-[14.5px] leading-relaxed ${dark ? "text-white/70" : "text-[#64645d]"}`}>{body}</div>
        {chips && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <li key={c} className={s.chip}>
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
