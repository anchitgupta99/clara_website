"use client";
import {useEffect,useRef,useState} from 'react';

// Independent canvas grid: each light has a 0.3/second chance of changing.
function Shimmer(){
 const ref=useRef(null);
 useEffect(()=>{const canvas=ref.current,ctx=canvas.getContext('2d');let timer,lights=[],cols=34,rows=34;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const draw=(initial=false)=>{const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio,2);if(initial){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);lights=Array.from({length:cols*rows},()=>Math.random()*.4)}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);const unit=w/133.02;lights.forEach((opacity,i)=>{if(!initial&&Math.random()<.3*.05)lights[i]=Math.random()*.4;const x=Math.floor(i/rows)*4*unit,y=(i%rows)*4*unit;ctx.clearRect(x,y,1.5*unit,1.5*unit);ctx.fillStyle=`rgba(255,255,255,${lights[i]})`;ctx.fillRect(x,y,1.5*unit,1.5*unit)});};
 const ro=new ResizeObserver(()=>draw(true));ro.observe(canvas);draw(true);if(!reduced)timer=setInterval(()=>{if(!document.hidden)draw()},50);return()=>{clearInterval(timer);ro.disconnect()};},[]);
 return <span className="shimmer" aria-hidden="true"><canvas ref={ref}/></span>
}
function Stat({value,prefix='',suffix,label}){
 const ref=useRef(null); const [shown,setShown]=useState(value);
 useEffect(()=>{let frame=0,first=true;const io=new IntersectionObserver(([entry])=>{if(first){first=false;if(entry.boundingClientRect.top<innerHeight&&entry.boundingClientRect.bottom>0){io.disconnect();return}}if(entry.isIntersecting){io.disconnect();if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;let start;setShown(0);const animate=time=>{start??=time;const p=Math.min(1,(time-start)/750);setShown(Math.round(value*(1-(1-p)**3)));if(p<1)frame=requestAnimationFrame(animate)};frame=requestAnimationFrame(animate)}},{rootMargin:'-10% 0px -10% 0px'});io.observe(ref.current);return()=>{io.disconnect();cancelAnimationFrame(frame)}},[value]);
 return <div className="stat" ref={ref}><p className="number"><span className="reserve">{prefix}{value}{suffix}</span><span className="count">{prefix}{shown}{suffix}</span></p><p className="label">{label}</p></div>
}
// Tile wall: Clara mark in the centre, Material Symbols tiles around it (replaces the old logo artwork).
// Geometry in a 1080x372 box; the same rects build the torch mask so the hover light only hits tiles.
const TILE=103.2,PITCH=121,ROWS=[20,141,262];
const tileIcons=['headset_mic','call','event_available','support_agent','forum','webhook','translate','dialpad','phone_in_talk','call_made',null,'database','verified_user','schedule','sms','notifications_active','hub','contacts','task_alt','graphic_eq','payments'];
const tileCols=[-3,-2,-1,0,1,2,3].map(c=>481.75+c*PITCH);
const tileRects=ROWS.flatMap(y=>tileCols.map(x=>({x,y})));
const maskSvg=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1080 372' preserveAspectRatio='none'>${tileRects.map(r=>`<rect x='${r.x}' y='${r.y}' width='${TILE}' height='${TILE}' rx='24' fill='white'/>`).join('')}</svg>`)}")`;
function Tiles(){return <div className="tile-wall" aria-hidden="true">{tileRects.map((r,i)=>{const col=i%7,row=Math.floor(i/7),dist=Math.hypot(col-3,(row-1)*1.1),center=col===3&&row===1;return <span key={i} className={'tile'+(center?' tile-center':'')} style={{left:`${r.x/10.8}%`,top:`${r.y/3.72004}%`,opacity:center?1:Math.max(.12,1-dist*.27)}}>{center?<img src="/icons/icon_original.svg" alt=""/>:<span className="material-symbols-rounded">{tileIcons[i]}</span>}</span>})}</div>}
export default function App(){
 const artwork=useRef(null),spot=useRef(null);const [active,setActive]=useState(false);
 function move(e){if(e.pointerType==='touch'||!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches)return;const r=artwork.current.getBoundingClientRect();spot.current.style.setProperty('--x',`${e.clientX-r.left}px`);spot.current.style.setProperty('--y',`${e.clientY-r.top}px`);setActive(true)}
 return <div data-main=""><section id="scale" onPointerMove={move} onPointerLeave={()=>setActive(false)} aria-label="Clara at scale"><div className="band">
 <img className="backdrop desktop" src="https://assets.21st.dev/42nd/studio/b41ce0a0b24c2d994687017314bdb5433a77423367f56d242946525c4a55a040/assets/scale-light.avif" alt=""/>
 <div className="mobile-backdrop" aria-hidden="true"><div className="mobile-top"><div className="mobile-tiles"><Tiles/><Shimmer/></div></div><img className="mobile-glow" src="https://assets.21st.dev/42nd/studio/b41ce0a0b24c2d994687017314bdb5433a77423367f56d242946525c4a55a040/assets/scale-mobile-glow.avif" alt=""/></div>
 <div className="container"><div className="tiles-slot"><div className="artwork" ref={artwork}>
 <Tiles/>
 <span className="torch" aria-hidden="true" style={{maskImage:maskSvg,WebkitMaskImage:maskSvg}}><span ref={spot} className={`spot ${active?'on':''}`}/></span><Shimmer/>
 </div></div><div className="content"><h2>Every customer call, <br/>answered and acted on</h2><div className="stats"><Stat value={24} suffix="/7" label="Availability"/><i/><Stat value={99} suffix="%" label="Uptime"/><i/><Stat value={3} label="Calling series: 1400 · 1600 · 1601"/><i/><Stat value={6} label="Products in one suite"/></div></div></div>
 </div></section></div>
}
