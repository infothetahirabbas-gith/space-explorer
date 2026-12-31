import type {Metadata} from "next";import Link from "next/link";import {notFound} from "next/navigation";
import {allPages,pageByPath,childrenOf,missions,discoveries,timeline,articles,glossary,learn,agencies} from "@/lib/content";
import {site,abs} from "@/lib/site";import {Breadcrumbs,Card,JsonLd,PlanetOrb,SectionHead,ImgCard,HeroImage} from "@/components/ui";
import {imgFor} from "@/lib/images";
import {SolarExplorer,UniverseExplorer,Compare,SearchBox,AIDiscovery,Quiz,MissionFilter,Tools,Apod,Bookmark,SavedList,HonestForm,Reveal} from "@/components/interactive";
export function generateStaticParams(){return allPages.map(p=>({slug:p.path.split("/")}))}
const metaDesc=(page:{title:string;cat:string;summary:string})=>{
 let d=page.summary.trim();
 if(d.length<110) d=`${d.replace(/\.*$/,"")}. Explore ${page.title} on Space: key facts, evidence, uncertainty and related ${page.cat.toLowerCase()} guides, missions and glossary terms.`;
 if(d.length>160){const cut=d.slice(0,160);const dot=cut.lastIndexOf(". ");d=dot>90?cut.slice(0,dot+1):cut.slice(0,cut.lastIndexOf(" "));}
 return d;};
export async function generateMetadata({params}:{params:Promise<{slug:string[]}>}):Promise<Metadata>{
 const {slug}=await params;const page=pageByPath(slug.join("/"));if(!page)return{};
 const ogImg=page.article?{url:page.article.image.src,alt:page.article.image.alt}:{url:"/og-image.png",width:1200,height:630,alt:page.title};
 const desc=metaDesc(page);
 const utility=["account","search","quiz","saved"].includes(page.path);
 const seoTitle=page.type==="article"||page.title.length>=38?page.title:page.type==="glossary"?`${page.title.replace(" (Glossary)","")}: Definition, Examples and Context`:page.type==="hub"?`${page.title}: Key Facts, Evidence and Related Guides`:`${page.title}: Facts, Evidence and Exploration`;
 return{title:seoTitle,description:desc,alternates:{canonical:"/"+page.path+"/"},
 openGraph:{type:page.type==="article"?"article":"website",title:`${seoTitle} | ${site.name}`,description:desc,url:"/"+page.path+"/",images:[ogImg],...(page.article?{publishedTime:page.article.date,section:page.article.cat}:{})},
 twitter:{card:"summary_large_image",title:page.title,description:desc,images:[ogImg.url]},
 robots:page.path==="admin"||page.path==="account"||page.path==="saved"?{index:false,follow:false}:utility?{index:false,follow:true}:{index:true,follow:true}}}
const adminModules=["Dashboard","Articles","Planets","Moons","Galaxies","Stars","Black Holes","Exoplanets","Missions","Agencies","Astronauts","Spacecraft","Discoveries","Research Papers","Scientific Sources","Space News","Space Data","Images & Videos","Categories & Tags","Authors & Reviewers","SEO","AI Content Review","Users","Newsletter","Analytics","Settings"];
export default async function Page({params}:{params:Promise<{slug:string[]}>}){
 const {slug}=await params;const path=slug.join("/");const page=pageByPath(path);if(!page)notFound();
 const kids=childrenOf(path);const parent=path.split("/")[0];
 const related=allPages.filter(p=>p.path!==path&&p.path.startsWith(parent+"/")).slice(0,6);
 const color=page.extra&&page.extra.startsWith("#")?page.extra:"#5265d8";
 const heroImg=page.article?page.article.image:imgFor(path,page.title); const art=page.article;
 const tocSeen=new Map<string,number>();
 const hid=(t:string)=>{const base=t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"section";const n=(tocSeen.get(base)||0)+1;tocSeen.set(base,n);return n===1?base:`${base}-${n}`};
 const toc=art?art.sections.map(sec=>({id:hid(sec.heading),label:sec.heading,subs:(sec.sub||[]).map(sub=>({id:hid(sub.heading),label:sub.heading}))})):[];
 const faqId=art?hid("Frequently asked questions"):"";const sourcesId=art?hid("Sources"):"";const relatedId=art?hid("Related reading"):"";
 return <div className="mx-auto max-w-7xl px-4 py-10">
 <JsonLd data={{"@context":"https://schema.org","@graph":[
  {"@type":page.type==="article"?"Article":page.type==="glossary"?"DefinedTerm":"WebPage",name:page.title,headline:page.title,description:page.summary,url:abs("/"+path+"/"),isPartOf:{"@type":"WebSite",name:site.name,url:site.url},...(art?{datePublished:art.date,dateModified:art.date,image:art.image.src,articleSection:art.cat,author:{"@type":"Organization",name:site.name},publisher:{"@type":"Organization",name:site.name}}:{})},
  {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:site.url+"/"},{"@type":"ListItem",position:2,name:page.title,item:abs("/"+path+"/")}]},
  ...(art?[{"@type":"FAQPage",mainEntity:art.faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))}]:[{"@type":"FAQPage",mainEntity:[{"@type":"Question",name:`What is ${page.title} in one line?`,acceptedAnswer:{"@type":"Answer",text:page.summary}},{"@type":"Question",name:"Where can I verify this?",acceptedAnswer:{"@type":"Answer",text:"Primary references are agency mission and data pages (NASA, ESA, ISRO, JAXA), the NASA Exoplanet Archive, JPL Small-Body Database and peer-reviewed literature. Start from our Research Library and Resources pages."}}]}])]}}/>
 <Breadcrumbs path={path} title={page.title}/>
 <section className="relative overflow-hidden rounded-3xl mt-4 p-7 md:p-12">
  <img src={heroImg.src} alt={heroImg.alt} fetchPriority="high" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover kenburns"/>
  <div className="absolute inset-0" style={{background:`linear-gradient(100deg,rgba(8,13,26,.95) 34%,rgba(17,27,53,.78) 68%,${color}44)`}}/>
  <span className="absolute bottom-2.5 right-4 mono text-[10px] text-white/60">{heroImg.caption?heroImg.caption+" · ":""}Credit: {heroImg.credit}{heroImg.date?" · "+heroImg.date:""}</span>
  <div className="relative">
  <div className="flex flex-wrap items-start justify-between gap-6">
   <div className="max-w-3xl"><p className="chip !text-[#fbbf24]">{page.cat}</p>
   <h1 className="text-4xl md:text-6xl font-bold mt-4 leading-tight">{page.title}</h1>
   <p className="text-lg text-[#c9d4ec] mt-4 leading-relaxed">{page.summary}</p>
   {art&&<p className="mono text-xs text-[#42c6d8] mt-3">Published {art.date} · {page.readingMins} min read · Space research desk</p>}
   <div className="flex flex-wrap gap-3 mt-6"><Bookmark path={"/"+path+"/"} title={page.title}/><Link className="btn btn-ghost text-sm" href="/ai-discovery/">Ask Space AI</Link><Link className="btn btn-ghost text-sm" href="/search/">Search</Link></div></div>
   {(page.type==="planet"||page.type==="hub")&&<div className="hidden md:block"><PlanetOrb color={color} size={150} label={page.title}/></div>}
  </div>
  <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-9">{page.facts.map(([k,v])=><div key={k} className="rounded-xl bg-black/30 border border-white/10 px-3 py-3"><dt className="mono text-[10px] uppercase tracking-wider text-[#42c6d8]">{k}</dt><dd className="font-semibold text-sm mt-0.5">{v}</dd></div>)}</dl></div>
 </section>

 {path==="space-missions"&&<section className="py-12"><SectionHead kicker="Mission Database" title="Filter by agency and status"/><MissionFilter/></section>}
 {path.startsWith("space-missions/")&&page.type==="agency-missions"&&<section className="py-12"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{missions.filter(m=>m.agency.toLowerCase().includes(page.title.split(" ")[0].toLowerCase())).map(m=><Card key={m.slug} href={`/space-missions/${m.slug}/`} title={m.name} desc={m.summary} meta={`${m.launch} · ${m.status}`}/>)}</div></section>}
 {path==="ai-discovery"&&<section className="py-12"><SectionHead kicker="AI Discovery Engine" title="Ask, explain, compare, explore" sub="Modes: Ask Space AI, Explain Space, Compare Worlds, Mission Explorer, Cosmic Timeline, Exoplanet Explorer, Research Assistant. Retrieval-honest with citations until a provider key exists."/><AIDiscovery/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">{[["Compare Worlds","/compare/"],["Mission Explorer","/space-missions/"],["Cosmic Timeline","/space-timeline/"],["Exoplanet Explorer","/exoplanets/"],["Research Library","/research-library/"],["Interactive Explorer","/interactive-explorer/"],["Glossary","/glossary/"],["Search","/search/"]].map(([t,h])=><Card key={h} href={h} title={t} desc="Part of the AI Discovery engine." color="#8a62d6"/>)}</div></section>}
 {path==="interactive-explorer"&&<section className="py-12 space-y-12"><div><SectionHead kicker="Solar System Explorer" title="Orbit, select, compare" sub="Canvas explorer with labels, zoom, speed control and info panels. Not to scale, disclosed. Works without WebGL as the lightweight fallback by design."/><SolarExplorer/></div>
 <div><SectionHead kicker="Universe Explorer" title="Scale of everything"/><UniverseExplorer/></div><div><SectionHead kicker="Calculators" title="Space tools"/><Tools/></div></section>}
 {path==="compare"&&<section className="py-12"><SectionHead kicker="Comparison Engine" title="Planets and dwarf planets, side by side"/><Compare/></section>}
 {path==="search"&&<section className="py-12"><SearchBox big/></section>}
 {path==="quiz"&&<section className="py-12 max-w-3xl"><Quiz/></section>}
 {path==="saved"&&<section className="py-12"><SavedList/></section>}
 {path==="contact"&&<section className="py-12"><HonestForm kind="contact"/></section>}
 {path==="space-data"&&<section className="py-12 space-y-6"><Apod/>
 <div className="grid md:grid-cols-3 gap-4">{[
 ["Near-Earth Objects","Not connected","Requires NASA NeoWs with registered key. No fake close-approach numbers, no alarmist framing. Planned module shows source, units, date and limitations when live."],
 ["Space Weather","Not connected","Requires NOAA SWPC or NASA DONKI feed integration. Solar activity will show source, retrieval time and status, never stale as live."],
 ["Satellite Tracking","Not connected","Requires a TLE catalogue provider and licensing check. Until then, see Satellites hub for concepts and debris context."]].map(([t,s,d])=><article key={t} className="card p-5"><div className="flex justify-between gap-2"><h3 className="font-bold">{t}</h3><span className="chip !text-[#fbbf24]">{s}</span></div><p className="text-sm text-[#a7b3cc] mt-2">{d}</p></article>)}</div>
 <Tools/></section>}
 {path==="space-discoveries"&&<section className="py-12 grid md:grid-cols-2 gap-4">{discoveries.map(d=><article key={d.title} className="card p-5"><p className="mono text-xs text-[#fbbf24]">{d.date} · {d.source}</p><h3 className="font-bold text-lg mt-1">{d.title}</h3><p className="text-sm text-[#a7b3cc] mt-1">{d.why}</p></article>)}</section>}
 {path==="space-news"&&<section className="py-12"><div className="card p-6"><h2 className="text-2xl font-bold">Newsroom standard</h2><p className="text-[#a7b3cc] mt-2 leading-relaxed">No live news provider is connected, so Space does not invent breaking news or present undated items as current. Dated discoveries live on the Discoveries page; explainers live in Articles. When a provider is configured, each item will carry headline, date, original source, evidence, uncertainty and why it matters.</p><div className="flex gap-3 mt-5"><Link className="btn btn-primary text-sm" href="/space-discoveries/">Dated discoveries</Link><Link className="btn btn-ghost text-sm" href="/articles/">Articles</Link></div></div></section>}
 {path==="space-timeline"&&<section className="py-12"><ol className="relative border-l border-white/15 ml-3 space-y-6">{timeline.map(t=><li key={t.year+t.title} className="pl-7 relative"><span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full bg-[#42c6d8]"/><p className="mono text-[#42c6d8]">{t.year}</p><h3 className="font-bold text-lg">{t.title}</h3><p className="text-[#a7b3cc] text-sm">{t.desc}</p></li>)}</ol></section>}
 {path==="admin"&&<section className="py-12"><div className="card p-6 mb-6"><h2 className="text-2xl font-bold">Honest read-only state</h2><p className="text-[#a7b3cc] mt-2">CMS architecture, PostgreSQL schema and RBAC are documented in the repository. Writing activates only with DATABASE_URL and auth credentials. Counts below are real build counts.</p>
 <p className="mono text-sm text-[#42c6d8] mt-3">{allPages.length} pages · {articles.length} articles · {missions.length} missions · {glossary.length} glossary · {learn.length} paths · {agencies.length} agencies</p></div>
 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">{adminModules.map((m,i)=><div key={m} className="card p-4"><p className="mono text-[10px] text-[#42c6d8]">MODULE {String(i+1).padStart(2,"0")}</p><h3 className="font-semibold mt-1 text-sm">{m}</h3><p className="text-xs text-[#8b98b5] mt-1">Read-only, pending DB/auth</p></div>)}</div></section>}

 <section className="py-12 grid lg:grid-cols-[1fr_320px] gap-10 items-start">
  <article className="space-y-5 text-[17px] leading-relaxed text-[#dbe4f5]">
   {art?<>
   <p className="text-xl leading-relaxed text-white">{art.summary}</p>
   <details className="toc-dropdown">
    <summary>Table of Contents <span className="toc-arrow" aria-hidden="true">&#9662;</span></summary>
    <nav aria-label="Table of contents"><ul>
     {toc.map(item=><li key={item.id}><a href={`#${item.id}`}>{item.label}</a>
      {item.subs.length>0&&<ul>{item.subs.map(sub=><li key={sub.id}><a href={`#${sub.id}`}>{sub.label}</a></li>)}</ul>}
     </li>)}
     <li><a href={`#${faqId}`}>Frequently asked questions</a></li>
     <li><a href={`#${sourcesId}`}>Sources</a></li>
     <li><a href={`#${relatedId}`}>Related reading</a></li>
    </ul></nav>
   </details>
   {art.sections.map((sec,i)=><section key={i} className="space-y-4">
    <h2 id={toc[i].id} className="text-2xl md:text-3xl font-bold text-white pt-4">{sec.heading}</h2>
    {sec.body.map((para,j)=><p key={j}>{para}</p>)}
    {sec.bullets&&sec.bullets.length>0&&<ul className="list-disc pl-6 space-y-2">{sec.bullets.map((b,j)=><li key={j}>{b}</li>)}</ul>}
    {sec.table&&<div className="overflow-x-auto rounded-2xl border border-white/10"><table className="w-full text-sm"><thead><tr>{sec.table.head.map((h,j)=><th key={j} className="text-left px-4 py-3 bg-white/5 text-[#42c6d8]">{h}</th>)}</tr></thead><tbody>{sec.table.rows.map((r,j)=><tr key={j} className="border-t border-white/5">{r.map((c,k)=><td key={k} className="px-4 py-3 align-top">{c}</td>)}</tr>)}</tbody></table></div>}
    {(sec.sub||[]).map((sub,j)=><div key={j} className="space-y-3"><h3 id={toc[i].subs[j].id} className="text-xl font-bold text-white pt-2">{sub.heading}</h3>{sub.body.map((para,k)=><p key={k}>{para}</p>)}</div>)}
   </section>)}
   <h2 id={faqId} className="text-2xl font-bold text-white pt-4">Frequently asked questions</h2>
   {art.faqs.map((f,i)=><details key={i} className="faq card p-4"><summary className="font-semibold cursor-pointer">{f.q}</summary><p className="mt-2 text-[#a7b3cc]">{f.a}</p></details>)}
   <h2 id={sourcesId} className="text-2xl font-bold text-white pt-4">Sources</h2>
   <ul className="list-disc pl-6 space-y-2 text-[15px]">{art.sources.map((src,i)=><li key={i}><a className="text-[#42c6d8] hover:underline" href={src.url} target="_blank" rel="noopener noreferrer">{src.label}</a></li>)}</ul>
   <h2 id={relatedId} className="text-2xl font-bold text-white pt-4">Related reading</h2>
   <ul className="list-disc pl-6 space-y-2">{art.related.map((r,i)=><li key={i}><Link className="text-[#42c6d8] hover:underline" href={r.href}>{r.label}</Link></li>)}</ul>
   <p className="mono text-xs text-[#8b98b5]">Published {art.date} · Space research desk, independent publication, not affiliated with NASA or ESA · Author names are never fabricated; bylines activate with the CMS.</p>
   </>:<>
   <details className="toc-dropdown">
    <summary>Table of Contents <span className="toc-arrow" aria-hidden="true">&#9662;</span></summary>
    <nav aria-label="Table of contents"><ul>
     <li><a href="#understanding">Understanding {page.title}</a></li>
     <li><a href="#evidence-and-uncertainty">Evidence and uncertainty</a></li>
     <li><a href="#frequently-asked">Frequently asked</a></li>
    </ul></nav>
   </details>
   <h2 id="understanding" className="text-3xl font-bold text-white">Understanding {page.title}</h2>
   {page.points.map((p,i)=><p key={i}>{p}</p>)}
   <h2 id="evidence-and-uncertainty" className="text-2xl font-bold text-white pt-3">Evidence and uncertainty</h2>
   <p>Space separates measured facts, estimates and open questions. Measurements on this page carry units and, where values change with new discoveries, such as moon counts and exoplanet totals, they are dated estimates rather than permanent truths. Planned missions are labelled planned; nothing future is written as completed.</p>
   <HeroImage image={imgFor(path+" gallery",page.title)} className="h-72 my-4"/>
   <h2 id="frequently-asked" className="text-2xl font-bold text-white pt-3">Frequently asked</h2>
   <details className="faq card p-4"><summary className="font-semibold cursor-pointer">What is {page.title} in one line?</summary><p className="mt-2 text-[#a7b3cc]">{page.summary}</p></details>
   <details className="faq card p-4"><summary className="font-semibold cursor-pointer">Where can I verify this?</summary><p className="mt-2 text-[#a7b3cc]">Primary references are agency mission and data pages (NASA, ESA, ISRO, JAXA), the NASA Exoplanet Archive, JPL Small-Body Database and peer-reviewed literature. Start from our Research Library and Resources pages.</p></details>
   <p className="mono text-xs text-[#8b98b5]">Last updated at publication build · Editorial: Space research desk, independent publication · Author and reviewer names are never fabricated; bylines activate with the CMS.</p>
   </>}
  </article>
  <aside className="space-y-4">
   <div className="card p-5"><h3 className="mono text-xs uppercase tracking-[.2em] text-[#42c6d8]">Key facts</h3><dl className="mt-3 space-y-2.5 text-sm">{page.facts.map(([k,v])=><div key={k} className="flex justify-between gap-3 border-b border-white/5 pb-2"><dt className="text-[#a7b3cc]">{k}</dt><dd className="font-medium text-right">{v}</dd></div>)}</dl></div>
   <div className="card p-5"><h3 className="mono text-xs uppercase tracking-[.2em] text-[#fbbf24]">References</h3><ul className="mt-3 space-y-2 text-sm"><li><Link className="text-[#42c6d8] hover:underline" href="/research-library/">Research Library guide</Link></li><li><Link className="text-[#42c6d8] hover:underline" href="/resources/">Official resources</Link></li><li><Link className="text-[#42c6d8] hover:underline" href="/scientific-standards/">Scientific standards</Link></li><li><Link className="text-[#42c6d8] hover:underline" href="/glossary/">Glossary</Link></li></ul></div>
   <div className="card p-5 stars"><h3 className="font-bold">Next discovery</h3><p className="text-sm text-[#a7b3cc] mt-1">Ask Space AI about {page.title}, or compare worlds side by side.</p><div className="flex gap-2 mt-4"><Link className="btn btn-primary text-sm !px-4" href="/ai-discovery/">Ask AI</Link><Link className="btn btn-ghost text-sm !px-4" href="/compare/">Compare</Link></div></div>
  </aside>
 </section>

 {kids.length>0&&<section className="pb-14"><SectionHead kicker="Explore" title={`Inside ${page.title}`}/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{kids.map((k,i)=><Reveal key={k.path} delay={i*50}><ImgCard href={"/"+k.path+"/"} title={k.title} desc={k.summary} meta={k.article?`${k.cat} · ${k.article.date}`:k.cat} image={k.article?k.article.image:imgFor(k.path,k.title)}/></Reveal>)}</div></section>}
 {kids.length===0&&related.length>0&&<section className="pb-14"><SectionHead kicker="Related" title="Continue exploring"/>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{related.map((k,i)=><Reveal key={k.path} delay={i*50}><ImgCard href={"/"+k.path+"/"} title={k.title} desc={k.summary} meta={k.article?`${k.cat} · ${k.article.date}`:k.cat} image={k.article?k.article.image:imgFor(k.path,k.title)}/></Reveal>)}</div></section>}
 </div>}
