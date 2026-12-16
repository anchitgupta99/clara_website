"use client";
import {useEffect,useRef,useState} from 'react';
// Verbatim from PROBLEMS in app/(classic)/classic/page.tsx
const problems=[
 {icon:'trending_up',title:'Call volumes keep surging; your team does not.',body:['More customer inquiries mean more calls to attend, requests to manage, and pressure for the sales team to keep up.']},
 {icon:'repeat',title:'Repetitive calls consume productive hours.',body:['Teams spend valuable time answering routine questions. So, their productivity is consumed by generic conversations instead of those that drive value.']},
 {icon:'hub',title:'Scattered workflows across business systems',body:['Customer details lie across different tools and systems. Your team ends up switching between them, searching for information and putting it together before taking action.']},
 {icon:'phone_missed',title:'Follow-ups get delayed, high-stakes conversations get missed',body:['Amid routine conversations, outbound follow-up calls get forgotten or delayed. Even high-stakes conversations can be missed.']},
 {icon:'schedule',title:'Customers call beyond business hours',body:['Different time zones, after-hours inquiries, and 24/7 availability make it challenging for a team without increasing costs.']},
 {icon:'public',title:'Scaling operations means scaling workload',body:['Especially with cross-border expansion, teams have to deal with global clients and need efficient international calling.']}
];
const tilts=[-4,3,-2,5,-3,2];
const STEP=362;
function Arrow({flip=false}){return <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={flip?{transform:'rotate(180deg)'}:undefined}><path d="M2.917 7h8.166M7.583 3.5 11.083 7l-3.5 3.5"/></svg>}
function Art({icon,i}){return <div className="art" aria-hidden="true"><span className="art-num">{String(i+1).padStart(2,'0')}</span><span className="ring ring-outer"><i/></span><span className="ring ring-inner"><i/></span><span className="art-tile" style={{'--tilt':`${tilts[i]}deg`}}><span className="art-tile-face"><span className="material-symbols-rounded">{icon}</span></span></span></div>}
export default function App(){
 const space=useRef(null),sticky=useRef(null),rail=useRef(null),model=useRef({max:356,start:49,pinned:true,position:0,target:0,raf:0,last:0}),drag=useRef(null);
 const [edges,setEdges]=useState([true,false]);
 useEffect(()=>{
  const m=model.current,r=rail.current;
  function progress(x){if(sticky.current)sticky.current.style.setProperty('--rail-progress',m.max>0?Math.max(0,Math.min(1,x/m.max)):1)}
  function paint(){r.scrollLeft=m.position;progress(m.position);setEdges([m.position<=1,m.position>=m.max-1]);}
  function frame(t){const dt=Math.max(1,Math.min(64,t-m.last));m.last=t;const delta=m.target-m.position;if(Math.abs(delta)<.5){m.position=m.target;m.raf=0;}else{m.position+=delta*(1-Math.exp(-dt/110));m.raf=requestAnimationFrame(frame)}paint();}
  function update(){if(!m.pinned)return;m.target=Math.max(0,Math.min(m.max,(window.scrollY-m.start)/2));if(drag.current){cancelAnimationFrame(m.raf);m.raf=0;m.position=m.target;paint()}else if(!m.raf||performance.now()-m.last>250){cancelAnimationFrame(m.raf);m.last=performance.now();m.raf=requestAnimationFrame(frame)}}
  function measure(){if(!sticky.current)return;m.max=r.scrollWidth-r.clientWidth;const h=sticky.current.offsetHeight;m.pinned=innerWidth>=1024 && h<=innerHeight && !matchMedia('(prefers-reduced-motion: reduce)').matches;sticky.current.style.position=m.pinned?'sticky':'relative';const top=m.pinned?(innerHeight-h)/2+32:0;sticky.current.style.top=top+'px';space.current.style.height=m.pinned?(h+2*m.max+240)+'px':'auto';m.start=space.current.getBoundingClientRect().top+scrollY-top+120;if(m.pinned)update();else{progress(r.scrollLeft);setEdges([r.scrollLeft<=1,r.scrollLeft>=m.max-1])}}
  function wheel(e){if(m.pinned&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();window.scrollTo(0,Math.max(m.start,Math.min(m.start+2*m.max,scrollY+2*e.deltaX)))}}
  window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',measure);r.addEventListener('wheel',wheel,{passive:false});const obs=new ResizeObserver(measure);obs.observe(sticky.current);measure();document.fonts.ready.then(measure);
  return()=>{cancelAnimationFrame(m.raf);window.removeEventListener('scroll',update);window.removeEventListener('resize',measure);r.removeEventListener('wheel',wheel);obs.disconnect()};
 },[]);
 function step(dir){const m=model.current;if(m.pinned){const target=Math.max(0,Math.min(m.max,m.target+dir*STEP));window.scrollTo({top:m.start+target*2,behavior:'smooth'})}else{const card=rail.current.querySelector('.problem-card');rail.current.scrollBy({left:dir*(card?card.offsetWidth+12:STEP),behavior:'smooth'})}}
 function down(e){if(e.button!==0||e.pointerType==='touch')return;drag.current={x:e.clientX,start:model.current.pinned?model.current.position:rail.current.scrollLeft,moved:false,pointer:e.pointerId};}
 function move(e){const d=drag.current;if(!d||d.ended)return;const dx=d.x-e.clientX;if(Math.abs(dx)>5){d.moved=true;rail.current.setPointerCapture(e.pointerId);rail.current.dataset.dragging='';e.preventDefault();const m=model.current;let next=Math.max(0,Math.min(m.max,d.start+dx));if(m.pinned)window.scrollTo(0,m.start+next*2);else rail.current.scrollLeft=next;}}
 function up(){if(drag.current){delete rail.current.dataset.dragging;drag.current.ended=true;setTimeout(()=>{drag.current=null},0)}}
 function glow(e){const a=e.currentTarget,b=a.getBoundingClientRect();a.style.setProperty('--glow-x',`${e.clientX-b.left}px`);a.style.setProperty('--glow-y',`${e.clientY-b.top}px`);}
 return <div className="every-team-shell"><section className="roles-section" aria-labelledby="problem-heading"><div className="container"><div className="pin-space" ref={space}><div className="sticky" ref={sticky}>
 <div className="rail-head"><span className="rail-progress" aria-hidden="true"><span/></span><div className="controls"><button type="button" aria-label="Previous" disabled={edges[0]} onClick={()=>step(-1)}><Arrow flip/></button><button type="button" aria-label="Next" disabled={edges[1]} onClick={()=>step(1)}><Arrow/></button></div></div>
 <div className="rail" ref={rail} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onScroll={()=>{const m=model.current;if(!m.pinned){const x=rail.current.scrollLeft;sticky.current?.style.setProperty('--rail-progress',m.max>0?Math.min(1,x/m.max):1);setEdges([x<=1,x>=m.max-1])}}}>
 {problems.map((p,i)=><article className={`problem-card card-${i}`} key={p.title} onPointerMove={glow}>
 <div className="card-lift"><div className="card-background"/><Art icon={p.icon} i={i}/><h3 className="role-title">{p.title}</h3>{p.body.map(b=><p className="role-description" key={b}>{b}</p>)}</div></article>)}
 </div></div></div></div></section></div>
}
