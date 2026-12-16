"use client";
import React, {useState, useRef, useEffect} from 'react';

// Use cases: verbatim from USE_CASES in app/(classic)/classic/page.tsx. Card art: /backgrounds/usecase-N.webp (decorative lavender mesh).
const stories = [
 {company:'AI Customer Support',icon:'headset_mic',bg:'/backgrounds/usecase-1.webp',subhead:'Resolve more, work and repeat less',desc:'Clara AI handles routine customer inquiries, answers questions, and manages service requests. This gives your team more time for productive tasks.'},
 {company:'AI Sales Agent',icon:'trending_up',bg:'/backgrounds/usecase-2.webp',subhead:'Turn conversations into potential opportunities',desc:'Engage with prospects, qualify leads, respond to queries, and coordinate follow-ups. This helps your sales team keep opportunities moving.'},
 {company:'AI Voice Agent',icon:'graphic_eq',bg:'/backgrounds/usecase-3.webp',subhead:'Every call has a next step.',desc:'Manage inbound and outbound calls with conversational AI. It understands customer requests and takes action within defined workflows.'},
 {company:'AI Reminder Agent',icon:'notifications_active',bg:'/backgrounds/usecase-4.webp',subhead:'Reminds every moment on time.',desc:'Automate reminders for appointments, payments, renewals, and pending tasks. Clara ensures that follow-ups reach customers on time without being an operational burden for human agents.'},
 {company:'AI Appointment Agent',icon:'event_available',bg:'/backgrounds/usecase-5.webp',subhead:'Turn conversations into confirmed appointments',desc:'Enables customers to book, reschedule, or cancel appointments using natural voice conversation. Clara checks availability and supports booking workflows for scheduling appointments and managing relevant updates in your database.'},
 {company:'AI Fintech Agent',icon:'account_balance',bg:'/backgrounds/usecase-6.webp',subhead:'BFSI',desc:'Support customer conversations around account inquiries, payment status, transactions, debt collection, and financial service requests. Clara fetches permitted information, triggers defined workflows with appropriate verification and escalation controls.'},
 {company:'AI Automation Agent',icon:'conversion_path',bg:'/backgrounds/usecase-7.webp',subhead:'Let conversations do the work.',desc:'Connect customer interactions with business workflows, fetch relevant information, and trigger actions across connected systems.'},
 {company:'AI Collection Agent',icon:'payments',bg:'/backgrounds/usecase-8.webp',subhead:'Keep payment conversations moving.',desc:'Automate payment reminders, connect with customers about outstanding dues, and support collection workflows promptly through conversational outreach.'},
 {company:'AI Contact Center',icon:'support_agent',bg:'/backgrounds/usecase-9.webp',subhead:'More conversations through one connected ecosystem.',desc:'Bring voice automation, customer engagement, and operational workflows together. This helps your contact center manage growing interaction volumes.'}
];
const LAST=stories.length-1;
function Avatar(){return <span className="avatar"><img src="/icons/icon_dark_bg.svg" alt="" draggable="false"/></span>}
export default function App(){
 const [active,setActive]=useState(0),[mobile,setMobile]=useState(false),[slide,setSlide]=useState(0),[drag,setDrag]=useState(null),[offset,setOffset]=useState(0),[ease,setEase]=useState('cubic-bezier(.42,0,.58,1)'),[,setSize]=useState(0);
 const row=useRef(null),pointer=useRef(null),suppress=useRef(false);
 useEffect(()=>{const m=matchMedia('(max-width:1023px)');const update=()=>setMobile(m.matches);update();m.addEventListener('change',update);return()=>m.removeEventListener('change',update)},[]);
 useEffect(()=>{const observer=new ResizeObserver(()=>setSize(n=>n+1));if(row.current)observer.observe(row.current);return()=>observer.disconnect()},[]);
 const slideWidth=mobile?Math.min((row.current?.clientWidth||390)-60,440):0;
 const step=slideWidth+12;
 function go(n,velocity=0){const to=Math.max(0,Math.min(LAST,n));const delta=-(to-slide)*step-offset;const speed=Math.max(0,750*velocity/delta)||0;const x=speed?Math.min(.42,1/speed):.42;setEase(`cubic-bezier(${x},${Math.min(1,x*speed)},.58,1)`);setSlide(Math.max(0,Math.min(LAST,n)));setOffset(0)}
 function down(e){if(!mobile||e.button!==0)return;pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY,started:false,samples:[]};}
 function move(e){const p=pointer.current;if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.started){if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;if(Math.abs(dy)>=Math.abs(dx)){pointer.current=null;return}p.started=true;p.x=e.clientX;e.currentTarget.setPointerCapture(e.pointerId);setDrag(true);suppress.current=true;return}let d=e.clientX-p.x;const target=-slide*step+d;if(target>0)d*=.3;if(target< -LAST*step)d=(LAST-slide)*-step+(target+LAST*step)*.3;p.samples.push({x:e.clientX,t:e.timeStamp});p.samples=p.samples.filter(a=>e.timeStamp-a.t<80);setOffset(d)}
 function up(e){if(!pointer.current)return;if(pointer.current.started){const samples=pointer.current.samples;const first=samples[0],last=samples.at(-1);const velocity=first&&last&&last.t>first.t&&e.timeStamp-last.t<=80?(last.x-first.x)/(last.t-first.t):0;go(slide+(velocity<-.3?1:velocity>.3?-1:offset< -step/2?1:offset>step/2?-1:0),velocity);setDrag(false);setTimeout(()=>suppress.current=false,0)}pointer.current=null}
 return <div data-main=""><section id="use-cases" aria-labelledby="stories-heading"><div className="container"><header><div className="heading"><p className="eyebrow">Use cases</p><h2 id="stories-heading">One platform, multiple AI agents{' '}<br/>for getting more work done</h2></div><p className="intro">Clara is deployed across different use cases, from sales, automation, and collection to appointment booking, real-time assistance, and AI recovery for BFSI.</p></header>
 <div className="stories-row" ref={row} role={mobile?'region':undefined} aria-roledescription={mobile?'carousel':undefined} aria-label="Clara use cases" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDragStart={e=>e.preventDefault()} onKeyDown={e=>{if(mobile&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(slide+(e.key==='ArrowRight'?1:-1))}}}>
 <div className={'stories-grid'+(drag?' dragging':'')} style={mobile?{'--slide-ease':ease,transform:`translate3d(${-slide*step+offset}px,0,0)`}:{gridTemplateColumns:stories.map((_,i)=>i===active?'495fr':'67.875fr').join(' ')}}>
 {stories.map((s,i)=>{const open=active===i;const distance=mobile?Math.min(1,Math.abs(i-slide-offset/step)):0;return <article key={s.company} className={'story-card'+(open?' open':'')} style={{'--logo-w':'40px','--logo-h':'40px','--logo-dy':'0px',...(mobile?{transform:`translateX(${-Math.sign(i-slide-offset/step)*(1-(1-.08*distance))*slideWidth/2}px) scale(${1-.08*distance})`,opacity:1-.45*distance}:{})}} onClickCapture={e=>{if(mobile&&(suppress.current||i!==slide)){e.preventDefault();e.stopPropagation();if(!suppress.current)go(i)}}} onFocusCapture={()=>{if(mobile&&i!==slide)go(i)}}>
 <div className="cover"><img className="cover-bg" src={s.bg} alt="" draggable="false"/><span className="cover-shade"/></div>
 <div className="story-layer" aria-hidden={!mobile&&!open} inert={!mobile&&!open?true:undefined}>
 <div className="card-top"><span className="logo-placeholder" style={{width:40}}/><div className="metric"><strong className="story-in" style={{'--k':0}}>{s.subhead}</strong></div></div>
 <figure><p className="desc story-in" style={{'--k':2}}>{s.desc}</p><div className="bottom-row"><figcaption><span className="author-placeholder"><Avatar/></span><span className="author-info"><span className="author-name-placeholder">{s.company}</span></span></figcaption><a className="read story-in" style={{'--k':4}} href="#contact">Talk to Clara</a></div></figure>
 </div>
 <span className="shared logo"><span className="usecase-icon material-symbols-rounded" aria-hidden="true">{s.icon}</span></span>
 <span className="vlabel" aria-hidden="true">{s.company}</span><span className="shared shared-avatar"><Avatar/></span><span className="shared shared-name">{s.company}</span>
 {!open&&<button className="open-story" aria-label={`${s.company} use case`} aria-expanded="false" onClick={()=>setActive(i)}/>}
 </article>})}
 </div></div></div></section></div>
}
