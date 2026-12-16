"use client";
import React, { useRef, useState } from "react";

const FAQ = [
  {
    q: "What actions can an AI voice agent perform during a live call?",
    a: "An AI voice agent that takes actions during a live call, like Clara, understands intent and calls external APIs. It further uses them to look up or update data in connected systems, trigger functions, and manage natural turn-taking in real time. It also uses sentiment analysis to determine the need for priority-based escalation to a human agent.",
  },
  {
    q: "How is an agentic AI voice agent different from a scripted voicebot or IVR?",
    a: "The main difference between an AI voicebot vs IVR is that an agentic voicebot focuses on conversation and intended interactions, while an IVR routes calls through menus. Clara, our agentic voice AI agent, takes autonomous actions in live business systems to resolve end-to-end queries, while an IVR follows scripted conversations through pre-recorded menus.",
  },
  {
    q: "Can one AI voice agent handle support, sales and collections calls together?",
    a: "Yes, Clara is a multi-purpose AI voice agent that handles support, sales, and collection calls through advanced prompting, extractable variables, advanced RAG for the knowledge base, campaign management settings, and compliance with TRAI rules, and it can be deployed in your business systems.",
  },
  {
    q: "How do AI voice agents handle debt-collection calls while remaining RBI- and TRAI-compliant?",
    a: "AI voice agents for debt collection in India help banks and NBFCs to automate recovery calls through configurable guardrails, approved scripts, and call monitoring. Claritel.ai provides capabilities for the 1400, 1600, and 1601 number series. This helps enterprises align with applicable TRAI needs. Clara also supports RBI compliance by enforcing permitted calling hours, verifying borrower identity, protecting personal information, avoiding harassment, and escalating disputes to human agents. It also supports EMI reminders, Promise-to-Pay capture, secure payment links, and call documentation for audit readiness. It scores and monitors every call based on various checkpoints and automatically identifies whether the agent has adhered to those rules.",
  },
  {
    q: "How does an AI voice agent verify a caller's identity before sharing account details?",
    a: "An AI voice agent verifies callers using registered mobile numbers, predefined security questions, or OTP-based authentication linked with secure customer records. It shares sensitive account details only after successfully verifying the caller, and transfers the call to a human agent if needed.",
  },
  {
    q: "When should an AI voice agent transfer a call to a human agent?",
    a: "An AI voice agent should transfer calls when a caller requests a human, becomes angry, is in distress, raises a complex query, fails verification, or there is a high-stakes conversation. A warm transfer via priority-based escalation by an AI voice agent like Clara carries the customer context to the human agent via agent assist.",
  },
  {
    q: "Can an AI voice agent make calls from Indian 1400 or 1600 series numbers?",
    a: "Yes, voicebots support AI calling with Indian phone numbers through the 1400, 1600, and 1601 series numbers if they have the allotted numbers and are TRAI-compliant. Claritel.ai offers these features, allowing businesses to use these numbers for promotional, service, or transactional calls as needed.",
  },
];

export default function App() {
  const [open, setOpen] = useState(() => new Set([0]));
  const buttons = useRef([]);

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  // WAI-ARIA accordion pattern: arrows / Home / End move between headers.
  const onKeyDown = (e, i) => {
    const last = FAQ.length - 1;
    let target = null;
    if (e.key === "ArrowDown") target = i === last ? 0 : i + 1;
    else if (e.key === "ArrowUp") target = i === 0 ? last : i - 1;
    else if (e.key === "Home") target = 0;
    else if (e.key === "End") target = last;
    if (target === null) return;
    e.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <section id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <header>
          <div className="heading">
            <p className="eyebrow">Frequently asked questions</p>
            <h2 id="faq-heading">Frequently asked questions</h2>
          </div>
          <p className="side-text">Clear answers about how Clara works on live calls, compliance and handoffs.</p>
        </header>

        <div className="layout">
          <aside className="aside">
            <div className="aside-card">
              <span className="brand-tile" aria-hidden="true">
                <span className="brand-glyph" />
              </span>
              <div className="aside-copy">
                <p className="aside-title">Still have questions?</p>
                <a className="aside-link" href="#contact">
                  Talk to Clara
                  <span className="material-symbols-rounded" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </div>
          </aside>

          <ul className="list">
            {FAQ.map((item, i) => {
              const isOpen = open.has(i);
              return (
                <li key={item.q} className={`item${isOpen ? " open" : ""}`}>
                  <h3>
                    <button
                      ref={(el) => {
                        buttons.current[i] = el;
                      }}
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => toggle(i)}
                      onKeyDown={(e) => onKeyDown(e, i)}
                    >
                      <span className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      <span className="q">{item.q}</span>
                      <span className="toggle" aria-hidden="true">
                        <span className="material-symbols-rounded">add</span>
                      </span>
                    </button>
                  </h3>
                  <div className="panel" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                    <div className="panel-inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
