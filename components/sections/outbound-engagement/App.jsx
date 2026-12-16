"use client";
import React, {useEffect, useRef, useState} from 'react';

const BG='https://assets.21st.dev/42nd/studio/037b3a7e530a8912cd89882c35a80dca03d427c3b6427690d11bb5645ce37aac/assets/card-bg.webp';

/* Source: CAPABILITIES in app/(classic)/classic/page.tsx (verbatim). */
const CAPABILITIES=[
  {
    eyebrow: "Ops Efficiency",
    title: "Scale your operations, not your headcount",
    icon: "groups",
    chips: ["Repeatable interactions", "Routine tasks handled", "Focus on high-stakes calls"],
    body: [
      "Your customer interactions grow while your headcount isn’t surging. Clara, a voice agent for BFSI, enterprises, automobile, etc., enables repeatable customer interactions and routine tasks. Your operations team can manage more work while focusing on high-stakes conversations, thus driving outcomes.",
    ],
  },
  {
    eyebrow: "Multi-Level Orchestration",
    title: "Orchestrate every step, let work move forward",
    icon: "account_tree",
    chips: ["Data retrieval", "Webhook triggered", "Function call"],
    body: [
      "Clara connects conversation with multi-level workflows and the actions needed to move them forward. This includes data retrieval, webhook triggering, and function calls for post-customer experience.",
      "Built-in conversation guardrails keep every interaction aligned with business rules so automation remains controlled and achieves the intended outcomes.",
    ],
  },
  {
    eyebrow: "Omnichannel Support",
    title: "One customer, every channel, one connected experience",
    icon: "forum",
    chips: ["Voice", "Messaging", "Context retained"],
    body: [
      "Customers reach your enterprise through multiple channels. But teams shouldn’t have to start from scratch.",
      "Clara’s omnichannel capabilities bring customer interactions together in a unified system. This provides a connected experience while retaining the context of conversations.",
    ],
  },
  {
    eyebrow: "Action-based Voice AI",
    title: "Conversational agents for business that get the work done",
    icon: "bolt",
    chips: ["Booking managed", "Follow-up scheduled", "CRM & database updated"],
    body: [
      "Clara does more than respond to customer queries. It triggers actions within defined workflows to help manage bookings, customer updates, and follow-ups, and updates the CRM and database. Thus, conversations lead to meaningful results.",
    ],
  },
  {
    eyebrow: "Global Reach & 24/7 Availability",
    title: "Expand your business beyond borders, let it work round-the-clock",
    icon: "travel_explore",
    chips: ["International calling", "24/7 availability", "Every time zone"],
    body: [
      "Customers don’t call during your fixed working hours. Especially when dealing with international clients, as everyone expands their operations globally.",
      "With international calling and 24/7 availability, Clara helps businesses reach customers globally across different industries and time zones without your team having to stretch every work hour. This builds customer loyalty, signals reliability, and thus enhances your business's credibility and reputation.",
    ],
  },
  {
    eyebrow: "Customer Engagement",
    title: "Every lead and follow-up counts, keep the opportunity moving",
    icon: "campaign",
    chips: ["Inbound inquiries", "Outbound follow-ups", "Journey kept moving"],
    body: [
      "Each missed call and delayed follow-up could mean lost revenue. Clara supports inbound and outbound customer engagement. This helps your business respond to inquiries, follow up with prospects, and keep the customer journey moving.",
    ],
  },
  {
    eyebrow: "Human Hand-off",
    title: "Pass the conversation. Not the customer's burden",
    icon: "support_agent",
    chips: ["Priority-based escalation", "Routed to the right team", "Context via agent assist"],
    body: [
      "Clara recognizes when a conversation needs priority-based escalation to a human agent. It transfers the call to the right team, and the agent assist provides the necessary context to the human agent to efficiently take the conversation forward.",
      "Your customers can move from AI to human support without having to start over or repeat their information.",
    ],
  },
];
const COUNT=CAPABILITIES.length;
const PIN_TOP=88;

function Sym({n}) {return <span className="material-symbols-rounded" aria-hidden="true">{n}</span>}
function Logo({style}) {return <div className="clara-mark" style={style}><img src="/icons/icon_original.svg" alt=""/></div>}
function Badge({n}) {return <span className="brand-badge"><Sym n={n}/></span>}
function Wave({bars=[6,12,20,14,26,18,30,16,22,10,18,8,14,6]}){return <div className="wave">{bars.map((h,k)=><i key={k} style={{height:h}}/>)}</div>}
function Skeleton({w}){return <i className="skeleton" style={{width:w}}/>}

/* Animated light beams travelling along connector paths. */
function Beams({paths,delays}){return <svg className="beam-layer" viewBox="0 0 567 378">{paths.map((d,i)=><path key={i} d={d} pathLength="100" stroke="#9393e6" strokeWidth="1.8" fill="none" strokeDasharray="8 92" className="beam" style={{animationDelay:`${delays[i]}ms`}}/>)}</svg>}
function Lines({paths,accent=[]}){return <svg className="lines" viewBox="0 0 567 378" fill="none">{paths.map((d,i)=><path key={d} d={d} stroke={accent.includes(i)?'#6767b8':'#1b1b3c'} strokeOpacity={accent.includes(i)?1:.14} strokeWidth={accent.includes(i)?1.22:1.02} strokeLinecap="round"/>)}</svg>}
function MatchCurve(){return <svg className="match-curve" viewBox="0 0 80 30" fill="none"><defs><linearGradient id="oe-match-g" x1="2.62" y1="2.48" x2="76.87" y2="2.48" gradientUnits="userSpaceOnUse"><stop stopColor="#b6b6f2"/><stop offset="1" stopColor="#6767b8"/></linearGradient></defs><path d="M2.62 27.38C48.63 27.38 40.27 2.48 76.87 2.48" stroke="url(#oe-match-g)" strokeWidth="1.31" strokeLinecap="round"/><circle cx="2.62" cy="27.38" r="2.5" fill="#b6b6f2"/><circle cx="76.86" cy="2.49" r="2.5" fill="white" stroke="#6767b8" strokeWidth=".8"/></svg>}

/* Compact live-call card, shared by the orchestration and hand-off scenes. */
function CallCard(){return <div className="call-card panel"><div className="panel-head"><b>Live call</b><span className="green">• Clara</span></div><div className="call-visual"><span className="call-avatar"><img src="/icons/icon_original.svg" alt=""/></span><Wave bars={[5,10,16,12,20,14,22,12,16,8,12,6]}/></div></div>}

/* 01 · Ops Efficiency: workload keeps rising, the team line stays flat. */
const opsRows=[['repeat','Repeatable interactions','Clara'],['task_alt','Routine tasks handled','Clara'],['priority_high','Focus on high-stakes calls','Team']];
function Ops(){const bars=[30,42,54,64,80,96,114,134];return <><div className="fade"/><div className="ops-chart panel"><div className="panel-head"><b>Operations</b><span className="legend"><i className="lg-work"/>Workload<i className="lg-team"/>Team</span></div><div className="bars">{bars.map((h,k)=><i key={k} style={{height:h}}/>)}<div className="team-line"/></div></div><Lines paths={['M258 189H282']} accent={[0]}/><Beams paths={['M258 189H282']} delays={[0]}/><div className="ops-list panel"><div className="panel-head"><b>Tasks</b><span className="green">• Live</span></div>{opsRows.map(([n,t,who],i)=><div className={'ops-row '+(i===2?'selected':'')} key={t}><Badge n={n}/><span>{t}</span><b className={'who '+(who==='Clara'?'clara':'')}>{who}</b></div>)}</div></>}

/* 02 · Multi-Level Orchestration: Data retrieval → Webhook triggered → Function call. */
const chainPaths=['M233.8 189H254.8','M287.8 189C322.2 189 317.4 108.5 351.8 108.5','M440 134V163','M440 214V243'];
const steps=[['database','Data retrieval','Done'],['webhook','Webhook triggered','Done'],['function','Function call','Running']];
function Orchestration(){return <><div className="fade"/><Lines paths={chainPaths} accent={[1,2,3]}/><Beams paths={chainPaths} delays={[0,300,1100,1700]}/><CallCard/><span className="guard-pill"><Sym n="shield"/>Guardrails</span><Logo style={{left:254,top:173}}/>{steps.map(([n,t,s],i)=><div className={'step panel '+(i===2?'running':'')} style={{top:83+i*80}} key={t}><Badge n={n}/><span><b>{t}</b><small>{s}</small></span>{i<2&&<b className="done"><Sym n="check"/></b>}</div>)}</>}

/* 03 · Omnichannel Support: voice and messaging in one thread, context kept. */
function Omnichannel(){return <><div className="omni panel"><div className="omni-head"><b className="avatar"><Sym n="person"/></b><span>Customer</span><span className="tabs"><span className="tab active"><Sym n="call"/>Voice</span><span className="tab"><Sym n="chat"/>Messaging</span></span></div><div className="thread"><div className="msg in"><Badge n="call"/><div className="bubble"><Wave bars={[5,9,14,10,18,12,20,11,15,8,12,6,9,5]}/><small>Voice</small></div></div><div className="msg out"><div className="bubble"><Skeleton w={150}/><Skeleton w={96}/><small>Clara</small></div></div><div className="context-divider"><span><Sym n="history"/>Context retained</span></div><div className="msg in"><Badge n="chat"/><div className="bubble"><Skeleton w={132}/><Skeleton w={84}/><small>Messaging</small></div></div><div className="msg out"><div className="bubble"><Skeleton w={160}/><Skeleton w={110}/><small>Clara</small></div></div></div></div><div className="fade omni-fade"/></>}

/* 04 · Action-based Voice AI: booking on the call, actions logged. */
const actions=[['event_available','Booking managed'],['schedule','Follow-up scheduled'],['database','CRM & database updated']];
function Action(){return <><div className="fade"/><div className="campaigns panel"><div className="campaign-head"><b>Actions</b><small><em/>Live</small></div>{actions.map(([n,t],i)=><div className={'campaign-row '+(i===0?'selected':'')} key={t}><Badge n={n}/><span>{t}</span>{i===0?<b className="matched">● On call</b>:<b className="tick"><Sym n="check"/></b>}</div>)}</div><div className="phone"><div className="island"/><div className="phone-title">Clara · Live call <span>×</span></div><div className="call-visual tall"><span className="call-avatar"><img src="/icons/icon_original.svg" alt=""/></span><Wave/><small>Clara is speaking…</small></div><div className="choose">Pick a slot <b>Available</b></div><div className="plans"><div>Today<strong>Morning</strong></div><div>Tomorrow<strong>Evening</strong></div></div><div className="continue">Confirm booking</div></div><MatchCurve/><Beams paths={['M262 178C300 178 304 150 341 150']} delays={[0]}/></>}

/* 05 · Global Reach & 24/7 Availability: a row of clocks across time zones. */
const zones=[['wb_twilight','Morning',-60,0],['light_mode','Afternoon',20,90],['wb_sunny','Evening',110,180],['dark_mode','Night',200,270]];
function Clock({h,m}){return <svg className="clock" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#fff" stroke="#dcdcf5" strokeWidth="1.5"/>{[0,90,180,270].map(a=><line key={a} x1="24" y1="5" x2="24" y2="8" stroke="#a9a9de" strokeWidth="1.5" strokeLinecap="round" transform={`rotate(${a} 24 24)`}/>)}<line x1="24" y1="24" x2="24" y2="13" stroke="#31316a" strokeWidth="2.2" strokeLinecap="round" transform={`rotate(${h} 24 24)`}/><line x1="24" y1="24" x2="24" y2="9" stroke="#7373c5" strokeWidth="1.5" strokeLinecap="round" transform={`rotate(${m} 24 24)`}/><circle cx="24" cy="24" r="2" fill="#5c5ca8"/></svg>}
function Global(){return <><div className="global panel"><div className="global-head"><Badge n="public"/><b>International calling</b><span className="avail"><em/>24/7 availability</span></div><div className="zones">{zones.map(([n,t,h,m],i)=><div className={'zone '+(i===3?'selected':'')} key={t}><Clock h={h} m={m}/><span className="zone-name"><Sym n={n}/>{t}</span><small className="green">• Available</small></div>)}</div><div className="globe-row"><Sym n="schedule"/><span>Every time zone</span><div className="track">{zones.map((_,i)=><i key={i}/>)}</div></div></div><div className="fade global-fade"/></>}

/* 06 · Customer Engagement: inbound and outbound flow into one journey. */
const engagePaths=['M116.63 68.01C116.63 94.03 283.31 85.9 283.31 111.92','M207.69 68.01C207.69 92.4 283.31 87.53 283.31 111.92','M301.19 68.01C301.19 92.4 283.31 87.53 283.31 111.92','M423.96 68.01C423.96 95.66 283.31 84.27 283.31 111.92','M283.31 144.44V157.45'];
function Engagement(){return <><Lines paths={engagePaths} accent={[3,4]}/><Beams paths={engagePaths} delays={[0,120,240,360,1100]}/><div className="providers"><span><Sym n="call_received"/>Inbound</span><span><Sym n="call_made"/>Outbound</span><span><Sym n="schedule"/>Follow-up</span><span className="purple"><Sym n="graphic_eq"/>Clara</span></div><Logo style={{left:266,top:112}}/><div className="subscriber panel"><div className="subscriber-head"><b className="avatar"><Sym n="person"/></b><span>Lead</span><small className="green">• Active</small></div><div className="attributed"><div><small>Next step</small><strong>Journey kept moving</strong></div><span className="meta-pill"><Sym n="event_available"/> Scheduled</span></div><div className="subscription-row selected"><i/> <b>Inbound inquiries</b><span>Today</span><span><Sym n="check"/></span></div><div className="subscription-row"><i/> <span>Outbound follow-ups</span><span>Today</span><span><Sym n="check"/></span></div><div className="subscription-row faint"><i/> <span>Follow-up scheduled</span><span>Next</span><span><Sym n="check"/></span></div></div><div className="fade attribution-fade"/></>}

/* 07 · Human Hand-off: escalation with context for the human agent. */
function Handoff(){return <><div className="fade"/><CallCard/><svg className="handoff-curve" viewBox="0 0 60 80" fill="none"><path d="M2 78C34 78 24 4 58 4" stroke="#6767b8" strokeWidth="1.22" strokeLinecap="round"/><circle cx="2" cy="78" r="2.5" fill="#b6b6f2"/><circle cx="58" cy="4" r="2.5" fill="white" stroke="#6767b8" strokeWidth=".8"/></svg><Beams paths={['M235 189C267 189 257 115 291 115']} delays={[0]}/><div className="escalate panel"><div className="escalate-head"><Badge n="support_agent"/><b>Human agent</b><span className="transfer"><Sym n="phone_forwarded"/>Transfer</span></div><div className="esc-row selected"><Sym n="priority_high"/><span>Priority-based escalation</span><b className="prio">High</b></div><div className="esc-row"><Sym n="groups"/><span>Routed to the right team</span><b className="tick"><Sym n="check"/></b></div><div className="assist"><div className="assist-head"><Sym n="assistant"/><b>Agent assist</b></div><Skeleton w="92%"/><Skeleton w="76%"/><Skeleton w="84%"/><span className="assist-chip"><Sym n="history"/>Context via agent assist</span></div></div><div className="fade escalate-fade"/></>}

const scenes=[Ops,Orchestration,Omnichannel,Action,Global,Engagement,Handoff];

function Chips({items}){return <ul className="chips">{items.map(c=><li key={c}>{c}</li>)}</ul>}
function Body({item}){return <div className="desc-body">{item.body.map(p=><p key={p.slice(0,32)}>{p}</p>)}<Chips items={item.chips}/></div>}
function ItemHead({item,active,ring}){return <><span className={'icon '+(active?'active':'')}><Sym n={item.icon}/>{ring}</span><span className="item-text"><span className="item-eyebrow">{item.eyebrow}</span><h3>{item.title}</h3></span></>}

function MobileCard({Scene}){const ref=useRef(),[scale,setScale]=useState(1);useEffect(()=>{const o=new ResizeObserver(()=>setScale(ref.current.clientWidth/567));o.observe(ref.current);return()=>o.disconnect()},[]);return <div className="art-card" ref={ref}><div className="scene-canvas" style={{transform:`scale(${scale})`}}><div className="scene visible" aria-hidden="true"><img className="backdrop" src={BG} alt=""/><Scene/></div></div></div>}

export default function App(){
  const [active,setActive]=useState(0),[progress,setProgress]=useState(0),[scale,setScale]=useState(1);
  const area=useRef(),card=useRef(),pin=useRef(),pinMax=useRef(0),picked=useRef(false);
  const still=()=>innerWidth<900||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const range=()=>Math.max(1,area.current.offsetHeight-pinMax.current);
  useEffect(()=>{
    const tick=()=>{if(still())return;const top=area.current.getBoundingClientRect().top;const p=Math.min(.99999,Math.max(0,(PIN_TOP-top)/range()));setActive(Math.floor(p*COUNT));setProgress(p*COUNT%1)};
    const resize=()=>{setScale(card.current.clientWidth/567);pinMax.current=Math.max(pinMax.current,pin.current.offsetHeight);tick()};
    const ro=new ResizeObserver(resize);ro.observe(card.current);ro.observe(pin.current);
    addEventListener('scroll',tick,{passive:true});resize();
    return()=>{ro.disconnect();removeEventListener('scroll',tick)};
  },[]);
  /* Mobile: auto-advance until the visitor picks an item themselves. */
  useEffect(()=>{if(innerWidth>=900||picked.current||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=setTimeout(()=>setActive(a=>(a+1)%COUNT),9000);return()=>clearTimeout(timer)},[active]);
  function select(i){if(still()){picked.current=true;setActive(i);setProgress(1);return}const top=area.current.getBoundingClientRect().top+scrollY;scrollTo({top:top-PIN_TOP+(i+.5)/COUNT*range(),behavior:'smooth'})}
  return <div className="oe-wrap"><section id="solutions" aria-labelledby="oe-title"><div className="container">
    <div className="section-header"><div><p className="eyebrow">The solution</p><h2 id="oe-title">Meet Clara: Your reliable AICXO</h2></div><div className="intro"><p>Your agentic AI voice agent, Clara, enables business automation for customer experiences like calls and messaging, and for supporting outcomes.</p></div></div>
    <div className="mobile-features">{CAPABILITIES.map((item,i)=>{const Scene=scenes[i];return <article key={item.title}><div className={'mobile-reveal '+(active===i?'open':'')}><div><div className="mobile-art-space"><MobileCard Scene={Scene}/></div></div></div><button className="mobile-title" onClick={()=>select(i)} aria-expanded={active===i} aria-controls={'oe-m-desc-'+i}><ItemHead item={item} active={active===i} ring={active===i&&!picked.current&&<svg key={active} className="ring mobile-ring" viewBox="0 0 42 42"><rect x=".5" y=".5" width="41" height="41" rx="7.5" pathLength="1"/></svg>}/></button><div className={'description '+(active===i?'open':'')} id={'oe-m-desc-'+i}><div><Body item={item}/></div></div></article>})}</div>
    <div className="scroll-area" ref={area}><div className="pin" ref={pin}><div className="showcase"><ul className="accordion">{CAPABILITIES.map((item,i)=><li key={item.title}><button onClick={()=>select(i)} aria-expanded={active===i} aria-controls={'oe-desc-'+i}><ItemHead item={item} active={active===i} ring={active===i&&<svg className="ring" viewBox="0 0 42 42"><rect x=".5" y=".5" width="41" height="41" rx="7.5" pathLength="1" strokeDasharray={`${progress} 1`}/></svg>}/></button><div className={'description '+(active===i?'open':'')} id={'oe-desc-'+i}><div><Body item={item}/></div></div></li>)}</ul><div className="art-card" ref={card}><div className="scene-canvas" style={{transform:`scale(${scale})`}}>{scenes.map((Scene,i)=><div className={'scene '+(active===i?'visible':'')} key={i} aria-hidden="true"><img className="backdrop" src={BG} alt=""/><Scene/></div>)}</div></div></div></div></div>
  </div></section></div>
}
