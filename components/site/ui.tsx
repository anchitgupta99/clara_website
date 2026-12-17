import { Icon } from "@/components/icon";

/* Layout and type classes shared by the marketing pages. */
export const container = "mx-auto w-full max-w-[1440px] px-6 lg:px-[72px]";
/** Narrower column, 1160px of content: 132px from each side at a 1440px window. */
export const insetContainer = "mx-auto w-full max-w-[1304px] px-6 lg:px-[72px]";
/** Same line as insetContainer, as padding for rows that run to the window's edge. */
export const insetGutter =
  "px-6 scroll-px-6 lg:px-[max(72px,calc((100%-1160px)/2))] lg:scroll-px-[max(72px,calc((100%-1160px)/2))]";
export const h2 = "text-4xl font-bold leading-tight tracking-tight text-content-primary sm:text-5xl sm:leading-[56px]";

/** Section tag above each title. */
export function Pill({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <span className="clara-pill">
      <Icon name={icon} size={14} className="text-brand-25 dark:text-brand-50" />
      {children}
    </span>
  );
}

/** Signature brand CTA (Claritel gradient + gloss), in a pill with an arrow chip. */
export function ArrowButton({
  href,
  label,
  icon = "arrow_forward",
  external = false,
}: {
  href: string;
  label: string;
  icon?: string;
  /** Opens in a new tab (for links that leave the site). */
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className="clara-pill-cta group"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {label}
      <span className="flex size-10 items-center justify-center rounded-full bg-surface-primary text-content-brand transition-transform group-hover:translate-x-0.5">
        <Icon name={icon} size={20} />
      </span>
    </a>
  );
}

/**
 * Style for a `clara-mesh` element: which art to draw, its aspect ratio, and
 * how wide to draw it relative to the box (smaller = more zoomed out).
 */
export function meshStyle(
  src: string,
  {
    ratio = "1",
    size = "60%",
    mobileSize,
    x,
    y,
  }: { ratio?: string; size?: string; /** Width below 768px. */ mobileSize?: string; x?: string; y?: string } = {},
): React.CSSProperties {
  return {
    "--mesh": `url(${src})`,
    "--mesh-ratio": ratio,
    "--mesh-size": size,
    ...(mobileSize ? { "--mesh-size-mobile": mobileSize } : {}),
    ...(x ? { "--mesh-x": x } : {}),
    ...(y ? { "--mesh-y": y } : {}),
  } as React.CSSProperties;
}
