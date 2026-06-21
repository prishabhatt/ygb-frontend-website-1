'use client';
import React, { useState } from 'react';

// ==========================================
// THE SPARK TIMELINE ARCHIVE DATA (image_55c9e4.png)
// ==========================================
const TIMELINE_EVENTS = [
  { year: "2020", title: "The Spark Foundation", desc: "Born out of clear vision parameters to channel localized youth power into core nation-building models. Established base philosophy arrays.", icon: "🎯" },
  { year: "2021-2022", title: "Building Momentum", desc: "Expanded across multiple operational states, constructing deep grassroots networks and securing government alignment parameters.", icon: "🚀" },
  { year: "2023-2024", title: "National Movement", desc: "Achieved nationwide footprint matrix with formal ministerial recognition, active across hundreds of local districts.", icon: "🏛️" },
  { year: "2025-2026", title: "Leading Change", desc: "Positioned as Bharat's premier youth innovation system, driving verified structural impact indexes with material research targets.", icon: "⚡" }
];

// ==========================================
// VALUES IN ACTION MATRIX (image_55c9c6.png)
// ==========================================
const STRATEGIC_VALUES = [
  { title: "Youth-Led Innovation", metric: "12,847 Pledges", text: "Every single youth developer retains sovereign execution capability to build products that solve concrete systemic problems.", color: "brutal-shadow-orange" },
  { title: "Skill-First Frameworks", metric: "15,632 Pledges", text: "Practical engineering capability matrices, micro-trade tools, and digital craftsmanship take complete priority over static theoretical paper credits.", color: "brutal-shadow-navy" },
  { title: "Data-Driven Impact", metric: "8,744 Pledges", text: "We measure what matters, executing localized validation testing loops to let verifiable empirical evidence guide public strategy blueprints.", color: "brutal-shadow" }
];

export default function WhyYgbPage() {
  const [activeMilestone, setActiveMilestone] = useState(0);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-12 animate-fadeIn">
      
      {/* HEADER SECTION MANIFESTO INTRO */}
      <div className="bg-[#D23B22] border-4 border-black p-6 md:p-10 brutal-shadow relative text-[#FAF7F2]">
        <div className="absolute inset-0 vintage-halftone pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="font-mono text-xs uppercase bg-[#1C1310] text-[#FAF7F2] px-2.5 py-1 font-black border border-black inline-block">
            Sovereign Architecture Manifesto Block // Volume 1
          </span>
          <h2 className="serif-font text-5xl md:text-6xl font-black tracking-tight uppercase leading-none">
            Why We <span className="italic font-normal text-[#E5A128]">Exist.</span>
          </h2>
          <p className="font-mono text-xs md:text-sm text-gray-200 leading-relaxed font-bold">
            India's Gen Z is overqualified, active, and looking for real agency. YGB eliminates generic corporate loops and sets up direct pathways connecting grassroots talent with structural infrastructure, public sector parameters, and R&D backing.
          </p>
        </div>
      </div>

      {/* THREE-COLUMN STRATEGIC VALUES ROW (Replicating image_55c9c6 grid modules) */}
      <section className="space-y-6">
        <div className="text-center md:text-left">
          <span className="font-mono text-[10px] bg-[#1C1310] text-white px-2 py-0.5 uppercase font-bold">Core Directives Matrix</span>
          <h3 className="serif-font text-3xl font-black text-[#1C1310] mt-1">THE MANIFESTO PILLARS</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STRATEGIC_VALUES.map((v, idx) => (
            <div key={idx} className={`bg-white border-4 border-black p-5 flex flex-col justify-between transition-transform hover:translate-y-[-2px] ${v.color}`}>
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b border-dashed border-gray-300 pb-2">
                  <h4 className="serif-font font-black text-lg text-[#1C1310]">{v.title}</h4>
                  <span className="font-mono text-[9px] font-black bg-amber-100 border border-black px-1.5 py-0.5 text-[#E05326]">{v.metric}</span>
                </div>
                <p className="font-mono text-xs text-gray-600 leading-normal font-bold">{v.text}</p>
              </div>
              <div className="pt-4 font-mono text-[10px] text-gray-400 font-black">// ALLIANCE LOG CODE: v4-P0{idx+1}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TWO-COLUMN HISTORICAL RADIAL TIMELINE PANEL (Replicating image_55c9e4 journey data) */}
      <section className="border-4 border-black bg-[#FAF7F2] brutal-shadow grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-sm">
        
        {/* Left Grid Content Box */}
        <div className="lg:col-span-5 bg-[#1B313F] p-6 text-[#FAF7F2] flex flex-col justify-between border-b-4 lg:border-b-0 lg:border-r-4 border-black relative min-h-[380px]">
          <div className="absolute inset-0 vintage-halftone opacity-5 pointer-events-none"></div>
          
          <div className="space-y-4">
            <span className="font-mono text-[10px] bg-[#DF9F28] text-black px-2 py-0.5 border border-black font-black uppercase">THE IMPACT TRACKER RECORD</span>
            <h3 className="serif-font text-4xl font-black leading-none uppercase">The Evolution of <br/><span className="text-[#DF9F28] italic font-normal">Sovereign Power</span></h3>
            <p className="font-mono text-xs text-gray-300 leading-relaxed font-semibold">
              Trace how YGB scaled from a singular localized spark into India's largest youth-directed grassroots platform framework. Click the terminal selectors to navigate historical data epochs.
            </p>
          </div>

          <div className="bg-[#1C1310] border-2 border-neutral-700 p-4 font-mono text-xs rounded-xs space-y-1">
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Active Timeline Horizon Node:</p>
            <p className="text-[#DF9F28] text-sm font-black uppercase tracking-wide">Epoch {TIMELINE_EVENTS[activeMilestone].year} // {TIMELINE_EVENTS[activeMilestone].title}</p>
          </div>
        </div>

        {/* Right Grid Interactive Steps */}
        <div className="lg:col-span-7 divide-y-2 divide-black bg-white flex flex-col justify-center">
          {TIMELINE_EVENTS.map((event, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveMilestone(idx)}
              className={`p-4 flex gap-4 cursor-pointer transition-all ${activeMilestone === idx ? 'bg-amber-50/70 border-l-4 border-[#D23B22] pl-3' : 'bg-[#FAF7F2] hover:bg-neutral-50/50'}`}
            >
              <div className="w-12 h-12 bg-[#1C1310] text-white border-2 border-black rounded-full flex flex-col items-center justify-center shrink-0 font-mono font-black text-xs">
                <span>{event.icon}</span>
                <span className="text-[8px] text-[#DF9F28] mt-0.5">{event.year}</span>
              </div>
              
              <div className="space-y-1 font-mono text-xs text-[#1C1310]">
                <h4 className="serif-font font-black text-base leading-none uppercase">{event.title}</h4>
                {activeMilestone === idx ? (
                  <p className="text-gray-700 font-bold leading-normal text-[11px] pt-1 transition-all">{event.desc}</p>
                ) : (
                  <p className="text-gray-400 font-black text-[10px] uppercase tracking-tight">// CLICK TO RE-HYDRATE ARCHIVE CHANNELS</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM ACTION CTA PROMPT BOX */}
      <div className="bg-[#E5A128] border-4 border-black p-6 brutal-shadow-sm text-center font-mono text-xs font-bold text-[#1C1310] flex flex-col sm:flex-row justify-between items-center gap-4 rounded-xs">
        <div className="text-left space-y-1">
          <p className="uppercase text-[9px] bg-white border border-black px-1.5 py-0.5 inline-block font-black">Status Target: Ready</p>
          <h4 className="serif-font font-black text-xl leading-none">READY TO SYSTEMATICALLY ARCHITECT THE FUTURE?</h4>
        </div>
        <button onClick={() => window.location.href='/register'} className="bg-[#1C1310] text-[#FAF7F2] border-2 border-black px-6 py-3 text-xs uppercase font-black brutal-shadow-sm hover:bg-neutral-800 transition-all cursor-pointer">
          SECURE YOUR SWARM PASSPORT CARD ➔
        </button>
      </div>

    </div>
  );
}