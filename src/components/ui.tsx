import Link from "next/link";
export const JsonLd=({data}:{data:object})=><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/>;
export function SectionHead({kicker,title,sub,href}:{kicker:string;title:string;sub?:string;href?:string}){
 return <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="mono text-xs uppercase tracking-[.25em] text-[#42c6d8]">{kicker}</p><h2 className="mt-2 text-3xl md:text-4xl font-bold">{title}</h2>{sub&&<p className="mt-2 max-w-2xl text-[#a7b3cc]">{sub}</p>}</div>{href&&<Link className="btn btn-ghost text-sm" href={href}>Explore all →</Link>}</div>}
export function PlanetOrb({color,size=72,label}:{color:string;size?:number;label?:string}){
 return <div aria-hidden className="relative shrink-0 floaty" style={{width:size,height:size}}>
  <div className="absolute inset-0 rounded-full" style={{background:`radial-gradient(circle at 32% 30%, #ffffffcc, ${color} 42%, #0a1020 105%)`,boxShadow:`0 0 ${size/2}px ${color}66`}}/>
  <div className="orbit-ring" style={{inset:-size*.16,transform:"rotate(-18deg) scaleY(.42)"}}/>
  {label&&<span className="sr-only">{label}</span>}</div>}
export function Card({href,title,desc,meta,color}:{href:string;title:string;desc:string;meta?:string;color?:string}){
 return <Link href={href} className="card block p-5"><div className="flex items-start justify-between gap-3"><h3 className="text-lg font-semibold leading-snug">{title}</h3>{color&&<span aria-hidden className="mt-1 h-3 w-3 rounded-full shrink-0" style={{background:color,boxShadow:`0 0 12px ${color}`}}/>}</div><p className="mt-2 text-sm leading-relaxed text-[#a7b3cc] line-clamp-3">{desc}</p>{meta&&<p className="mono mt-3 text-xs uppercase tracking-wider text-[#42c6d8]">{meta}</p>}</Link>}
export function Breadcrumbs({path,title}:{path:string;title:string}){
 const parts=path.split("/");let acc="";
 return <nav aria-label="Breadcrumb" className="mono text-xs text-[#a7b3cc] flex flex-wrap gap-1 items-center"><Link href="/" className="hover:text-white">Home</Link>{parts.map((p,i)=>{acc+="/"+p;const last=i===parts.length-1;return <span key={acc} className="flex gap-1 items-center"><span aria-hidden>/</span>{last?<span aria-current="page" className="text-white">{title}</span>:<Link className="hover:text-white capitalize" href={acc+"/"}>{p.replace(/-/g," ")}</Link>}</span>})}</nav>}
