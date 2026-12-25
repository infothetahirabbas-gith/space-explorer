import {readdirSync,readFileSync,existsSync} from "fs";import {join} from "path";
const root=".next/server/app";let html=[];
(function walk(d){for(const e of readdirSync(d,{withFileTypes:true})){const p=join(d,e.name);if(e.isDirectory())walk(p);else if(e.name.endsWith(".html"))html.push(p)}})(root);
const titles=new Map();let em=0,altMiss=0,links=new Set(),broken=[];
const routes=new Set(html.map(f=>"/"+f.replace(root+"/","").replace(/\.html$/,"").replace(/\/index$/,"")+"/").map(r=>r==="/index/"?"/":r));
for(const f of html){const s=readFileSync(f,"utf8");em+=(s.match(/\u2014/g)||[]).length;
 const t=(s.match(/<title>([^<]*)<\/title>/)||[])[1]||"";titles.set(t,(titles.get(t)||0)+1);
 for(const m of s.matchAll(/<img[^>]*>/g))if(!/alt=/.test(m[0]))altMiss++;
 for(const m of s.matchAll(/href="(\/[^"#]*)"/g)){let h=m[1];if(/\.(png|ico|svg|xml|webmanifest|css|js|woff2)$/.test(h))continue;if(!h.endsWith("/"))h+="/";links.add(h)}}
for(const h of links)if(!routes.has(h))broken.push(h);
const dup=[...titles].filter(([,n])=>n>1);
console.log(JSON.stringify({pages:html.length,uniqueTitles:titles.size,duplicateTitles:dup,emDash:em,altMissing:altMiss,internalLinks:links.size,brokenLinks:broken},null,1));
