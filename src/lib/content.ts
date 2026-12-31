import topicsRaw from "./topics.json";
import data2 from "./data2.json";
import dailyRaw from "./daily-articles.json";
import { planets } from "./data";
export type ArticleImage={src:string;title:string;credit:string;date:string;alt:string;caption?:string};
export type RichArticle={slug:string;title:string;cat:string;date:string;summary:string;primaryKeyword?:string;image:ArticleImage;keyFacts:[string,string][];sections:{heading:string;body:string[];bullets?:string[];sub?:{heading:string;body:string[]}[];table?:{head:string[];rows:string[][]}}[];faqs:{q:string;a:string}[];sources:{label:string;url:string}[];related:{label:string;href:string}[]};
export type Page={path:string;title:string;cat:string;summary:string;facts:[string,string][];points:string[];type:string;extra?:string;article?:RichArticle;readingMins?:number};
export const missions=data2.missions; export const agencies=data2.agencies; export const glossary=data2.glossary;
export const timeline=data2.timeline; export const learn=data2.learn; export const discoveries=data2.discoveries;
export const richArticles=(dailyRaw as unknown as RichArticle[]).slice().sort((a,b)=>b.date.localeCompare(a.date));
export const articleWords=(a:RichArticle)=>[a.summary,...a.sections.flatMap(x=>[...x.body,...(x.bullets||[]),...(x.sub||[]).flatMap(y=>y.body)]),...a.faqs.map(f=>f.q+" "+f.a)].join(" ").split(/\s+/).filter(Boolean).length;
export const readingMins=(a:RichArticle)=>Math.max(1,Math.round(articleWords(a)/210));
export type ArticleCard={slug:string;title:string;cat:string;summary:string;date?:string;image?:ArticleImage;readingMins:number};
export const articles:ArticleCard[]=[...richArticles.map(a=>({slug:a.slug,title:a.title,cat:a.cat,summary:a.summary,date:a.date,image:a.image,readingMins:readingMins(a)})),...data2.articles.filter(a=>!richArticles.some(r=>r.slug===a.slug)).map(a=>({slug:a.slug,title:a.title,cat:a.cat,summary:a.summary,readingMins:5}))];
export { planets };
const topics=topicsRaw as unknown as {path:string;title:string;cat:string;summary:string;facts:[string,string][];points:string[]}[];
export const hubDefs:{slug:string;name:string;color:string;tagline:string;intro:string}[]=[
["universe","Universe","#818cf8","Everything, everywhere","The Big Bang, dark matter, dark energy and the observable universe: cosmology with evidence and honest uncertainty."],
["solar-system","Solar System","#ffb454","Our cosmic neighbourhood","The Sun, eight planets, dwarf planets, belts and clouds: the system we call home, mapped in detail."],
["planets","Planets","#38c9d9","Eight worlds","Dedicated guides to every planet with real measurements, exploration history and comparisons."],
["moons","Moons","#c4b5fd","Worlds around worlds","Ocean moons, volcanic moons and our own Moon: the solar system's most surprising places."],
["galaxies","Galaxies","#ff7ab6","Cities of stars","From the Milky Way to superclusters, how galaxies form, merge and light the cosmic web."],
["stars","Stars","#fbbf24","Born, burn, die","Red dwarfs to supergiants, pulsars to white dwarfs: stellar lives explained."],
["black-holes","Black Holes","#a78bfa","Gravity's final word","Event horizons, accretion disks, gravitational waves and the giants at galaxy centres."],
["nebulae","Nebulae","#f472b6","Clouds of creation","Emission, reflection, dark and planetary nebulae: stellar nurseries and graveyards."],
["supernovae","Supernovae","#fb923c","Stellar explosions","Type Ia, core-collapse and remnants: deaths that seed new worlds."],
["exoplanets","Exoplanets","#34d399","Worlds beyond","5,500+ confirmed planets, habitable zones and the search for Earth-like worlds."],
["asteroids","Asteroids","#a8a29e","Rocky leftovers","Near-Earth objects, sample returns and planetary defence."],
["comets","Comets","#7dd3fc","Icy visitors","Tails, origins and comet missions from Halley to Rosetta."],
["space-missions","Space Missions","#34d399","Real missions, real dates","26 mission files with agency, launch, status, destination and discoveries. Filter by agency and status."],
["space-agencies","Space Agencies","#60a5fa","Who explores","NASA, ESA, SpaceX, ISRO, JAXA, Roscosmos and CNSA profiles with official links."],
["astronauts","Astronauts","#fbbf24","The people who go","Pioneers, records and life in orbit since Gagarin in 1961."],
["spacecraft","Spacecraft","#60a5fa","Machines of exploration","Probes, rovers, orbiters and capsules across the solar system."],
["rockets","Rockets","#f87171","Climbing the gravity well","Saturn V to Starship: propulsion, reusability and the rocket equation."],
["satellites","Satellites","#2dd4bf","Orbiting infrastructure","Communications, navigation, weather and the debris challenge."],
["space-stations","Space Stations","#93c5fd","Homes in orbit","ISS, Tiangong and commercial successors."],
["space-technology","Space Technology","#818cf8","Engineering the frontier","Propulsion, life support, robotics and materials."],
["astronomy","Astronomy","#2dd4bf","Reading the sky","Observational, radio, optical, infrared and gravitational-wave astronomy."],
["astrophysics","Astrophysics","#c084fc","Physics of space","Gravity, relativity, fusion, quantum physics and cosmic radiation."],
["cosmology","Cosmology","#818cf8","The universe as a whole","Age, expansion, inflation, dark matter and dark energy."],
["space-discoveries","Space Discoveries","#fbbf24","Breakthroughs, dated","Major discoveries with date, source and why they matter. No invented breaking news."],
["space-news","Space News","#38c9d9","Reported, sourced, dated","Editorial newsroom standards: every item dated with original source. Live feed not connected yet, stated honestly."],
["space-exploration","Space Exploration","#34d399","The outward journey","From Sputnik to Artemis and beyond."],
["ai-discovery","AI Discovery","#8a62d6","Ask Space AI","Evidence-based answers retrieved from this publication's verified content, with sources and uncertainty."],
["space-data","Space Data","#42c6d8","Data with provenance","APOD, near-Earth objects, space weather and planetary data, each with source, status and limitations."],
["interactive-explorer","Interactive Explorer","#fb923c","Hands on the cosmos","Solar System explorer, Universe explorer, comparison engine and calculators."],
["space-timeline","Space Timeline","#fbbf24","1957 to today","Key events in exploration and discovery, in order."],
["research-library","Research Library","#93c5fd","Primary sources","How to find and read real research: archives, papers and critical reading."],
["learn","Learn","#34d399","Guided paths","11 learning paths from beginner astronomy to cosmology, with progress saved on your device."],
["glossary","Glossary","#c4b5fd","48 terms defined","Plain-English definitions with dedicated pages per term."],
["resources","Resources","#7dd3fc","Official portals","Agency, archive and data resources, all official or academic."],
["compare","Compare","#f472b6","Side by side","Compare planets and moons with consistent units; estimates labelled."],
["astrobiology","Astrobiology","#4ade80","Search for life","Habitable worlds, extremophiles, biosignatures and honest evidence."],
].map(([slug,name,color,tagline,intro])=>({slug,name,color,tagline,intro}));
const pages:Page[]=[];
for(const h of hubDefs) pages.push({path:h.slug,title:h.name,cat:"Hub",summary:h.intro,facts:[["Section",h.name],["Tagline",h.tagline],["Standard","Real facts only, sources cited"]],points:[h.intro],type:"hub",extra:h.color});
for(const t of topics){ if(pages.some(p=>p.path===t.path)) continue; pages.push({...t,type:"topic"}); }
for(const p of planets){ const path=p.kind==="Dwarf Planet"?`planets/${p.slug}`:`planets/${p.slug}`;
 pages.push({path,title:p.name,cat:p.kind,summary:p.summary,facts:p.facts,points:p.body,type:"planet",extra:p.color});
 if(p.kind!=="Dwarf Planet") pages.push({path:`solar-system/${p.slug}`,title:`${p.name} in the Solar System`,cat:"Solar System",summary:p.summary,facts:p.facts,points:[p.highlight,...p.body],type:"planet",extra:p.color});
}
for(const m of missions) pages.push({path:`space-missions/${m.slug}`,title:m.name,cat:"Mission",summary:m.summary,facts:[["Agency",m.agency],["Launch",m.launch],["Status",m.status],["Destination",m.destination],["Type",m.type]],points:[m.summary,`Discoveries and significance: ${m.discoveries}`,"Status is stated as recorded at publication; planned missions are labelled planned, never presented as completed. Official agency mission pages are the primary reference for current status."],type:"mission",extra:m.agency});
for(const a of agencies) pages.push({path:`space-agencies/${a.slug}`,title:a.name,cat:"Agency",summary:a.summary,facts:[["Country / region",a.country],["Type",a.kind],["Known for",a.knownFor]],points:[a.summary,`Known for: ${a.knownFor}`,"Space is an independent publication and is not affiliated with this organisation. Commercial and government roles differ; profiles state the type plainly."],type:"agency"});
for(const g of glossary) pages.push({path:`glossary/${g.slug}`,title:`${g.term} (Glossary)`,cat:"Glossary",summary:g.def,facts:[["Term",g.term],["Category","Astronomy and space science"]],points:[g.def,"Defined in plain English for readers of Space. See related hubs and articles for the term in context."],type:"glossary"});
for(const l of learn) pages.push({path:`learn/${l.slug}`,title:`${l.title} Learning Path`,cat:"Learning Path",summary:l.summary,facts:[["Level",l.level],["Suggested duration",l.duration],["Progress","Saved on your device as guest"]],points:[l.summary,"Objectives: build accurate mental models, learn the key vocabulary, and finish able to explain the topic and judge evidence quality. Lessons link into the relevant hubs, articles and glossary terms across Space, ending with a knowledge check in the quiz."],type:"learn"});
for(const a of richArticles) pages.push({path:`articles/${a.slug}`,title:a.title,cat:a.cat,summary:a.summary,facts:a.keyFacts,points:[a.summary],type:"article",article:a,readingMins:readingMins(a)});
for(const a of data2.articles){ if(richArticles.some(r=>r.slug===a.slug)) continue; pages.push({path:`articles/${a.slug}`,title:a.title,cat:a.cat,summary:a.summary,facts:[["Topic",a.cat],["Reading time","About 5 minutes"],["Standard","Evidence cited, uncertainty stated"]],points:[a.summary,"This article is part of the Space editorial library. Figures are drawn from agency and peer-reviewed sources cited in the references panel; where science is unsettled, the article says so rather than presenting speculation as fact.","Use the related links below to go deeper: hub pages give the structured overview, mission files give dates and status, and the glossary defines every technical term used."],type:"article"});}
// legal + company
const legal:[string,string,string][]=[
["about","About Space","Space is an independent space exploration and astronomy publication: a digital planetarium, research library, space museum and observatory in one. We are not affiliated with NASA, ESA or any agency."],
["contact","Contact","Contact form state is honest: no inbox provider is connected yet, so messages are composed locally and not sent. This page will activate when the provider is configured."],
["privacy","Privacy Policy","Guest bookmarks, progress and preferences stay in your browser local storage. No account sync until an auth provider is connected. Analytics, when enabled, will be privacy-respecting and disclosed here."],
["terms","Terms of Use","Content is for education and information. Space data modules show source and limitations and must not be used for safety-critical decisions."],
["editorial-policy","Editorial Policy","Real facts only. No fabricated missions, dates, statistics, authors or citations. News is dated and sourced; discoveries separate evidence from interpretation."],
["scientific-standards","Scientific Standards","Claims trace to agency data or peer-reviewed research. Estimates are labelled, uncertainty stated, corrections made visibly."],
["cookie-policy","Cookie Policy","Only essential local storage for guest features at launch. Any future analytics cookies will be disclosed and consent-based."],
["image-credits","Image Credits","Imagery on Space is original CSS/SVG art unless credited per asset with source organisation, credit line and licence. We never assume uniform rights."],
["disclaimer","Disclaimer","Independent publication, not affiliated with NASA, ESA, SpaceX or any agency or company. Not an official emergency or safety authority."],
["account","Account","Guest mode is active: bookmarks, saved items and learning progress save on this device. Account sync is pending an auth provider and is not faked."],
["search","Search","Search planets, moons, missions, agencies, articles, glossary terms and topics across Space."],
["quiz","Space Quiz","Ten questions drawn from real content across Space, with instant scoring."],
["saved","Saved Items","Your guest bookmarks, stored locally on this device."],
];
for(const [slug,title,summary] of legal) pages.push({path:slug,title,cat:"Company",summary,facts:[["Page",title],["Status","Live"]],points:[summary],type:"legal"});

pages.push({path:"articles",title:"Articles",cat:"Hub",summary:`${articles.length} explainers across planets, black holes, exoplanets, missions and cosmology, each with evidence and uncertainty stated. New articles publish daily across every category.`,facts:[["Articles",String(articles.length)],["Standard","Evidence cited"]],points:["The Space editorial library."],type:"hub",extra:"#38c9d9"});
pages.push({path:"admin",title:"Admin Dashboard",cat:"CMS",summary:"25-module CMS architecture, honest read-only until DATABASE_URL and auth are connected.",facts:[["Modules","25"],["State","Read-only, pending credentials"]],points:["Structured content models with draft, review, publish, archive, RBAC, media, SEO fields and citation management are documented in the repository. Nothing here pretends to write to a database that is not connected."],type:"legal"});
for(const a of agencies) pages.push({path:`space-missions/${a.slug}`,title:`${a.name} Missions`,cat:"Missions by Agency",summary:`Mission files flown or led by ${a.name}. ${a.summary}`,facts:[["Agency",a.name],["Type",a.kind]],points:[a.summary],type:"agency-missions"});
export const allPages=pages;
export const pageByPath=(p:string)=>pages.find(x=>x.path===p);
export const childrenOf=(slug:string)=>pages.filter(p=>p.path.startsWith(slug+"/")&&p.path.split("/").length===slug.split("/").length+1);
export const searchIndex=pages.map(p=>({path:"/"+p.path+"/",title:p.title,cat:p.cat,summary:p.summary}));
export const nav=[["Universe","/universe/"],["Solar System","/solar-system/"],["Planets","/planets/"],["Galaxies","/galaxies/"],["Stars","/stars/"],["Black Holes","/black-holes/"],["Space Missions","/space-missions/"],["Discoveries","/space-discoveries/"],["Astronomy","/astronomy/"],["Space Technology","/space-technology/"],["Exoplanets","/exoplanets/"],["AI Discovery","/ai-discovery/"],["Space Data","/space-data/"],["Learn","/learn/"]];
