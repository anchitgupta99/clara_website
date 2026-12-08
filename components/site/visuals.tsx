/*
 * Artwork for the landing page cards, drawn in CSS so the page needs no
 * stock photography. Swap any of these for real product shots later.
 */

/** A row of bars that reads as a voice waveform. Deterministic, so SSR-safe. */
export function Waveform({
  bars = 28,
  className = "",
  barClassName = "bg-brand-50",
}: {
  bars?: number;
  className?: string;
  /** Background class for the bars (a surface colour, not a text colour). */
  barClassName?: string;
}) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-[3px] ${className}`}>
      {Array.from({ length: bars }, (_, i) => {
        const h = 20 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 80);
        return <span key={i} className={`w-[3px] rounded-full ${barClassName}`} style={{ height: `${h}%` }} />;
      })}
    </div>
  );
}
