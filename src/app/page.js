'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Lightbulb, Rocket, Globe, Radio, Activity, Ticket, Newspaper, Video } from 'lucide-react';

function YGBLogo({ className = "w-12 h-12" }) {
  return (
    <svg viewBox="0 0 200 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ygbBrandGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D23B22" />
          <stop offset="50%" stopColor="#E5A128" />
          <stop offset="100%" stopColor="#D23B22" />
        </linearGradient>
      </defs>
      <path d="M 100,50 C 75,15 30,15 30,50 C 30,85 75,85 100,50 C 125,15 170,15 170,50 C 170,85 125,85 100,50 Z" stroke="url(#ygbBrandGradient)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="100,22 128,50 100,78 72,50" fill="#FAF7F2" stroke="#1C1310" strokeWidth="2.5" />
      <circle cx="100" cy="50" r="5.5" fill="#D23B22" stroke="#1C1310" strokeWidth="1.5" />
    </svg>
  );
}

// ==========================================
// KNOWLEDGE BASE
// ==========================================
const FAQ_ITEMS = [
  { id: 1, keywords: ["what is", "who are you", "ygb", "movement", "about"], question: "What is Young Generation Bharat (YGB)?", answer: "YGB is a comprehensive national youth movement authorized as a premier Gujarat Government Enterprise. It acts as an open, structured launchpad linking student builders, deep researchers, and early founders directly with state incubation, public policy clusters, and micro-grant pipelines." },
  { id: 2, keywords: ["eligible", "join", "who can", "apply", "student", "creator"], question: "Who is eligible to join and broadcast to the swarm?", answer: "Any student builder, open source developer, independent researcher, or young creator across Bharat. If you are focused on building sovereign tech, optimizing regional infrastructure, or breaking out of default corporate career loops, you are eligible." },
  { id: 3, keywords: ["grant", "money", "ledger", "funding", "system", "red tape"], question: "How do the micro-grants and public ledger system function?", answer: "To eliminate corporate red tape and middle-man interference, every deployment node validation, active regional milestone, and micro-grant tracking log is published directly onto a transparent, public ledger architecture." },
  { id: 4, keywords: ["pillar", "tracking", "vector", "ai", "hardware", "foundry"], question: "What do the different tracking structural pillars represent?", answer: "We separate developmental directives into four functional vectors: AI and Advanced Technology, Venture Foundry Core, Public Council and Policy, and Sovereign Hardware Bureau." },
  { id: 5, keywords: ["node", "recognized", "state", "infrastructure", "incubation", "tactical"], question: "How can my regional node get recognized by state infrastructure?", answer: "By continuously committing localized tactical assessments and building functional prototypes. High-performing nodes are regularly mapped and integrated directly into state incubation pipelines and regional workspaces." }
];

const LEADING_STATES = [
  { id: 1, state: "Gujarat", districts: 4, youth: 15, challenges: 6, code: "Z-01 // HQ", cx: 22, cy: 52 },
  { id: 2, state: "Andhra Pradesh", districts: 3, youth: 8, challenges: 3, code: "Z-02", cx: 58, cy: 72 },
  { id: 3, state: "Arunachal Pradesh", districts: 2, youth: 4, challenges: 1, code: "Z-03", cx: 90, cy: 34 },
  { id: 4, state: "Delhi (NCT)", districts: 1, youth: 5, challenges: 2, code: "Z-04", cx: 46, cy: 26 },
  { id: 5, state: "Chhattisgarh", districts: 1, youth: 3, challenges: 0, code: "Z-05", cx: 62, cy: 54 }
];

export default function HomePage() {
  // --- Original State ---
  const [swarmFeed, setSwarmFeed] = useState([
    { id: 1, handle: "ANANYA_V", track: "AI & Neural Systems", text: "Deploying low-latency dialect models inside local farming grids across Saurashtra." },
    { id: 2, handle: "KABIR_DEV", track: "Venture Foundry Core", text: "Configuring logistics pipelines for decentralized handicraft networks near Kutch." },
    { id: 3, handle: "MEERA_X", track: "Public Council", text: "Drafting micro-policy adjustments for alternative municipal solid waste routing models." }
  ]);
  const [handle, setHandle] = useState("");
  const [track, setTrack] = useState("AI & Advanced Technology");
  const [issue, setIssue] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeStateIndex, setActiveStateIndex] = useState(0);

  // --- Voice Assistant State ---
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [assistantInput, setAssistantInput] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [chatLog, setChatLog] = useState([
    { sender: 'ygb', text: "Systems online. Type your inquiry about the YGB Movement, and I will answer you." }
  ]);
  const chatEndRef = useRef(null);

  // --- Interactive Hero State (from Code 2) ---
  const [activeIdea, setActiveIdea] = useState('kalam');
  const [terminalText, setTerminalText] = useState('');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const fullText = "> SYSTEM_BOOT: YGB_OS v2.0\n> LOADING VERTICALS...\n> [STARTUP & ENTERPRISE]\n> [ADVANCED TECH & AI]\n> [SCIENCE & TECH]\n> [SUSTAINABILITY]\n> [DIGITAL MARKETING]\n> [SPORTS]\n> ... INITIALIZING GEN-Z PROTOCOL";

  // Typing effect for the terminal
  useEffect(() => {
    if (activeIdea === 'terminal') {
      let i = 0;
      setTerminalText('');
      const interval = setInterval(() => {
        setTerminalText((prev) => prev + fullText.charAt(i));
        i++;
        if (i >= fullText.length) clearInterval(interval);
      }, 30);
      return () => clearInterval(interval);
    }
  }, [activeIdea]);

  // Reset video state when switching tabs
  useEffect(() => {
    setIsVideoPlaying(false);
  }, [activeIdea]);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog]);

  // --- Functions ---
  const speakResponse = (text) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      const voices = window.speechSynthesis.getVoices();
      const indianVoice = voices.find(v => v.lang.includes('en-IN'));
      if (indianVoice) utterance.voice = indianVoice;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleAskAssistant = (e) => {
    e.preventDefault();
    if (!assistantInput.trim()) return;
    const query = assistantInput.toLowerCase().trim();
    setChatLog(prev => [...prev, { sender: 'user', text: assistantInput }]);
    setAssistantInput("");

    let responseText = "I am currently running in offline frontend mode. My knowledge is limited to the public FAQ directory. Please ask about YGB, micro-grants, eligibility, or tracking pillars.";
    for (const item of FAQ_ITEMS) {
      if (item.keywords.some(kw => query.includes(kw))) {
        responseText = item.answer;
        break;
      }
    }

    setTimeout(() => {
      setChatLog(prev => [...prev, { sender: 'ygb', text: responseText }]);
      speakResponse(responseText);
    }, 600);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!agreed || !handle || !issue) return alert("Verify credentials and agree to sovereign policy targets.");
    setSwarmFeed([{ id: Date.now(), handle: handle.toUpperCase().replace(/\s+/g, '_'), track, text: issue }, ...swarmFeed]);
    setHandle(""); setIssue("");
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Reusable Neo-brutalist styles
  const borderStyle = "border-[3px] border-[#1C1310]";
  const shadowStyle = "shadow-[6px_6px_0px_0px_rgba(28,19,16,1)]";

  return (
    <div className="space-y-12 pb-12 animate-fadeIn p-4 md:p-8 relative bg-[#FAF7F2] min-h-screen text-[#1C1310] selection:bg-[#D23B22] selection:text-white">
      
      {/* ========================================== */}
      {/* SECTION 1: HERO BRAND MANIFESTO (INTEGRATED) */}
      {/* ========================================== */}
      <section className="space-y-4">
        <main className={`grid grid-cols-1 lg:grid-cols-12 ${borderStyle} bg-[#FAF7F2] ${shadowStyle} rounded-sm overflow-hidden`}>
          
          {/* Left Side: Text */}
          <div className="col-span-1 lg:col-span-7 p-8 md:p-12 flex flex-col justify-center lg:border-r-[3px] border-[#1C1310] space-y-6">
            <span className="self-start text-xs font-mono bg-amber-100 border-2 border-[#1C1310] px-2.5 py-1 uppercase font-bold text-[#E05326]">
              NATIONAL YOUTH MOVEMENT // ESTD. 2026
            </span>
            <h2 className="serif-font text-5xl md:text-7xl font-black text-[#1C1310] leading-[0.9] tracking-tight">
              Our Movement's <br />
              <span className="italic font-normal text-[#D23B22]">Vision.</span>
            </h2>
            <p className="text-lg md:text-xl font-medium leading-relaxed max-w-xl text-gray-800">
              We are not here to follow corporate templates or default career loops. Young Generation Bharat (YGB) is a national platform bringing together young minds from across India to connect, collaborate, and create meaningful change.
            </p>
            <div className="border-l-[4px] border-[#D23B22] pl-4 py-1">
              <span className="font-mono text-[10px] uppercase font-black text-gray-500 mb-1 block">OUR CONCRETE MISSION</span>
              <p className="text-lg font-bold serif-font italic text-[#1B313F]">
                "From Youth Energy to Nation Building and onward to Global Leadership."
              </p>
            </div>
          </div>

          {/* Right Side: Dynamic Interactive Blocks */}
          <div className="col-span-1 lg:col-span-5 bg-[#D23B22] p-8 md:p-12 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 vintage-halftone pointer-events-none opacity-20"></div>

            <div className="w-full relative z-10">
              {/* --- IDEA 1: THE RETRO TERMINAL --- */}
              {activeIdea === 'terminal' && (
                <div className={`w-full bg-[#1C1310] text-[#4af626] font-mono p-6 min-h-[300px] ${borderStyle} ${shadowStyle} flex flex-col relative`}>
                  <div className="flex justify-between items-center border-b-[2px] border-[#4af626] pb-2 mb-4 opacity-70">
                    <span className="text-xs">YGB_MAINFRAME_ACTV</span>
                    <Activity size={14} className="animate-pulse" />
                  </div>
                  <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
                    {terminalText}
                    <span className="animate-pulse">_</span>
                  </pre>
                </div>
              )}

              {/* --- IDEA 2: VERTICALS STICKER BOARD --- */}
              {activeIdea === 'stickers' && (
                <div className={`w-full bg-[#FAF7F2] p-6 min-h-[300px] ${borderStyle} ${shadowStyle} transform -rotate-2 relative`}>
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-[#E5A128] opacity-80 rotate-3 z-10 border border-black shadow-sm"></div>
                  <h3 className="serif-font font-black text-2xl text-center mb-6 uppercase border-b-2 border-black pb-2">The 13 Pillars</h3>
                  
                  <div className="flex flex-wrap gap-3 justify-center">
                    <div className={`bg-blue-300 px-3 py-2 font-bold text-sm uppercase flex items-center gap-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-1`}>
                      <Lightbulb size={16}/> Startup & Ent.
                    </div>
                    <div className={`bg-green-300 px-3 py-2 font-bold text-sm uppercase flex items-center gap-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-2`}>
                      <Rocket size={16}/> Adv. Tech / AI
                    </div>
                    <div className={`bg-[#E5A128] px-3 py-2 font-bold text-sm uppercase flex items-center gap-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-2`}>
                      <Globe size={16}/> Sustainability
                    </div>
                    <div className={`bg-pink-300 px-3 py-2 font-bold text-sm uppercase flex items-center gap-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-1`}>
                      <Radio size={16}/> Digital Mrktg.
                    </div>
                    <div className={`bg-[#FAF7F2] px-3 py-2 font-bold text-sm uppercase flex items-center gap-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mt-2`}>
                      + 8 More Verticals...
                    </div>
                  </div>
                </div>
              )}

              {/* --- IDEA 3: THE MOVEMENT TICKET --- */}
              {activeIdea === 'ticket' && (
                <div className={`w-full bg-[#E5A128] p-0 min-h-[300px] flex ${borderStyle} ${shadowStyle} transform rotate-1`}>
                  <div className="w-16 border-r-[3px] border-dashed border-black flex flex-col items-center justify-center bg-[#FAF7F2]">
                    <span className="transform -rotate-90 whitespace-nowrap font-mono font-bold text-xl uppercase tracking-widest">Admit One</span>
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="font-mono text-xs font-bold border-b-2 border-black">TICKET #104</span>
                      <Ticket size={24} />
                    </div>
                    <div className="my-6">
                      <h3 className="serif-font font-black text-4xl leading-none uppercase mb-2">Claim Your<br/>Future.</h3>
                      <p className="font-mono text-sm font-bold">WARNING: MAY CAUSE DISRUPTION</p>
                    </div>
                    <button className={`w-full bg-[#1C1310] text-white py-3 font-bold uppercase hover:bg-neutral-800 transition-colors border-2 border-black`}>
                      Enter The Swarm
                    </button>
                  </div>
                </div>
              )}

              {/* --- IDEA 4: THE NEWSPAPER CUTOUT --- */}
              {activeIdea === 'newspaper' && (
                <div className={`w-full bg-[#fdfcf8] p-6 min-h-[300px] ${borderStyle} ${shadowStyle} transform -rotate-1 relative`}>
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-5 bg-[#e0dcd3] opacity-90 z-10 border-t border-b border-black shadow-sm transform -rotate-3"></div>
                  <div className="border-b-4 border-black pb-2 mb-4 text-center mt-2">
                    <p className="font-mono text-[10px] uppercase tracking-widest font-bold mb-1 text-gray-600">The Official Publication</p>
                    <h3 className="serif-font font-black text-4xl uppercase tracking-tighter">The YGB Times</h3>
                    <div className="flex justify-between items-center border-t border-b border-black py-1 mt-2 font-mono text-[9px] uppercase font-bold text-gray-800">
                      <span>Vol. 1 // No. 001</span>
                      <span>Ahmedabad, Gujarat</span>
                      <span>Est. 2026</span>
                    </div>
                  </div>
                  <h4 className="serif-font font-bold text-xl leading-tight mb-3 text-center">
                    13 VERTICALS ANNOUNCED: A NEW PROFESSIONAL ERA
                  </h4>
                  <div className="columns-2 gap-4 text-xs serif-font text-justify leading-relaxed text-gray-900">
                    <p className="mb-2">
                      <span className="text-3xl font-black float-left mr-1.5 leading-[0.8] mt-1">Y</span>
                      oung Generation Bharat has officially unveiled its comprehensive strategy, segmenting its mission into thirteen distinct verticals. This highly structured approach aims to redefine traditional youth engagement.
                    </p>
                    <p>
                      Spanning from Advanced AI to Sustainable ecosystems and Sports, the movement provides a serious, professional framework for the youth. The time for passive observation has concluded.
                    </p>
                  </div>
                </div>
              )}

              {/* --- IDEA 5: KALAM NEWSPAPER TRIBUTE --- */}
              {activeIdea === 'kalam' && (
                <div className={`w-full bg-[#fdfcf8] p-5 md:p-6 min-h-[300px] ${borderStyle} ${shadowStyle} transform rotate-1 relative`}>
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-5 bg-[#e0dcd3] opacity-90 z-10 border-t border-b border-black shadow-sm transform rotate-2"></div>
                  <div className="border-b-[3px] border-black pb-2 mb-4 text-center mt-2">
                    <p className="font-mono text-[10px] uppercase tracking-widest font-bold mb-1 text-gray-600">Vision 2020 & Beyond</p>
                    <h3 className="serif-font font-black text-3xl uppercase tracking-tighter">The Ignited Minds</h3>
                  </div>
                  <h4 className="serif-font font-bold text-sm leading-tight mb-4 text-center italic text-gray-800">
                    "Dream, Dream, Dream. Dreams transform into thoughts and thoughts result in action."
                  </h4>
                  <div 
                    className={`w-full aspect-video border-[3px] border-[#1C1310] mb-4 bg-black relative shadow-[4px_4px_0px_0px_rgba(28,19,16,1)] group cursor-pointer overflow-hidden`}
                    onClick={() => setIsVideoPlaying(true)}
                  >
                    {!isVideoPlaying ? (
                      <>
                        <img 
                          src="https://img.youtube.com/vi/laGZaS4sdeU/hqdefault.jpg" 
                          alt="Dr. APJ Abdul Kalam" 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-90 group-hover:opacity-100" 
                        />
                      </>
                    ) : (
                      <iframe 
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/laGZaS4sdeU?autoplay=1" 
                        title="Dr. APJ Abdul Kalam Message to Youth" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      ></iframe>
                    )}
                  </div>
                  <div className="serif-font text-xs text-justify leading-relaxed text-gray-900 columns-1 md:columns-2 gap-4">
                    <p className="mb-2">
                      <span className="text-3xl font-black float-left mr-1.5 leading-[0.8] mt-1">D</span>
                      r. APJ Abdul Kalam’s vision for India rests heavily on the shoulders of its youth. As Young Generation Bharat steps forward, his enduring words serve as our blueprint.
                    </p>
                    <p>
                      We must not merely exist in this age; we must lead it. Through advanced technology, AI, and an unyielding spirit, Gen-Z is called to become the architects of tomorrow.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* --- Interactive Hero Block Toggles --- */}
        <div className="bg-white border-2 border-dashed border-[#1C1310] p-4 flex flex-col items-center shadow-sm">
          <p className="font-mono text-sm font-bold mb-3 text-[#1C1310]">EXPLORE THE MOVEMENT CONCEPTS:</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <button onClick={() => setActiveIdea('terminal')} className={`px-4 py-2 font-bold text-xs uppercase border-2 border-[#1C1310] transition-all ${activeIdea === 'terminal' ? 'bg-[#1C1310] text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>1. Tech Terminal</button>
            <button onClick={() => setActiveIdea('stickers')} className={`px-4 py-2 font-bold text-xs uppercase border-2 border-[#1C1310] transition-all ${activeIdea === 'stickers' ? 'bg-[#1C1310] text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>2. Gen-Z Stickers</button>
            <button onClick={() => setActiveIdea('ticket')} className={`px-4 py-2 font-bold text-xs uppercase border-2 border-[#1C1310] transition-all ${activeIdea === 'ticket' ? 'bg-[#1C1310] text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>3. Admit Ticket</button>
            <button onClick={() => setActiveIdea('newspaper')} className={`flex items-center gap-2 px-4 py-2 font-bold text-xs uppercase border-2 border-[#1C1310] transition-all ${activeIdea === 'newspaper' ? 'bg-[#1C1310] text-white' : 'bg-gray-100 hover:bg-gray-200'}`}><Newspaper size={14} /> 4. Newspaper</button>
            <button onClick={() => setActiveIdea('kalam')} className={`flex items-center gap-2 px-4 py-2 font-bold text-xs uppercase border-2 border-[#1C1310] transition-all ${activeIdea === 'kalam' ? 'bg-[#1C1310] text-white' : 'bg-[#E5A128] hover:bg-[#d49424]'}`}><Video size={14} /> 5. Kalam Tribute</button>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 2: METRICS INFOGRAPHIC CONSOLE */}
      {/* ========================================== */}
      <section className="bg-[#1B313F] text-[#FAF7F2] border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(28,19,16,1)] grid grid-cols-1 lg:grid-cols-12 gap-6 relative rounded-sm">
        <div className="absolute inset-0 halftone-bg opacity-5 pointer-events-none"></div>
        <div className="lg:col-span-5 space-y-3 z-10">
          <span className="font-mono text-[10px] bg-[#E5A128] text-black px-2 py-0.5 border border-black font-black uppercase">COMMUNITY ENFORCED</span>
          <h3 className="serif-font text-3xl md:text-4xl font-black leading-none">
            Powered by Pioneers, <br />
            <span className="italic font-normal text-[#E5A128]">Not Sponsors.</span>
          </h3>
          <p className="text-xs font-mono text-gray-300 leading-relaxed">
            Zero corporate control parameters. Every active deployment node, regional workspace, and micro-grant log is accounted for inside the public ledger system.
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4 z-10 text-center font-mono">
          <div className="bg-[#FAF7F2] text-[#1C1310] p-4 border-2 border-black">
            <span className="block text-[8px] font-bold text-gray-500">VERTICALS</span>
            <span className="serif-font text-3xl font-black text-[#D23B22]">13</span>
          </div>
          <div className="bg-[#FAF7F2] text-[#1C1310] p-4 border-2 border-black">
            <span className="block text-[8px] font-bold text-gray-500">ACTIVE ZONES</span>
            <span className="serif-font text-3xl font-black text-[#1B313F]">05</span>
          </div>
          <div className="bg-[#FAF7F2] text-[#1C1310] p-4 border-2 border-black">
            <span className="block text-[8px] font-bold text-gray-500">GOVT ALLIES</span>
            <span className="serif-font text-3xl font-black text-[#E5A128]">100%</span>
          </div>
          <div className="bg-[#FAF7F2] text-[#1C1310] p-4 border-2 border-black">
            <span className="block text-[8px] font-bold text-gray-500">BUDGET SCALE</span>
            <span className="serif-font text-3xl font-black text-emerald-800">₹0 CORP</span>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 3: MAP COMPONENT */}
      {/* ========================================== */}
      <section className="border-4 border-[#1C1310] bg-[#FAF7F2] shadow-[6px_6px_0px_0px_rgba(28,19,16,1)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-sm">
        <div className="lg:col-span-6 bg-[#E5A128]/20 p-6 flex flex-col justify-between items-center relative min-h-[480px] border-b-4 lg:border-b-0 lg:border-r-4 border-[#1C1310]">
          <div className="absolute inset-0 halftone-bg pointer-events-none opacity-20"></div>
          <div className="w-full flex justify-between items-center text-[10px] font-mono border-b-2 border-black pb-2">
            <span className="text-[#1C1310] font-black">🇮🇳 NATIVE SCHEMATIC MAP BLOCK</span>
            <span className="font-black bg-[#1C1310] text-white px-2 py-0.5">ACTIVE RADAR</span>
          </div>

          <div className="relative w-full max-w-sm aspect-[4/5] my-auto flex items-center justify-center p-2">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#1C1310] select-none filter drop-shadow-[4px_4px_0px_rgba(28,19,16,1)]">
              <defs>
                <style>
                  {`
                    @keyframes mapDraw { 0% { stroke-dashoffset: 600; fill: #FAF7F200; } 60% { fill: #FAF7F200; } 100% { stroke-dashoffset: 0; fill: #FAF7F2; } }
                    @keyframes lineDash { to { stroke-dashoffset: -20; } }
                    @keyframes nodePulse { 0% { transform: scale(0.8); opacity: 0.8; } 100% { transform: scale(2.5); opacity: 0; } }
                  `}
                </style>
              </defs>
              <path 
                d="M 45,3 L 42,4 L 39,7 L 36,12 L 33,17 L 29,20 L 26,22 L 23.5,25 L 23,28 L 24,31 L 23,34 L 21.5,37 L 20,40 L 18,43 L 15,45 L 12,46 L 9,47 L 8.5,49 L 11,50.5 L 14,51 L 13.5,53 L 12,56 L 13.5,59 L 16.5,60.5 L 18.5,58 L 20,56 L 22,55.5 L 23,58.5 L 24,62 L 25,65.5 L 26,69 L 27.5,73 L 29,77 L 30.5,81 L 32,85 L 34,89 L 36,93 L 38,97 L 40,99.5 L 42.5,99 L 44,95 L 45.5,91 L 47,87 L 49,83 L 51,80 L 53.5,77 L 56,73 L 58.5,69 L 61,65 L 63.5,61 L 65.5,58 L 68,55.5 L 70,54.5 L 72,55.5 L 73.5,57.5 L 75.5,58 L 76.5,55 L 76,52 L 74.5,49.5 L 75.5,48 L 78,48.5 L 81,50.5 L 84,50.5 L 86.5,51.5 L 89,51 L 91,48 L 93.5,46 L 96,44 L 98,41 L 98.5,38 L 96.5,35 L 94.5,33 L 91.5,31 L 89,31 L 86,32.5 L 83.5,33 L 81,31 L 79,29 L 77,30 L 75.5,31 L 74,30 L 72,28.5 L 71,30 L 69,31.5 L 66,32 L 64,29.5 L 62,28 L 59,26 L 57,24 L 55,21.5 L 53,19 L 51,16 L 51.5,13 L 50,10.5 L 48.5,7 L 47,4 Z"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                style={{ strokeDasharray: '600', animation: 'mapDraw 2.5s cubic-bezier(0.4, 0, 0.2, 1) forwards' }}
              />
              <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.25" strokeDasharray="2,2" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.25" strokeDasharray="2,2" />
              <line 
                x1={LEADING_STATES[0].cx} y1={LEADING_STATES[0].cy} 
                x2={LEADING_STATES[activeStateIndex].cx} y2={LEADING_STATES[activeStateIndex].cy} 
                stroke="#D23B22" strokeWidth="1.5" strokeDasharray="4,4"
                className="transition-all duration-500 ease-out"
                style={{ animation: 'lineDash 1s linear infinite' }}
              />
              {LEADING_STATES.map((item, idx) => (
                <g key={item.id} className="cursor-pointer" onClick={() => setActiveStateIndex(idx)}>
                  {activeStateIndex === idx && (
                    <circle cx={item.cx} cy={item.cy} r="4" fill="none" stroke="#D23B22" strokeWidth="1.5"
                      style={{ transformOrigin: `${item.cx}px ${item.cy}px`, animation: 'nodePulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} 
                    />
                  )}
                  <circle cx={item.cx} cy={item.cy} r={activeStateIndex === idx ? 6 : 3} fill="none" stroke={activeStateIndex === idx ? "#D23B22" : "#1B313F"} strokeWidth="1" className={`transition-all duration-300 ${activeStateIndex !== idx && 'opacity-40'}`} />
                  <circle cx={item.cx} cy={item.cy} r="2.5" fill={activeStateIndex === idx ? "#D23B22" : "#1B313F"} stroke="white" strokeWidth="0.75" className="transition-all duration-300 hover:scale-150 transform origin-center" style={{ transformOrigin: `${item.cx}px ${item.cy}px` }} />
                </g>
              ))}
            </svg>
          </div>
          <div className="w-full bg-[#1C1310] p-3 border-2 border-black font-mono text-[11px] text-left grid grid-cols-2 gap-2 text-[#FAF7F2]">
            <p><span className="text-gray-500">NODE TRACK LOCK:</span> <span className="text-[#E5A128] font-black">{LEADING_STATES[activeStateIndex].state.toUpperCase()}</span></p>
            <p className="text-right"><span className="text-gray-500">COORDS:</span> <span>{LEADING_STATES[activeStateIndex].cx}°N, {LEADING_STATES[activeStateIndex].cy}°E</span></p>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between divide-y-2 divide-black bg-white">
          <div className="bg-[#1C1310] text-[#FAF7F2] p-3 font-mono text-[10px] flex justify-between font-black uppercase tracking-wider">
            <span>Every District, Every Dream</span>
            <span>Enlisted Swarm</span>
          </div>
          <div className="divide-y divide-neutral-200 flex-grow bg-[#FAF7F2]/30">
            {LEADING_STATES.map((item, idx) => (
              <div key={item.id} onClick={() => setActiveStateIndex(idx)} className={`p-4 flex justify-between items-center cursor-pointer transition-all duration-200 group ${activeStateIndex === idx ? 'bg-amber-50/80 border-l-4 border-[#D23B22] pl-3' : 'hover:bg-amber-50/30'}`}>
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-xs font-black text-gray-400">0{item.id}</span>
                  <div>
                    <h4 className="serif-font font-black text-base text-[#1C1310] group-hover:text-[#D23B22] transition-colors">{item.state}</h4>
                    <p className="font-mono text-[10px] text-gray-400 font-bold">{item.code}</p>
                  </div>
                </div>
                <div className="flex space-x-3 font-mono text-[11px] font-bold">
                  <div className="bg-white px-2.5 py-1 border border-neutral-300 rounded-xs text-center min-w-[70px]">
                    <span className="block text-[7px] text-gray-400">DISTRICTS</span>
                    <span className="text-[#1B313F] font-black">{item.districts} Nodes</span>
                  </div>
                  <div className="bg-white px-2.5 py-1 border border-neutral-300 rounded-xs text-center min-w-[70px]">
                    <span className="block text-[7px] text-gray-400">YOUTH</span>
                    <span className="text-[#D23B22] font-black">{item.youth} Enrolled</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 bg-[#F5F2EB] font-mono text-[10px] uppercase font-black text-center text-gray-500 border-t-2 border-black">
            ✦ CLICK REGIONAL NODES TO MAP STRATEGIC PARAMETERS
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 4: REVOLUTIONARY PUBLIC DIALOGUE HUB */}
      {/* ========================================== */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 bg-[#FAF7F2] border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(210,59,34,1)] relative">
          <div className="space-y-4 font-mono text-xs text-[#1C1310]">
            <span className="bg-[#D23B22] text-white px-2 py-0.5 font-bold border border-black uppercase tracking-wider text-[10px]">ACTIVE COMPASS COMPONENT</span>
            <h3 className="serif-font text-3xl font-black uppercase">Add Your Voice to the Swarm</h3>
            <form onSubmit={handleBroadcast} className="space-y-3 pt-2 font-bold">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-black mb-1 uppercase text-gray-500">1. Select Unique Handle:</label>
                  <input type="text" value={handle} onChange={e => setHandle(e.target.value)} placeholder="e.g. PRIYA_DEV" className="w-full bg-white border-2 border-black p-2.5 font-bold focus:outline-none" />
                </div>
                <div>
                  <label className="block font-black mb-1 uppercase text-gray-500">2. Target Structural Pillar:</label>
                  <select value={track} onChange={e => setTrack(e.target.value)} className="w-full bg-white border-2 border-black p-2.5 font-bold focus:outline-none">
                    <option>AI & Advanced Technology</option>
                    <option>Venture Foundry Core</option>
                    <option>Public Council & Policy</option>
                    <option>Sovereign Hardware Bureau</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-black mb-1 uppercase text-gray-500">3. Tactical Assessment description:</label>
                <textarea value={issue} onChange={e => setIssue(e.target.value)} placeholder="Type localized recommendation blueprints..." className="w-full h-24 bg-white border-2 border-black p-2.5 resize-none focus:outline-none font-bold" />
              </div>
              <label className="flex items-start space-x-2 text-[12px] text-gray-700 font-bold cursor-pointer">
                <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-0.5 border-2 border-black text-[#D23B22] focus:ring-0" />
                <span>I confirm this directive maps cleanly to national sovereignty, state R&D, or regional progress metrics.</span>
              </label>
              <button type="submit" className="w-full bg-[#1C1310] text-white border-2 border-black font-bold py-3.5 uppercase hover:bg-neutral-800 transition-all cursor-pointer">BROADCAST LOG CONSOLE DATA 📡</button>
            </form>
          </div>
        </div>

        <div className="xl:col-span-5 bg-[#1C1310] text-[#FAF7F2] border-4 border-black p-4 shadow-[6px_6px_0px_0px_rgba(28,19,16,1)] flex flex-col justify-between font-mono text-xs">
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-gray-800 pb-2">
              <span className="text-[#DF9F28] font-black">⚡ SYSTEM FEED STRAT</span>
              <span className="bg-red-950 text-red-400 text-[9px] px-1.5 py-0.5 border border-red-800 animate-pulse font-bold">MONITOR ACTIVE</span>
            </div>
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {swarmFeed.map(f => (
                <div key={f.id} className="border-b border-neutral-800 pb-3 last:border-0">
                  <div className="flex justify-between text-[11px] text-gray-400 font-bold">
                    <span>Pioneer: <span className="text-[#DF9F28]">@{f.handle}</span></span>
                    <span>// {f.track}</span>
                  </div>
                  <p className="text-gray-300 mt-1 leading-normal text-[11px] font-medium">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 5: FAQ ACCORDION CONSOLE */}
      {/* ========================================== */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <span className="font-mono text-xs uppercase bg-[#1B313F] text-white px-2 py-0.5 font-bold inline-block">
            FREQUENTLY FILED ENQUIRIES
          </span>
          <h3 className="serif-font text-4xl font-black text-[#1C1310]">
            About the <span className="italic font-normal text-[#D23B22]">Platform.</span>
          </h3>
        </div>

        <div className="max-w-4xl mx-auto border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(28,19,16,1)] divide-y-2 divide-black overflow-hidden">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div key={item.id} className="bg-[#FAF7F2]">
                <div onClick={() => toggleFaq(item.id)} className="p-4 flex justify-between items-center cursor-pointer hover:bg-amber-50/50 select-none transition-colors">
                  <h4 className="serif-font font-black text-base md:text-lg text-[#1C1310]">{item.question}</h4>
                  <span className="font-mono font-bold text-xl ml-4 select-none">{isOpen ? '−' : '+'}</span>
                </div>
                <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <div className="p-4 bg-white border-t border-dashed border-black serif-font text-sm md:text-base text-[#1C1310] leading-relaxed ">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-4 border-[#1C1310] bg-[#FAF7F2] shadow-[6px_6px_0px_0px_rgba(28,19,16,1)] p-6 md:p-10 font-mono text-[#1C1310] rounded-sm space-y-10">
        <div className="flex justify-center items-center text-xs font-bold border-t-2 border-dashed border-[#1C1310] pt-6">
          <span className="text-gray-500 text-[11px] font-bold">© 2026 YGB Movement. All rights reserved.</span>
        </div>
      </footer>

      {/* ========================================== */}
      {/* FLOATING VOICE ASSISTANT WIDGET */}
      {/* ========================================== */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        {isAssistantOpen && (
          <div className="w-80 bg-[#FAF7F2] border-4 border-black shadow-[6px_6px_0px_0px_rgba(28,19,16,1)] mb-4 flex flex-col overflow-hidden animate-fadeIn">
            <div className="bg-[#1C1310] text-[#E5A128] px-4 py-2 font-mono text-xs font-black flex justify-between items-center">
              <span>🗣️ YGB VOICE COMMS</span>
              <button onClick={() => { setIsAssistantOpen(false); stopSpeaking(); }} className="text-white hover:text-red-400">✖</button>
            </div>
            
            <div className="h-64 overflow-y-auto p-4 space-y-3 bg-white font-mono text-[11px] flex flex-col">
              {chatLog.map((msg, i) => (
                <div key={i} className={`p-2 border-2 border-black max-w-[85%] ${msg.sender === 'user' ? 'self-end bg-[#E8F7FE]' : 'self-start bg-[#FFF0F5]'}`}>
                  <span className="block text-[8px] text-gray-500 mb-1 font-black uppercase">{msg.sender === 'user' ? 'YOU' : 'YGB-AI'}</span>
                  {msg.text}
                </div>
              ))}
              {isSpeaking && (
                <div className="self-start text-[#D23B22] animate-pulse flex items-center space-x-1">
                  <span>🔊</span> <span>Speaking...</span>
                  <button onClick={stopSpeaking} className="ml-2 text-[9px] underline">Stop</button>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleAskAssistant} className="border-t-4 border-black flex">
              <input type="text" value={assistantInput} onChange={(e) => setAssistantInput(e.target.value)} placeholder="Type question here..." className="flex-grow p-2 focus:outline-none font-bold text-xs" />
              <button type="submit" className="bg-[#D23B22] text-white px-4 border-l-4 border-black font-black hover:bg-[#b02e1b] transition-colors">SEND</button>
            </form>
          </div>
        )}

        <button 
          onClick={() => setIsAssistantOpen(!isAssistantOpen)}
          className={`w-14 h-14 rounded-full border-4 border-black flex items-center justify-center text-2xl transition-transform hover:scale-110 shadow-[4px_4px_0px_0px_rgba(28,19,16,1)] ${isAssistantOpen ? 'bg-[#1C1310] text-white' : 'bg-[#E5A128] text-black'}`}
        >
          {isAssistantOpen ? '💬' : '🤖'}
        </button>
      </div>

    </div>
  );
}