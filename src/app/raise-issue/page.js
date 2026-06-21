'use client';
import React, { useState, useEffect, useRef } from 'react';

export default function RaiseIssuePage() {
  const [issuesLog, setIssuesLog] = useState([
    { 
      id: 1, 
      handle: "PRIYA_09", 
      category: "AI Systems Deficit", 
      urgency: "CRITICAL", 
      text: "Lack of localized datasets configured for regional rural language dialects in Saurashtra tracking zones." 
    },
    { 
      id: 2, 
      handle: "KABIR_DEV", 
      category: "Incubation Delay", 
      urgency: "MEDIUM", 
      text: "Hardware allocation pipelines stalled at secondary industrial checkpoint zones near Kutch border loops." 
    },
    { 
      id: 3, 
      handle: "AARAV_GNR", 
      category: "Civic Infrastructure Gap", 
      urgency: "LOW", 
      text: "Persistent fiber-backhaul throttling across semi-urban knowledge hubs near the Gandhinagar tech corridor, interrupting edge-node cluster synchronization." 
    },
    
  ]);
  const [handle, setHandle] = useState("");
  const [category, setCategory] = useState("AI & Technology Bug");
  const [text, setText] = useState("");
  const [urgency, setUrgency] = useState("MEDIUM");
  const [agreed, setAgreed] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId, phase = 0;

    const draw = () => {
      if (!canvas) return;
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath(); ctx.lineWidth = 2; ctx.strokeStyle = '#E05326';
      for (let x = 0; x < canvas.width; x++) {
        const y = (canvas.height / 2) + Math.sin(x * 0.08 + phase) * 8 * Math.cos(x * 0.01);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke(); phase += 0.08; animationId = requestAnimationFrame(draw);
    };
    draw(); return () => cancelAnimationFrame(animationId);
  }, []);

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!agreed || !handle || !text) return alert("Verify parameters & authorize sovereign dispatch bounds.");
    const newLog = {
      id: Date.now(),
      handle: handle.toUpperCase().replace(/\s+/g, '_'),
      category,
      urgency,
      text
    };
    setIssuesLog([newLog, ...issuesLog]);
    setHandle(""); setText("");
  };

  return (
    <>
      <div className="p-4 md:p-8 max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-6 animate-fadeIn items-stretch">
        
        {/* LEFT COLUMN: THE INTERACTIVE INPUT TERMINAL */}
        <section className="xl:col-span-7 bg-[#FAF7F2] border-4 border-black p-6 brutal-shadow-orange relative">
          <div className="absolute inset-0 halftone-bg pointer-events-none"></div>
          <div className="relative z-10 space-y-4 font-mono text-xs text-[#1C1310]">
            <span className="bg-[#D23B22] text-white px-2 py-0.5 border border-black uppercase font-bold text-[10px]">SOVEREIGN GRIEVANCE GATEWAY</span>
            <h2 className="serif-font text-4xl font-black text-[#1C1310] leading-none uppercase">
              Raise Your <span className="italic font-normal text-[#D23B22]">Voice.</span>
            </h2>
            <p className="text-sm text-gray-600 font-bold leading-relaxed">
              Every great movement started with someone identifying a broken loop. Submit your localized deficit logs, incubation roadblocks, or policy constraints directly onto the public tracker ledger.
            </p>

            <form onSubmit={handleBroadcast} className="space-y-4 pt-2 font-bold">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-500 mb-1 uppercase">1. Author Handle ID:</label>
                  <input type="text" value={handle} onChange={e => setHandle(e.target.value)} placeholder="e.g. ARJUN_MEHTA" className="w-full bg-white border-2 border-black p-3 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-gray-500 mb-1 uppercase">2. Categorize Bug Parameters:</label>
                  <select value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-white border-2 border-black p-3 focus:outline-none">
                    <option>AI & Technology Bug</option>
                    <option>Public Policy Constraint</option>
                    <option>Venture Foundry Roadblock</option>
                    <option>Civic Infrastructure Gap</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-500 mb-1 uppercase">3. Set Urgency Band:</label>
                <div className="flex space-x-4 pt-1">
                  {['LOW', 'MEDIUM', 'CRITICAL'].map(u => (
                    <label key={u} className="flex items-center space-x-2 cursor-pointer">
                      <input type="radio" name="urgency" value={u} checked={urgency === u} onChange={e => setUrgency(e.target.value)} className="text-[#D23B22] focus:ring-0" />
                      <span className={`px-2 py-0.5 border border-black ${u === 'CRITICAL' ? 'bg-red-100 text-red-800' : u === 'MEDIUM' ? 'bg-amber-100 text-amber-800' : 'bg-gray-100'}`}>{u}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-500 mb-1 uppercase">4. Comprehensive Deficit Breakdown:</label>
                <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Type granular description of parameters..." className="w-full h-24 bg-white border-2 border-black p-3 focus:outline-none resize-none" />
              </div>

              <label className="flex items-start space-x-2 text-[12px] text-gray-700 cursor-pointer">
                <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-0.5 border-2 border-black text-[#D23B22] focus:ring-0" />
                <span>I acknowledge this entry is free, lifelong, non-corporate, and indexed directly for Viksit Bharat optimization frameworks.</span>
              </label>

              <button type="submit" className="w-full bg-[#1C1310] text-white border-2 border-black py-4 uppercase tracking-widest brutal-shadow-sm active:translate-y-[2px] transition-all cursor-pointer">
                BROADCAST LOG ONTO SECURE LEDGER ➔
              </button>
            </form>
          </div>
        </section>

        {/* RIGHT COLUMN: THE LIVE STATUS TRACKER CONSOLE */}
        <section className="xl:col-span-5 flex flex-col h-full">
          
          {/* Dynamic Log Queue display - height set to h-full to stretch equally with the left side */}
          <div className="bg-[#1C1310] text-[#FAF7F2] border-4 border-black p-4 brutal-shadow font-mono text-xs flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                <span className="text-[#DF9F28] font-black">⚡ PUBLIC DISPATCH LEDGER</span>
                <span className="text-[10px] font-bold text-red-400 animate-pulse">● LOGGING ACTIVE</span>
              </div>
              
              {/* Removed overflow-y-auto and max-h-64 so items display completely inline */}
              <div className="space-y-4">
                {issuesLog.map(i => (
                  <div key={i.id} className="border-b border-neutral-800 pb-3 last:border-0 space-y-1">
                    <div className="flex justify-between text-[11px] text-gray-400 font-bold">
                      <span>Pioneer: <span className="text-[#DF9F28]">@{i.handle}</span></span>
                      <span className={`px-1.5 py-0.2 border text-[9px] ${i.urgency === 'CRITICAL' ? 'bg-red-950 text-red-400 border-red-900' : 'bg-neutral-800 text-neutral-400 border-neutral-700'}`}>{i.urgency}</span>
                    </div>
                    <p className="text-gray-500 text-[10px] uppercase font-black">// Core Classification: {i.category}</p>
                    <p className="text-gray-300 text-xs font-medium leading-normal">{i.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-neutral-800 pt-4 mt-4 text-[9px] text-center text-gray-500 uppercase font-bold tracking-widest">
              Painfully accountable — by design.
            </div>
          </div>

        </section>
        
      </div>

      {/* HARDCODED FOOTER */}
      <div className="px-4 md:px-8 pb-8 mt-12 w-full max-w-7xl mx-auto">
        <footer className="border-4 border-[#1C1310] bg-[#FAF7F2] brutal-shadow p-6 md:p-10 font-mono text-[#1C1310] rounded-sm space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white border-2 border-[#1C1310] flex items-center justify-center font-black text-[#D23B22] text-xl rounded-xs brutal-shadow-sm rotate-[-2deg]">
                  🇮🇳
                </div>
                <h3 className="serif-font text-3xl font-black tracking-tight text-[#1C1310]">YGB</h3>
              </div>
              <p className="text-xs font-bold text-gray-700 leading-relaxed max-w-sm">
                Empowering India's youth to create meaningful change through community action and grassroots leadership.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="flex items-center space-x-1 bg-white border-2 border-[#1C1310] text-[10px] font-black px-2.5 py-1 rounded-full brutal-shadow-sm">
                  <span className="text-[#D23B22]">📍</span>
                  <span>15 DISTRICTS ACTIVATED</span>
                </span>
                <span className="flex items-center space-x-1 bg-white border-2 border-[#1C1310] text-[10px] font-black px-2.5 py-1 rounded-full brutal-shadow-sm">
                  <span className="text-[#E5A128]">👥</span>
                  <span>33 YOUTH LEADERS</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs font-bold">
              <div className="space-y-3">
                <h4 className="text-sm font-black text-[#D23B22] uppercase tracking-wider flex items-center space-x-1">
                  <span>⚡</span> <span>Movement</span>
                </h4>
                <ul className="space-y-2 text-gray-600">
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">About YGB</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline"><span>Join Movement</span></a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">YGB Circles</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Impact Stories</a></li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-black text-[#1B313F] uppercase tracking-wider flex items-center space-x-1">
                  <span>🎯</span> <span>Get Involved</span>
                </h4>
                <ul className="space-y-2 text-gray-600">
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Challenges</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Skill Building</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Community</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Events</a></li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-black text-[#E5A128] uppercase tracking-wider flex items-center space-x-1">
                  <span>📖</span> <span>Learn</span>
                </h4>
                <ul className="space-y-2 text-gray-600">
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Learning Hub</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Resources</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Blog</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Media Kit</a></li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-black text-emerald-800 uppercase tracking-wider flex items-center space-x-1">
                  <span>❤️</span> <span>Support</span>
                </h4>
                <ul className="space-y-2 text-gray-600">
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Contact</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">FAQ</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Partner With Us</a></li>
                  <li><a href="#" className="hover:text-[#1C1310] hover:underline">Feedback</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-b-2 border-dashed border-[#1C1310]"></div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold">
            <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-start">
              <span className="font-black text-sm">Follow Us:</span>
              <div className="flex space-x-2">
                <a href="#" className="w-11 h-11 bg-[#EBF3FF] border-2 border-[#1877F2] transition-transform hover:scale-105 flex items-center justify-center text-[#1877F2] rounded-xl" aria-label="Facebook">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22.336 22.336 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202h3.312z"/></svg>
                </a>
                <a href="#" className="w-11 h-11 bg-[#E8F7FE] border-2 border-[#1D9BF0] transition-transform hover:scale-105 flex items-center justify-center text-[#1D9BF0] rounded-xl" aria-label="Twitter">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="#" className="w-11 h-11 bg-[#FFF0F5] border-2 border-[#E1306C] transition-transform hover:scale-105 flex items-center justify-center text-[#E1306C] rounded-xl" aria-label="Instagram">
                  <svg className="w-5 h-5 stroke-current fill-none" strokeWidth="2.2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="#" className="w-11 h-11 bg-[#EBF3FA] border-2 border-[#0077B5] transition-transform hover:scale-105 flex items-center justify-center text-[#0077B5] rounded-xl" aria-label="LinkedIn">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" className="w-11 h-11 bg-[#FFEBEB] border-2 border-[#FF0000] transition-transform hover:scale-105 flex items-center justify-center text-[#FF0000] rounded-xl" aria-label="YouTube">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-gray-500 text-[11px] font-bold w-full md:w-auto justify-center md:justify-end text-center">
              <span>© 2026 YGB Movement. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <a href="#" className="hover:text-[#1C1310] hover:underline">Privacy Policy</a>
              <span className="hidden sm:inline">•</span>
              <a href="#" className="hover:text-[#1C1310] hover:underline">Terms of Service</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}