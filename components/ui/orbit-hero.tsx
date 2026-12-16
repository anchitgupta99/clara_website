"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { Icon } from "@/components/icon";
import { ArrowButton } from "@/components/site/ui";
import { SpinningSphere } from "@/components/ui/spinning-sphere";

/*
 * Clara hero: a brand orb inside a tilted, slowly turning ring of curved
 * glass cards, with floating callouts around it.
 *
 * Adapted from the "orbit cards hero" pattern. The design is a fixed
 * 1440x800 stage scaled to fit the screen, so it only renders from `lg`
 * up; smaller screens get stacked copy above a smaller orb and card ring.
 *
 * Fonts and colours come from the theme (Roboto, brand ramps), so nothing is
 * inlined and the component makes no outside requests.
 */

const STAGE_W = 1440;
const STAGE_H = 800;
/** Height of the fixed site header above the hero. */
const NAV_H = 80;

const CSS = `
.oh{position:relative;width:100%;height:calc(${STAGE_H}px * var(--oh-s,1));overflow:visible}
.oh *{box-sizing:border-box}
.oh .oh-stage{position:absolute;left:var(--oh-x,0px);top:0;width:${STAGE_W}px;height:${STAGE_H}px;transform:scale(var(--oh-s,1));transform-origin:0 0;font-family:var(--font-sans);color:var(--content-primary);-webkit-font-smoothing:antialiased;text-align:left}
.oh .abs{position:absolute}

/* headline */
.oh .h1{left:0;right:0;top:36px;margin:0;text-align:center;font-weight:700;font-size:58px;line-height:66px;letter-spacing:-.025em}
.oh .h1 span{display:block}
.oh .h1 .l2{background:linear-gradient(90deg,var(--color-brand-25),var(--color-brand-secondary-50) 55%,var(--color-brand-15));-webkit-background-clip:text;background-clip:text;color:transparent;padding-bottom:6px}
.oh .sub{left:0;right:0;top:186px;margin:0;text-align:center;font-size:17px;line-height:27px;color:var(--content-secondary)}
.oh .ctas{left:0;right:0;top:256px;display:flex;justify-content:center;align-items:center;gap:14px}
.oh .watch{display:inline-flex;align-items:center;gap:12px;height:54px;padding:0 24px 0 8px;border-radius:9999px;background:var(--color-white);box-shadow:inset 0 0 0 1px var(--color-brand-80),0 8px 20px -14px rgba(27,27,60,.35);font-size:16px;font-weight:500;letter-spacing:.02em;text-transform:uppercase;color:var(--content-primary);transition:box-shadow .25s}
.oh .watch:hover{box-shadow:inset 0 0 0 1px var(--color-brand-40),0 10px 24px -14px rgba(27,27,60,.45)}
.oh .watch i{width:38px;height:38px;border-radius:50%;background:var(--color-brand-95);color:var(--color-brand-25);display:grid;place-items:center;font-style:normal}

/* centre: the orb in its ring of cards */
.oh .scene{left:0;top:0;width:${STAGE_W}px;height:${STAGE_H}px;perspective:1980px;perspective-origin:907px 618px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .orb-wrap{position:absolute;left:530px;top:398px;width:380px;height:380px;transform:translateZ(0)}
.oh .orb-ball{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 28px 36px rgba(27,27,60,.22))}
.oh .orb-ring{position:absolute;inset:4%;border-radius:50%;box-shadow:0 0 0 1px rgba(198,198,252,.75);animation:oh-ripple 3.6s cubic-bezier(.2,.6,.3,1) 2s infinite both}
.oh .orb-ring.r2{animation-delay:3.2s}
.oh .ringwrap{position:absolute;left:729px;top:560px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(45,45,95,.16);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#eeeefb,#fbfbff 42%,#e3e3f4);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(27,27,60,.05)}
.oh .pn.tile{background:var(--color-brand-80) center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
.oh .pn.drk{background:linear-gradient(90deg,var(--color-brand-5),var(--color-brand-25) 62%,var(--color-brand-70))}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#ececf8!important;box-shadow:none}
.oh .st{transition:opacity .5s}
.oh .bk .st{opacity:.35}
.oh .pn i{position:absolute;left:20px;top:50%;width:28px;height:28px;margin-top:-14px;border-radius:8px;display:grid;place-items:center;color:#fff;font-style:normal;font-size:16px;box-shadow:inset 0 1px 0 rgba(255,255,255,.5)}
.oh .pn b{position:absolute;left:58px;font-size:19px;font-weight:500;letter-spacing:-.015em;color:var(--content-primary);line-height:20px}
.oh .pn small{position:absolute;left:58px;font-size:11px;color:var(--content-secondary);white-space:nowrap}
.oh .ic-1{background:linear-gradient(150deg,var(--color-brand-35),var(--color-brand-20))}
.oh .ic-2{background:linear-gradient(150deg,var(--color-brand-secondary-70),var(--color-brand-secondary-40))}
.oh .ic-3{background:linear-gradient(150deg,var(--color-blue-70),var(--color-blue-50))}
.oh .ic-4{background:linear-gradient(150deg,var(--color-pink-70),var(--color-pink-50))}
.oh .ic-5{background:linear-gradient(150deg,var(--color-green-80),var(--color-green-50))}
.oh .ic-6{background:linear-gradient(150deg,var(--color-brand-30),var(--color-brand-10))}
.oh .lines{left:0;top:0;width:${STAGE_W}px;height:${STAGE_H}px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:var(--color-brand-60);stroke-width:1.2}
.oh .lines .pulse{stroke:var(--color-brand-25);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both}
.oh .lines .pulse.r{animation-delay:4.4s}

/* floating cards */
.oh .card{position:absolute;border-radius:24px;background:var(--color-white);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 0 0 1px var(--color-brand-90),0 22px 40px -22px rgba(27,27,60,.3)}
.oh .cardL{left:96px;top:246px;width:206px;height:200px;transform:rotate(-6deg)}
.oh .cardR{left:1132px;top:236px;width:196px;height:190px;transform:rotate(8deg);border-radius:22px}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .wave{position:absolute;left:30px;top:30px;width:36px;height:36px;border-radius:50%;background:var(--color-brand-95);display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:var(--color-brand-25);animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;margin:0;font-size:17.5px;line-height:21px;font-weight:500;letter-spacing:-.015em;color:var(--content-primary)}
.oh .card p{position:absolute;margin:0;font-size:13.5px;line-height:18px;color:var(--content-secondary)}
.oh .cardL h4{left:30px;top:84px}.oh .cardL p{left:30px;top:132px}
.oh .cardR h4{left:28px;top:80px}.oh .cardR p{left:28px;top:128px}
.oh .stack{position:absolute;left:28px;top:26px;display:flex}
.oh .dot{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:var(--color-brand-99);box-shadow:0 0 0 2px var(--color-white);margin-right:-8px}

/* badge */
.oh .badge{left:1262px;top:64px;width:96px;height:96px}
.oh .badge .turn{width:96px;height:96px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-size:8.4px;font-weight:500;letter-spacing:.18em;fill:var(--color-brand-15)}
.oh .badge .star{position:absolute;left:33px;top:33px;width:30px;height:30px}

/* corners */
.oh .rule{width:29px;height:2px;background:var(--color-brand-70);border-radius:1px}
.oh .tl-line{left:84px;top:594px}
.oh .trusted{left:84px;top:610px;margin:0;font-size:15.5px;line-height:21px;color:var(--content-secondary)}
.oh .avs{left:84px;top:668px;display:flex}
.oh .avs .dot{width:36px;height:36px;box-shadow:0 0 0 2.5px var(--surface-background)}
.oh .br-star{left:1271px;top:636px;width:22px;height:24px}
.oh .br-line{left:1224px;top:680px}
.oh .calm{left:1270px;top:674px;margin:0;font-size:16px;line-height:20px;color:var(--content-secondary)}

/* phones and tablets: a smaller ring around a smaller orb */
.oh.om{width:auto;height:300px;margin:20px -24px 0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 22px calc(100% - 22px),transparent);mask-image:linear-gradient(90deg,transparent,#000 22px calc(100% - 22px),transparent)}
.oh.om .scene{position:absolute;left:50%;top:0;width:600px;height:300px;margin-left:-300px;perspective:1100px;perspective-origin:50% 50%}
.oh.om .orb-wrap{left:205px;top:50px;width:190px;height:190px}
.oh.om .orb-ball{filter:drop-shadow(0 18px 22px rgba(27,27,60,.24))}
.oh.om .ringwrap{left:300px;top:145px}
.oh.om .orb{transform:rotateX(8deg) rotateZ(-2.8deg)}
.oh.om .pn i{left:12px}
.oh.om .pn b,.oh.om .pn small{left:49px}
.oh.om .pn b{font-size:16px;margin-top:1px}
.oh.om .pn small{margin-top:-2px}
@media (min-width:640px){.oh.om{height:390px}.oh.om .scene{transform:scale(1.3);transform-origin:50% 0}}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-orbin{from{opacity:0;transform:translateY(70px) translateZ(0) scale(.92)}to{opacity:1;transform:translateZ(0)}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.2deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.4deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}
@keyframes oh-ripple{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.35);opacity:0}}

.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .15s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .32s both}
.oh .sub{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .52s both}
.oh .ctas{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .68s both}
.oh .orb-wrap{animation:oh-orbin 1.5s cubic-bezier(.2,.8,.2,1) .4s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .9s backwards}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.2s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2.2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.6s infinite}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.3s cubic-bezier(.5,0,.2,1) 1.5s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) 1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 2s infinite}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}
.oh .avs .dot{animation:oh-pop .6s cubic-bezier(.2,1.4,.4,1) both}
.oh .avs .dot:nth-child(1){animation-delay:1.4s}.oh .avs .dot:nth-child(2){animation-delay:1.48s}.oh .avs .dot:nth-child(3){animation-delay:1.56s}.oh .avs .dot:nth-child(4){animation-delay:1.64s}

/* screenshots, ?still and reduced motion: show the settled design */
.oh.still *,.oh.still *::before,.oh.still *::after{animation:none!important}
.oh.still .lines .pulse,.oh.still .orb-ring{display:none}
`;

/* ---------------------------------------------------------------------------
   Ring panels: [angle, arc (deg), y, height, kind, extra]
   kind "card" -> extra = [icon class, Material Symbol, title, line]
   kind "tile" -> extra = image path
   ------------------------------------------------------------------------- */
type Panel = [number, number, number, number, "card" | "tile" | "glass" | "drk", (string[] | string)?];

/*
 * Eight info cards, evenly spaced (45deg apart) and staggered up and down.
 * Each arc is wide enough for its title and line at the ring's radius
 * (32deg ~ 190px), so no text is cut off.
 */
const CARDS: [string, string, string, string][] = [
  ["ic-1", "call", "Inbound", "Answers every call"],
  ["ic-2", "campaign", "Outbound", "Timely follow-ups"],
  ["ic-3", "sync", "CRM sync", "Updates your systems"],
  ["ic-4", "translate", "Multilingual", "Speaks their language"],
  ["ic-5", "event_available", "Bookings", "Schedules instantly"],
  ["ic-6", "schedule", "24/7", "Never off the clock"],
  ["ic-2", "support_agent", "Handoff", "Escalates to your team"],
  ["ic-3", "insights", "Insights", "Learns from every call"],
];

interface Ring {
  /** Radius of the ring, px. */
  radius: number;
  /** Height of the thin line the cards ride on. */
  pathY: number;
  panels: Panel[];
}
const DESKTOP_RING: Ring = {
  radius: 339,
  pathY: -52,
  panels: CARDS.map((c, i) => [-20 + i * 45, 32, i % 2 ? 96 : -28, 74, "card", c]),
};
/* Tighter ring; 46deg keeps the cards ~172px wide, enough for the longest line. */
const MOBILE_RING: Ring = {
  radius: 215,
  pathY: 30,
  panels: CARDS.map((c, i) => [-20 + i * 45, 46, i % 2 ? 76 : -14, 58, "card", c]),
};

function panelHtml(kind: Panel[4], extra: Panel[5], w: string, h: number) {
  if (kind === "card" && Array.isArray(extra)) {
    const [cls, icon, title, line] = extra;
    return (
      `<div class="pn glass" style="width:${w}px;height:${h}px"><div class="ct">` +
      `<i class="${cls} material-symbols-rounded">${icon}</i>` +
      `<b style="top:${h / 2 - 21}px">${title}</b><small style="top:${h / 2 + 4}px">${line}</small></div></div>`
    );
  }
  if (kind === "tile") {
    return `<div class="pn tile" style="width:${w}px;height:${h}px;background-image:url(${extra})"></div>`;
  }
  return `<div class="pn ${kind}" style="width:${w}px;height:${h}px"></div>`;
}

const DOTS = [
  { icon: "headset_mic", bg: "var(--color-brand-25)" },
  { icon: "call", bg: "var(--color-brand-secondary-50)" },
  { icon: "graphic_eq", bg: "var(--color-brand-15)" },
  { icon: "support_agent", bg: "var(--color-brand-secondary-30)" },
];

const Star = ({ className, size }: { className: string; size: number }) => (
  <svg className={className} viewBox={`-${size} -${size} ${size * 2} ${size * 2}`} aria-hidden="true">
    <path
      d={`M0-${size}C${size * 0.07}-${size * 0.27} ${size * 0.2}-${size * 0.1} ${size * 0.87} 0C${size * 0.2} ${size * 0.1} ${size * 0.07} ${size * 0.27} 0 ${size}C-${size * 0.07} ${size * 0.27}-${size * 0.2} ${size * 0.1}-${size * 0.87} 0C-${size * 0.2}-${size * 0.1}-${size * 0.07}-${size * 0.27} 0-${size}Z`}
      fill="var(--color-brand-25)"
    />
  </svg>
);

/** The orb with the info cards circling it. Must sit inside an `.oh` element. */
function OrbitScene({ ring, seconds }: { ring: Ring; seconds: number }) {
  const spinRef = useRef<HTMLDivElement>(null);

  // Each panel is cut into thin vertical strips placed on a cylinder of radius
  // R, so it bends. The ring is tilted (.orb) and seen from slightly below.
  useLayoutEffect(() => {
    const spin = spinRef.current!;
    const rootEl = spin.closest<HTMLElement>(".oh")!;
    const still =
      navigator.webdriver ||
      /[?&]still/.test(location.search) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rootEl.classList.toggle("still", still);

    const R = ring.radius;
    const MAXSTEP = 3.4;
    const SPEED = 360 / seconds;
    const rad = Math.PI / 180;

    spin.innerHTML = "";
    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(${ring.pathY}px) rotateX(90deg)`;
    spin.parentNode!.insertBefore(path, spin);

    const panels = ring.panels.map(([phi, arc, y, h, kind, extra]) => {
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const w = R * arc * rad;
      const slice = w / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
      const inner = panelHtml(kind, extra, w.toFixed(1), h);
      const el = document.createElement("div");
      el.className = "pnl";
      let html = "";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html +=
          `<div class="st" style="width:${chord.toFixed(2)}px;height:${h}px;left:${(-chord / 2).toFixed(2)}px;top:${y - h / 2}px;` +
          `transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)">` +
          `<div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${inner}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    const place = (a: number) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
      for (const p of panels) {
        const back = Math.cos((p.phi + a) * rad) < 0.02;
        if (back !== p.back) {
          p.back = back;
          p.el.classList.toggle("bk", back);
        }
      }
    };
    place(0);
    if (still) return () => path.remove();

    // Only one of the two rings is on screen, so the other one rests.
    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(rootEl);
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      if (visible) place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      path.remove();
    };
  }, [ring, seconds]);

  return (
    <div className="abs scene" aria-hidden="true">
      <div className="world">
        <div className="orb-wrap">
          <span className="orb-ring" />
          <span className="orb-ring r2" />
          <SpinningSphere className="orb-ball" />
        </div>
        <div className="ringwrap">
          <div className="orb">
            <div className="spin" ref={spinRef} />
          </div>
        </div>
      </div>
    </div>
  );
}

export interface OrbitHeroProps {
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** Seconds for one full turn of the card ring. */
  ringSeconds?: number;
}

export function OrbitHero({
  titleLine1 = "Action based Voice AI agents",
  titleLine2 = "for high stakes conversations.",
  subtitle = "Clara understands requests, fetches information and takes action across your business systems,\nso your team can focus on the conversations that drive outcomes.",
  primaryCta = { label: "Talk to Clara", href: "#contact" },
  secondaryCta = { label: "Hear Clara", href: "#product" },
  ringSeconds = 46,
}: OrbitHeroProps) {
  const root = useRef<HTMLDivElement>(null);

  // Scale the fixed stage to fit both the section's width and the screen
  // height left under the header, so the whole hero shows without scrolling.
  // When height is the limit, the stage is centred horizontally.
  useLayoutEffect(() => {
    const el = root.current!;
    const fit = () => {
      const w = el.clientWidth;
      const s = Math.min(w / STAGE_W, Math.max(window.innerHeight - NAV_H, 560) / STAGE_H);
      el.style.setProperty("--oh-s", String(s));
      el.style.setProperty("--oh-x", `${Math.max(0, (w - STAGE_W * s) / 2)}px`);
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  const subLines = subtitle.split("\n");

  return (
    <>
      {/* Desktop: the orbit stage */}
      <div ref={root} className="oh hidden lg:block">
        <style>{CSS}</style>
        <div className="oh-stage">
          <h1 className="abs h1">
            <span className="l1">{titleLine1}</span>
            <span className="l2">{titleLine2}</span>
          </h1>
          <p className="abs sub">
            {subLines.map((l, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {l}
              </span>
            ))}
          </p>
          <div className="abs ctas">
            <ArrowButton href={primaryCta.href} label={primaryCta.label} />
            <a className="watch" href={secondaryCta.href}>
              <i>
                <Icon name="play_arrow" size={22} />
              </i>
              {secondaryCta.label}
            </a>
          </div>

          <svg className="abs lines" viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} aria-hidden="true">
            <path className="base" style={{ "--len": "300" } as CSSProperties} d="M200 444C200 506 320 546 545 546" />
            <path className="base" style={{ "--len": "300" } as CSSProperties} d="M1214 424C1212 491 1120 541 900 546" />
            <path className="pulse" d="M200 444C200 506 320 546 545 546" />
            <path className="pulse r" d="M1214 424C1212 491 1120 541 900 546" />
          </svg>

          <OrbitScene ring={DESKTOP_RING} seconds={ringSeconds} />

          <div className="card cardL">
            <div className="float">
              <span className="wave">
                <b />
                <b />
                <b />
                <b />
                <b />
              </span>
              <h4>
                Understands
                <br />
                every request.
              </h4>
              <p>
                Listens, fetches data,
                <br />
                and takes action.
              </p>
            </div>
          </div>
          <div className="card cardR">
            <div className="float">
              <span className="stack">
                {DOTS.slice(0, 3).map((d) => (
                  <span key={d.icon} className="dot" style={{ background: d.bg }}>
                    <Icon name={d.icon} size={16} />
                  </span>
                ))}
              </span>
              <h4>
                Inbound &amp; outbound,
                <br />
                around the clock.
              </h4>
              <p>
                Across time zones
                <br />
                and languages.
              </p>
            </div>
          </div>

          <div className="abs badge" aria-hidden="true">
            <svg className="turn" viewBox="0 0 96 96">
              <defs>
                <path id="oh-circ" d="M48 48m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0" />
              </defs>
              <text>
                <textPath href="#oh-circ" textLength="234">
                  ACTION BASED VOICE AI • CLARITEL.AI •
                </textPath>
              </text>
            </svg>
            <Star className="star" size={15} />
          </div>

          <span className="abs rule tl-line corner" />
          <p className="abs trusted corner">
            Built for BFSI, automotive
            <br />
            and enterprise teams.
          </p>
          <div className="abs avs" aria-hidden="true">
            {DOTS.map((d) => (
              <span key={d.icon} className="dot" style={{ background: d.bg }}>
                <Icon name={d.icon} size={18} />
              </span>
            ))}
          </div>

          <Star className="abs br-star" size={12} />
          <span className="abs rule br-line corner" />
          <p className="abs calm corner">
            Less hold time.
            <br />
            More outcomes.
          </p>
        </div>
      </div>

      {/* Below lg: stacked version of the same content */}
      <div className="px-6 pb-12 pt-10 text-center lg:hidden">
        <h1 className="text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-content-primary sm:text-5xl">
          {titleLine1}{" "}
          <span className="bg-gradient-to-r from-brand-25 via-brand-secondary-50 to-brand-15 bg-clip-text text-transparent">
            {titleLine2}
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-content-secondary sm:text-lg">
          {subLines.join(" ")}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ArrowButton href={primaryCta.href} label={primaryCta.label} />
        </div>
        <div className="oh om">
          <OrbitScene ring={MOBILE_RING} seconds={ringSeconds} />
        </div>
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="flex -space-x-2">
            {DOTS.map((d) => (
              <span
                key={d.icon}
                className="flex size-9 items-center justify-center rounded-full text-brand-99 ring-2 ring-surface-background"
                style={{ background: d.bg }}
              >
                <Icon name={d.icon} size={16} />
              </span>
            ))}
          </div>
          <p className="text-left text-sm text-content-secondary">Inbound &amp; outbound, 24/7</p>
        </div>
      </div>
    </>
  );
}

export default OrbitHero;
