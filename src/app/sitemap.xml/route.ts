import {allPages,richArticles} from "@/lib/content";import {site} from "@/lib/site";
export const dynamic="force-static";
const UTILITY=new Set(["admin","account","search","quiz","saved"]);
const LAUNCH="2026-12-26";
export function GET(){
 const latest=richArticles.reduce((m,a)=>a.date>m?a.date:m,LAUNCH);
 const entries:[string,string][]=[["/",latest]];
 for(const p of allPages){
  if(UTILITY.has(p.path)) continue;
  const lastmod=p.article?p.article.date:(p.path==="articles"?latest:LAUNCH);
  entries.push(["/"+p.path+"/",lastmod]);
 }
 const xml=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.map(([u,d])=>`<url><loc>${site.url}${u}</loc><lastmod>${d}</lastmod></url>`).join("")}</urlset>`;
 return new Response(xml,{headers:{"Content-Type":"application/xml"}})}
