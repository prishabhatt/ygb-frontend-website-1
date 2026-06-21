'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './styles/globals.css';

export default function RootLayout({ children }) {
  const pathname = usePathname();

  return (
    <html lang="en">
      <head>
        <title>YGB — Young Generation Bharat</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;0,9..144,900;1,9..144,400;1,9..144,700;1,9..144,900&family=Space+Grotesk:wght@400;500;700&family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="text-[#1C1310] overflow-x-hidden min-h-screen flex flex-col justify-between selection:bg-[#E5A128] selection:text-[#1C1310] bg-[#F5F2EB] p-2 md:p-4 animate-fadeIn">
        
        {/* TRUCK-ART OUTLINE FRAME MATTING */}
        <div className="border-4 border-[#1C1310] flex-grow flex flex-col justify-between relative bg-[#FAF7F2] rounded-sm">
          
          {/* TOP TELEPRINTER TICKER */}
          <div className="bg-[#1C1310] text-[#F5F2EB] border-b-2 border-[#D23B22] py-2.5 overflow-hidden whitespace-nowrap select-none font-mono text-xs uppercase tracking-widest sticky top-0 z-50">
            <div className="animate-marquee whitespace-nowrap inline-block">
              ✦ FILED UNDER: YOUTH SWARM • SPONSORED BY THE FUTURE ✦ A GUJARAT GOVERNMENT ENTERPRISE • SHAPING THE SOVEREIGN BHARAT REALITY ✦ FILED UNDER: YOUTH SWARM • SPONSORED BY THE FUTURE ✦&nbsp;
            </div>
            <div className="animate-marquee whitespace-nowrap inline-block">
              ✦ FILED UNDER: YOUTH SWARM • SPONSORED BY THE FUTURE ✦ A GUJARAT GOVERNMENT ENTERPRISE • SHAPING THE SOVEREIGN BHARAT REALITY ✦ FILED UNDER: YOUTH SWARM • SPONSORED BY THE FUTURE ✦&nbsp;
            </div>
          </div>

          {/* MAIN BRAND HEADER */}
          <header className="border-b-4 border-[#1C1310] bg-[#FAF7F2] p-4 md:px-6 flex flex-col xl:flex-row items-center justify-between gap-4 w-full">
            
            {/* 1. LEFT SIDE: NEW GEOMETRIC INFINITY-NODE LOGO GROUP (Locked to prevent shrinking) */}
            <div className="flex items-center space-x-3 shrink-0">
              <div className="w-20 h-16 bg-white brutal-border brutal-shadow-sm flex items-center justify-center shrink-0 p-1.5 rounded-md rotate-[-1deg]">
                <svg viewBox="0 0 160 90" className="w-full h-full">
                  {/* Infinity Loop (Horizontal Figure-8) in Brand Orange */}
                  <path 
                    d="M 80,45 C 60,20 34,20 34,45 C 34,70 60,70 80,45 C 100,20 126,20 126,45 C 126,70 100,70 80,45 Z" 
                    fill="none" 
                    stroke="#E05326" 
                    strokeWidth="6.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                  
                  {/* Outer Diamond (Rotated Square) with Double Outline for Definition */}
                  <path 
                    d="M 80,18 L 107,45 L 80,72 L 53,45 Z" 
                    fill="none" 
                    stroke="#FAF7F2" 
                    strokeWidth="4" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                  <path 
                    d="M 80,18 L 107,45 L 80,72 L 53,45 Z" 
                    fill="none" 
                    stroke="#1C1310" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />

                  {/* Internal Geometrical Node Web */}
                  {/* Vertical Spine */}
                  <line x1="80" y1="18" x2="80" y2="72" stroke="#E05326" strokeWidth="2.2" />
                  
                  {/* Horizontal Crossbars */}
                  <line x1="80" y1="31" x2="66" y2="31" stroke="#E05326" strokeWidth="2" />
                  <line x1="80" y1="31" x2="94" y2="31" stroke="#E05326" strokeWidth="2" />
                  <line x1="80" y1="59" x2="66" y2="59" stroke="#E05326" strokeWidth="2" />
                  <line x1="80" y1="59" x2="94" y2="59" stroke="#E05326" strokeWidth="2" />
                  
                  {/* Diagonals to Corner Junctions */}
                  <line x1="66" y1="31" x2="53" y2="45" stroke="#E05326" strokeWidth="2" />
                  <line x1="66" y1="59" x2="53" y2="45" stroke="#E05326" strokeWidth="2" />
                  <line x1="94" y1="31" x2="107" y2="45" stroke="#E05326" strokeWidth="2" />
                  <line x1="94" y1="59" x2="107" y2="45" stroke="#E05326" strokeWidth="2" />
                  
                  {/* Vertical Web Connectors */}
                  <line x1="66" y1="31" x2="66" y2="59" stroke="#E05326" strokeWidth="2" />
                  <line x1="94" y1="31" x2="94" y2="59" stroke="#E05326" strokeWidth="2" />

                  {/* Interactive Node Vertex Circles */}
                  {/* Outer Main Corner Nodes */}
                  <circle cx="80" cy="18" r="4" fill="#D23B22" stroke="#FAF7F2" strokeWidth="1.2" />
                  <circle cx="80" cy="72" r="4" fill="#D23B22" stroke="#FAF7F2" strokeWidth="1.2" />
                  <circle cx="53" cy="45" r="4" fill="#D23B22" stroke="#FAF7F2" strokeWidth="1.2" />
                  <circle cx="107" cy="45" r="4" fill="#D23B22" stroke="#FAF7F2" strokeWidth="1.2" />

                  {/* Inner Lattice Intersection Nodes */}
                  <circle cx="66" cy="31" r="3.2" fill="#E5A128" stroke="#1C1310" strokeWidth="1" />
                  <circle cx="94" cy="31" r="3.2" fill="#E5A128" stroke="#1C1310" strokeWidth="1" />
                  <circle cx="66" cy="59" r="3.2" fill="#E5A128" stroke="#1C1310" strokeWidth="1" />
                  <circle cx="94" cy="59" r="3.2" fill="#E5A128" stroke="#1C1310" strokeWidth="1" />
                </svg>
              </div>
              
              <div className="leading-none text-left">
                <span className="font-mono text-[9px] font-bold bg-[#D23B22] text-white px-1.5 py-0.5 border border-[#1C1310] uppercase inline-block rounded-xs">A Gujarat Government Enterprise</span>
                <h1 className="font-black tracking-tighter text-2xl text-[#1B313F] uppercase leading-tight mt-1 serif-font">
                  YOUNG GENERATION 
                  <span className="block text-[#D23B22]">BHARAT</span>
                </h1>
              </div>
            </div>

            {/* 2. CENTER: NAV LINKS (Clean, readable spacing) */}
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs font-black uppercase tracking-wider font-mono">
              <Link href="/" className={`hover:text-[#D23B22] transition-all duration-200 ${pathname === '/' ? 'text-[#D23B22] underline decoration-wavy decoration-2 underline-offset-4 font-black' : ''}`}>✦ Swarm Hub</Link>
              <Link href="/why-ygb" className={`hover:text-[#D23B22] transition-all duration-200 ${pathname === '/why-ygb' ? 'text-[#D23B22] underline decoration-wavy decoration-2 underline-offset-4 font-black' : ''}`}>✦ Why YGB</Link>
              <Link href="/jukebox" className={`hover:text-[#D23B22] transition-all duration-200 ${pathname === '/jukebox' ? 'text-[#D23B22] underline decoration-wavy decoration-2 underline-offset-4 font-black' : ''}`}>✦ Strategic Pillars</Link>
              <Link href="/raise-issue" className={`hover:text-[#D23B22] transition-all duration-200 ${pathname === '/raise-issue' ? 'text-[#D23B22] underline decoration-wavy decoration-2 underline-offset-4' : ''}`}>✦ Raise Issue</Link>
              <Link href="/register" className={`hover:text-[#D23B22] transition-all duration-200 ${pathname === '/register' ? 'text-[#D23B22] underline decoration-wavy decoration-2 underline-offset-4' : ''}`}>✦ Stamp Office</Link>
            </div>
            
            {/* 3. RIGHT SIDE: Join Movement CTA (Fixed width limits) */}
            <div className="shrink-0 w-full xl:w-auto">
              <Link href="/register" className="block text-center bg-[#E5A128] text-[#1C1310] border-4 border-black font-black px-6 py-3 uppercase brutal-shadow text-xs tracking-wider font-mono hover:bg-amber-500 transition-all whitespace-nowrap cursor-pointer">
                Join Movement →
              </Link>
            </div>

          </header>

          {/* MAIN PAGE SLOTS */}
          <div className="flex-grow bg-[#F5F2EB]/50">{children}</div>

          {/* UTILITY FOOTER LOG */}
          <footer className="bg-[#1C1310] text-[#F5F2EB] p-6 font-mono text-[11px] text-center border-t-4 border-[#1C1310] grid grid-cols-1 md:grid-cols-2 gap-4">
            <p className="text-left text-gray-400 font-bold">© 2026 Young Generation Bharat (YGB) • Public Sector Initiative Node.</p>
            <p className="md:text-right text-[#DF9F28]">Viksit Bharat Transition Framework // System: Stable</p>
          </footer>
        </div>
      </body>
    </html>
  );
}