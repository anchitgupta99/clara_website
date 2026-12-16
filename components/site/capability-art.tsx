import s from "./capability-art.module.css";

/*
 * Animated isometric line drawings for the Meet Clara cards.
 *
 * Every drawing is built from boxes in a small 3D space: x runs down-right,
 * y runs down-left and z runs up. Lines are pale lavender, and one piece per
 * drawing is solid brand purple.
 *
 * Motion is split over two nested groups so the two never fight: the outer
 * one moves when the card is hovered, the inner one loops on its own. The
 * loops are in capability-art.module.css.
 */

const VIEW_W = 350;
const VIEW_H = 230;
const COS = 0.866;
const SIN = 0.5;

type Pt = [number, number];
type Tone = "line" | "dim" | "solid";

const r1 = (n: number) => Math.round(n * 10) / 10;

/** 3D point to drawing coordinates, with the origin at (cx, cy). */
const iso = (x: number, y: number, z: number, cx = 175, cy = 125): Pt => [
  r1(cx + (x - y) * COS),
  r1(cy + (x + y) * SIN - z),
];

/** Closed outline with softened corners. */
function outline(pts: Pt[], radius: number) {
  const toward = ([ax, ay]: Pt, [bx, by]: Pt): Pt => {
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const k = Math.min(radius, len / 2) / len;
    return [r1(ax + (bx - ax) * k), r1(ay + (by - ay) * k)];
  };
  return (
    pts
      .map((p, i) => {
        const a = toward(p, pts[(i - 1 + pts.length) % pts.length]);
        const b = toward(p, pts[(i + 1) % pts.length]);
        return `${i ? "L" : "M"}${a} Q${p} ${b}`;
      })
      .join(" ") + "Z"
  );
}

type BoxProps = {
  /** Centre of the footprint, and height of the underside. */
  x?: number;
  y?: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  tone?: Tone;
  r?: number;
};

function Box({ x = 0, y = 0, z = 0, w, d, h, tone = "line", r = 5 }: BoxProps) {
  const [x0, x1, y0, y1, top] = [x - w / 2, x + w / 2, y - d / 2, y + d / 2, z + h];
  const back = iso(x0, y0, top);
  const right = iso(x1, y0, top);
  const front = iso(x1, y1, top);
  const left = iso(x0, y1, top);
  const rightLow = iso(x1, y0, z);
  const frontLow = iso(x1, y1, z);
  const leftLow = iso(x0, y1, z);
  return (
    <g className={s[tone]}>
      <path className={s.side} d={outline([back, right, rightLow, frontLow, leftLow, left], r)} />
      <path className={s.top} d={outline([back, right, front, left], r)} />
      {tone === "solid" && <path className={s.grain} d={outline([back, right, front, left], r)} />}
      <path className={s.edge} d={`M${front}L${frontLow}`} />
    </g>
  );
}

const line = (...pts: Pt[]) => `M${pts.join("L")}`;

/* --- The drawings -------------------------------------------------------- */

/** More work stacks up on the same small base. */
function Ops() {
  const c = 54;
  const [lo, hi] = [-10, 84];
  const corner = (x: number, y: number, z: number) => iso(x * c, y * c, z);
  return (
    <g transform="translate(0 14)">
      <path
        className={s.ghost}
        d={[
          line(corner(-1, -1, lo), corner(-1, -1, hi)),
          line(corner(-1, -1, lo), corner(1, -1, lo)),
          line(corner(-1, -1, lo), corner(-1, 1, lo)),
        ].join("")}
      />
      <Box w={92} d={92} h={8} z={-8} tone="dim" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className={s.opsHover} style={{ "--i": i } as React.CSSProperties}>
          <g className={s.opsLoop}>
            <Box w={76} d={76} h={11} z={3 + i * 14} tone={i === 3 ? "solid" : "line"} />
          </g>
        </g>
      ))}
      <path
        className={s.cage}
        d={[
          `${line(corner(-1, -1, hi), corner(1, -1, hi), corner(1, 1, hi), corner(-1, 1, hi))}Z`,
          line(corner(1, -1, hi), corner(1, -1, lo), corner(1, 1, lo), corner(-1, 1, lo), corner(-1, 1, hi)),
          line(corner(1, 1, hi), corner(1, 1, lo)),
        ].join("")}
      />
    </g>
  );
}

/** A signal drops through connected workflow layers. */
function Orchestration() {
  const size = 104;
  const half = size / 2 - 8;
  const levels = [-28, 18, 64];
  return (
    <>
      {levels.map((z, i) => {
        const [cx, cy] = iso(0, 0, z + 12);
        return (
          <g key={z}>
            <g className={s.orcHover} style={{ "--i": i - 1 } as React.CSSProperties}>
              <Box w={size} d={size} h={6} z={z} tone={i === 1 ? "line" : "dim"} r={7} />
              <g className={s.orcNode} style={{ animationDelay: `${(2 - i) * 1.1}s` }}>
                <Box w={26} d={26} h={8} z={z + 6} tone="solid" r={3} />
              </g>
              <Box x={-34} y={20} w={18} d={18} h={4} z={z + 6} tone="dim" r={3} />
              <Box x={34} y={-20} w={18} d={18} h={4} z={z + 6} tone="dim" r={3} />
            </g>
            {i < 2 && (
              <>
                <path
                  className={s.ghost}
                  d={[
                    line(iso(half, -half, z + 6), iso(half, -half, levels[i + 1])),
                    line(iso(-half, half, z + 6), iso(-half, half, levels[i + 1])),
                    line(iso(half, half, z + 6), iso(half, half, levels[i + 1])),
                  ].join("")}
                />
                <circle className={s.orcSignal} cx={cx} cy={cy} r={3.5} style={{ animationDelay: `${(1 - i) * 1.1}s` }} />
              </>
            )}
          </g>
        );
      })}
    </>
  );
}

/** Separate channels slide together into one. */
function Channels() {
  const [w, h] = [92, 92];
  return (
    <g transform="translate(0 34)">
      {[-63, -21, 21, 63].map((y, i) => {
        /* Points on the panel's large face: u along it, v up it. */
        const face = (u: number, v: number) => iso(u - w / 2, y + 4, v);
        return (
          <g key={y} className={s.chHover} style={{ "--i": i - 1.5 } as React.CSSProperties}>
            <g className={s.chLoop}>
              <Box y={y} w={w} d={8} h={h} tone={i === 3 ? "solid" : "line"} r={4} />
              <path className={s.detail} d={outline([face(12, 12), face(w - 12, 12), face(w - 12, h - 12), face(12, h - 12)], 5)} />
              <path className={s.detail} d={`${line(face(22, 68), face(58, 68))}${line(face(22, 56), face(70, 56))}${line(face(34, 34), face(70, 34))}`} />
            </g>
          </g>
        );
      })}
    </g>
  );
}

/** A tile drops into its slot: the job gets done. */
function Action() {
  const step = 42;
  const tiles: [number, number][] = [];
  for (let x = -1; x <= 2; x++) for (let y = -1; y <= 2; y++) tiles.push([x, y]);
  tiles.sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  const at = (n: number) => (n - 0.5) * step;
  const [sx, sy] = [at(0), at(0)];
  const q = 15;
  return (
    <g transform="translate(0 12)">
      {tiles.map(([x, y]) =>
        x === 0 && y === 0 ? (
          <path
            key="slot"
            className={s.slot}
            d={outline([iso(sx - q, sy - q, 0), iso(sx + q, sy - q, 0), iso(sx + q, sy + q, 0), iso(sx - q, sy + q, 0)], 4)}
          />
        ) : (
          <g key={`${x}${y}`} className={s.actTile} style={{ "--i": Math.abs(x) + Math.abs(y) } as React.CSSProperties}>
            <Box x={at(x)} y={at(y)} w={30} d={30} h={6} tone="dim" r={4} />
          </g>
        ),
      )}
      <path className={s.actGuide} d={line(iso(sx, sy, 4), iso(sx, sy, 54))} />
      <g className={s.actHover}>
        <g className={s.actLoop}>
          <Box x={sx} y={sy} z={54} w={30} d={30} h={11} tone="solid" r={4} />
        </g>
      </g>
    </g>
  );
}

/** A light circles the globe, day and night. */
function Globe() {
  const [cx, cy, r] = [175, 108, 62];
  const [rx, ry] = [104, 27];
  const half = (sweep: 0 | 1) => `M${cx - rx} ${cy}A${rx} ${ry} 0 0 ${sweep} ${cx + rx} ${cy}`;
  return (
    <>
      <ellipse className={s.ghost} cx={cx} cy={204} rx={58} ry={12} />
      <g transform={`rotate(-16 ${cx} ${cy})`}>
        <path className={s.orbit} d={half(1)} />
        <g className={s.globeHover}>
          <circle className={s.globe} cx={cx} cy={cy} r={r} />
          <circle className={s.grain} cx={cx} cy={cy} r={r} />
          <path
            className={s.detail}
            d={[-32, 0, 32]
              .map((dy) => {
                const a = Math.sqrt(r * r - dy * dy);
                return `M${r1(cx - a)} ${cy + dy}A${r1(a)} ${r1(a * 0.2)} 0 0 0 ${r1(cx + a)} ${cy + dy}`;
              })
              .join("")}
          />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} className={`${s.detail} ${s.meridian}`} cx={cx} cy={cy} rx={r} ry={r} style={{ animationDelay: `${-2.5 - i * 3}s` }} />
          ))}
        </g>
        <path className={s.orbit} d={half(0)} />
        <circle
          className={s.satellite}
          r={5}
          style={{ offsetPath: `path("M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}A${rx} ${ry} 0 0 0 ${cx - rx} ${cy}")` }}
        />
      </g>
    </>
  );
}

/** A lead moves down through every stage. */
function Funnel() {
  const layers = [66, 86, 106, 126];
  const z = (i: number) => -50 + i * 30;
  const edge = (sx: number, sy: number) =>
    line(iso((sx * layers[0]) / 2, (sy * layers[0]) / 2, z(0)), iso((sx * layers[3]) / 2, (sy * layers[3]) / 2, z(3)));
  return (
    <g transform="translate(0 4)">
      <path className={s.ghost} d={edge(1, -1) + edge(-1, 1) + edge(1, 1)} />
      {layers.map((size, i) => (
        <g key={size} className={s.funHover} style={{ "--i": i } as React.CSSProperties}>
          <Box w={size} d={size} h={7} z={z(i)} tone={i === 3 ? "line" : "dim"} r={6} />
          <g className={s.funLead} style={{ animationDelay: `${(3 - i) * 0.9}s` }}>
            <Box w={size} d={size} h={7} z={z(i)} tone="solid" r={6} />
          </g>
        </g>
      ))}
    </g>
  );
}

/** The conversation moves from Clara to a person in one piece. */
function Handoff() {
  const p = 52;
  const [ax, ay] = iso(-p, p, 34);
  const [bx, by] = iso(p, -p, 34);
  return (
    <g transform="translate(0 10)">
      {[-1, 1].map((side) => {
        const [tx, ty] = iso(side * p, -side * p, -14);
        return (
          <g key={side} className={side < 0 ? s.handA : s.handB}>
            <Box x={side * p} y={-side * p} z={-14} w={78} d={78} h={8} tone="dim" r={6} />
            <Box x={side * p} y={-side * p} z={-6} w={58} d={58} h={6} tone="line" r={5} />
            <text className={s.label} x={tx} y={ty + 60}>
              {side < 0 ? "Clara" : "Your team"}
            </text>
          </g>
        );
      })}
      <path className={s.slot} d={`M${ax} ${ay - 10}Q${(ax + bx) / 2} ${ay - 92} ${bx} ${by - 10}`} />
      <g className={s.handLoop}>
        <Box x={-p} y={p} z={2} w={32} d={32} h={22} tone="solid" r={4} />
      </g>
    </g>
  );
}

const ART = {
  ops: Ops,
  orchestration: Orchestration,
  channels: Channels,
  action: Action,
  globe: Globe,
  funnel: Funnel,
  handoff: Handoff,
};
export type ArtName = keyof typeof ART;

/** Gradients shared by every drawing. Render once, before the drawings. */
export function CapabilityArtDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="cap-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-brand-30)" />
          <stop offset="1" stopColor="var(--color-brand-25)" />
        </linearGradient>
        <linearGradient id="cap-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-brand-20)" />
          <stop offset="1" stopColor="var(--color-brand-15)" />
        </linearGradient>
        <radialGradient id="cap-globe" cx="0.35" cy="0.28" r="0.8">
          <stop offset="0" stopColor="var(--color-brand-30)" />
          <stop offset="0.55" stopColor="var(--color-brand-25)" />
          <stop offset="1" stopColor="var(--color-brand-10)" />
        </radialGradient>
        <pattern id="cap-grain" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.55" fill="#fff" fillOpacity="0.38" />
        </pattern>
      </defs>
    </svg>
  );
}

export function CapabilityArt({ name }: { name: ArtName }) {
  const Drawing = ART[name];
  return (
    <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className={s.art} aria-hidden="true">
      <Drawing />
    </svg>
  );
}
