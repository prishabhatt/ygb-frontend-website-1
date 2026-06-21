'use client';
import React, { useState } from 'react';

// Centralized allocation data for all 13 Sovereign Verticals
const VERTICALS = [
  { id: 1, title: "Startups & Entrepreneurship", code: "UNIT-01" },
  { id: 2, title: "Good Governance & Public Policy", code: "UNIT-02" },
  { id: 3, title: "Sustainability", code: "UNIT-03" },
  { id: 4, title: "Art & Culture", code: "UNIT-04" },
  { id: 5, title: "Global Diplomacy & Youth Leadership", code: "UNIT-05" },
  { id: 6, title: "Sports & Adventure", code: "UNIT-06" },
  { id: 7, title: "Advanced Technology & AI", code: "UNIT-07" },
  { id: 8, title: "Science & Technology", code: "UNIT-08" },
  { id: 9, title: "Research & Development (R&D)", code: "UNIT-09" },
  { id: 10, title: "Career & Skill Development", code: "UNIT-10" },
  { id: 11, title: "National Security & Strategic Affairs", code: "UNIT-11" },
  { id: 12, title: "Financial Literacy & Economic Leadership", code: "UNIT-12" },
  { id: 13, title: "Media, Communication & Digital Content", code: "UNIT-13" }
];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("Prisha Bhatt");
  const [email, setEmail] = useState("prisha@ygb.org.in");
  const [sector, setSector] = useState("Advanced Technology & AI");

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* MAIN CONTENT AREA */}
      <div className="p-6 md:p-12 max-w-3xl mx-auto w-full animate-fadeIn flex-grow">
        <div className="bg-white border-4 border-black p-6 brutal-shadow space-y-6">
          
          {/* PROGRESS STEPPER HEADER */}
          <div className="flex justify-between items-center border-b-2 border-gray-200 pb-4">
            <div>
              <span className="font-mono text-[10px] uppercase font-black tracking-widest text-[#D23B22]">REGISTRATION COMPASS</span>
              <h3 className="serif-font text-2xl font-black text-[#1C1310]">
                Step {step} of 3 - {step === 1 ? 'Profile Bounds' : step === 2 ? 'Sector Focus' : 'Sovereign Dispatch'}
              </h3>
            </div>
            <div className="w-14 h-14 rounded-full border-4 border-black bg-[#E5A128] flex items-center justify-center font-mono font-black text-sm">
              {step === 1 ? '33%' : step === 2 ? '66%' : '100%'}
            </div>
          </div>

          {/* STEP 1: INITIAL DETAILS */}
          {step === 1 && (
            <div className="space-y-4 font-mono text-xs">
              <div>
                <label className="block font-bold mb-1">ENTER CHANGEMAKER NAME:</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  className="w-full bg-[#FAF7F2] border-2 border-black p-3 font-bold focus:outline-none" 
                />
              </div>
              <div>
                <label className="block font-bold mb-1">SECURE DISPATCH EMAIL:</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  className="w-full bg-[#FAF7F2] border-2 border-black p-3 font-bold focus:outline-none" 
                />
              </div>
              <button 
                onClick={() => setStep(2)} 
                className="w-full bg-[#D23B22] text-white font-bold py-3.5 border-2 border-black uppercase brutal-shadow-sm cursor-pointer hover:bg-[#b8321b] transition-colors"
              >
                PROCEED TO SECTOR FOCUS ➔
              </button>
            </div>
          )}

          {/* STEP 2: FOCUS SECTOR TARGETS */}
          {step === 2 && (
            <div className="space-y-4 font-mono text-xs">
              <div>
                <label className="block font-bold mb-1">CHOOSE STRATEGIC SECTOR PLUG:</label>
                <select 
                  value={sector} 
                  onChange={e => setSector(e.target.value)} 
                  className="w-full bg-[#FAF7F2] border-2 border-black p-3 font-bold focus:outline-none uppercase cursor-pointer"
                >
                  {VERTICALS.map((v) => (
                    <option key={v.id} value={v.title} className="bg-white text-black py-1">
                      {v.title} // [{v.code}]
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex space-x-3">
                <button 
                  onClick={() => setStep(1)} 
                  className="w-1/3 bg-gray-200 border-2 border-black font-bold uppercase py-3 cursor-pointer hover:bg-gray-300 transition-colors"
                >
                  Back
                </button>
                <button 
                  onClick={() => setStep(3)} 
                  className="w-2/3 bg-[#D23B22] text-white border-2 border-black font-bold uppercase py-3 brutal-shadow-sm cursor-pointer hover:bg-[#b8321b] transition-colors"
                >
                  GENERATE PASSPORT DISPATCH ➔
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: DYNAMIC TICKET CARD ENGRAVER */}
          {step === 3 && (
            <div className="space-y-6 text-center pt-2">
              <h4 className="serif-font text-2xl font-black text-emerald-800">PASSPORT STAMP VERIFIED</h4>
              <div className="bg-[#FAF7F2] border-4 border-black brutal-shadow p-6 max-w-xs mx-auto text-black relative overflow-hidden">
                <div className="border-2 border-dashed border-black p-4 bg-white space-y-3">
                  <div className="flex justify-between font-mono text-[9px] font-bold text-gray-400">
                    <span>REG: #YGB-2026-X</span>
                    <span>● COMPLETED</span>
                  </div>
                  
                  <div className="w-16 h-16 rounded-full mx-auto border-2 border-black overflow-hidden select-none">
                    <img 
                      src="/passport.jpg" 
                      alt="World Map" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-0.5 font-mono text-xs text-left">
                    <p className="text-[8px] text-gray-400 uppercase">Pioneer Handle:</p>
                    <h5 className="font-black text-base text-[#1C1310] uppercase">{name}</h5>
                    <p className="text-[8px] text-gray-400 uppercase mt-2">Active Sector Deployment:</p>
                    <h5 className="font-black text-xs text-[#D23B22] uppercase">{sector}</h5>
                  </div>
                  <div className="border-t-2 border-black pt-2 flex justify-between font-mono text-[9px] font-bold">
                    <span>GUJARAT DIVISION</span>
                    <span className="bg-[#1C1310] text-[#E5A128] px-1">PASSED</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setStep(1)} 
                className="w-full bg-[#1C1310] text-white font-mono text-xs font-bold uppercase py-3.5 cursor-pointer hover:bg-neutral-800 transition-colors"
              >
                Register Another Identity ➔
              </button>
            </div>
          )}
        </div>
      </div>

      {/* HARDCODED FOOTER */}
      <div className="px-4 md:px-8 pb-8">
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

    </div>
  );
}