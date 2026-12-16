"use client";
/* PLACEHOLDER: client wordmarks. Replace "Client One" … "Client Eight" with real client logos once approved for use.
   Set `href` on an item (e.g. '#use-cases') to bring back the hover badge link. */
const publishers = [
  { name: 'Client One', icon: 'hexagon' },
  { name: 'Client Two', icon: 'circle' },
  { name: 'Client Three', icon: 'change_history' },
  { name: 'Client Four', icon: 'square' },
  { name: 'Client Five', icon: 'diamond' },
  { name: 'Client Six', icon: 'pentagon' },
  { name: 'Client Seven', icon: 'star' },
  { name: 'Client Eight', icon: 'token' },
];
function Badge(){return <span className="badge-position" aria-hidden="true"><span className="badge-sizer">See use cases<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></span><span className="badge"><span className="plus"><svg viewBox="0 0 12 12"><path d="M6 2.5v7M2.5 6h7"/></svg></span><span className="badge-label">See use cases<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></span></span></span>}
function Publisher({item}){const Tag=item.href?'a':'span';return <Tag className={'publisher '+(item.href?'case-link':'')} href={item.href} aria-label={item.href?item.name+' use case':undefined}><span className="logo-wrap">{/* PLACEHOLDER: client wordmark */}<span className="logo wordmark"><span className="material-symbols-rounded" aria-hidden="true">{item.icon}</span>{item.name}</span>{item.href&&<Badge/>}</span></Tag>}
export default function App(){return <div data-main=""><section className="trusted" aria-labelledby="trusted-heading"><div className="trusted-inner"><div className="intro"><h2 id="trusted-heading">Trusted by <span>teams</span> at</h2></div><div className="publishers">{publishers.map(item=><Publisher key={item.name} item={item}/>)}</div></div></section></div>}
