import Link from "next/link";
import {SectionHead,Card,PlanetOrb} from "@/components/ui";
import {SolarExplorer,UniverseExplorer,SearchBox,AIDiscovery,Apod,HonestForm,Quiz,Tools} from "@/components/interactive";
import {planets} from "@/lib/data";
import {missions,agencies,articles,discoveries,timeline,learn,hubDefs,allPages,glossary} from "@/lib/content";
const wrap="mx-auto max-w-7xl px-4";
export default function Home(){
 const stats:[string,string][]=[[String(allPages.length+1),"pages"],[String(articles.length),"articles"],[String(missions.length),"mission files"],[String(glossary.length),"glossary terms"],[String(learn.length),"learning paths"]];
 return <>
 {/* 1 Hero */}
 <section className="relative overflow-hidden stars" style={{background:"radial-gradient(ellipse at 75% 15%,#3b2a6e88,transparent 55%),radial-gradient(ellipse at 15% 85%,#134e5e66,transparent 55%),linear-gradient(180deg,#0d1633,#080d1a)"}}>
  <div className={`${wrap} py-20 md:py-28 grid lg:grid-cols-[1.15fr_.85fr] gap-12 items-center relative`}>
   <div className="rise"><p className="chip !text-[#fbbf24] !border-[#fbbf2455]">Your Gateway to the Universe</p>
   <h1 className="text-5xl md:text-7xl font-bold leading-[1.02] mt-5">Explore the Universe. <span className="text-transparent bg-clip-text" style={{backgroundImage:"linear-gradient(90deg,#42c6d8,#8a62d6,#f472b6)"}}>Discover the Unknown.</span> Understand Our Place in Space.</h1>
   <p className="text-lg text-[#c9d4ec] mt-6 max-w-2xl leading-relaxed">A digital planetarium, research library, space museum and observatory in one: planets, missions, black holes, exoplanets and AI discovery, built on real facts with sources and honest uncertainty.</p>
   <div className="mt-8 max-w-xl"><SearchBox/></div>
   <div className="flex flex-wrap gap-3 mt-6"><Link className="btn btn-primary" href="/interactive-explorer/">Launch the Explorer</Link><Link className="btn btn-ghost" href="/ai-discovery/">Ask Space AI</Link></div>
   <dl className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-10 max-w-2xl">{stats.map(([n,l])=><div key={l} className="rounded-xl bg-white/5 border border-white/10 px-3 py-3 text-center"><dd className="font-display text-2xl font-bold text-[#42c6d8]">{n}</dd><dt className="text-[11px] uppercase tracking-wider text-[#a7b3cc]">{l}</dt></div>)}</dl></div>
   <div className="relative h-[420px] hidden md:block" aria-hidden>
    <div className="orbit-ring spin-slow" style={{inset:30}}/><div className="orbit-ring" style={{inset:95}}/><div className="orbit-ring spin-slow" style={{inset:160}}/>
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><PlanetOrb color="#5265d8" size={170}/></div>
    <div className="absolute" style={{left:"6%",top:"12%"}}><PlanetOrb color="#e06c4f" size={54}/></div>
    <div className="absolute" style={{right:"4%",top:"20%"}}><PlanetOrb color="#e6cf9e" size={72}/></div>
    <div className="absolute" style={{right:"16%",bottom:"6%"}}><PlanetOrb color="#38c9d9" size={44}/></div>
    <span className="absolute left-[16%] bottom-[14%] text-[#fbbf24] text-xl">✦</span><span className="absolute right-[30%] top-[4%] text-white">✦</span>
   </div>
  </div></section>
 {/* 2 AI */}
 <section className={`${wrap} py-16`}><SectionHead kicker="02 · AI Space Discovery" title="Ask the universe a question" sub="Evidence-based answers retrieved from our verified library, with sources, context and uncertainty. Honest retrieval until an AI provider key is connected." href="/ai-discovery/"/><AIDiscovery/></section>
 {/* 3 Explore universe */}
 <section className="py-16 stars" style={{background:"linear-gradient(180deg,#0d1633,#080d1a)"}}><div className={wrap}><SectionHead kicker="03 · Explore the Universe" title="Every scale, one publication" href="/universe/"/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{hubDefs.slice(0,8).map(h=><Card key={h.slug} href={`/${h.slug}/`} title={h.name} desc={h.intro} meta={h.tagline} color={h.color}/>)}</div></div></section>
 {/* 4 Solar preview */}
 <section className={`${wrap} py-16`}><SectionHead kicker="04 · Solar System" title="Orbit with the planets" sub="Interactive preview: select a planet, control orbit speed, zoom. Illustration not to scale, labelled as such." href="/interactive-explorer/"/><SolarExplorer compact/></section>
 {/* 5 Planets */}
 <section className={`${wrap} py-16`}><SectionHead kicker="05 · Explore Planets" title="Eight worlds, five dwarf planets" href="/planets/"/>
 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{planets.slice(0,8).map(p=><Link key={p.slug} href={`/planets/${p.slug}/`} className="card p-5 text-center"><div className="flex justify-center"><PlanetOrb color={p.color} size={76}/></div><h3 className="font-bold text-lg mt-3">{p.name}</h3><p className="mono text-xs text-[#42c6d8] mt-1">{p.facts[2][1]}</p><p className="text-xs text-[#a7b3cc] mt-2 line-clamp-2">{p.summary}</p></Link>)}</div></section>
 {/* 6 Galaxies */}
 <section className="py-16" style={{background:"radial-gradient(ellipse at 80% 0%,#4a194255,transparent),#0a1122"}}><div className={wrap}><SectionHead kicker="06 · Galaxies" title="Cities of a hundred billion stars" href="/galaxies/"/>
 <div className="grid md:grid-cols-3 gap-4">{[["Milky Way","Our barred spiral, 100,000 light-years across, Sagittarius A* at its heart.","/galaxies/milky-way/"],["Andromeda","2.5 million light-years away, approaching, visible to the naked eye.","/galaxies/andromeda/"],["Galaxy Clusters","Hundreds of galaxies, hot X-ray gas and dark matter.","/galaxies/galaxy-clusters/"]].map(([t,d,h])=><Card key={h} href={h} title={t} desc={d} color="#ff7ab6"/>)}</div></div></section>
 {/* 7 Stars & black holes */}
 <section className={`${wrap} py-16 grid lg:grid-cols-2 gap-10`}>
  <div><SectionHead kicker="07 · Stars" title="Born, burn, die" href="/stars/"/><div className="grid sm:grid-cols-2 gap-4">{[["Red Dwarfs","/stars/red-dwarfs/"],["Supergiants","/stars/supergiants/"],["Neutron Stars","/stars/neutron-stars/"],["Pulsars","/stars/pulsars/"]].map(([t,h])=><Card key={h} href={h} title={t} desc="Stellar lives, measurements and evidence." color="#fbbf24"/>)}</div></div>
  <div><SectionHead kicker="07 · Black Holes" title="Gravity's final word" href="/black-holes/"/><div className="grid sm:grid-cols-2 gap-4">{[["Supermassive","/black-holes/supermassive/"],["Event Horizon","/black-holes/event-horizon/"],["Accretion Disks","/black-holes/accretion-disks/"],["Gravitational Waves","/black-holes/gravitational-waves/"]].map(([t,h])=><Card key={h} href={h} title={t} desc="Imaged, detected and still mysterious." color="#a78bfa"/>)}</div></div></section>
 {/* 8 Exoplanets */}
 <section className="py-16 stars" style={{background:"linear-gradient(120deg,#06281f,#080d1a)"}}><div className={`${wrap} grid lg:grid-cols-[1fr_auto] gap-8 items-center`}>
  <div><p className="mono text-xs uppercase tracking-[.25em] text-[#34d399]">08 · Exoplanets</p><h2 className="text-4xl font-bold mt-2">5,500+ worlds beyond our Sun</h2><p className="text-[#c9d4ec] mt-3 max-w-2xl">Super-Earths, hot Jupiters and habitable-zone rocky planets, found by transits and stellar wobbles. Counts rise as NASA's Exoplanet Archive validates new worlds.</p>
  <div className="flex gap-3 mt-6"><Link className="btn btn-primary" href="/exoplanets/">Explore exoplanets</Link><Link className="btn btn-ghost" href="/exoplanets/earth-like/">Earth-like worlds</Link></div></div>
  <div className="flex gap-4" aria-hidden><PlanetOrb color="#34d399" size={96}/><PlanetOrb color="#fbbf24" size={60}/><PlanetOrb color="#38c9d9" size={72}/></div></div></section>
 {/* 9 Missions */}
 <section className={`${wrap} py-16`}><SectionHead kicker="09 · Space Missions" title="Real missions, real dates, honest status" href="/space-missions/"/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{missions.slice(0,6).map(m=><Card key={m.slug} href={`/space-missions/${m.slug}/`} title={m.name} desc={m.summary} meta={`${m.agency} · ${m.status}`} color="#34d399"/>)}</div></section>
 {/* 10 Agencies */}
 <section className={`${wrap} py-16`}><SectionHead kicker="10 · Space Agencies" title="Who explores, and how" sub="Government agencies and commercial companies, profiled without implying their roles are identical. Space is independent and unaffiliated." href="/space-agencies/"/>
 <div className="flex flex-wrap gap-3">{agencies.map(a=><Link key={a.slug} href={`/space-agencies/${a.slug}/`} className="card px-6 py-5 text-center"><span className="font-display text-2xl font-bold">{a.name}</span><span className="block text-xs text-[#a7b3cc] mt-1">{a.country}</span></Link>)}</div></section>
 {/* 11 Technology */}
 <section className="py-16" style={{background:"#0a1122"}}><div className={wrap}><SectionHead kicker="11 · Space Technology" title="The engineering of exploration" href="/space-technology/"/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[["Rockets","Saturn V to Starship, reusability and the rocket equation.","/rockets/"],["Spacecraft","Probes, rovers and capsules across the system.","/spacecraft/"],["Satellites","Navigation, weather, communications, debris.","/satellites/"],["Space Stations","ISS, Tiangong and commercial successors.","/space-stations/"]].map(([t,d,h])=><Card key={h} href={h} title={t} desc={d} color="#60a5fa"/>)}</div></div></section>
 {/* 12 Discoveries */}
 <section className={`${wrap} py-16`}><SectionHead kicker="12 · Space Discoveries" title="Breakthroughs, dated and sourced" href="/space-discoveries/"/>
 <div className="grid md:grid-cols-2 gap-4">{discoveries.slice(0,4).map(d=><article key={d.title} className="card p-5"><p className="mono text-xs text-[#fbbf24]">{d.date} · {d.source}</p><h3 className="font-bold text-lg mt-1">{d.title}</h3><p className="text-sm text-[#a7b3cc] mt-1">{d.why}</p></article>)}</div></section>
 {/* 13 Images / APOD */}
 <section className={`${wrap} py-16`}><SectionHead kicker="13 · Astronomy Images" title="Today's picture, from NASA" sub="Real APOD integration with credit and date. If the rate-limited demo key fails, we say so instead of faking it." href="/space-data/"/><Apod/></section>
 {/* 14 Interactive universe */}
 <section className={`${wrap} py-16`}><SectionHead kicker="14 · Interactive Universe" title="Zoom from Earth to everything" href="/interactive-explorer/"/><UniverseExplorer/></section>
 {/* 15 Timeline */}
 <section className="py-16 stars" style={{background:"#0a1122"}}><div className={wrap}><SectionHead kicker="15 · Space Timeline" title="1957 to today" href="/space-timeline/"/>
 <ol className="flex gap-4 overflow-x-auto pb-4">{timeline.map(t=><li key={t.year+t.title} className="card p-5 min-w-[240px]"><p className="font-display text-3xl font-bold text-[#42c6d8]">{t.year}</p><h3 className="font-semibold mt-1">{t.title}</h3><p className="text-sm text-[#a7b3cc] mt-1">{t.desc}</p></li>)}</ol></div></section>
 {/* 16 Space data + tools */}
 <section className={`${wrap} py-16`}><SectionHead kicker="16 · Space Data" title="Calculators with real physics" sub="Plus data modules with source, status and limitations on the Space Data hub." href="/space-data/"/><Tools/></section>
 {/* 17 Search for life */}
 <section className="py-16" style={{background:"radial-gradient(ellipse at 20% 0%,#14532d66,transparent),#080d1a"}}><div className={wrap}><SectionHead kicker="17 · Search for Life" title="Are we alone? Honestly: unknown" sub="Ocean moons, Mars samples, biosignatures and extremophiles, with evidence separated from hope." href="/astrobiology/"/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[["Europa","/moons/europa/"],["Enceladus","/moons/enceladus/"],["Biosignatures","/astrobiology/biosignatures/"],["Life Beyond Earth","/astrobiology/life-beyond-earth/"]].map(([t,h])=><Card key={h} href={h} title={t} desc="Evidence, targets and next missions." color="#4ade80"/>)}</div></div></section>
 {/* 18 News / articles */}
 <section className={`${wrap} py-16`}><SectionHead kicker="18 · Space News & Articles" title="From the editorial library" sub="Dated discoveries and explainers. No invented breaking news; live news feed activates only with a real provider." href="/space-news/"/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{articles.slice(0,8).map(a=><Card key={a.slug} href={`/articles/${a.slug}/`} title={a.title} desc={a.summary} meta={a.cat} color="#38c9d9"/>)}</div></section>
 {/* 19 Learn */}
 <section className={`${wrap} py-16 grid lg:grid-cols-2 gap-10 items-start`}>
  <div><SectionHead kicker="19 · Learn Astronomy" title="Guided paths, real progress" href="/learn/"/>
  <div className="grid sm:grid-cols-2 gap-4">{learn.slice(0,6).map(l=><Card key={l.slug} href={`/learn/${l.slug}/`} title={l.title} desc={l.summary} meta={`${l.level} · ${l.duration}`} color="#34d399"/>)}</div></div>
  <div><SectionHead kicker="Knowledge Check" title="Space Quiz"/><Quiz/></div></section>
 {/* 20 Newsletter */}
 <section className="py-16 stars" style={{background:"linear-gradient(120deg,#26357a,#3b2a6e)"}}><div className={`${wrap} grid lg:grid-cols-2 gap-10 items-center`}>
  <div><p className="mono text-xs uppercase tracking-[.25em] text-[#fbbf24]">20 · Newsletter</p><h2 className="text-4xl font-bold mt-2">The universe, in your inbox. Soon, honestly.</h2><p className="text-[#dbe4f5] mt-3">No newsletter provider is connected yet, so we collect nothing and fake nothing. When it activates, expect one thoughtful briefing: discoveries, missions and sky events.</p></div>
  <HonestForm kind="newsletter"/></div></section>
 </>}
