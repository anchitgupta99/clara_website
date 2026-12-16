"use client";
import React from 'react';
import './style.css';

// Generic system types only (no third-party brands). Icons are Material Symbols.
const integrations = [
  {name:'CRM',icon:'contacts',glow:'#8080d2'},
  {name:'Database',icon:'database',glow:'#6262b1'},
  {name:'Webhooks',icon:'webhook',glow:'#9191e4'},
  {name:'REST APIs',icon:'api',glow:'#7272c3'},
  {name:'WhatsApp messaging',icon:'chat',glow:'#a7a7ec'},
  {name:'SMS',icon:'sms',glow:'#8686d9'},
  {name:'Cloud telephony',icon:'cloud_sync',glow:'#6363b2'},
  {name:'Calendar',icon:'calendar_month',glow:'#9191e4'},
  {name:'Payment links',icon:'link',glow:'#8080d2'},
  {name:'Ticketing',icon:'confirmation_number',glow:'#7979cb'},
  {name:'Email',icon:'mail',glow:'#a7a7ec'},
  {name:'Analytics',icon:'monitoring',glow:'#6262b1'},
];
function IntegrationTile({item,duplicate}) {
  return <li className="wall-tile" aria-hidden={duplicate||undefined} style={{'--tile-glow':item.glow}}>
    <span className="tile-halo" />
    <span className="tile-lift"><span className="tile-ink"/><span className="tile-core"/>
      <span className="tile-icon material-symbols-rounded" aria-hidden="true">{item.icon}</span>
    </span>
    <span className="tile-pill">{item.name}</span>
  </li>;
}
export default function App(){
 return <div data-main=""><section id="integrations" aria-labelledby="integrations-heading"><div className="container">
   <div className="heading-block"><div className="intro"><div className="title"><p className="eyebrow">Smart Integration</p><h2 id="integrations-heading">Connect Clara to the<br/> systems you already run</h2></div>
   <div className="subtitle"><p>Clara reads and writes to your CRM, databases and APIs during the call, then sends call outcomes wherever your team needs them.</p><a href="#product">Explore <span>Smart Integration<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path className="arrow-line" d="M0 5h7"/><path className="arrow-tip" d="M1 1l4 4-4 4"/></svg></span></a></div></div></div>
   <div className="wall"><ul className="wall-lane">{[0,1].flatMap(copy=>integrations.map(item=><IntegrationTile key={`${copy}-${item.name}`} item={item} duplicate={copy===1}/>))}</ul><span className="fade left"/><span className="fade right"/></div>
 </div></section></div>
}
