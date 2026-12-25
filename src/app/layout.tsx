import type {Metadata} from "next";
import {Space_Grotesk,Inter,JetBrains_Mono} from "next/font/google";
import "./globals.css";
import {Header,Footer,BackToTop} from "@/components/chrome";
import {site} from "@/lib/site";import {JsonLd} from "@/components/ui";
const grotesk=Space_Grotesk({subsets:["latin"],variable:"--font-grotesk",display:"swap"});
const inter=Inter({subsets:["latin"],variable:"--font-inter",display:"swap"});
const mono=JetBrains_Mono({subsets:["latin"],variable:"--font-mono",display:"swap"});
export const metadata:Metadata={
 metadataBase:new URL(site.url),
 title:{default:`${site.name} | Explore the Universe. Discover the Unknown.`,template:`%s | ${site.name}`},
 description:site.description,alternates:{canonical:"/"},
 icons:{icon:[{url:"/favicon.ico",sizes:"any"},{url:"/favicon-32x32.png",sizes:"32x32",type:"image/png"},{url:"/favicon-16x16.png",sizes:"16x16",type:"image/png"},{url:"/icon.svg",type:"image/svg+xml"}],apple:"/apple-touch-icon.png"},
 manifest:"/site.webmanifest",
 openGraph:{type:"website",siteName:site.name,title:`${site.name} | Your Gateway to the Universe`,description:site.description,url:"/",images:[{url:"/og-image.png",width:1200,height:630,alt:"Space, Your Gateway to the Universe"}]},
 twitter:{card:"summary_large_image",title:site.name,description:site.description,images:["/og-image.png"]},
 robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body className={`${grotesk.variable} ${inter.variable} ${mono.variable}`}>
 <JsonLd data={{"@context":"https://schema.org","@graph":[
  {"@type":"Organization",name:site.name,url:site.url,logo:`${site.url}/icon-512.png`,slogan:"Your Gateway to the Universe"},
  {"@type":"WebSite",name:site.name,url:site.url,description:site.description,potentialAction:{"@type":"SearchAction",target:`${site.url}/search/?q={query}`,"query-input":"required name=query"}}]}}/>
 <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:p-3 focus:bg-white focus:text-black">Skip to content</a>
 <Header/><main id="main">{children}</main><Footer/><BackToTop/></body></html>}
