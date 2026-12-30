import type {Metadata} from "next";
export const metadata:Metadata={title:"Page not found",description:"The requested page could not be found on Space. Search the publication or return to mission control.",robots:{index:false,follow:true}};
import Link from "next/link";
export default function NotFound(){return <div className="mx-auto max-w-3xl px-4 py-28 text-center stars"><p className="mono text-[#42c6d8]">404 · LOST IN SPACE</p><h1 className="text-5xl font-bold mt-3">This orbit does not exist</h1><p className="text-[#a7b3cc] mt-4">The page may have moved. Search the publication or return to mission control.</p><div className="flex justify-center gap-3 mt-7"><Link className="btn btn-primary" href="/">Home</Link><Link className="btn btn-ghost" href="/search/">Search</Link></div></div>}
