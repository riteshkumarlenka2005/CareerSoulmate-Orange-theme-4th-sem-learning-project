
import React, { useState } from 'react';

const Motivation: React.FC = () => {
  const [activePack, setActivePack] = useState<string | null>('Tech');

  const categories = [
    { title: 'Students & Academics', icon: '🎓', color: 'orange' },
    { title: 'Creators & Artists', icon: '🎨', color: 'red' },
    { title: 'Tech & Engineers', icon: '💻', color: 'yellow' },
    { title: 'Sports & Athletes', icon: '🏃', color: 'orange' },
    { title: 'Entrepreneurs', icon: '🚀', color: 'red' },
    { title: 'Researchers', icon: '🔬', color: 'yellow' },
    { title: 'Traditional Skills', icon: '🛠️', color: 'orange' },
  ];

  const realityChecks = [
    { myth: "Success is a straight line.", reality: "Success is a messy spiral of learning." },
    { myth: "You need to be a genius.", reality: "Consistency beats raw talent every time." },
    { myth: "The market is saturated.", reality: "There is always room for excellence." },
    { myth: "Failing means it's over.", reality: "Failing is just data for your next move." },
  ];

  return (
    <div className="bg-black text-white font-sans selection:bg-orange-600 overflow-x-hidden">
      
      {/* 1. HERO SECTION – Emotional Entry Point */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-8 text-center overflow-hidden">
        {/* ENHANCED VISUAL: Background Image for Hero */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1454165833767-027ffea10cc3?w=2000&q=80" 
            className="w-full h-full object-cover opacity-20 grayscale brightness-50"
            alt="Motivation Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-red-500/5 to-transparent opacity-40"></div>
        </div>

        {/* Abstract Floating Shapes (Themed) */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
        
        <div className="relative z-10 space-y-8 animate-in fade-in duration-1000 slide-in-from-bottom-5">
          <h1 className="text-4xl md:text-8xl font-black tracking-tighter max-w-5xl mx-auto leading-tight uppercase">
            “You don’t need to know your whole future — <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-yellow-400 to-red-500 italic drop-shadow-2xl">just the next honest step.</span>”
          </h1>
          <p className="text-orange-500/80 font-black uppercase tracking-[0.6em] text-[10px] animate-pulse">Your_Evolution_Starts_Now</p>
          
          <div className="pt-10 flex justify-center">
            <div className="w-px h-24 bg-gradient-to-b from-orange-500 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* 2. CAREER-WISE MOTIVATION SECTIONS */}
      <section className="py-24 px-8 border-t border-white/5 relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000&q=80')] opacity-[0.03] bg-cover bg-no-repeat grayscale pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">
          <div className="space-y-2">
            <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-[0.4em]">PATHWAY_CHANNELS</h4>
            <h2 className="text-4xl font-black uppercase tracking-tighter">Motivation by Field.</h2>
          </div>
          
          <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar">
            {categories.map((cat, i) => (
              <div key={i} className="flex-shrink-0 w-72 p-8 bg-slate-900/40 border border-white/5 rounded-[40px] hover:border-orange-500/40 hover:-translate-y-2 transition-all cursor-pointer group relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 text-8xl opacity-5 group-hover:opacity-10 transition-opacity text-orange-500">{cat.icon}</div>
                <div className="text-4xl mb-6">{cat.icon}</div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-4 group-hover:text-orange-400 transition-colors">{cat.title}</h3>
                <button className="text-[10px] font-black text-orange-500 uppercase tracking-widest border-b border-orange-500/20 pb-1 group-hover:border-orange-500 transition-all">
                  Enter Motivation ➔
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHORT MOTIVATIONAL VIDEOS */}
      <section className="py-24 px-8 bg-[#050505]">
        <div className="max-w-7xl mx-auto space-y-12">
          <h2 className="text-3xl font-black uppercase tracking-tighter border-l-4 border-orange-600 pl-6">Focused Insights (60s Clips)</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "The Exam Myth", label: "Intelligence vs Grades", dur: "1:15", img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600' },
              { title: "The Late Bloomer", label: "Artists who started late", dur: "0:55", img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600' },
              { title: "The First Struggle", label: "Engineers' Reality", dur: "1:30", img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600' },
              { title: "Loss to Win", label: "Athletes' Resilience", dur: "1:10", img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600' }
            ].map((v, i) => (
              <div key={i} className="group relative aspect-video rounded-[30px] overflow-hidden bg-slate-800 border border-white/5 cursor-pointer">
                <img src={v.img} className="w-full h-full object-cover opacity-30 group-hover:opacity-60 transition-all duration-700 grayscale group-hover:grayscale-0" alt="" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-orange-600/20 backdrop-blur-md rounded-full border border-orange-500/40 flex items-center justify-center group-hover:bg-orange-600 group-hover:scale-110 transition-all duration-500">
                    <span className="text-white text-xs ml-1">▶</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-orange-600 px-2 py-1 rounded text-[8px] font-black text-white uppercase tracking-tighter">{v.dur}</div>
                <div className="absolute bottom-6 left-6">
                  <h4 className="font-black text-sm uppercase tracking-tight group-hover:text-orange-500 transition-colors">{v.title}</h4>
                  <p className="text-[9px] text-slate-400 uppercase tracking-widest">{v.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REAL CAREER JOURNEY STORIES */}
      <section className="py-32 px-8 bg-black relative">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black uppercase tracking-tighter">Real Success Timelines.</h2>
            <p className="text-orange-500 uppercase text-[10px] tracking-[0.5em] font-black">No_Celebrities_Only_People</p>
          </div>
          
          <div className="relative border-l border-white/10 ml-6 pl-12 space-y-20">
            {[
              { 
                title: "From Stagnation to Senior Engineer", 
                timeline: "Unemployed (6mo) → Self-Study (1yr) → Junior Role → Breakthrough",
                desc: "Arjun struggled with coding for 2 years before realizing he was learning in the wrong mode. Today he leads a team of 15.",
                img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop"
              },
              { 
                title: "The Creative Shift", 
                timeline: "Finance Analyst → Drawing Daily (2yrs) → Freelance → Studio Head",
                desc: "Sara spent 4 years in a bank until Soulmate AI validated her spatial logic. She pivoted with zero artistic background.",
                img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop"
              }
            ].map((story, i) => (
              <div key={i} className="relative animate-in slide-in-from-left-4 duration-700 group">
                <div className="absolute -left-[64px] top-0 w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center border-4 border-black text-[10px] font-black text-white group-hover:scale-110 transition-transform">{i+1}</div>
                
                <div className="flex flex-col md:flex-row gap-10 items-start">
                  <div className="w-24 h-24 rounded-3xl overflow-hidden grayscale group-hover:grayscale-0 transition-all flex-shrink-0 border border-white/10">
                    <img src={story.img} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-black uppercase tracking-tight text-white group-hover:text-orange-500 transition-colors mb-2">{story.title}</h3>
                    <div className="text-[10px] font-black text-orange-500/70 uppercase tracking-widest mb-4 border-b border-orange-500/10 pb-2 inline-block">{story.timeline}</div>
                    <p className="text-slate-400 leading-relaxed font-light">{story.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. YOU ARE NOT ALONE & 8. QUOTES */}
      <section className="py-32 px-8 bg-[#080808] relative overflow-hidden">
        {/* ENHANCED VISUAL: Section Image */}
        <div className="absolute inset-0 opacity-10 grayscale brightness-50">
          <img src="https://images.unsplash.com/photo-1491336477066-31156b5e4f35?w=2000" className="w-full h-full object-cover" alt="" />
        </div>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.08)_0%,transparent_70%)]"></div>
        <div className="max-w-4xl mx-auto space-y-16 text-center relative z-10">
          <div className="space-y-6">
            <h2 className="text-5xl font-black uppercase tracking-tighter italic text-orange-500 drop-shadow-2xl">You Are Not Alone.</h2>
            <p className="text-slate-400 text-xl font-light leading-relaxed">Confusion is normal. Every pioneer felt exactly what you're feeling right now. <span className="text-white font-bold italic">It is a sign of growth.</span></p>
          </div>
          <div className="p-12 bg-slate-900/40 backdrop-blur-3xl border border-orange-500/20 rounded-[60px] space-y-6 animate-pulse-subtle">
            <p className="text-3xl font-serif italic text-white/90 leading-tight">“Your future doesn’t need permission.”</p>
            <div className="w-16 h-1 bg-gradient-to-r from-orange-600 via-yellow-400 to-red-600 mx-auto rounded-full"></div>
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-orange-500/60 italic">Slow Progress is still progress.</p>
          </div>
        </div>
      </section>

      {/* 6. CAREER REALITY CHECK */}
      <section className="py-32 px-8 bg-black">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          {realityChecks.map((check, i) => (
            <div key={i} className="grid grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-[40px] overflow-hidden hover:border-orange-500/30 transition-all">
              <div className="p-10 bg-slate-900/40 space-y-4">
                <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">The_Myth</span>
                <p className="text-lg font-black uppercase tracking-tight text-white/40">{check.myth}</p>
              </div>
              <div className="p-10 bg-orange-600/5 space-y-4 border-l border-white/5 group hover:bg-orange-600/10 transition-all">
                <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">The_Reality</span>
                <p className="text-lg font-black uppercase tracking-tight text-white group-hover:text-orange-500 transition-colors">{check.reality}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. VISUAL GROWTH GRAPHS */}
      <section className="py-32 px-8 bg-[#030303] relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          {[
            { label: "Skill Growth vs Time", path: "M0,80 Q50,75 100,50 T200,10" },
            { label: "Confidence vs Practice", path: "M0,90 C50,95 150,85 200,20" },
            { label: "Failure vs Learning", path: "M0,10 L50,40 L100,20 L150,60 L200,0" }
          ].map((g, i) => (
            <div key={i} className="p-10 bg-slate-900/20 border border-white/5 rounded-[40px] space-y-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-orange-500 transition-colors">{g.label}</h4>
              <div className="h-40 w-full relative">
                <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible">
                  <path 
                    d={g.path} 
                    stroke="rgba(249,115,22,0.8)" 
                    strokeWidth="4" 
                    fill="none" 
                    className="active-path"
                    style={{ strokeDasharray: 400, strokeDashoffset: 400, animation: 'drawPath 5s infinite alternate' }} 
                  />
                  {/* Decorative Glow Path */}
                  <path 
                    d={g.path} 
                    stroke="rgba(249,115,22,0.2)" 
                    strokeWidth="12" 
                    fill="none" 
                    className="blur-sm"
                  />
                </svg>
                <div className="absolute bottom-0 left-0 text-[8px] font-bold text-slate-700 uppercase">Start</div>
                <div className="absolute top-0 right-0 text-[8px] font-bold text-orange-500 uppercase">Mastery</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. DAILY MOTIVATION & 11. VISUAL GALLERY */}
      <section className="py-32 px-8 bg-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="p-10 bg-orange-600 rounded-[50px] shadow-[0_0_80px_rgba(234,88,12,0.25)] text-white group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-4 text-black/60">Today's_Reminder</h3>
              <p className="text-3xl font-black uppercase tracking-tighter leading-tight mb-8">Confusion means growth is actually happening.</p>
              <div className="p-6 bg-black/20 rounded-3xl flex items-center gap-4 border border-white/10">
                <span className="text-3xl">💡</span>
                <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed">Try this: Spend 10 minutes exploring one new career node today. <span className="text-black font-black">Just 10 minutes.</span></p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600",
              "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600",
              "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600",
              "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
              "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600",
              "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600"
            ].map((img, i) => (
              <div key={i} className="aspect-square rounded-3xl overflow-hidden grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700 cursor-pointer border border-white/10 group">
                <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
                <div className="absolute inset-0 bg-orange-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CAREER-SPECIFIC MOTIVATION PACKS */}
      <section className="py-32 px-8 bg-[#050505] border-y border-white/5 relative overflow-hidden">
        {/* ENHANCED VISUAL: Side Panel background */}
        <div className="absolute left-0 bottom-0 w-64 h-64 bg-orange-600/5 blur-[120px] rounded-full"></div>
        
        <div className="max-w-4xl mx-auto space-y-12 relative z-10">
          <h2 className="text-3xl font-black uppercase tracking-tighter text-center">Career Motivation Packs</h2>
          <div className="flex justify-center gap-4 flex-wrap">
            {['Tech', 'Art', 'Sports', 'Research'].map(p => (
              <button 
                key={p} 
                onClick={() => setActivePack(p)}
                className={`px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activePack === p ? 'bg-orange-600 text-white shadow-xl scale-105' : 'bg-white/5 text-slate-500 hover:text-white hover:bg-white/10'}`}
              >
                {p}
              </button>
            ))}
          </div>
          <div className="p-12 bg-slate-900/60 border border-white/10 rounded-[60px] grid md:grid-cols-2 gap-12 animate-in fade-in duration-700 shadow-3xl">
            <div className="space-y-8">
              <div className="space-y-3">
                <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Video_Highlight</h4>
                <div className="relative aspect-video bg-black rounded-3xl border border-white/5 overflow-hidden group/pack">
                  <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600" className="w-full h-full object-cover opacity-20 grayscale" alt="" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] text-orange-500/60 uppercase font-black border border-orange-500/20 px-4 py-2 rounded-full backdrop-blur-sm group-hover/pack:bg-orange-600 group-hover/pack:text-white transition-all">Pack_Visual_01</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-widest">The_Practical_Tip</h4>
                <div className="p-6 bg-black/40 rounded-2xl border-l-4 border-orange-600">
                  <p className="text-sm text-slate-300 font-light italic">"Build 1 small project every week. No matter how simple. Completion is the only metric that matters at this stage."</p>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="space-y-2">
                <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-widest">The_Deep_Quote</h4>
                <p className="text-2xl font-black uppercase tracking-tight italic leading-tight group-hover:text-orange-400">"Your first attempts are allowed to be bad. Excellence is a byproduct of persistence."</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-widest">The_Reality_Check</h4>
                <div className="p-6 bg-black/40 rounded-2xl border-l-4 border-red-600">
                  <p className="text-sm text-slate-400 font-light uppercase tracking-tighter">90% of growth happens during the moments you feel like quitting. <span className="text-white font-bold">Stay with the work.</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. AUDIO MOTIVATION */}
      <section className="py-24 px-8 bg-black">
        <div className="max-w-2xl mx-auto bg-slate-900/40 border border-white/5 rounded-[50px] p-10 flex items-center gap-10 group cursor-pointer hover:border-orange-500/40 transition-all shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/5 to-transparent"></div>
          <div className="relative w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(234,88,12,0.4)] group-hover:scale-110 transition-all duration-700">🎙️</div>
          <div className="flex-1 space-y-3 relative">
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-white">Calm Reflection (2 min)</h4>
            <div className="h-10 flex items-center gap-1.5">
              {[...Array(24)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-1.5 bg-orange-500/20 rounded-full transition-all duration-500 group-hover:bg-orange-500" 
                  style={{ height: `${20 + Math.random() * 80}%`, animationDelay: `${i * 100}ms` }}
                ></div>
              ))}
            </div>
          </div>
          <button className="relative text-[10px] font-black uppercase text-orange-500 tracking-widest border border-orange-500/20 px-6 py-2 rounded-full hover:bg-orange-600 hover:text-white transition-all">Listen</button>
        </div>
      </section>

      {/* 13. ONE STEP FORWARD ACTION */}
      <section className="py-40 px-8 text-center bg-black border-t border-white/5 relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,rgba(234,88,12,0.05)_0%,transparent_50%)]"></div>
        <div className="max-w-4xl mx-auto space-y-16 relative z-10">
          <div className="space-y-4">
            <h2 className="text-7xl font-black uppercase tracking-tighter">Your Turn.</h2>
            <p className="text-slate-500 font-bold uppercase tracking-[0.5em] text-xs">Commit_To_Action</p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8">
            <button className="p-12 bg-slate-900/40 border border-white/10 rounded-[60px] hover:border-orange-500 transition-all group relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="text-5xl block mb-6 group-hover:scale-125 transition-transform duration-700 drop-shadow-lg">🌳</span>
              <h4 className="font-black uppercase tracking-[0.2em] text-lg mb-3">Explore Tree</h4>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Discover your next node ➔</p>
            </button>
            <button className="p-12 bg-slate-900/40 border border-white/10 rounded-[60px] hover:border-orange-500 transition-all group relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="text-5xl block mb-6 group-hover:scale-125 transition-transform duration-700 drop-shadow-lg">⚡</span>
              <h4 className="font-black uppercase tracking-[0.2em] text-lg mb-3">Try Skill Test</h4>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Validate your DNA ➔</p>
            </button>
          </div>
        </div>
      </section>

      {/* 14. PARENT & TEACHER MOTIVATION CORNER */}
      <section className="py-32 px-8 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-5xl mx-auto text-center space-y-16 relative z-10">
          <div className="space-y-6">
            <div className="inline-block px-6 py-2 bg-orange-600/10 border border-orange-500/20 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-orange-500">The_Counselor_Corner</div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Support the Journey.</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10 text-left">
            <div className="space-y-6 p-10 bg-black/60 rounded-[40px] border border-white/5 hover:border-orange-500/30 transition-all group">
              <div className="w-12 h-12 bg-orange-600/10 border border-orange-500/20 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-orange-600 group-hover:text-white transition-all">⏳</div>
              <h4 className="text-sm font-black uppercase tracking-widest text-white">Be Patient</h4>
              <p className="text-[11px] text-slate-500 uppercase font-bold leading-relaxed tracking-tight">Career discovery is an organic process, not a sprint. External pressure often kills the natural curiosity required for global excellence.</p>
            </div>
            <div className="space-y-6 p-10 bg-black/60 rounded-[40px] border border-white/5 hover:border-orange-500/30 transition-all group">
              <div className="w-12 h-12 bg-orange-600/10 border border-orange-500/20 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-orange-600 group-hover:text-white transition-all">🧬</div>
              <h4 className="text-sm font-black uppercase tracking-widest text-white">Trust DNA</h4>
              <p className="text-[11px] text-slate-500 uppercase font-bold leading-relaxed tracking-tight">Each student has a unique cognitive blueprint. Soulmate AI merely reflects what is already inherent. Honor their natural strengths.</p>
            </div>
            <div className="space-y-6 p-10 bg-black/60 rounded-[40px] border border-white/5 hover:border-orange-500/30 transition-all group">
              <div className="w-12 h-12 bg-orange-600/10 border border-orange-500/20 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-orange-600 group-hover:text-white transition-all">🌏</div>
              <h4 className="text-sm font-black uppercase tracking-widest text-white">Value All Paths</h4>
              <p className="text-[11px] text-slate-500 uppercase font-bold leading-relaxed tracking-tight">Whether it is Research, Arts, or Agriculture, every field provides a platform for global leadership if matched correctly to the person.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes drawPath {
          0% { stroke-dashoffset: 400; }
          100% { stroke-dashoffset: 0; }
        }
        .active-path {
          animation: drawPath 5s ease-in-out forwards infinite alternate;
        }
        @keyframes pulse-subtle {
          0%, 100% { opacity: 0.7; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.02); }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 6s infinite ease-in-out;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .shadow-3xl {
          box-shadow: 0 40px 100px -20px rgba(0,0,0,0.8);
        }
      `}</style>
    </div>
  );
};

export default Motivation;
