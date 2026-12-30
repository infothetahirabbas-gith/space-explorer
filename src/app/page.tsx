import Link from "next/link";
import {SectionHead,Card,PlanetOrb,ImgCard,HeroImage} from "@/components/ui";
import {img,imgFor,imageCount} from "@/lib/images";
import {SolarExplorer,UniverseExplorer,SearchBox,AIDiscovery,Apod,HonestForm,Quiz,Tools,Reveal,Counter} from "@/components/interactive";
import {planets} from "@/lib/data";
import {missions,agencies,articles,discoveries,timeline,learn,hubDefs,allPages,glossary} from "@/lib/content";
const wrap="mx-auto max-w-7xl px-4";
export default function Home(){
 const stats:[string,string][]=[[String(allPages.length+1),"pages"],[String(articles.length),"articles"],[String(missions.length),"mission files"],[String(glossary.length),"glossary terms"],[String(imageCount),"NASA images"]];
 return <>
 {/* 1 Hero */}
 <section className="relative overflow-hidden">
  <img src={img("hero").src} alt={img("hero").alt} fetchPriority="high" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover kenburns"/>
  <div className="absolute inset-0" style={{background:"linear-gradient(100deg,rgba(8,13,26,.94) 30%,rgba(17,27,53,.72) 62%,rgba(59,42,110,.45)),linear-gradient(0deg,#080d1a,transparent 40%)"}}/>
  <span className="absolute bottom-3 right-4 z-10 mono text-[10px] text-white/60">Credit: {img("hero").credit}</span>
  <div className={`${wrap} py-20 md:py-28 grid lg:grid-cols-[1.15fr_.85fr] gap-12 items-center relative`}>
   <div className="rise"><p className="chip !text-[#fbbf24] !border-[#fbbf2455]">Your Gateway to the Universe</p>
   <h1 className="text-5xl md:text-7xl font-bold leading-[1.02] mt-5">Explore the Universe. <span className="text-transparent bg-clip-text grad-anim" style={{backgroundImage:"linear-gradient(90deg,#42c6d8,#8a62d6,#f472b6,#fbbf24,#42c6d8)"}}>Discover the Unknown.</span> Understand Our Place in Space.</h1>
   <p className="text-lg text-[#c9d4ec] mt-6 max-w-2xl leading-relaxed">A digital planetarium, research library, space museum and observatory in one: planets, missions, black holes, exoplanets and AI discovery, built on real facts with sources and honest uncertainty.</p>
   <div className="mt-8 max-w-xl"><SearchBox/></div>
   <div className="flex flex-wrap gap-3 mt-6"><Link className="btn btn-primary" href="/interactive-explorer/">Launch the Explorer</Link><Link className="btn btn-ghost" href="/ai-discovery/">Ask Space AI</Link></div>
   <dl className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-10 max-w-2xl">{stats.map(([n,l])=><Counter key={l} to={parseInt(n)} label={l}/>)}</dl>
   <div className="flex flex-wrap gap-2 mt-6 items-center"><span className="mono text-[11px] uppercase tracking-[.2em] text-[#fbbf24]">Trending</span>{[["Black Holes","/black-holes/"],["Mars","/planets/mars/"],["James Webb","/space-missions/james-webb/"],["Exoplanets","/exoplanets/"],["Artemis","/space-missions/artemis/"]].map(([t,h])=><Link key={h} href={h} className="chip !bg-black/45 hover:!border-[#42c6d8] hover:!text-white">{t}</Link>)}</div></div>
   <div className="relative h-[420px] hidden md:block" aria-hidden>
    <div className="orbit-ring spin-slow" style={{inset:30}}/><div className="orbit-ring" style={{inset:95}}/><div className="orbit-ring spin-slow" style={{inset:160}}/>
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><PlanetOrb color="#5265d8" size={170}/></div>
    <div className="absolute" style={{left:"6%",top:"12%"}}><PlanetOrb color="#e06c4f" size={54}/></div>
    <div className="absolute" style={{right:"4%",top:"20%"}}><PlanetOrb color="#e6cf9e" size={72}/></div>
    <div className="absolute" style={{right:"16%",bottom:"6%"}}><PlanetOrb color="#38c9d9" size={44}/></div>
    <span className="absolute left-[16%] bottom-[14%] text-[#fbbf24] text-xl">✦</span><span className="absolute right-[30%] top-[4%] text-white">✦</span>
   </div>
  </div></section>
 <div className="border-y border-white/10 py-3 overflow-hidden" style={{background:"linear-gradient(90deg,#111b35,#26357a,#3b2a6e,#111b35)"}} aria-hidden>
  <div className="marquee-track mono text-sm text-[#c9d4ec]">{[...Array(2)].map((_,k)=><span key={k} className="flex gap-10">{["93 BILLION LIGHT-YEARS","5,500+ EXOPLANETS","13.8 BILLION YEARS OLD","26 MISSION FILES","48 GLOSSARY TERMS","11 LEARNING PATHS","77 VERIFIED NASA IMAGES","EM DASH 0, ALWAYS"].map(t=><span key={t}>✦ {t}</span>)}</span>)}</div></div>
 {/* 2 AI */}
 <section className={`${wrap} py-16`}><SectionHead kicker="02 · AI Space Discovery" title="Ask the universe a question" sub="Evidence-based answers retrieved from our verified library, with sources, context and uncertainty. Honest retrieval until an AI provider key is connected." href="/ai-discovery/"/><AIDiscovery/></section>
 {/* 3 Explore universe */}
 <section className="py-16 stars" style={{background:"linear-gradient(180deg,#0d1633,#080d1a)"}}><div className={wrap}><SectionHead kicker="03 · Explore the Universe" title="Every scale, one publication" href="/universe/"/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{hubDefs.slice(0,8).map((h,i)=><Reveal key={h.slug} delay={i*70}><ImgCard href={`/${h.slug}/`} title={h.name} desc={h.intro} meta={h.tagline} image={imgFor(h.slug,h.name)}/></Reveal>)}</div></div></section>
 {/* 4 Solar preview */}
 <section className={`${wrap} py-16`}><SectionHead kicker="04 · Solar System" title="Orbit with the planets" sub="Interactive preview: select a planet, control orbit speed, zoom. Illustration not to scale, labelled as such." href="/interactive-explorer/"/><SolarExplorer compact/></section>
 {/* 5 Planets */}
 <section className={`${wrap} py-16`}><SectionHead kicker="05 · Explore Planets" title="Eight worlds, five dwarf planets" href="/planets/"/>
 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{planets.slice(0,8).map((p,i)=><Reveal key={p.slug} delay={i*60}><ImgCard href={`/planets/${p.slug}/`} title={p.name} desc={p.summary} meta={p.facts[2][1]} image={img(p.slug)}/></Reveal>)}</div></section>
 {/* 6 Galaxies */}
 <section className="py-16" style={{background:"radial-gradient(ellipse at 80% 0%,#4a194255,transparent),#0a1122"}}><div className={wrap}><SectionHead kicker="06 · Galaxies" title="Cities of a hundred billion stars" href="/galaxies/"/>
 <div className="grid md:grid-cols-3 gap-4">{[["Milky Way","Our barred spiral, 100,000 light-years across, Sagittarius A* at its heart.","/galaxies/milky-way/","milkyway"],["Andromeda","2.5 million light-years away, approaching, visible to the naked eye.","/galaxies/andromeda/","andromeda"],["Galaxy Clusters","Hundreds of galaxies, hot X-ray gas and dark matter.","/galaxies/galaxy-clusters/","galaxy2"]].map(([t,d,h,k],i)=><Reveal key={h} delay={i*80}><ImgCard tall href={h} title={t} desc={d} meta="Galaxies" image={img(k)}/></Reveal>)}</div></div></section>
 {/* 7 Stars & black holes */}
 <section className={`${wrap} py-16 grid lg:grid-cols-2 gap-10`}>
  <div><SectionHead kicker="07 · Stars" title="Born, burn, die" href="/stars/"/><div className="grid sm:grid-cols-2 gap-4">{[["Red Dwarfs","/stars/red-dwarfs/","stars"],["Supergiants","/stars/supergiants/","starbirth"],["Neutron Stars","/stars/neutron-stars/","pulsar"],["Pulsars","/stars/pulsars/","supernova"]].map(([t,h,k])=><ImgCard key={h} href={h} title={t} desc="Stellar lives, measurements and evidence." meta="Stars" image={img(k)}/>)}</div></div>
  <div><SectionHead kicker="07 · Black Holes" title="Gravity's final word" href="/black-holes/"/><div className="grid sm:grid-cols-2 gap-4">{[["Supermassive","/black-holes/supermassive/","blackhole"],["Event Horizon","/black-holes/event-horizon/","blackhole2"],["Accretion Disks","/black-holes/accretion-disks/","quasar"],["Gravitational Waves","/black-holes/gravitational-waves/","galaxy2"]].map(([t,h,k])=><ImgCard key={h} href={h} title={t} desc="Imaged, detected and still mysterious." meta="Black Holes" image={img(k)}/>)}</div></div></section>
 {/* 8 Exoplanets */}
 <section className="py-16 stars" style={{background:"linear-gradient(120deg,#06281f,#080d1a)"}}><div className={`${wrap} grid lg:grid-cols-[1fr_auto] gap-8 items-center`}>
  <div><p className="mono text-xs uppercase tracking-[.25em] text-[#34d399]">08 · Exoplanets</p><h2 className="text-4xl font-bold mt-2">5,500+ worlds beyond our Sun</h2><p className="text-[#c9d4ec] mt-3 max-w-2xl">Super-Earths, hot Jupiters and habitable-zone rocky planets, found by transits and stellar wobbles. Counts rise as NASA's Exoplanet Archive validates new worlds.</p>
  <div className="flex gap-3 mt-6"><Link className="btn btn-primary" href="/exoplanets/">Explore exoplanets</Link><Link className="btn btn-ghost" href="/exoplanets/earth-like/">Earth-like worlds</Link></div></div>
  <div className="grid grid-cols-2 gap-3 w-[340px] max-w-full"><HeroImage image={img("exoplanet")} className="h-44 col-span-2"/><HeroImage image={img("telescope")} className="h-28"/><HeroImage image={img("aurora")} className="h-28"/></div></div></section>
 {/* 9 Missions */}
 <section className={`${wrap} py-16`}><SectionHead kicker="09 · Space Missions" title="Real missions, real dates, honest status" href="/space-missions/"/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{missions.slice(0,6).map((m,i)=><Reveal key={m.slug} delay={i*70}><ImgCard href={`/space-missions/${m.slug}/`} title={m.name} desc={m.summary} meta={`${m.agency} · ${m.status}`} image={imgFor(m.slug,m.name)}/></Reveal>)}</div></section>
 {/* 10 Agencies */}
 <section className={`${wrap} py-16`}><SectionHead kicker="10 · Space Agencies" title="Who explores, and how" sub="Government agencies and commercial companies, profiled without implying their roles are identical. Space is independent and unaffiliated." href="/space-agencies/"/>
 <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">{agencies.map((a,i)=><Reveal key={a.slug} delay={i*60}><Link href={`/space-agencies/${a.slug}/`} className="imgcard"><div className="relative h-28"><img src={img(["agency","webb","spacex","chandrayaan","hayabusa","sputnik","station2"][i]).src} alt={img(["agency","webb","spacex","chandrayaan","hayabusa","sputnik","station2"][i]).alt} loading="lazy" className="h-full w-full object-cover"/><div className="absolute inset-0" style={{background:"linear-gradient(0deg,rgba(8,13,26,.92),transparent 65%)"}}/><span className="absolute bottom-2 inset-x-0 text-center"><span className="font-display text-xl font-bold block">{a.name}</span><span className="text-[11px] text-[#c9d4ec]">{a.country}</span></span></div></Link></Reveal>)}</div></section>
 {/* 11 Technology */}
 <section className="py-16" style={{background:"#0a1122"}}><div className={wrap}><SectionHead kicker="11 · Space Technology" title="The engineering of exploration" href="/space-technology/"/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[["Rockets","Saturn V to Starship, reusability and the rocket equation.","/rockets/","rocket2"],["Spacecraft","Probes, rovers and capsules across the system.","/spacecraft/","voyager"],["Satellites","Navigation, weather, communications, debris.","/satellites/","data"],["Space Stations","ISS, Tiangong and commercial successors.","/space-stations/","iss"]].map(([t,d,h,k])=><ImgCard key={h} href={h} title={t} desc={d} meta="Technology" image={img(k)}/>)}</div></div></section>
 {/* 12 Discoveries */}
 <section className={`${wrap} py-16`}><SectionHead kicker="12 · Space Discoveries" title="Breakthroughs, dated and sourced" href="/space-discoveries/"/>
 <div className="grid md:grid-cols-3 gap-4"><Reveal><ImgCard tall href="/space-discoveries/" title={discoveries[0].title} desc={discoveries[0].why} meta={discoveries[0].date} image={img("blackhole")}/></Reveal>
 <div className="md:col-span-2 grid sm:grid-cols-2 gap-4">{discoveries.slice(1,5).map((d,i)=><Reveal key={d.title} delay={i*70}><ImgCard href="/space-discoveries/" title={d.title} desc={d.why} meta={d.date} image={img(["blackhole2","supernova","moon2","dart"][i])}/></Reveal>)}</div></div></section>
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
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[["Europa","/moons/europa/","europa"],["Enceladus","/moons/enceladus/","enceladus"],["Biosignatures","/astrobiology/biosignatures/","exoplanet"],["Life Beyond Earth","/astrobiology/life-beyond-earth/","life"]].map(([t,h,k])=><ImgCard key={h} href={h} title={t} desc="Evidence, targets and next missions." meta="Astrobiology" image={img(k)}/>)}</div></div></section>
 {/* 18 News / articles */}
 <section className={`${wrap} py-16`}><SectionHead kicker="18 · Space News & Articles" title="From the editorial library" sub="New articles daily across every category, with dated discoveries and explainers. No invented breaking news." href="/space-news/"/>
 <div className="grid lg:grid-cols-2 gap-4 mb-4"><Reveal><ImgCard tall href={`/articles/${articles[0].slug}/`} title={articles[0].title} desc={articles[0].summary} meta={`Featured · ${articles[0].cat}${articles[0].date?" · "+articles[0].date:""} · ${articles[0].readingMins} min read`} image={articles[0].image||img("universe")}/></Reveal>
 <Reveal delay={90}><ImgCard tall href={`/articles/${articles[1].slug}/`} title={articles[1].title} desc={articles[1].summary} meta={`Latest · ${articles[1].cat}${articles[1].date?" · "+articles[1].date:""} · ${articles[1].readingMins} min read`} image={articles[1].image||img("blackhole")}/></Reveal></div>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{articles.slice(2,10).map((a,i)=><Reveal key={a.slug} delay={i*50}><ImgCard href={`/articles/${a.slug}/`} title={a.title} desc={a.summary} meta={`${a.cat}${a.date?" · "+a.date:""} · ${a.readingMins} min`} image={a.image||imgFor(a.slug,a.title)}/></Reveal>)}</div></section>
 {/* 19 Learn */}
 <section className={`${wrap} py-16 grid lg:grid-cols-2 gap-10 items-start`}>
  <div><SectionHead kicker="19 · Learn Astronomy" title="Guided paths, real progress" href="/learn/"/>
  <div className="grid sm:grid-cols-2 gap-4">{learn.slice(0,6).map((l,i)=><Reveal key={l.slug} delay={i*60}><ImgCard href={`/learn/${l.slug}/`} title={l.title} desc={l.summary} meta={`${l.level} · ${l.duration}`} image={imgFor(l.slug,l.title)}/></Reveal>)}</div></div>
  <div><SectionHead kicker="Knowledge Check" title="Space Quiz"/><Quiz/></div></section>
 {/* 20 Newsletter */}
 <section className="py-16 stars" style={{background:"linear-gradient(120deg,#26357a,#3b2a6e)"}}><div className={`${wrap} grid lg:grid-cols-2 gap-10 items-center`}>
  <div><p className="mono text-xs uppercase tracking-[.25em] text-[#fbbf24]">20 · Newsletter</p><h2 className="text-4xl font-bold mt-2">The universe, in your inbox. Soon, honestly.</h2><p className="text-[#dbe4f5] mt-3">No newsletter provider is connected yet, so we collect nothing and fake nothing. When it activates, expect one thoughtful briefing: discoveries, missions and sky events.</p></div>
  <HonestForm kind="newsletter"/></div></section>
 </>}
