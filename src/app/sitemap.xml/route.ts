import {allPages} from "@/lib/content";import {site} from "@/lib/site";
export const dynamic="force-static";
export function GET(){const urls=["/",...allPages.filter(p=>p.path!=="admin").map(p=>"/"+p.path+"/")];
 const xml=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${site.url}${u}</loc></url>`).join("")}</urlset>`;
 return new Response(xml,{headers:{"Content-Type":"application/xml"}})}
