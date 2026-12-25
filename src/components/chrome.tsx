"use client";
import Link from "next/link";import {useState} from "react";import {usePathname} from "next/navigation";
const mega:{label:string;href:string;cols:[string,[string,string][]][];featured:[string,string,string]}[]=[
{label:"Universe",href:"/universe/",cols:[["Cosmology",[["Big Bang","/universe/big-bang/"],["Dark Matter","/universe/dark-matter/"],["Dark Energy","/universe/dark-energy/"],["Observable Universe","/universe/observable-universe/"]]],["Structure",[["Galaxies","/galaxies/"],["Large-Scale Structure","/universe/large-scale-structure/"],["Cosmic Web","/articles/what-is-the-cosmic-web/"],["Cosmology","/cosmology/"]]]],featured:["How Big Is the Universe?","93 billion light-years across, and that is only the observable part.","/articles/how-big-is-the-universe/"]},
{label:"Solar System",href:"/solar-system/",cols:[["Planets",[["Mars","/planets/mars/"],["Jupiter","/planets/jupiter/"],["Saturn","/planets/saturn/"],["All Planets","/planets/"]]],["Small Worlds",[["Moons","/moons/"],["Asteroids","/asteroids/"],["Comets","/comets/"],["Kuiper Belt","/solar-system/kuiper-belt/"]]]],featured:["Interactive Explorer","Orbit the Sun, select planets, compare worlds. Not to scale, labelled honestly.","/interactive-explorer/"]},
{label:"Discoveries",href:"/space-discoveries/",cols:[["Breakthroughs",[["Black Hole Images","/space-discoveries/"],["Gravitational Waves","/black-holes/gravitational-waves/"],["Exoplanets","/exoplanets/"],["Search for Life","/astrobiology/"]]],["Library",[["Articles","/articles/how-big-is-the-universe/"],["Research Library","/research-library/"],["Timeline","/space-timeline/"],["Glossary","/glossary/"]]]],featured:["Space Discoveries","Dated, sourced breakthroughs. No invented breaking news.","/space-discoveries/"]},
{label:"Space Missions",href:"/space-missions/",cols:[["By Agency",[["NASA","/space-agencies/nasa/"],["ESA","/space-agencies/esa/"],["ISRO","/space-agencies/isro/"],["All Agencies","/space-agencies/"]]],["Featured",[["Apollo","/space-missions/apollo/"],["Artemis","/space-missions/artemis/"],["Voyager","/space-missions/voyager/"],["James Webb","/space-missions/james-webb/"]]]],featured:["Mission Files","26 missions with agency, launch, status and discoveries.","/space-missions/"]},
{label:"Astronomy",href:"/astronomy/",cols:[["Branches",[["Radio Astronomy","/astronomy/radio/"],["Infrared","/astronomy/infrared/"],["Optical","/astronomy/optical/"],["Gravitational Wave","/astronomy/gravitational-wave/"]]],["Objects",[["Stars","/stars/"],["Nebulae","/nebulae/"],["Supernovae","/supernovae/"],["Black Holes","/black-holes/"]]]],featured:["Learn Astronomy","11 guided paths from beginner to cosmology.","/learn/"]},
{label:"AI Discovery",href:"/ai-discovery/",cols:[["Ask",[["Ask Space AI","/ai-discovery/"],["Compare Worlds","/compare/"],["Mission Explorer","/space-missions/"],["Exoplanet Explorer","/exoplanets/"]]],["Explore",[["Universe Explorer","/interactive-explorer/"],["Cosmic Timeline","/space-timeline/"],["Quiz","/quiz/"],["Search","/search/"]]]],featured:["Ask Space AI","Evidence-based answers with sources and uncertainty stated.","/ai-discovery/"]},
{label:"Space Data",href:"/space-data/",cols:[["Data",[["Space Data Hub","/space-data/"],["Planetary Data","/planets/"],["Compare","/compare/"],["Resources","/resources/"]]],["Standards",[["Scientific Standards","/scientific-standards/"],["Editorial Policy","/editorial-policy/"],["Image Credits","/image-credits/"],["About","/about/"]]]],featured:["Data With Provenance","Every module shows source, status and limitations.","/space-data/"]},
];
export function Logo(){return <Link href="/" className="flex items-center gap-2.5" aria-label="Space home">
 <svg width="38" height="38" viewBox="0 0 64 64" role="img" aria-label="Space logo"><defs><radialGradient id="lg" cx="35%" cy="32%"><stop offset="0%" stopColor="#fff"/><stop offset="45%" stopColor="#5265d8"/><stop offset="100%" stopColor="#111b35"/></radialGradient></defs><circle cx="32" cy="32" r="15" fill="url(#lg)"/><ellipse cx="32" cy="32" rx="29" ry="10" fill="none" stroke="#42c6d8" strokeWidth="2.5" transform="rotate(-18 32 32)"/><circle cx="56" cy="20" r="3" fill="#fbbf24"/></svg>
 <span className="font-display text-2xl font-bold tracking-wide">SPACE</span><span className="hidden xl:block text-[10px] uppercase tracking-[.2em] text-[#a7b3cc] leading-tight">Your Gateway<br/>to the Universe</span></Link>}
export function Header(){const [open,setOpen]=useState<string|null>(null);const [mobile,setMobile]=useState(false);const path=usePathname();
 return <header className="sticky top-0 z-50 glass">
  <div className="mx-auto max-w-7xl px-4 flex items-center justify-between gap-3 h-[68px]">
   <Logo/>
   <nav aria-label="Primary" className="hidden lg:flex items-center gap-1" onMouseLeave={()=>setOpen(null)}>
    {mega.map(m=><div key={m.label} className="relative" onMouseEnter={()=>setOpen(m.label)}>
     <Link href={m.href} aria-expanded={open===m.label} className={`px-3 py-2 rounded-full text-sm font-medium hover:bg-white/10 ${path.startsWith(m.href)?"text-[#42c6d8]":""}`}>{m.label}</Link>
     {open===m.label&&<div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px] max-w-[92vw]"><div className="glass rounded-2xl p-5 grid grid-cols-3 gap-5 shadow-2xl" style={{background:"rgba(13,20,40,.97)"}}>
      {m.cols.map(([h,links])=><div key={h}><p className="mono text-[11px] uppercase tracking-[.2em] text-[#42c6d8] mb-2">{h}</p><ul className="space-y-1.5">{links.map(([t,href])=><li key={href+t}><Link className="text-sm text-[#dbe4f5] hover:text-white" href={href}>{t}</Link></li>)}</ul></div>)}
      <Link href={m.featured[2]} className="rounded-xl p-4 stars" style={{background:"linear-gradient(150deg,#26357a,#3b2a6e)"}}><p className="mono text-[10px] uppercase tracking-[.2em] text-[#fbbf24]">Featured</p><p className="font-display font-bold mt-1">{m.featured[0]}</p><p className="text-xs text-[#c9d4ec] mt-1 leading-relaxed">{m.featured[1]}</p></Link>
     </div></div>}
    </div>)}
   </nav>
   <div className="flex items-center gap-2">
    <Link href="/search/" aria-label="Search" className="btn btn-ghost !px-3 !py-2 text-sm">⌕ <span className="hidden md:inline">Search</span></Link>
    <Link href="/ai-discovery/" aria-label="AI Discovery" className="btn btn-primary !px-3 !py-2 text-sm lg:hidden">AI</Link>
    <Link href="/account/" className="btn btn-ghost !px-3 !py-2 text-sm hidden sm:inline-flex">Account</Link>
    <button className="lg:hidden btn btn-ghost !px-3 !py-2" aria-expanded={mobile} aria-label="Menu" onClick={()=>setMobile(!mobile)}>☰</button>
   </div>
  </div>
  {mobile&&<nav aria-label="Mobile" className="lg:hidden border-t border-white/10 px-4 py-3 grid grid-cols-2 gap-1 max-h-[70vh] overflow-auto">
   {[["Home","/"],...mega.map(m=>[m.label,m.href] as [string,string]),["Planets","/planets/"],["Galaxies","/galaxies/"],["Stars","/stars/"],["Black Holes","/black-holes/"],["Exoplanets","/exoplanets/"],["Learn","/learn/"],["Compare","/compare/"],["Quiz","/quiz/"],["Saved","/saved/"]].map(([t,href])=><Link key={href+t} href={href} onClick={()=>setMobile(false)} className="rounded-lg px-3 py-2.5 text-sm hover:bg-white/10">{t}</Link>)}
  </nav>}
 </header>}
const footCols:[string,[string,string][]][]=[
["Explore Space",[["Universe","/universe/"],["Solar System","/solar-system/"],["Planets","/planets/"],["Moons","/moons/"],["Galaxies","/galaxies/"],["Stars","/stars/"],["Black Holes","/black-holes/"],["Exoplanets","/exoplanets/"]]],
["Discover",[["Space Missions","/space-missions/"],["Space Agencies","/space-agencies/"],["Discoveries","/space-discoveries/"],["Space News","/space-news/"],["AI Discovery","/ai-discovery/"],["Space Data","/space-data/"],["Interactive Explorer","/interactive-explorer/"],["Compare","/compare/"]]],
["Science & Learn",[["Astronomy","/astronomy/"],["Astrophysics","/astrophysics/"],["Cosmology","/cosmology/"],["Astrobiology","/astrobiology/"],["Learn","/learn/"],["Glossary","/glossary/"],["Research Library","/research-library/"],["Space Timeline","/space-timeline/"]]],
["Company & Legal",[["About","/about/"],["Contact","/contact/"],["Editorial Policy","/editorial-policy/"],["Scientific Standards","/scientific-standards/"],["Privacy Policy","/privacy/"],["Terms","/terms/"],["Cookie Policy","/cookie-policy/"],["Image Credits","/image-credits/"]]],
];
export function Footer(){return <footer className="mt-24 border-t border-white/10 stars" style={{background:"linear-gradient(180deg,#0a1122,#080d1a)"}}>
 <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-6">
  <div className="lg:col-span-2"><Logo/><p className="mt-4 text-sm leading-relaxed text-[#a7b3cc]">A digital planetarium, research library, space museum and observatory. Explore the Universe. Discover the Unknown. Understand Our Place in Space.</p>
  <p className="mt-3 text-sm text-[#a7b3cc]">Newsletter: provider not connected yet, so no emails are collected or sent. This state is shown honestly until configured.</p>
  <div className="mt-4 flex gap-2"><Link className="chip" href="/ai-discovery/">Ask Space AI</Link><Link className="chip" href="/quiz/">Quiz</Link><Link className="chip" href="/saved/">Saved</Link></div></div>
  {footCols.map(([h,links])=><nav key={h} aria-label={h}><h3 className="mono text-xs uppercase tracking-[.2em] text-[#42c6d8]">{h}</h3><ul className="mt-3 space-y-2">{links.map(([t,href])=><li key={href}><Link className="text-sm text-[#c9d4ec] hover:text-white" href={href}>{t}</Link></li>)}</ul></nav>)}
 </div>
 <div className="border-t border-white/10"><div className="mx-auto max-w-7xl px-4 py-5 flex flex-wrap gap-3 justify-between text-xs text-[#8b98b5]">
  <span>© {new Date().getFullYear()} Space. Independent publication, not affiliated with NASA, ESA, SpaceX or any agency.</span>
  <span className="flex gap-4"><Link href="/disclaimer/">Disclaimer</Link><Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link><Link href="/sitemap.xml">Sitemap</Link></span>
 </div></div></footer>}
export function BackToTop(){return <button aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} className="fixed bottom-5 right-5 z-40 btn btn-primary !px-3 !py-2 shadow-xl">↑</button>}
