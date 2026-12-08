import { Icon } from "@/components/icon";

/* Layout and type classes shared by the marketing pages. */
export const container = "mx-auto w-full max-w-[1440px] px-6 lg:px-[72px]";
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
