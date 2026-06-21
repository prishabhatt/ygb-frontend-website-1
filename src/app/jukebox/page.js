'use client';
import React, { useState } from 'react';

const TRACKS = [
  { 
    id: 1, 
    title: "Startups & Entrepreneurship", 
    desc: "Fostering a culture of fearless innovation by bridging the gap between raw student ideas and market-ready execution. We provide robust incubation structures, direct access to elite founder networks, technical mentorship, and early-stage resources to transform grassroots concepts into scalable, self-sustaining economic engines.", 
    tag: "Growth Engine", 
    cat: "creative", 
    code: "UNIT-01", 
    icon: "🚀", 
    img: "/startup_enter.jpg" 
  },
  { 
    id: 2, 
    title: "Good Governance & Public Policy", 
    desc: "Actively mobilizing the next generation of civic leaders to participate directly in public policy frameworks, governance systems, and administrative transparency. Through structured policy bootcamps, advocacy models, and local civic audits, we empower youth to analyze, critique, and co-create data-backed optimization blueprints for national progress.", 
    tag: "Civic Strategic", 
    cat: "civic", 
    code: "UNIT-02", 
    icon: "🏛️", 
    img: "/governance.png" 
  },
  { 
    id: 3, 
    title: "Sustainability", 
    desc: "Accelerating youth-driven ecological accountability by staging impactful localized initiatives targeted at climate resilience, renewable energy paths, waste minimization, and conservation ecosystems. This vertical builds execution frameworks for students to engineer actionable solutions to pressing environmental challenges within community zones.", 
    tag: "Civic Strategic", 
    cat: "civic", 
    code: "UNIT-03", 
    icon: "🌱", 
    img: "/sustainable.jpeg" 
  },
  { 
    id: 4, 
    title: "Art & Culture", 
    desc: "Preserving and expanding India's rich civilizational legacy by empowering young creators, writers, and digital artists to reinvent traditional storytelling methods. By linking historical cultural pride with modern multimedia mediums, we establish dynamic creative channels that project native narratives onto a global canvas.", 
    tag: "Growth Engine", 
    cat: "creative", 
    code: "UNIT-04", 
    icon: "🎨", 
    img: "/art.jpg" 
  },
  { 
    id: 5, 
    title: "Global Diplomacy & Youth Leadership", 
    desc: "Cultivating a highly articulate cohort of young diplomatic leaders anchored deeply in core Indian ethos, ready to navigate complex international relations and global forums. We focus on strategic negotiation protocols, cross-border collaborative policies, and leadership pipelines that advocate for a multi-polar, values-driven world order.", 
    tag: "Civic Strategic", 
    cat: "civic", 
    code: "UNIT-05", 
    icon: "🌏", 
    img: "/youth_leader.jpeg" 
  },
  { 
    id: 6, 
    title: "Sports & Adventure", 
    desc: "Building societal resilience, absolute grit, and strategic collaborative mechanics by introducing high-performance sports environments and structural outdoor leadership challenges. We aim to identify grassroots athletic potential, catalyze infrastructure optimizations, and instil lifelong collective discipline across student bodies.", 
    tag: "Growth Engine", 
    cat: "creative", 
    code: "UNIT-06", 
    icon: "🏆", 
    img: "/sports.jpg" 
  },
  { 
    id: 7, 
    title: "Advanced Technology & AI", 
    desc: "Spearheading state-of-the-art technological sovereignty by engineering localized neural models, regional language translation layers, and customized edge computing configurations. This division trains software architects to build secure, transparent, and native AI engines designed to run efficiently on domestic infrastructure networks.", 
    tag: "Tech Division", 
    cat: "tech", 
    code: "UNIT-07", 
    icon: "🤖", 
    img: "/AI.jpeg" 
  },
  { 
    id: 8, 
    title: "Science & Technology", 
    desc: "Translating fundamental scientific breakthroughs into applied high-output industrial assets. By linking laboratory experimentation directly with domestic manufacturing lines, this vertical designs scalable solutions across chemical sciences, advanced hardware design, material engineering, and structural software architecture.", 
    tag: "Tech Division", 
    cat: "tech", 
    code: "UNIT-08", 
    icon: "🔬", 
    img: "/science.jpeg" 
  },
  { 
    id: 9, 
    title: "Research & Development (R&D)", 
    desc: "Providing an elite, institutional-grade playground for youth-led quantitative inquiry, proprietary experimentation, and root-cause problem solving. We equip young investigators with the methodologies required to secure technical patents, compile actionable case studies, and generate high-impact intellectual property tailored for national systemic gaps.", 
    tag: "Tech Division", 
    cat: "tech", 
    code: "UNIT-09", 
    icon: "📊", 
    img: "/research.jpeg" 
  },
  { 
    id: 10, 
    title: "Career & Skill Development", 
    desc: "Systematically upgrading student networks by driving advanced competencies in digital craftsmanship, agile software engineering sprints, and data-backed business management models. We clear structural employability blockages by certifying technical minds in elite market-relevant trades and self-starting operational frameworks.", 
    tag: "Growth Engine", 
    cat: "creative", 
    code: "UNIT-10", 
    icon: "💼", 
    img: "/career.jpg" 
  },
  { 
    id: 11, 
    title: "National Security & Strategic Affairs", 
    desc: "Immersing technical assets and keen strategic minds into the domains of cyber threat identification, critical perimeter monitoring, geopolitical data analysis, and civil defense layout design. This division fosters elite tactical readiness and deep analytical comprehension regarding modern unconventional warfare configurations.", 
    tag: "Civic Strategic", 
    cat: "civic", 
    code: "UNIT-11", 
    icon: "🛡️", 
    img: "/national_security.jpg" 
  },
  { 
    id: 12, 
    title: "Financial Literacy & Economic Leadership", 
    desc: "Democratizing macroeconomic insights, equity investment frameworks, and personal fiscal management architectures for student communities. This initiative empowers the next wave of capital allocators to design generation-defining wealth engines, interpret complex financial markets, and master modern asset management flows.", 
    tag: "Growth Engine", 
    cat: "creative", 
    code: "UNIT-12", 
    icon: "🪙", 
    img: "/financial_literacy.jpg" 
  },
  { 
    id: 13, 
    title: "Media, Communication & Digital Content", 
    desc: "Disrupting conventional narrative patterns by engineering high-fidelity sovereign media pipelines, investigative development journalism, and impactful digital distribution strategies. We train content specialists to articulate intricate nation-building projects cleanly, neutralizing misinformation vectors through authentic facts.", 
    tag: "Growth Engine", 
    cat: "creative", 
    code: "UNIT-13", 
    icon: "📣", 
    img: "/media.jpg" 
  }
];

export default function JukeboxPage() {
  const [activeTrack, setActiveTrack] = useState(TRACKS[0]);
  const [filter, setFilter] = useState('all');

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      
      {/* SECTION HEADER BAR */}
      <div className="bg-[#E5A128] border-4 border-black p-6 brutal-shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="font-mono text-xs uppercase bg-[#1C1310] text-white px-2 py-0.5 font-bold">SOVEREIGN ALLIANCE PLAYLIST INDEX</span>
          <h2 className="serif-font text-3xl md:text-5xl font-black text-[#1C1310] uppercase leading-none mt-1">THE 13 KEY VERTICALS</h2>
        </div>
        
        {/* Filter Tab Circles */}
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {['all', 'tech', 'civic', 'creative'].map(c => (
            <button 
              key={c} 
              onClick={() => setFilter(c)} 
              className={`border-2 border-black rounded-[50%] px-4 py-2 font-black text-[11px] transition-all cursor-pointer ${filter === c ? 'bg-[#1C1310] text-white rotate-[-2deg]' : 'bg-white text-black hover:bg-neutral-50'}`}
            >
              {c === 'all' ? 'ALL COMPACTS' : c.toUpperCase() + ' BANDS'}
            </button>
          ))}
        </div>
      </div>

      {/* CORE DISPLAY INTERFACE WORKING COMPONENT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* Left Side Active Track Monitor Container (Symmetrical Equal-Width Window) */}
        <div className="bg-[#FAF7F2] border-4 border-black p-6 brutal-shadow space-y-6 flex flex-col justify-between lg:h-[620px]">
          <div>
            <span className="font-mono text-[10px] text-gray-500 uppercase font-black tracking-widest block border-b border-gray-300 pb-2 mb-4">● TUNED MODULE DEPLOY STATE</span>
            
            {/* UPSCALED PICTURE DISC VINYL ELEMENT */}
            <div className="relative w-72 h-72 mx-auto group flex items-center justify-center my-2 select-none">
              
              {/* Outer Edge Accent Drop Layer */}
              <div className="absolute inset-0 rounded-full border-4 border-black bg-neutral-900 brutal-shadow-sm translate-x-1 translate-y-1 -z-10"></div>

              {/* Rotating Picture Disc Body */}
              <div 
                className="absolute inset-0 rounded-full border-4 border-black overflow-hidden bg-neutral-950 flex items-center justify-center animate-spin"
                style={{ animationDuration: '20s' }}
              >
                
                {/* DYNAMIC RECORD BACKGROUND IMAGE */}
                <img 
                  src={activeTrack.img} 
                  alt={activeTrack.title}
                  className="w-full h-full object-cover opacity-85 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-300 scale-105"
                />

                {/* HIGH-FIDELITY OVERLAYS */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none mix-blend-screen"></div>
                <div className="absolute inset-3 rounded-full border border-black/25 pointer-events-none"></div>
                <div className="absolute inset-8 rounded-full border border-black/20 pointer-events-none"></div>
                <div className="absolute inset-14 rounded-full border border-black/15 pointer-events-none"></div>
                <div className="absolute inset-20 rounded-full border border-black/10 pointer-events-none"></div>
                <div className="absolute inset-26 rounded-full border border-black/5 pointer-events-none"></div>
              </div>

              {/* PERFECTLY CENTERED STATIONARY IDENTIFICATION BADGE */}
              <div className="absolute w-24 h-24 bg-[#E5A128] rounded-full border-4 border-black flex flex-col items-center justify-center text-center p-2 font-mono font-black text-[9px] uppercase text-black z-10 brutal-shadow-sm pointer-events-none">
                <span className="tracking-tight text-amber-950 text-[10px]">{activeTrack.code}</span>
                <span className="text-[6px] text-neutral-900/80 tracking-widest mt-0.5 font-bold">YGB PRO</span>
                
                {/* Turntable Spindle Center Hole */}
                <div className="w-3 h-3 rounded-full bg-[#FAF7F2] border-2 border-black mt-2 shadow-inner"></div>
              </div>

            </div>
          </div>

          {/* Active Metadata Box Below Disk */}
          <div className="bg-[#F5F2EB] p-4 border-2 border-black rounded-sm space-y-2 font-mono text-xs mt-auto overflow-y-auto max-h-[160px] custom-scrollbar">
            <span className="bg-[#D23B22] text-white px-2 py-0.5 font-bold uppercase text-[9px] border border-black inline-block">{activeTrack.tag}</span>
            <h3 className="serif-font text-2xl font-black text-[#1C1310] leading-none tracking-tight">{activeTrack.title}</h3>
            <p className="text-gray-700 leading-relaxed font-bold pt-1">{activeTrack.desc}</p>
          </div>
        </div>

        {/* Right Side Track Rack (Perfect Symmetrical Height & Width Window with Scroll) */}
        <div className="border-4 border-black bg-white brutal-shadow flex flex-col lg:h-[620px]">
          {/* Header remains fixed at the top */}
          <div className="bg-[#1C1310] text-[#F5F2EB] p-3 font-mono text-[10px] flex justify-between uppercase tracking-wider font-black shrink-0">
            <span>Sovereign Target Track Unit Allocation</span>
            <span>Band Segment</span>
          </div>

          {/* Scrolling Track Content Rack */}
          <div className="overflow-y-auto flex-1 divide-y-2 divide-black">
            {TRACKS.filter(t => filter === 'all' || t.cat === filter).map(t => (
              <div 
                key={t.id} 
                onClick={() => setActiveTrack(t)} 
                className={`p-4 bg-[#FAF7F2] hover:bg-amber-50/60 flex justify-between items-center cursor-pointer transition-colors group ${activeTrack.id === t.id ? 'bg-amber-50/80' : ''}`}
              >
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-xs font-black text-gray-400 group-hover:text-[#D23B22]">{t.id < 10 ? `0${t.id}` : t.id}</span>
                  <div className="w-8 h-8 bg-[#D23B22] text-white rounded-full border border-black flex items-center justify-center font-mono font-bold text-xs group-hover:scale-105 transition-transform">
                    {activeTrack.id === t.id ? '■' : '▶'}
                  </div>
                  <div>
                    <h4 className="serif-font font-black text-base text-[#1C1310] leading-tight group-hover:text-[#D23B22] transition-colors">{t.title}</h4>
                    <p className="font-mono text-[10px] text-gray-400 font-bold">{t.code} // {t.icon}</p>
                  </div>
                </div>
                <span className="font-mono text-[9px] font-black bg-[#EFEBE0] border border-black px-2 py-1 uppercase text-gray-700">{t.tag}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
      
      {/* FOOTER */}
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
                <li><a href="#" className="hover:text-[#1C1310] hover:underline">Join Movement</a></li>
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
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22.336 22.336 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202h3.312z"/>
                </svg>
              </a>
              <a href="#" className="w-11 h-11 bg-[#E8F7FE] border-2 border-[#1D9BF0] transition-transform hover:scale-105 flex items-center justify-center text-[#1D9BF0] rounded-xl" aria-label="Twitter">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="w-11 h-11 bg-[#FFF0F5] border-2 border-[#E1306C] transition-transform hover:scale-105 flex items-center justify-center text-[#E1306C] rounded-xl" aria-label="Instagram">
                <svg className="w-5 h-5 stroke-current fill-none" strokeWidth="2.2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="w-11 h-11 bg-[#EBF3FA] border-2 border-[#0077B5] transition-transform hover:scale-105 flex items-center justify-center text-[#0077B5] rounded-xl" aria-label="LinkedIn">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="w-11 h-11 bg-[#FFEBEB] border-2 border-[#FF0000] transition-transform hover:scale-105 flex items-center justify-center text-[#FF0000] rounded-xl" aria-label="YouTube">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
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
  );
}