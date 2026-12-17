"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/icon";
import s from "./problem-showcase.module.css";

/*
 * The problem section's visual: a tabbed product-style window on a dark
 * aurora band, one tab per problem. Ported from the hero mockup on the
 * adapty-style-redesign branch.
 *
 * Each tab pairs the problem copy (left, dark panel) with a small animated
 * scene of that problem (right). The scenes are illustrative: masked numbers,
 * no real customers and no statistics.
 *
 * All panels stay mounted in one grid cell, so the window keeps the height of
 * the tallest one and the page never jumps when the tab changes.
 */

export type Problem = { icon: string; title: string; body: string[] };

/** How long each tab plays before moving on, in ms. */
const DURATION = 9000;
const TICK = 200;
const MASKED = "+91 ••••• •••••";
/** Initials of the human team, drawn as avatars. */
const TEAM = ["PS", "RK", "AM", "NV", "SJ"];
/** Donut radius and circumference, in the donut's 100×100 viewBox. */
const R = 38;
const C = 2 * Math.PI * R;

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

function Wave({ bars, className }: { bars: number; className?: string }) {
  return (
    <span className={cx(s.wave, className)}>
      {Array.from({ length: bars }, (_, i) => (
        <b key={i} style={{ animationDelay: `${(i * 137) % 900}ms` }} />
      ))}
    </span>
  );
}

type Tone = "idle" | "live" | "warn" | "bad";
function Status({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className={cx(s.status, s[tone])}>
      <i />
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------------------
   Scenes. `t` is the time since the tab opened, in ms.
   ------------------------------------------------------------------------- */

type SceneProps = { t: number };

function SurgeScene({ t }: SceneProps) {
  const queue = ["Loan inquiry", "Booking change", "Payment query", "Policy renewal", "Service request", "New inquiry"];
  const bars = [24, 30, 28, 40, 46, 58, 66, 80, 94];
  return (
    <div className={s.scene}>
      <div className={s.col}>
        <div className={s.card}>
          <h4>
            <Icon name="call" size={14} />
            Waiting in the queue
          </h4>
          {queue.map((q, i) => {
            const at = i * 1100;
            return (
              <div key={q} className={cx(s.row, s.reveal, t >= at && s.on)}>
                <span>
                  <b>{q}</b>
                  <small>{MASKED}</small>
                </span>
                <Status tone={t > at + 3500 ? "bad" : "warn"}>{t > at + 3500 ? "Long wait" : "On hold"}</Status>
              </div>
            );
          })}
        </div>
      </div>
      <div className={s.col}>
        <div className={s.card}>
          <h4>
            <Icon name="trending_up" size={14} />
            Calls coming in
          </h4>
          <div className={s.chart}>
            {bars.map((h, i) => (
              <i key={i} className={cx(h > 50 && s.over)} style={{ height: t >= i * 600 ? `${h}%` : "6%" }} />
            ))}
            <span className={s.capacity}>What your team can take</span>
          </div>
        </div>
        <div className={cx(s.card, s.tint, s.wide)}>
          <h4>
            <Icon name="groups" size={14} />
            Your team
          </h4>
          <div className={s.people}>
            {TEAM.map((n) => (
              <span key={n}>{n}</span>
            ))}
            <Status tone="warn">All on calls</Status>
          </div>
        </div>
      </div>
    </div>
  );
}

function RepetitiveScene({ t }: SceneProps) {
  const calls: [string, boolean][] = [
    ["“What are your branch hours?”", true],
    ["“Where is my booking?”", true],
    ["“What are your branch hours?”", true],
    ["“When is my payment due?”", true],
    ["“What are your branch hours?”", true],
    ["“I’d like to discuss a new policy.”", false],
  ];
  /* [question, how often by the end of the scene] */
  const asked: [string, number][] = [
    ["Branch hours", 42],
    ["Booking status", 31],
    ["Payment due date", 24],
  ];
  /** Share of the day spent on routine questions; climbs as the scene plays. */
  const routine = Math.min(82, 46 + t / 190);
  return (
    <div className={s.scene}>
      <div className={s.col}>
        <div className={s.card}>
          <h4>
            <Icon name="repeat" size={14} />
            Today’s calls
          </h4>
          {calls.map(([q, routine], i) => (
            <div key={i} className={cx(s.row, s.reveal, t >= i * 1100 && s.on)}>
              <span>
                <b>{q}</b>
              </span>
              <Status tone={routine ? "idle" : "bad"}>{routine ? "Routine" : "Waiting"}</Status>
            </div>
          ))}
        </div>
      </div>
      <div className={s.col}>
        <div className={s.card}>
          <h4>
            <Icon name="donut_large" size={14} />
            Where the day goes
          </h4>
          <div className={s.mix}>
            <svg viewBox="0 0 100 100" className={s.donut}>
              <circle cx="50" cy="50" r={R} className={s.track} />
              <circle
                cx="50"
                cy="50"
                r={R}
                className={s.slice}
                strokeDasharray={`${(routine / 100) * C} ${C}`}
              />
              <circle
                cx="50"
                cy="50"
                r={R}
                className={cx(s.slice, s.value)}
                strokeDasharray={`${((100 - routine) / 100) * C - 1.5} ${C}`}
                strokeDashoffset={-(routine / 100) * C - 0.75}
              />
            </svg>
            <div className={s.donutLabel}>
              <b>{Math.round(routine)}%</b>
              <small>Routine</small>
            </div>
            <ul className={s.legend}>
              <li>
                <i />
                <span>Routine questions</span>
                <b>{Math.round(routine)}%</b>
              </li>
              <li>
                <i className={s.value} />
                <span>Conversations that drive value</span>
                <b>{100 - Math.round(routine)}%</b>
              </li>
            </ul>
          </div>
        </div>
        <div className={s.card}>
          <h4>
            <Icon name="leaderboard" size={14} />
            Asked again and again
          </h4>
          {asked.map(([q, max], i) => {
            const n = Math.round(max * Math.min(1, 0.25 + t / 7000));
            return (
              <div key={q} className={s.hbar}>
                <small>{q}</small>
                <div>
                  <i className={s[`h${i}`]} style={{ width: `${(n / 48) * 100}%` }} />
                </div>
                <b>×{n}</b>
              </div>
            );
          })}
        </div>
        <div className={cx(s.card, s.tint, s.wide, s.caller, s.reveal, t > 5500 && s.on)}>
          <span className={s.avatar}>
            <Icon name="star" size={16} />
          </span>
          <span>
            <b>High-value caller waiting</b>
            <small>Wants to discuss a new policy</small>
          </span>
          <Status tone="bad">On hold</Status>
        </div>
      </div>
    </div>
  );
}

function ScatteredScene({ t }: SceneProps) {
  const apps = [
    ["contacts", "CRM", "Contact details"],
    ["confirmation_number", "Helpdesk", "Past requests"],
    ["receipt_long", "Billing", "Last payment"],
    ["mail", "Email", "Earlier replies"],
    ["table_chart", "Spreadsheet", "Team notes"],
    ["calendar_month", "Calendar", "Appointments"],
  ];
  const active = Math.min(5, Math.floor(t / 1200));
  return (
    <div className={cx(s.scene, s.stack)}>
      <div className={cx(s.card, s.search)}>
        <Icon name="search" size={18} />
        <span>Looking for one customer’s details</span>
        <Status tone="warn">Switching tools</Status>
      </div>
      <div className={s.apps}>
        {apps.map(([icon, name, has], i) => (
          <div key={name} className={cx(s.app, i === active && s.now, i < active && s.seen)}>
            <Icon name={icon} size={22} />
            <b>{name}</b>
            <small>{has}</small>
            <em>{i < active ? "Copied by hand" : i === active ? "Searching…" : "Not checked"}</em>
          </div>
        ))}
      </div>
      <div className={cx(s.card, s.tint, s.wide)}>
        <h4>
          <Icon name="content_paste" size={14} />
          Putting it together by hand
        </h4>
        <div className={s.chips}>
          {apps.map(([, name, has], i) => (
            <span key={name} className={cx(s.chip, s.reveal, i < active && s.on)}>
              {has}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function FollowUpScene({ t }: SceneProps) {
  const rows = ["Loan inquiry", "Renewal reminder", "Quote sent", "Payment reminder", "Demo request", "Callback promised"];
  return (
    <div className={s.scene}>
      <div className={s.col}>
        <div className={s.card}>
          <h4>
            <Icon name="event" size={14} />
            Follow-ups due today
          </h4>
          {rows.map((r, i) => {
            const late = t > 1200 + i * 1100;
            return (
              <div key={r} className={s.row}>
                <span>
                  <b>{r}</b>
                  <small>{MASKED}</small>
                </span>
                <Status tone={late ? (i % 3 === 2 ? "bad" : "warn") : "idle"}>
                  {late ? (i % 3 === 2 ? "Forgotten" : "Delayed") : "Due today"}
                </Status>
              </div>
            );
          })}
        </div>
      </div>
      <div className={s.col}>
        <div className={s.call}>
          <div className={s.callTop}>
            <span>
              <Icon name={t > 4500 ? "phone_missed" : "call"} size={20} />
            </span>
            <div>
              <b>{t > 4500 ? "Missed call" : "Incoming call"}</b>
              <small>{MASKED}</small>
            </div>
            <em className={cx(t > 4500 && s.missed)}>High stakes</em>
          </div>
          <Wave bars={30} className={cx(s.big, t > 4500 && s.flat)} />
          <p>{t > 4500 ? "Nobody was free to answer" : "Ringing while your team is on routine calls"}</p>
        </div>
        <div className={cx(s.card, s.tint, s.wide, s.reveal, t > 5600 && s.on)}>
          <h4>
            <Icon name="voicemail" size={14} />
            Left a voicemail
          </h4>
          <p>“I wanted to talk before I cancel my policy. Please call me back.”</p>
        </div>
      </div>
    </div>
  );
}

function AfterHoursScene({ t }: SceneProps) {
  /* [hour, label, reason] */
  const calls: [number, string, string][] = [
    [6.5, "06:30", "Appointment request"],
    [19.5, "19:30", "Payment failed"],
    [21.6, "21:40", "Urgent policy question"],
    [23.2, "23:10", "Call from another time zone"],
  ];
  return (
    <div className={cx(s.scene, s.stack)}>
      <div className={s.card}>
        <h4>
          <Icon name="schedule" size={14} />
          One day of customer calls
        </h4>
        <div className={s.day}>
          <div className={s.open}>Team available</div>
          {calls.map(([h], i) => (
            <i key={h} className={cx(s.reveal, t > 600 + i * 1500 && s.on)} style={{ left: `${(h / 24) * 100}%` }} />
          ))}
        </div>
        <div className={s.hours}>
          {["00:00", "06:00", "12:00", "18:00", "24:00"].map((h) => (
            <small key={h}>{h}</small>
          ))}
        </div>
      </div>
      <div className={s.card}>
        <h4>
          <Icon name="bedtime" size={14} />
          Outside business hours
        </h4>
        {calls.map(([h, label, why], i) => (
          <div key={h} className={cx(s.row, s.reveal, t > 600 + i * 1500 && s.on)}>
            <span>
              <b>{why}</b>
              <small>
                {label} · {MASKED}
              </small>
            </span>
            <Status tone="bad">No answer</Status>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScalingScene({ t }: SceneProps) {
  const markets: [string, string, number][] = [
    ["India", "Home market", 50],
    ["United Arab Emirates", "International calling", 62],
    ["United Kingdom", "International calling", 74],
    ["Singapore", "International calling", 84],
    ["United States", "International calling", 94],
  ];
  return (
    <div className={s.scene}>
      <div className={s.col}>
        <div className={s.card}>
          <h4>
            <Icon name="public" size={14} />
            Markets you serve
          </h4>
          {markets.map(([m, note], i) => (
            <div key={m} className={cx(s.row, s.reveal, t >= i * 1400 && s.on)}>
              <span>
                <b>{m}</b>
                <small>{note}</small>
              </span>
              <Status tone={i === 0 ? "live" : "warn"}>{i === 0 ? "Covered" : "More calls"}</Status>
            </div>
          ))}
        </div>
      </div>
      <div className={s.col}>
        <div className={s.card}>
          <h4>
            <Icon name="stacked_bar_chart" size={14} />
            Workload per market added
          </h4>
          <div className={s.chart}>
            {markets.map(([m, , h], i) => (
              <i key={m} className={cx(i > 0 && s.over)} style={{ height: t >= i * 1400 ? `${h}%` : "6%" }} />
            ))}
          </div>
        </div>
        <div className={cx(s.card, s.tint, s.wide)}>
          <h4>
            <Icon name="groups" size={14} />
            Same team
          </h4>
          <div className={s.people}>
            {TEAM.map((n) => (
              <span key={n}>{n}</span>
            ))}
            <Status tone="warn">Stretched</Status>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Per-problem window details, in the same order as the `items` prop. */
const VIEWS: {
  tab: string;
  window: string;
  status: string;
  log: [string, string][];
  footer: string;
  Scene: (p: SceneProps) => React.ReactNode;
}[] = [
  {
    tab: "Call volumes",
    window: "Call queue",
    status: "Queue growing",
    log: [["call", "New call waiting"], ["groups", "Every agent is busy"], ["hourglass_top", "Wait times climbing"]],
    footer: "More calls coming in…",
    Scene: SurgeScene,
  },
  {
    tab: "Repetitive calls",
    window: "Today’s calls",
    status: "Mostly routine",
    log: [["repeat", "Same question again"], ["repeat", "Same question again"], ["star", "High-value caller waiting"]],
    footer: "Answering it one more time…",
    Scene: RepetitiveScene,
  },
  {
    tab: "Scattered tools",
    window: "Customer lookup",
    status: "Still searching",
    log: [["tab", "Opened another tool"], ["content_copy", "Copied details by hand"], ["pause_circle", "Customer still on hold"]],
    footer: "Customer is on hold…",
    Scene: ScatteredScene,
  },
  {
    tab: "Missed follow-ups",
    window: "Follow-ups",
    status: "Falling behind",
    log: [["event_busy", "Follow-up delayed"], ["phone_missed", "High-stakes call missed"], ["voicemail", "Voicemail waiting"]],
    footer: "Callback still pending…",
    Scene: FollowUpScene,
  },
  {
    tab: "After hours",
    window: "Call log",
    status: "Office closed",
    log: [["bedtime", "Office is closed"], ["phone_missed", "Call went unanswered"], ["public", "Caller in another time zone"]],
    footer: "Ringing with no one there…",
    Scene: AfterHoursScene,
  },
  {
    tab: "Scaling up",
    window: "Markets",
    status: "Workload rising",
    log: [["public", "New market added"], ["call", "International calls rising"], ["groups", "Team size unchanged"]],
    footer: "Another market, more calls…",
    Scene: ScalingScene,
  },
];

/* Twinkling dot field over the aurora; only drawn while on screen. */
function Pixels() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const box = canvas?.parentElement;
    if (!canvas || !ctx || !box) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rows = 1;
    let dots: number[] = [];
    let frame = 0;
    let last = 0;

    const paint = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((a, i) => {
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fillRect(Math.floor(i / rows) * 5, (i % rows) * 5, 2, 2);
      });
    };
    const resize = () => {
      canvas.width = box.clientWidth;
      canvas.height = box.clientHeight;
      rows = Math.max(1, Math.ceil(canvas.height / 5));
      dots = Array.from({ length: Math.ceil(canvas.width / 5) * rows }, () => Math.random() * 0.7);
      paint();
    };
    const loop = (now: number) => {
      if (now - last > 90) {
        last = now;
        for (let i = 0; i < dots.length; i++) if (Math.random() < 0.01) dots[i] = Math.random() * 0.7;
        paint();
      }
      frame = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    io.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, []);
  return (
    <div className={s.pixels}>
      <canvas ref={ref} />
    </div>
  );
}

export function ProblemShowcase({ items, note }: { items: Problem[]; note: string }) {
  const [tab, setTab] = useState(0);
  const [time, setTime] = useState(0);
  /** Set once the visitor picks a tab: the window then stops moving on. */
  const [manual, setManual] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [still, setStill] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    if (root.current) io.observe(root.current);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  /* The clock runs only while the window is on screen. */
  useEffect(() => {
    if (!visible || still) return;
    const timer = setInterval(() => setTime((t) => Math.min(t + TICK, DURATION)), TICK);
    return () => clearInterval(timer);
  }, [visible, still]);

  /* Move on when the scene has finished, unless someone is reading it. */
  const advance = time >= DURATION && !manual && !hovered && !still;
  useEffect(() => {
    if (!advance) return;
    setTab((i) => (i + 1) % items.length);
    setTime(0);
  }, [advance, items.length]);

  /* Keep the active tab in view in the scrolling tab row (small screens).
     Scrolls the row itself, never the page. */
  useEffect(() => {
    const row = list.current;
    const el = row?.children[tab] as HTMLElement | undefined;
    if (row && el) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [tab]);

  const select = (i: number) => {
    setManual(true);
    setTab(i);
    setTime(0);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const last = items.length - 1;
    const next = {
      ArrowRight: tab === last ? 0 : tab + 1,
      ArrowLeft: tab === 0 ? last : tab - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    (list.current?.children[next] as HTMLElement | undefined)?.focus({ preventScroll: true });
  };

  return (
    <div className={s.band}>
      <div className={s.aurora} />
      <Pixels />

      <div className={s.notch}>
        <svg viewBox="0 0 63.436 49.48" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0C10.626 0 20.459 5.621 25.851 14.777L37.585 34.703C42.977 43.859 52.81 49.48 63.436 49.48V0Z" />
        </svg>
        <p>{note}</p>
        <svg viewBox="0 0 64.584 49.48" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 49.48C10.202 49.48 19.704 44.296 25.226 35.717L39.358 13.763C44.88 5.184 54.382 0 64.584 0H0Z" />
        </svg>
      </div>

      <div
        ref={root}
        className={s.window}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div ref={list} className={s.tabs} role="tablist" aria-label="Problems your team faces" onKeyDown={onKeyDown}>
          {items.map((p, i) => (
            <button
              key={p.title}
              type="button"
              role="tab"
              id={`problem-tab-${i}`}
              aria-controls={`problem-panel-${i}`}
              aria-selected={i === tab}
              tabIndex={i === tab ? 0 : -1}
              className={cx(i === tab && s.active)}
              onClick={() => select(i)}
            >
              {VIEWS[i].tab}
              {i === tab && (
                <i style={{ transform: `scaleX(${manual || still ? 1 : time / DURATION})` }} />
              )}
            </button>
          ))}
        </div>

        <div className={s.panels}>
          {items.map((p, i) => {
            const { window: name, status, log, footer, Scene } = VIEWS[i];
            const t = still ? DURATION : i === tab ? time : 0;
            return (
              <div
                key={p.title}
                role="tabpanel"
                id={`problem-panel-${i}`}
                aria-labelledby={`problem-tab-${i}`}
                className={cx(s.panel, i === tab && s.current)}
              >
                <div className={s.problem}>
                  <div className={s.problemHead}>
                    <Icon name={p.icon} size={18} />
                    <span>The problem</span>
                    <small>
                      {i + 1} of {items.length}
                    </small>
                  </div>
                  <div className={s.problemBody}>
                    <h3>{p.title}</h3>
                    {p.body.map((b) => (
                      <p key={b}>{b}</p>
                    ))}
                    <ul aria-hidden="true">
                      {log.map(([icon, label], n) => (
                        <li key={n} className={cx(s.reveal, t > 1000 + n * 2300 && s.on)}>
                          <Icon name={icon} size={15} />
                          {label}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={s.problemFoot} aria-hidden="true">
                    <Wave bars={9} />
                    {footer}
                  </div>
                </div>

                <div className={s.dash} aria-hidden="true">
                  <div className={s.dashHead}>
                    <span>Your team</span>
                    <span>/</span>
                    <strong>{name}</strong>
                    <em>{status}</em>
                  </div>
                  <Scene t={t} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
