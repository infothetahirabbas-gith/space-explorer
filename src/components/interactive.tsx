"use client";
import Link from "next/link";import {useEffect,useMemo,useRef,useState} from "react";
import {planets} from "@/lib/data";import {searchIndex,missions} from "@/lib/content";
const eight=planets.slice(0,8);
export function SolarExplorer({compact=false}:{compact?:boolean}){
 const [sel,setSel]=useState(3);const [speed,setSpeed]=useState(1);const [playing,setPlaying]=useState(true);const [zoom,setZoom]=useState(1);const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const cv=ref.current;if(!cv)return;const ctx=cv.getContext("2d")!;let raf=0;let t=0;const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const draw=()=>{const W=cv.width=cv.offsetWidth*2,H=cv.height=(compact?340:460)*2;ctx.clearRect(0,0,W,H);
   for(let i=0;i<160;i++){ctx.fillStyle=`rgba(255,255,255,${.25+((i*37)%70)/100})`;ctx.fillRect((i*173)%W,(i*291)%H,2,2)}
   const cx=W/2,cy=H/2;const sg=ctx.createRadialGradient(cx,cy,4,cx,cy,90);sg.addColorStop(0,"#fff7d6");sg.addColorStop(.4,"#ffb454");sg.addColorStop(1,"rgba(255,140,40,0)");ctx.fillStyle=sg;ctx.beginPath();ctx.arc(cx,cy,90,0,7);ctx.fill();
   ctx.fillStyle="#ffd98a";ctx.beginPath();ctx.arc(cx,cy,26,0,7);ctx.fill();
   eight.forEach((p,i)=>{const r=(64+i*44)*zoom*(W/1100);ctx.strokeStyle=i===sel?"rgba(66,198,216,.8)":"rgba(167,179,204,.25)";ctx.beginPath();ctx.ellipse(cx,cy,r,r*.42,0,0,7);ctx.stroke();
    const a=t*(.9/(i+1.6))+i*1.7;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.42;const s=7+i*1.6;
    const g=ctx.createRadialGradient(x-s/3,y-s/3,1,x,y,s);g.addColorStop(0,"#ffffff");g.addColorStop(.45,p.color);g.addColorStop(1,"#0a1020");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fill();
    if(i===5){ctx.strokeStyle="#e6cf9e";ctx.beginPath();ctx.ellipse(x,y,s*1.9,s*.55,-.3,0,7);ctx.stroke()}
    ctx.fillStyle=i===sel?"#42c6d8":"#c9d4ec";ctx.font="600 21px Inter,sans-serif";ctx.textAlign="center";ctx.fillText(p.name,x,y-s-9);});
   if(playing&&!reduced)t+=.004*speed;raf=requestAnimationFrame(draw)};draw();return()=>cancelAnimationFrame(raf)},[sel,speed,playing,zoom,compact]);
 const p=eight[sel];
 return <div className="card overflow-hidden">
  <div className="relative stars" style={{background:"radial-gradient(ellipse at 50% 45%,#16234d,#080d1a 75%)"}}>
   <canvas ref={ref} className="w-full block" style={{height:compact?340:460}} role="img" aria-label="Animated solar system diagram, not to scale"/>
   <span className="chip absolute top-3 left-3 !bg-black/50">Illustration, not to scale</span>
   <div className="absolute top-3 right-3 flex gap-2">
    <button className="btn btn-ghost !px-3 !py-1.5 text-xs !bg-black/50" onClick={()=>setPlaying(!playing)}>{playing?"Pause":"Play"}</button>
    <button className="btn btn-ghost !px-3 !py-1.5 text-xs !bg-black/50" onClick={()=>setZoom(Math.min(1.5,zoom+.15))} aria-label="Zoom in">+</button>
    <button className="btn btn-ghost !px-3 !py-1.5 text-xs !bg-black/50" onClick={()=>setZoom(Math.max(.6,zoom-.15))} aria-label="Zoom out">−</button>
   </div>
   <label className="absolute bottom-3 right-3 text-xs text-[#c9d4ec] flex items-center gap-2">Orbit speed <input aria-label="Orbit speed" type="range" min={0} max={4} step={.5} value={speed} onChange={e=>setSpeed(+e.target.value)} className="!p-0"/></label>
  </div>
  <div className="flex flex-wrap gap-2 p-4 pb-0" role="tablist" aria-label="Select planet">{eight.map((x,i)=><button key={x.slug} role="tab" aria-selected={i===sel} onClick={()=>setSel(i)} className={`chip !py-1.5 ${i===sel?"!border-[#42c6d8] !text-white":""}`}><span className="h-2.5 w-2.5 rounded-full" style={{background:x.color}}/>{x.name}</button>)}</div>
  <div className="p-5 grid md:grid-cols-[1fr_auto] gap-4 items-start">
   <div><h3 className="text-2xl font-bold">{p.name}</h3><p className="text-[#a7b3cc] mt-1 text-sm leading-relaxed">{p.summary}</p>
   <dl className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">{p.facts.map(([k,v])=><div key={k} className="rounded-lg bg-white/5 px-3 py-2"><dt className="mono text-[10px] uppercase tracking-wider text-[#42c6d8]">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl></div>
   <div className="flex md:flex-col gap-2"><Link className="btn btn-primary text-sm" href={`/planets/${p.slug}/`}>Full guide</Link><Link className="btn btn-ghost text-sm" href="/compare/">Compare</Link></div>
  </div></div>}
const scales=[["Solar System","About 2 light-years to Oort Cloud edge","Sun, 8 planets, dwarf planets, belts","/solar-system/"],["Nearby Stars","Within 50 light-years","Proxima Centauri 4.24 ly, TRAPPIST-1 39 ly","/stars/"],["Milky Way","About 100,000 light-years across","100 to 400 billion stars, Sgr A* centre","/galaxies/milky-way/"],["Local Group","About 10 million light-years","Milky Way, Andromeda, Triangulum, 80+ galaxies","/galaxies/"],["Galaxy Clusters","Tens of millions of light-years","Virgo Cluster and cosmic web filaments","/galaxies/galaxy-clusters/"],["Observable Universe","93 billion light-years across","Hundreds of billions of galaxies, estimated","/universe/observable-universe/"]];
export function UniverseExplorer(){const [i,setI]=useState(2);const s=scales[i];
 return <div className="card p-5 md:p-7 stars" style={{background:"radial-gradient(ellipse at 30% 20%,#26357a55,transparent),linear-gradient(160deg,#111b35,#080d1a)"}}>
  <div className="flex flex-wrap gap-2 mb-5">{scales.map((x,j)=><button key={x[0]} onClick={()=>setI(j)} aria-pressed={j===i} className={`chip !py-1.5 ${j===i?"!border-[#fbbf24] !text-white":""}`}>{x[0]}</button>)}</div>
  <div className="relative mx-auto my-4" style={{width:280,height:280}} aria-hidden>
   {scales.map((x,j)=><div key={x[0]} className="absolute rounded-full border transition-all duration-500" style={{inset:`${(5-j)*22}px`,borderColor:j===i?"#fbbf24":"rgba(167,179,204,.3)",boxShadow:j===i?"0 0 34px #fbbf2455":"none",background:j===0?"radial-gradient(circle,#ffb454,#7c2d12)":"transparent"}}/>)}
   <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl">✦</span></div>
  <h3 className="text-2xl font-bold text-center">{s[0]}</h3><p className="mono text-center text-[#42c6d8] text-sm mt-1">{s[1]}</p><p className="text-center text-[#a7b3cc] mt-2">{s[2]}</p>
  <div className="flex justify-center gap-3 mt-5"><button className="btn btn-ghost text-sm" disabled={i===0} onClick={()=>setI(i-1)}>Zoom in</button><Link className="btn btn-primary text-sm" href={s[3]}>Explore {s[0]}</Link><button className="btn btn-ghost text-sm" disabled={i===scales.length-1} onClick={()=>setI(i+1)}>Zoom out</button></div>
  <p className="text-xs text-center text-[#8b98b5] mt-4">Conceptual illustration of scale, not a map of precise positions and not the complete universe.</p></div>}
export function Compare(){const [a,setA]=useState("earth");const [b,setB]=useState("mars");
 const A=planets.find(p=>p.slug===a)!,B=planets.find(p=>p.slug===b)!;
 const keys=[...new Set([...A.facts.map(f=>f[0]),...B.facts.map(f=>f[0])])];
 const get=(p:typeof A,k:string)=>p.facts.find(f=>f[0]===k)?.[1]||"Not comparable / not listed";
 return <div className="card p-5 md:p-7">
  <div className="grid sm:grid-cols-2 gap-4 mb-5">{[[a,setA,"First world"],[b,setB,"Second world"]].map(([v,set,label]:any)=><label key={label} className="text-sm">{label}<select aria-label={label} className="mt-1 w-full" value={v} onChange={e=>set(e.target.value)}>{planets.map(p=><option key={p.slug} value={p.slug}>{p.name} ({p.kind})</option>)}</select></label>)}</div>
  <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr><th>Measurement</th><th>{A.name}</th><th>{B.name}</th></tr></thead><tbody>
  {keys.map(k=><tr key={k}><td className="mono text-xs uppercase tracking-wider text-[#42c6d8]">{k}</td><td>{get(A,k)}</td><td>{get(B,k)}</td></tr>)}
  </tbody></table></div>
  <p className="text-xs text-[#8b98b5] mt-4">Consistent units as published. Temperature ranges and moon counts are dated estimates that change with new discoveries; missing rows mean the measurement is not comparable, explained rather than invented.</p>
  <div className="flex gap-3 mt-4"><Link className="btn btn-ghost text-sm" href={`/planets/${A.slug}/`}>{A.name} guide</Link><Link className="btn btn-ghost text-sm" href={`/planets/${B.slug}/`}>{B.name} guide</Link></div></div>}
function score(q:string,t:string,s:string,c:string){q=q.toLowerCase();let n=0;if(t.toLowerCase()===q)n+=10;if(t.toLowerCase().includes(q))n+=6;if(c.toLowerCase().includes(q))n+=3;if(s.toLowerCase().includes(q))n+=2;
 for(const w of q.split(/\s+/)){if(w.length>2&&t.toLowerCase().includes(w))n+=2}return n}
export function SearchBox({big=false}:{big?:boolean}){const [q,setQ]=useState("");const [cat,setCat]=useState("All");
 const cats=["All",...new Set(searchIndex.map(x=>x.cat))];
 const res=useMemo(()=>{if(!q.trim())return[];return searchIndex.map(x=>({...x,n:score(q,x.title,x.summary,x.cat)})).filter(x=>x.n>0&&(cat==="All"||x.cat===cat)).sort((x,y)=>y.n-x.n).slice(0,14)},[q,cat]);
 return <div>
  <div className="flex flex-col sm:flex-row gap-3"><input aria-label="Search Space" placeholder="Search Mars, black holes, Apollo, exoplanets..." value={q} onChange={e=>setQ(e.target.value)} className={`flex-1 ${big?"!py-4 !text-lg":""}`}/>
  <select aria-label="Category filter" value={cat} onChange={e=>setCat(e.target.value)}>{cats.map(c=><option key={c}>{c}</option>)}</select></div>
  {q&&<div className="mt-4 grid gap-2">{res.length===0?<p className="text-[#a7b3cc]">No matches for “{q}”. Try a planet, mission or term like “nebula”.</p>:res.map(r=><Link key={r.path} href={r.path} className="card p-4 flex justify-between gap-4"><span><span className="font-semibold">{r.title}</span><span className="block text-sm text-[#a7b3cc] line-clamp-2 mt-0.5">{r.summary}</span></span><span className="chip h-fit shrink-0">{r.cat}</span></Link>)}</div>}
 </div>}
type Msg={role:string;text:string;sources?:{title:string;path:string}[]};
const suggestions=["What is a black hole?","How big is the universe?","Could life exist on Europa?","How long to reach Mars?","Why is Pluto not a planet?","What is dark matter?"];
export function AIDiscovery(){const [msgs,setMsgs]=useState<Msg[]>([{role:"ai",text:"Ask me about planets, missions, black holes, exoplanets or the universe. I answer from Space's verified content library and cite the pages I used. Until an AI provider key is connected, this is honest retrieval, not a generative model, and I will say when the library does not cover something."}]);
 const [q,setQ]=useState("");const [busy,setBusy]=useState(false);
 const ask=(text:string)=>{if(!text.trim())return;setMsgs(m=>[...m,{role:"you",text}]);setQ("");setBusy(true);
  setTimeout(()=>{const hits=searchIndex.map(x=>({...x,n:score(text.replace(/^(what|how|why|could|is|are|do|does)\s+/i,""),x.title,x.summary,x.cat)})).filter(x=>x.n>1).sort((a,b)=>b.n-a.n).slice(0,4);
   const answer=hits.length?`Direct answer: ${hits[0].summary}\n\nContext: ${hits.slice(1).map(h=>h.title+": "+h.summary).join(" ")||"See the cited page for full explanation, measurements and uncertainty."}\n\nEvidence standard: facts above come from the cited Space pages, which trace to agency and peer-reviewed sources. Estimates are labelled on those pages; where science is unsettled, we state it.`:"I do not have verified coverage of that in the Space library yet, so I will not invent an answer. Try a planet, mission, black hole, exoplanet or cosmology question, or use search.";
   setMsgs(m=>[...m,{role:"ai",text:answer,sources:hits.map(h=>({title:h.title,path:h.path}))}]);setBusy(false)},450)};
 return <div className="card p-5 md:p-7">
  <div className="flex flex-wrap gap-2 mb-5">{suggestions.map(s=><button key={s} onClick={()=>ask(s)} className="chip !py-1.5 hover:!border-[#42c6d8]">{s}</button>)}</div>
  <div className="space-y-4 max-h-[520px] overflow-auto pr-1" aria-live="polite">{msgs.map((m,i)=><div key={i} className={`rounded-2xl p-4 ${m.role==="you"?"ml-8 bg-[#26357a]":"mr-8 bg-white/5 border border-white/10"}`}>
   <p className="mono text-[10px] uppercase tracking-[.2em] text-[#42c6d8] mb-1">{m.role==="you"?"You":"Space AI, retrieval mode"}</p>
   {m.text.split("\n\n").map((p,j)=><p key={j} className="text-sm leading-relaxed mt-1">{p}</p>)}
   {m.sources&&m.sources.length>0&&<div className="mt-3 pt-3 border-t border-white/10"><p className="mono text-[10px] uppercase tracking-wider text-[#fbbf24]">Sources</p><ul className="mt-1 space-y-1">{m.sources.map(s=><li key={s.path}><Link className="text-sm text-[#42c6d8] hover:underline" href={s.path}>{s.title}</Link></li>)}</ul>
   <button className="chip mt-3" onClick={()=>navigator.clipboard?.writeText(m.text)}>Copy answer</button></div>}
  </div>)}{busy&&<p className="text-sm text-[#a7b3cc]">Searching the verified library...</p>}</div>
  <form className="flex gap-3 mt-5" onSubmit={e=>{e.preventDefault();ask(q)}}><input aria-label="Ask Space AI" className="flex-1" placeholder="Ask Space AI..." value={q} onChange={e=>setQ(e.target.value)}/><button className="btn btn-primary" type="submit">Ask</button></form>
  <p className="text-xs text-[#8b98b5] mt-3">Guest conversation stays on this page. No keys are exposed in the browser. Generative AI activates only when a provider key is configured server-side.</p></div>}
const quizQ:[string,string[],number][]=[
["Which planet is hottest?",["Mercury","Venus","Mars","Jupiter"],1],["First human in space?",["Neil Armstrong","Yuri Gagarin","Valentina Tereshkova","Alan Shepard"],1],
["How old is the universe?",["4.6 billion years","13.8 billion years","93 billion years","1 billion years"],1],["Largest moon in the solar system?",["Titan","Europa","Ganymede","Earth's Moon"],2],
["Which telescope launched on 25 Dec 2021?",["Hubble","James Webb","Chandra","Kepler"],1],["What powers the Sun?",["Burning gas","Nuclear fusion","Fission","Gravity alone"],1],
["First black hole imaged?",["Sagittarius A*","Cygnus X-1","M87*","Ton 618"],2],["Which rover landed in Jezero Crater?",["Curiosity","Perseverance","Opportunity","Sojourner"],1],
["Saturn's ocean moon with geysers?",["Titan","Enceladus","Iapetus","Rhea"],1],["Dark energy share of universe?",["5 percent","27 percent","68 percent","95 percent"],2]];
export function Quiz(){const [i,setI]=useState(0);const [scoreN,setScoreN]=useState(0);const [picked,setPicked]=useState<number|null>(null);
 if(i>=quizQ.length)return <div className="card p-7 text-center"><h3 className="text-3xl font-bold">You scored {scoreN} / {quizQ.length}</h3><p className="text-[#a7b3cc] mt-2">{scoreN>=8?"Cosmic expert.":scoreN>=5?"Strong orbit. Keep exploring.":"Every astronomer starts somewhere. Try a learning path."}</p><div className="flex justify-center gap-3 mt-5"><button className="btn btn-primary" onClick={()=>{setI(0);setScoreN(0);setPicked(null)}}>Play again</button><Link className="btn btn-ghost" href="/learn/">Learning paths</Link></div></div>;
 const [q,opts,ans]=quizQ[i];
 return <div className="card p-6"><p className="mono text-xs text-[#42c6d8]">QUESTION {i+1} OF {quizQ.length} · SCORE {scoreN}</p><h3 className="text-2xl font-bold mt-2">{q}</h3>
 <div className="grid sm:grid-cols-2 gap-3 mt-5">{opts.map((o,j)=><button key={o} disabled={picked!==null} onClick={()=>{setPicked(j);if(j===ans)setScoreN(scoreN+1)}} className={`rounded-xl border p-4 text-left ${picked===null?"border-white/15 hover:border-[#42c6d8]":j===ans?"border-emerald-400 bg-emerald-400/10":j===picked?"border-red-400 bg-red-400/10":"border-white/10 opacity-60"}`}>{o}</button>)}</div>
 {picked!==null&&<button className="btn btn-primary mt-5" onClick={()=>{setI(i+1);setPicked(null)}}>{i===quizQ.length-1?"See result":"Next question"}</button>}</div>}
export function MissionFilter(){const [agency,setAgency]=useState("All");const [status,setStatus]=useState("All");const [q,setQ]=useState("");
 const agencies=["All",...new Set(missions.map(m=>m.agency))];const statuses=["All",...new Set(missions.map(m=>m.status))];
 const list=missions.filter(m=>(agency==="All"||m.agency===agency)&&(status==="All"||m.status===status)&&(m.name+" "+m.destination+" "+m.type).toLowerCase().includes(q.toLowerCase()));
 return <div><div className="flex flex-col md:flex-row gap-3 mb-6"><input aria-label="Search missions" placeholder="Search missions, destinations..." value={q} onChange={e=>setQ(e.target.value)} className="flex-1"/>
 <select aria-label="Agency" value={agency} onChange={e=>setAgency(e.target.value)}>{agencies.map(a=><option key={a}>{a}</option>)}</select>
 <select aria-label="Status" value={status} onChange={e=>setStatus(e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select></div>
 <p className="mono text-xs text-[#42c6d8] mb-4">{list.length} MISSIONS</p>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{list.map(m=><Link key={m.slug} href={`/space-missions/${m.slug}/`} className="card p-5"><div className="flex justify-between gap-2"><h3 className="font-semibold">{m.name}</h3><span className="chip shrink-0">{m.status}</span></div><p className="text-sm text-[#a7b3cc] mt-2 line-clamp-3">{m.summary}</p><p className="mono text-xs text-[#42c6d8] mt-3">{m.agency} · {m.launch} · {m.destination}</p></Link>)}</div>
 {list.length===0&&<p className="text-[#a7b3cc]">No missions match those filters.</p>}</div>}
export function Tools(){const [dist,setDist]=useState(4.24);const [unit,setUnit]=useState("ly");const [mass,setMass]=useState(70);const [planet,setPlanet]=useState("mars");
 const grav:Record<string,number>={mercury:.38,venus:.91,earth:1,mars:.38,jupiter:2.53,saturn:1.07,uranus:.89,neptune:1.14,moon:.166};
 const lightYears=unit==="ly"?dist:unit==="au"?dist/63241:dist/9.461e12;
 return <div className="grid md:grid-cols-2 gap-5">
  <div className="card p-6"><h3 className="text-xl font-bold">Light-Travel Calculator</h3><p className="text-sm text-[#a7b3cc] mt-1">How long light takes to cross a distance. Exact physics, c = 299,792 km/s.</p>
  <div className="flex gap-3 mt-4"><input aria-label="Distance" type="number" value={dist} onChange={e=>setDist(+e.target.value)} className="flex-1"/><select aria-label="Unit" value={unit} onChange={e=>setUnit(e.target.value)}><option value="ly">light-years</option><option value="au">AU</option><option value="km">km</option></select></div>
  <p className="mt-4 text-lg">Light travel time: <strong className="text-[#42c6d8]">{lightYears>=1?lightYears.toFixed(2)+" years":lightYears*365.25>=1?(lightYears*365.25).toFixed(1)+" days":(lightYears*365.25*24*60).toFixed(1)+" minutes"}</strong></p>
  <p className="text-xs text-[#8b98b5] mt-2">Example: Proxima Centauri at 4.24 light-years means we see it as it was 4.24 years ago.</p></div>
  <div className="card p-6"><h3 className="text-xl font-bold">Your Weight on Other Worlds</h3><p className="text-sm text-[#a7b3cc] mt-1">Surface gravity ratios relative to Earth. Your mass never changes; weight does.</p>
  <div className="flex gap-3 mt-4"><input aria-label="Your mass in kg" type="number" value={mass} onChange={e=>setMass(+e.target.value)} className="flex-1"/><select aria-label="World" value={planet} onChange={e=>setPlanet(e.target.value)}>{Object.keys(grav).map(k=><option key={k} value={k}>{k[0].toUpperCase()+k.slice(1)}</option>)}</select></div>
  <p className="mt-4 text-lg">Equivalent weight: <strong className="text-[#42c6d8]">{(mass*grav[planet]).toFixed(1)} kg</strong> <span className="text-sm text-[#a7b3cc]">({grav[planet]}x Earth gravity)</span></p>
  <p className="text-xs text-[#8b98b5] mt-2">Gas giant values are at cloud-top level; there is no solid surface to stand on.</p></div></div>}
export function Apod(){const [state,setState]=useState<any>(null);const [err,setErr]=useState("");
 useEffect(()=>{fetch("https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY").then(r=>{if(!r.ok)throw new Error("NASA API returned "+r.status);return r.json()}).then(setState).catch(e=>setErr(String(e.message||e)))},[]);
 return <div className="card p-6"><div className="flex justify-between gap-3 flex-wrap"><h3 className="text-xl font-bold">Astronomy Picture of the Day</h3><span className="chip">Source: NASA APOD API · DEMO_KEY</span></div>
 {err&&<p className="text-[#fbbf24] mt-3 text-sm">Live APOD unavailable right now ({err}). DEMO_KEY is rate-limited; a registered NASA_API_KEY removes this limit. No stale image is presented as today's.</p>}
 {!state&&!err&&<p className="text-[#a7b3cc] mt-3">Loading from NASA...</p>}
 {state&&<div className="mt-4">{state.media_type==="image"&&<img src={state.url} alt={state.title} className="rounded-xl w-full max-h-[440px] object-cover" loading="lazy"/>}
 <h4 className="font-bold mt-4">{state.title}</h4><p className="mono text-xs text-[#42c6d8] mt-1">{state.date}{state.copyright?` · Credit: ${state.copyright}`:" · Credit: NASA"}</p>
 <p className="text-sm text-[#a7b3cc] leading-relaxed mt-2 line-clamp-6">{state.explanation}</p></div>}</div>}
export function Bookmark({path,title}:{path:string;title:string}){const [saved,setSaved]=useState(false);
 useEffect(()=>{try{const s=JSON.parse(localStorage.getItem("space-saved")||"[]");setSaved(s.some((x:any)=>x.path===path))}catch{}},[path]);
 const toggle=()=>{try{let s=JSON.parse(localStorage.getItem("space-saved")||"[]");s=saved?s.filter((x:any)=>x.path!==path):[...s,{path,title}];localStorage.setItem("space-saved",JSON.stringify(s));setSaved(!saved)}catch{}};
 return <button onClick={toggle} aria-pressed={saved} className="btn btn-ghost text-sm">{saved?"★ Saved":"☆ Save"}</button>}
export function SavedList(){const [items,setItems]=useState<any[]>([]);
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem("space-saved")||"[]"))}catch{}},[]);
 if(!items.length)return <p className="text-[#a7b3cc]">Nothing saved yet. Use the Save button on any page; items stay on this device as guest bookmarks.</p>;
 return <div className="grid sm:grid-cols-2 gap-4">{items.map(x=><Link key={x.path} href={x.path} className="card p-5 font-semibold">{x.title}</Link>)}</div>}
export function HonestForm({kind}:{kind:string}){const [done,setDone]=useState(false);
 return <form className="card p-6 max-w-xl" onSubmit={e=>{e.preventDefault();setDone(true)}}>
  <label className="block text-sm">Your email<input required type="email" className="mt-1 w-full" placeholder="you@example.com"/></label>
  {kind==="contact"&&<label className="block text-sm mt-4">Message<textarea required rows={5} className="mt-1 w-full" placeholder="Your message"/></label>}
  <button className="btn btn-primary mt-5" type="submit">{kind==="contact"?"Compose message":"Subscribe"}</button>
  {done&&<p className="mt-4 text-sm text-[#fbbf24]">Honest state: no {kind==="contact"?"inbox":"newsletter"} provider is connected yet, so nothing was sent or stored. This activates when the provider is configured.</p>}
  {!done&&<p className="mt-3 text-xs text-[#8b98b5]">Provider not connected yet. Submitting will not send anything; we state this plainly rather than fake success.</p>}</form>}
export function Reveal({children,delay=0}:{children:React.ReactNode;delay?:number}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=ref.current;if(!el)return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){el.classList.add("in");io.disconnect()}}),{threshold:.12});io.observe(el);return()=>io.disconnect()},[]);
 return <div ref={ref} className="reveal" style={{transitionDelay:delay+"ms"}}>{children}</div>}
export function Counter({to,label}:{to:number;label:string}){
 const [n,setN]=useState(0);const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=ref.current;if(!el)return;const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();const t0=performance.now();
  const tick=(t:number)=>{const p=Math.min(1,(t-t0)/1400);setN(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}},{threshold:.4});io.observe(el);return()=>io.disconnect()},[to]);
 return <div ref={ref} className="rounded-xl bg-white/5 border border-white/10 px-3 py-3 text-center backdrop-blur"><dd className="font-display text-2xl font-bold text-[#42c6d8]">{n}</dd><dt className="text-[11px] uppercase tracking-wider text-[#a7b3cc]">{label}</dt></div>}
