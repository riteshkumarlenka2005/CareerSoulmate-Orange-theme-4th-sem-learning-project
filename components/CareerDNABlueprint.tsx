
import React, { useState } from 'react';

const CareerDNABlueprint: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  // 4. Radar Map Data
  const strengths = [
    { label: 'Creativity', val: 80 },
    { label: 'Logic', val: 70 },
    { label: 'Empathy', val: 90 },
    { label: 'Strategy', val: 75 },
    { label: 'Analysis', val: 85 },
    { label: 'Expression', val: 65 },
  ];

  // Data for Image 1: Top Metrics
  const topMetrics = [
    { label: 'Natural Talents', value: '85%', icon: '✨', color: 'bg-orange-500' },
    { label: 'Dominant Intelligence', value: '78%', icon: '🧠', color: 'bg-yellow-500' },
    { label: 'Core Strengths', value: '92%', icon: '📈', color: 'bg-orange-600' },
    { label: 'Growth Areas', value: '45%', icon: '⚠️', color: 'bg-red-500' },
    { label: 'Ideal Work Environment', value: '88%', icon: '🎯', color: 'bg-yellow-400' },
    { label: 'Motivational Style', value: '76%', icon: '💡', color: 'bg-orange-400' },
  ];

  // Data for Image 2: Multiple Intelligence Profile
  const detailedIntelligences = [
    { label: 'Logical-Mathematical', score: 85, desc: 'Strong analytical and problem-solving abilities' },
    { label: 'Linguistic', score: 72, desc: 'Good communication and writing skills' },
    { label: 'Spatial-Visual', score: 68, desc: 'Decent visualization and design thinking' },
    { label: 'Interpersonal', score: 90, desc: 'Excellent at understanding and working with others' },
    { label: 'Intrapersonal', score: 78, desc: 'Strong self-awareness and reflection' },
    { label: 'Naturalistic', score: 55, desc: 'Moderate connection with nature and patterns' },
  ];

  // Data for Image 3: Ranked Career Goals
  const rankedCareers = [
    { rank: 1, name: 'Software Engineer', goal: 'Long-term goal', score: 94 },
    { rank: 2, name: 'Data Scientist', goal: 'Long-term goal', score: 89 },
    { rank: 3, name: 'Product Manager', goal: 'Short-term goal', score: 86 },
    { rank: 4, name: 'UX Designer', goal: 'Short-term goal', score: 78 },
    { rank: 5, name: 'Technical Writer', goal: 'Short-term goal', score: 75 },
  ];

  // 11. Timeline Data
  const evolution = [
    { phase: 'Foundation', desc: 'Core skill acquisition' },
    { phase: 'Exploration', desc: 'Domain testing' },
    { phase: 'Direction', desc: 'Clarity peak' },
    { phase: 'Growth', desc: 'Value creation' },
    { phase: 'Leadership', desc: 'Systems impact' },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-600 overflow-x-hidden pb-20">
      
      {/* 2. Page Entry – Identity Introduction */}
      <section className="relative min-h-[75vh] flex flex-col items-center justify-center px-8 text-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-red-600/5 to-transparent opacity-40"></div>
        
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 1000 1000">
          <path d="M0,500 Q250,200 500,500 T1000,500" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-orange-500" />
          <path d="M0,520 Q250,220 500,520 T1000,520" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-yellow-500" />
        </svg>

        <div className="relative z-10 space-y-10 animate-in fade-in duration-1000 slide-in-from-bottom-5">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-orange-600/10 border border-orange-500/20 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.4em]">DNA_PROTOCOL_V4_SYNCED</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-tight max-w-4xl mx-auto">
            Your Career <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500 italic drop-shadow-2xl">DNA Blueprint</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
            A personalized synthesis of your natural strengths, work preferences, and evolution signals — engineered to support independent career growth.
          </p>
        </div>
      </section>

      {/* 3. DNA Summary Snapshot (Image 1 Implementation) */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topMetrics.map((item, i) => (
            <div key={i} className="p-8 bg-slate-900/40 border border-white/5 rounded-[30px] hover:border-orange-500/30 transition-all group relative overflow-hidden backdrop-blur-sm">
              <div className="flex items-center gap-5 mb-6">
                <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wide">{item.label}</h4>
                  <p className="text-3xl font-black text-white">{item.value}</p>
                </div>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 shadow-[0_0_10px_rgba(234,88,12,0.5)] transition-all duration-1000 w-full opacity-60" style={{ width: item.value }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-12 gap-12">
        
        {/* Left Column: Strengths & Intelligence */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* 4. Core Strength Map */}
          <section className="p-12 bg-slate-900/20 border border-white/5 rounded-[60px] relative overflow-hidden group">
            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-orange-500 mb-12">01_STRENGTH_MAP</h3>
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="relative w-64 h-64 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90 transition-transform duration-1000 group-hover:scale-105">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(234, 88, 12, 0.1)" strokeWidth="1" />
                  <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(234, 88, 12, 0.05)" strokeWidth="1" />
                  <circle cx="100" cy="100" r="40" fill="none" stroke="rgba(234, 88, 12, 0.05)" strokeWidth="1" />
                  <polygon 
                    points="100,20 160,70 180,130 100,180 40,140 20,80" 
                    fill="rgba(234, 88, 12, 0.15)" 
                    stroke="#ea580c" 
                    strokeWidth="3"
                    className="animate-pulse"
                  />
                </svg>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-8">
                {strengths.map(s => (
                  <div key={s.label} className="group/trait cursor-help">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover/trait:text-orange-500 transition-colors">{s.label}</span>
                    <div className="w-full h-1.5 bg-white/5 rounded-full mt-3 overflow-hidden">
                      <div className="h-full bg-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.5)]" style={{ width: `${s.val}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Detailed Intelligence Profile (Image 2 Implementation) */}
          <section className="p-12 bg-slate-900/20 border border-white/5 rounded-[60px]">
            <div className="flex items-center gap-4 mb-12">
               <span className="text-2xl text-orange-500">🧠</span>
               <h3 className="text-2xl font-black uppercase tracking-tighter text-white">Multiple Intelligence Profile</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
              {detailedIntelligences.map((intel, i) => (
                <div key={i} className="space-y-3 group">
                   <div className="flex justify-between items-end">
                      <span className="text-sm font-black text-white uppercase tracking-tight group-hover:text-orange-500 transition-colors">{intel.label}</span>
                      <span className="text-sm font-black text-orange-500">{intel.score}%</span>
                   </div>
                   <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500/60 transition-all duration-1000" style={{ width: `${intel.score}%` }}></div>
                   </div>
                   <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">{intel.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Ranked Career Goals (Image 3 Implementation) */}
          <section className="space-y-10">
            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-slate-500">03_RANKED_CAREER_TARGETS</h3>
            <div className="space-y-4">
              {rankedCareers.map((career, i) => (
                <div key={i} className="p-6 bg-slate-900/30 border border-white/5 rounded-[30px] flex flex-col md:flex-row items-center gap-6 group hover:border-orange-500/30 transition-all shadow-xl backdrop-blur-sm relative">
                  <div className="w-12 h-12 rounded-full bg-slate-800 border border-orange-500/20 flex items-center justify-center text-orange-500 font-black text-lg group-hover:bg-orange-600 group-hover:text-white transition-all shadow-lg flex-shrink-0">
                    {career.rank}
                  </div>
                  <div className="flex-1 space-y-1 text-center md:text-left">
                    <h4 className="text-xl font-black text-white uppercase tracking-tight">{career.name}</h4>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{career.goal}</p>
                  </div>
                  <div className="flex flex-col items-center md:items-end gap-2 w-full md:w-auto">
                    <div className="flex items-end gap-3">
                       <span className="text-2xl font-black text-white">{career.score}%</span>
                       <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Match Score</span>
                    </div>
                    <div className="w-full md:w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.5)] transition-all duration-1000" style={{ width: `${career.score}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Work Style, Environment & Growth */}
        <div className="lg:col-span-4 space-y-12">
          
          {/* 6. Learning Style & Rhythm */}
          <section className="p-10 bg-slate-950 border border-white/10 rounded-[50px] space-y-10 shadow-2xl">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">LEARNING_SYNC</h3>
            <div className="space-y-6">
              {[
                { icon: '👁️', label: 'Watching', val: 'Primary' },
                { icon: '🛠️', label: 'Doing', val: 'Secondary' },
                { icon: '🔁', label: 'Repeating', val: 'Supportive' },
              ].map((style, i) => (
                <div key={i} className="flex items-center gap-6 p-6 bg-black/40 rounded-3xl border border-white/5 hover:border-orange-500/20 transition-all group">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{style.icon}</span>
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{style.label}</p>
                    <p className="text-sm font-black text-white uppercase">{style.val}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-8 border-t border-white/5">
              <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-4">Mastery Pace</p>
              <div className="flex items-center justify-between text-[11px] font-black text-white uppercase">
                <span>Slow & Deep</span>
                <div className="w-1/2 h-2 bg-white/5 rounded-full relative">
                  <div className="absolute top-0 left-0 h-full w-2/3 bg-orange-600 rounded-full shadow-[0_0_10px_rgba(234,88,12,0.3)]"></div>
                </div>
              </div>
            </div>
          </section>

          {/* 7. Ideal Work Environment */}
          <section className="p-10 bg-slate-950 border border-white/10 rounded-[50px] space-y-12 shadow-2xl">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">ENVIRONMENT_FIT</h3>
            <div className="space-y-10">
              {[
                { left: 'Structured', right: 'Flexible', bias: 30 },
                { left: 'Independent', right: 'Team', bias: 80 },
                { left: 'Dynamic', right: 'Stable', bias: 40 },
              ].map((row, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-slate-600">
                    <span className={row.bias < 50 ? 'text-orange-500' : ''}>{row.left}</span>
                    <span className={row.bias > 50 ? 'text-orange-500' : ''}>{row.right}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full relative">
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-orange-600 rounded-full shadow-[0_0_15px_rgba(234,88,12,0.6)] border-2 border-black transition-all hover:scale-125" 
                      style={{ left: `${row.bias}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 9. Hidden Talents & Blind Spots */}
          <section className="space-y-8">
            <div className="p-10 bg-orange-950/10 border border-orange-500/20 rounded-[50px] space-y-5 hover:bg-orange-950/20 transition-all group">
              <span className="text-3xl block transition-transform group-hover:scale-110">🌟</span>
              <h4 className="text-[10px] font-black text-orange-400 uppercase tracking-[0.3em]">Hidden_Aptitude</h4>
              <p className="text-base text-slate-300 leading-relaxed font-light">Precision observation — You identify complex technical anomalies that standard audits often miss.</p>
            </div>
            <div className="p-10 bg-yellow-950/10 border border-yellow-500/20 rounded-[50px] space-y-5 hover:bg-yellow-950/20 transition-all group">
              <span className="text-3xl block transition-transform group-hover:scale-110">⚖️</span>
              <h4 className="text-[10px] font-black text-yellow-400 uppercase tracking-[0.3em]">Awareness_Growth</h4>
              <p className="text-base text-slate-300 leading-relaxed font-light">Analysis paralysis — Tendency to over-verify before action. Awareness builds professional speed.</p>
            </div>
          </section>
        </div>
      </div>

      {/* 11. 10-Year Career Evolution Preview */}
      <section className="py-40 px-8 bg-[#050505] border-y border-white/5 mt-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/5 blur-[150px] rounded-full"></div>
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center space-y-6">
            <h2 className="text-5xl font-black uppercase tracking-tighter">Projected Evolution.</h2>
            <p className="text-orange-500 uppercase text-[10px] font-black tracking-[0.5em]">SYSTEM_TRAJECTORY_SIMULATION</p>
          </div>
          
          <div className="relative flex flex-col md:flex-row justify-between gap-8 md:gap-4 px-10">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-orange-500/10 hidden md:block" />
            
            {evolution.map((step, i) => (
              <div key={i} className="relative z-10 flex-1 bg-black border border-white/5 p-10 rounded-[40px] text-center space-y-6 hover:border-orange-500 transition-all group shadow-3xl">
                <div className="w-14 h-14 bg-slate-900 border border-white/10 rounded-full mx-auto flex items-center justify-center font-black text-sm text-orange-500 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-xl">
                  {i + 1}
                </div>
                <h4 className="text-lg font-black text-white uppercase tracking-tight">{step.phase}</h4>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Confidence & Reassurance Section */}
      <section className="py-40 px-8">
        <div className="max-w-5xl mx-auto bg-slate-900/20 border border-orange-500/20 p-24 rounded-[100px] text-center space-y-10 shadow-3xl relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-r from-orange-600/5 to-transparent"></div>
           <div className="text-6xl mb-10 relative z-10">🧬</div>
           <p className="text-3xl md:text-5xl font-serif italic text-white/90 leading-tight relative z-10">
             “Your Career DNA is not a fixed limit. It <span className="text-orange-500 font-black uppercase font-sans tracking-tighter text-3xl not-italic">expands</span> as you explore and practice.”
           </p>
           <div className="w-24 h-1.5 bg-orange-600 mx-auto rounded-full mt-12 relative z-10 shadow-[0_0_15px_rgba(234,88,12,0.5)]"></div>
           <p className="text-[11px] font-black uppercase tracking-[0.6em] text-slate-600 italic relative z-10">CONTINUOUS_EVOLUTION_PROTOCOL</p>
        </div>
      </section>

      {/* 14. Save, Export & Revisit */}
      <section className="py-32 px-8 text-center bg-black border-t border-white/5">
        <div className="max-w-xl mx-auto space-y-16">
           <div className="flex flex-wrap justify-center gap-8">
             <button className="px-16 py-8 bg-orange-600 text-white font-black uppercase text-xs tracking-[0.5em] rounded-full hover:bg-white hover:text-black transition-all transform active:scale-95 shadow-[0_0_40px_rgba(234,88,12,0.4)]">
               SAVE_BLUEPRINT_➔
             </button>
             <button className="px-16 py-8 bg-white/5 border border-white/10 text-white font-black uppercase text-xs tracking-[0.5em] rounded-full hover:bg-slate-900 transition-all">
               EXPORT_PDF
             </button>
           </div>
           <p className="text-[10px] text-slate-700 font-bold uppercase tracking-[0.3em]">Last Protocol Refresh: 10/26/2024 • Re-scan available in 30 days</p>
        </div>
      </section>

      {/* 15. Ethics & Transparency Note */}
      <section className="py-24 px-8 text-center bg-black">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-10">
          <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[35px] flex items-center justify-center text-4xl grayscale opacity-30 shadow-2xl">🛡️</div>
          <p className="text-[11px] font-black text-slate-700 uppercase tracking-[0.5em] leading-relaxed max-w-xl">
            This framework respects individual growth trajectories. All biometric signals are synchronized strictly to support your professional guidance.
          </p>
        </div>
      </section>

      <style>{`
        .shadow-3xl { box-shadow: 0 40px 120px -20px rgba(0,0,0,0.9); }
      `}</style>
    </div>
  );
};

export default CareerDNABlueprint;
