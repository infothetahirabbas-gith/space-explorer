// Generates logo/favicon/OG PNG assets at build time so the GitHub repo
// (text snapshot) always produces correct binary assets on Vercel.
import {deflateSync} from "zlib";import {writeFileSync,mkdirSync} from "fs";
const crcTable=Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});
const crc32=b=>{let c=0xffffffff;for(const x of b)c=crcTable[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0};
function chunk(type,data){const len=Buffer.alloc(4);len.writeUInt32BE(data.length);const td=Buffer.concat([Buffer.from(type),data]);const crc=Buffer.alloc(4);crc.writeUInt32BE(crc32(td));return Buffer.concat([len,td,crc])}
function png(w,h,pixel){const raw=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++){raw[y*(w*4+1)]=0;for(let x=0;x<w;x++){const[r,g,b,a]=pixel(x,y);const o=y*(w*4+1)+1+x*4;raw[o]=r;raw[o+1]=g;raw[o+2]=b;raw[o+3]=a}}
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=6;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",ihdr),chunk("IDAT",deflateSync(raw,{level:9})),chunk("IEND",Buffer.alloc(0))])}
function icon(size){return png(size,size,(x,y)=>{const cx=size/2,cy=size/2;const dx=x-cx,dy=y-cy;const d=Math.hypot(dx,dy);
 // ring ellipse rotated -18deg
 const ca=Math.cos(-.314),sa=Math.sin(-.314);const rx=dx*ca-dy*sa,ry=dx*sa+dy*ca;
 const ring=Math.abs((rx/(size*.44))**2+(ry/(size*.155))**2-1)<.16;
 if(ring&&d>size*.2)return[66,198,216,255];
 if(d<size*.24){const t=d/(size*.24);const light=Math.max(0,1-Math.hypot(x-size*.38,y-size*.36)/(size*.3));
  return[Math.min(255,60+140*light+40*(1-t)),Math.min(255,80+130*light),Math.min(255,190+60*light),255]}
 if(Math.hypot(x-size*.85,y-size*.19)<size*.035)return[251,191,36,255];
 const star=((x*173+y*291)%997)<3;return star?[255,255,255,200]:[8,13,26,255]})}
mkdirSync("public",{recursive:true});
for(const[name,s]of[["icon-512.png",512],["icon-192.png",192],["apple-touch-icon.png",180],["favicon-32x32.png",32],["favicon-16x16.png",16],["logo-mark.png",256]])
 writeFileSync("public/"+name,icon(s));
// favicon.ico wrapping a 32px PNG
const p32=icon(32);const head=Buffer.alloc(22);head.writeUInt16LE(0,0);head.writeUInt16LE(1,2);head.writeUInt16LE(1,4);head[6]=32;head[7]=32;head.writeUInt16LE(1,10);head.writeUInt16LE(32,12);head.writeUInt32LE(p32.length,14);head.writeUInt32LE(22,18);
writeFileSync("public/favicon.ico",Buffer.concat([head,p32]));
// OG image 1200x630 with planet and ring, no text rasteriser needed
writeFileSync("public/og-image.png",png(1200,630,(x,y)=>{const dx=x-880,dy=y-315;const d=Math.hypot(dx,dy);
 const ca=Math.cos(-.314),sa=Math.sin(-.314);const rx=dx*ca-dy*sa,ry=dx*sa+dy*ca;
 if(Math.abs((rx/330)**2+(ry/115)**2-1)<.07&&d>165)return[66,198,216,255];
 if(d<180){const light=Math.max(0,1-Math.hypot(x-800,y-230)/260);return[Math.min(255,60+150*light),Math.min(255,80+140*light),255,255]}
 if(x>70&&x<520&&y>240&&y<262)return[243,246,252,255];
 if(x>70&&x<430&&y>292&&y<306)return[66,198,216,255];
 if(x>70&&x<380&&y>330&&y<342)return[167,179,204,255];
 const star=((x*173+y*291)%1499)<3;return star?[255,255,255,210]:[8,13,26,255]}));
console.log("assets generated");
