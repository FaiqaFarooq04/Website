"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
const pathname = usePathname();

  return (
    
    <header className="fixed top-0 w-full z-50 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
        <Image src="/mfi.jpg" alt="Mumtaz Food Industries Logo" width={50} height={50}/>
        <div className="flex flex-col leading-tight">
    <span className="text-lg md:text-xl font-bold text-[#01796F]">
      Mumtaz Foods
    </span>

    <span className="text-xs md:text-base tracking-[0.3em] text-orange-500">
      INDUSTRIES
    </span>
  </div>
        </Link>

        {/* Links */}
        <nav className="hidden md:flex gap-8 font-medium">
          <Link href="/" className={`relative pb-1 transition ${ pathname === "/" ? "text-orange-500 font-semibold" : "text-black hover:text-orange-500"}`}>
          Home {pathname === "/" && (<span className="absolute left-0 bottom-0 h-[2px] w-full rounded-full bg-orange-500"></span>)}</Link>
          <Link href="/about" className={`relative pb-1 transition ${ pathname === "/about" ? "text-orange-500 font-semibold" : "text-black hover:text-orange-500"}`}>
          About {pathname === "/about" && (<span className="absolute left-0 bottom-0 h-[2px] w-full rounded-full bg-orange-500"></span>)}</Link>
          <Link href="/product" className={`relative pb-1 transition ${ pathname === "/product" ? "text-orange-500 font-semibold" : "text-black hover:text-orange-500"}`}>
          Products {pathname === "/product" && (<span className="absolute left-0 bottom-0 h-[2px] w-full rounded-full bg-orange-500"></span>)}</Link>
          <Link href="/contact" className={`relative pb-1 transition ${ pathname === "/contact" ? "text-orange-500 font-semibold" : "text-black hover:text-orange-500"}`}>
          Contact {pathname === "/contact" && (<span className="absolute left-0 bottom-0 h-[2px] w-full rounded-full bg-orange-500"></span>)}</Link>
        </nav>

      </div>
    </header>
  );
}