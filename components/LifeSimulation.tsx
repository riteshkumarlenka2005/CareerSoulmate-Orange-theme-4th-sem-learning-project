
import React, { useState, useMemo } from 'react';

type SimulationStage = 'Foundation' | 'Skill Development' | 'Stability' | 'Growth' | 'Comfort';

const LifeSimulation: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['se', 'ux']);

  const careers = [
    { id: 'se', name: 'Software Engineer', icon: '👨‍💻', dnaMatch: 'High', intensity: 'Intense', rhythm: 'Project-driven', growthPath: 'M0,100 Q30,80 60,40 T100,10', desc: 'A path of constant learning and logical structural integrity.' },
    { id: 'ux', name: 'UX Designer', icon: '🎨', dnaMatch: 'Strong', intensity: 'Moderate', rhythm: 'Collaborative', growthPath: 'M0,100 C20,90 40,60 100,30', desc: 'Focuses on human empathy and visual-spatial problem solving.' },
    { id: 'rs', name: 'Researcher', icon: '🧠', dnaMatch: 'Good', intensity: 'Deep', rhythm: 'Structured', growthPath: 'M0,100 L40,85 L80,30 L100,5', desc: 'A slow-burn journey rewarding extreme patience and depth.' },
    { id: 'pm', name: 'Product Manager', icon: '📈', dnaMatch: 'Medium', intensity: 'Dynamic', rhythm: 'Flexible', growthPath: 'M0,100 Q50,50 100,20', desc: 'Connecting people, business, and tech in a high-velocity environment.' }
  ];

  const stages: SimulationStage[] = ['Foundation', 'Skill Development', 'Stability', 'Growth', 'Comfort'];

  const handleToggle = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 1) setSelectedIds(prev => prev.filter(i => i !== id));
    } else {
      if (selectedIds.length < 3) setSelectedIds(prev => [...prev, id]);
    }
  };

  const selectedData = useMemo(() => careers.filter(c => selectedIds.includes(c.id)), [selectedIds]);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-600 overflow-x-hidden pb-32">
      
      {/* 2. PAGE ENTRY – SET EXPECTATION CLEARLY */}
      <section className="relative min-h-[60vh] flex flex-col items-center justify-center px-8 text-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-red-600/5 to-transparent opacity-40"></div>
        
        {/* Abstract Timeline Illustration */}
        <div className="absolute bottom-0 left-0 w-full h-32 opacity-10 pointer-events-none">
          <svg viewBox="0 0 1000 100" className="w-full h-full">
            <path d="M0,50 Q250,10 500,50 T1000,50" fill="none" stroke="#ea580c" strokeWidth="1" strokeDasharray="10,10" />
          </svg>
        </div>

        <div className="relative z-10 space-y-10 animate-in fade-in duration-1000 slide-in-from-bottom-5">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-orange-600/10 border border-orange-500/20 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.4em]">SYSTEM_LIFE_SIM_V2.1</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-tight max-w-4xl mx-auto">
            Parallel <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500 italic drop-shadow-2xl">Futures Simulator</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
            Compare possible career journeys based on learning patterns, effort, and growth signals — engineered to model life experience with precise matching algorithms.
          </p>
        </div>
      </section>

      {/* 3. CAREER SELECTION PANEL */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-xs font-black text-slate-500 uppercase tracking-[0.4em]">CHANNEL_SELECTION</h2>
          <p className="text-sm text-slate-400 font-medium">Select up to 3 paths to initialize simulation</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {careers.map((c) => (
            <button 
              key={c.id} 
              onClick={() => handleToggle(c.id)}
              className={`p-8 rounded-[40px] border transition-all text-left group relative overflow-hidden ${
                selectedIds.includes(c.id) 
                ? 'bg-orange-600/10 border-orange-500 shadow-[0_0_40px_rgba(234,88,12,0.2)]' 
                : 'bg-slate-900/40 border-white/5 hover:border-orange-500/30'
              }`}
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{c.icon}</div>
              <h4 className="text-lg font-black text-white uppercase tracking-tight">{c.name}</h4>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                {selectedIds.includes(c.id) ? 'ACTIVE_SYNC' : 'ADD_TO_SIM'}
              </p>
              {selectedIds.includes(c.id) && (
                <div className="absolute top-6 right-8 text-orange-500 text-xs">●</div>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* 4. SIMULATION VIEW – TIMELINE-BASED */}
      <section className="py-20 bg-[#050505] border-y border-white/5 relative">
        <div className="max-w-[1400px] mx-auto px-8">
          
          {/* Timeline Header Stages with Percentage Progression */}
          <div className="grid grid-cols-5 gap-4 mb-20">
            {stages.map((s, i) => (
              <div key={s} className="text-center space-y-4">
                <div className="flex flex-col items-center">
                  <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest block">Phase_{i+1}</span>
                  <span className="text-[10px] font-black text-orange-500/60 italic tracking-widest">{(i + 1) * 20}% EVOLVED</span>
                </div>
                <h3 className="text-xs md:text-sm font-black text-white uppercase tracking-tighter border-b border-white/10 pb-4">{s}</h3>
              </div>
            ))}
          </div>

          {/* 5. Parallel Tracks */}
          <div className="space-y-12">
            {selectedData.map((career) => (
              <div key={career.id} className="group relative">
                <div className="flex items-center gap-6 mb-4">
                  <span className="text-2xl">{career.icon}</span>
                  <h4 className="text-xl font-black uppercase tracking-tighter text-orange-500">{career.name}</h4>
                  {/* 7. Personal Fit Overlay with Percentage */}
                  <div className="px-3 py-1 bg-white/5 border border-white/5 rounded-full flex items-center gap-2">
                    <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">DNA_SYNC:</span>
                    <span className="text-[9px] font-bold text-green-500 uppercase">{career.dnaMatch} (92%)</span>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-4 h-48">
                  {stages.map((stage, i) => (
                    <div key={stage} className="relative bg-slate-900/20 border border-white/5 rounded-3xl p-6 group-hover:border-orange-500/20 transition-all flex flex-col justify-between">
                      {/* Visual Progress Paths (Symbolic Curve) */}
                      <div className="absolute inset-0 p-4 opacity-10 pointer-events-none">
                         <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                            <path d={career.growthPath} stroke="#ea580c" strokeWidth="4" fill="none" />
                         </svg>
                      </div>
                      
                      <div className="space-y-1 relative z-10">
                        <div className="flex justify-between items-center mb-1">
                          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Confidence_Index</p>
                          <span className="text-[9px] font-black text-orange-500">{20 + i * 18}%</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                           <div className="h-full bg-orange-600" style={{ width: `${20 + i * 18}%` }} />
                        </div>
                      </div>

                      <p className="text-[10px] text-slate-400 font-medium leading-relaxed uppercase tracking-tight relative z-10">
                        {i === 0 ? 'High learning intensity' : i === 2 ? 'Responsibility surge' : i === 4 ? 'Deep mastery comfort' : 'Progressing...'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VISUAL COMPARISON MODULES - Dimension Breakdown */}
      <section className="py-32 px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
        
        {/* 10. EFFORT & CONSISTENCY EMPHASIS */}
        <div className="p-12 bg-slate-900/40 border border-white/5 rounded-[60px] space-y-12 shadow-3xl">
          <div className="space-y-4 text-center">
            <h3 className="text-2xl font-black uppercase tracking-tighter">Energy Architecture</h3>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-black">Burnout vs Sustainable Growth</p>
          </div>
          
          <div className="relative h-64 border-b border-l border-white/10 flex items-end px-12">
             <svg viewBox="0 0 400 200" className="w-full h-full overflow-visible">
                {/* Burnout Path */}
                <path d="M0,180 C50,20 100,10 150,180" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
                {/* Sustainable Path */}
                <path d="M0,180 L400,20" fill="none" stroke="#22c55e" strokeWidth="3" className="animate-pulse" />
             </svg>
             <div className="absolute top-10 right-10 text-[9px] font-black text-green-500 uppercase">Sustainability Axis (100%)</div>
             <div className="absolute top-10 left-10 text-[9px] font-black text-red-500 uppercase">Intensity Peak</div>
          </div>
          <p className="text-sm text-slate-400 text-center font-light italic">"In all simulated paths, consistent small effort predicts a 92% higher stability than intense short bursts."</p>
        </div>

        {/* 5. CONTENT DIMENSIONS - Quick Glance Bars with Percentages */}
        <div className="p-12 bg-slate-900/40 border border-white/5 rounded-[60px] space-y-10">
           <h3 className="text-2xl font-black uppercase tracking-tighter text-center">Rhythm Comparison</h3>
           <div className="space-y-8">
              {['Learning Intensity', 'Social Interaction', 'Autonomy Level'].map((dim, i) => (
                <div key={dim} className="space-y-3">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{dim}</span>
                  <div className="space-y-2">
                    {selectedData.map(c => {
                      const val = i === 0 ? 85 : i === 1 ? 70 : 65; // Fixed example percentages
                      return (
                        <div key={c.id} className="flex items-center gap-4 group/bar">
                          <span className="w-24 text-[9px] font-bold text-slate-300 uppercase truncate transition-colors group-hover/bar:text-orange-500">{c.name}</span>
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                             <div className={`h-full ${i === 0 ? 'bg-orange-600' : i === 1 ? 'bg-yellow-500' : 'bg-red-600'}`} style={{ width: `${val}%` }} />
                          </div>
                          <span className="text-[10px] font-black text-white w-10 text-right">{val}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* 9. “WHAT IF I CHANGE LATER?” SECTION */}
      <section className="py-32 px-8 bg-black relative overflow-hidden">
        <div className="max-w-4xl mx-auto bg-orange-600/5 border border-orange-500/20 p-20 rounded-[80px] text-center space-y-10">
           <div className="text-4xl">🔄</div>
           <h2 className="text-4xl font-black uppercase tracking-tighter leading-none">The Pivot Strategy.</h2>
           <p className="text-slate-400 text-lg font-light leading-relaxed">
             Career paths are not cages. We model <strong>Skill Transferability</strong>: if you switch from {selectedData[0]?.name} to an adjacent field after 4 years, you retain 70% of your professional DNA value.
           </p>
           <div className="flex justify-center items-center gap-12 pt-6">
              <div className="text-center">
                <span className="block text-3xl font-black text-orange-500">70%</span>
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Skill Carryover</span>
              </div>
              <div className="w-16 h-[1px] bg-orange-600/40" />
              <div className="text-center">
                <span className="block text-3xl font-black text-white">1.2yr</span>
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Transition Delta</span>
              </div>
           </div>
        </div>
      </section>

      {/* 8. DECISION FATIGUE WARNING */}
      <section className="py-20 px-8 text-center">
         <div className="inline-flex items-center gap-4 px-8 py-4 bg-slate-900 border border-white/10 rounded-3xl">
            <span className="text-xl">⚖️</span>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-relaxed text-left max-w-lg">
              "These paths demand different types of patience. Choose what you can <strong>sustain</strong>, not what looks faster."
            </p>
         </div>
      </section>

      {/* 11. REALISTIC OUTCOME SUMMARY with Percentages */}
      <section className="py-32 px-8 max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {selectedData.map(c => (
          <div key={c.id} className="p-10 bg-slate-900/20 border border-white/5 rounded-[50px] space-y-8 group hover:border-orange-500/30 transition-all">
             <div className="flex justify-between items-start">
               <span className="text-4xl">{c.icon}</span>
               <div className="text-right">
                  <p className="text-[9px] font-black text-orange-500 uppercase tracking-[0.2em]">Summary_V4</p>
                  <h4 className="text-lg font-black text-white uppercase">{c.name}</h4>
               </div>
             </div>
             <p className="text-sm text-slate-400 leading-relaxed font-light italic">"{c.desc}"</p>
             <div className="space-y-4 pt-4 border-t border-white/5">
                {[
                  { label: 'Growth Journey', val: 'Steady Upward', pct: '84%' },
                  { label: 'Decay Risk', val: 'Minimal', pct: '12%' },
                  { label: 'Stability Index', val: 'Stable', pct: '91%' }
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span className="text-slate-500">{item.label}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-orange-500 font-bold">{item.pct}</span>
                      <span className="text-white">{item.val}</span>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        ))}
      </section>

      {/* 12. USER REFLECTION PROMPTS */}
      <section className="py-32 px-8 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto space-y-16 text-center">
          <h2 className="text-4xl font-black uppercase tracking-tighter">Self-Reflection Protocol</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Which path feels comfortable to imagine daily?",
              "Which type of effort suits your nature?",
              "Which challenges are you willing to accept?"
            ].map((q, i) => (
              <div key={i} className="p-8 bg-black border border-white/5 rounded-[40px] space-y-6 text-left hover:border-orange-500 transition-all cursor-pointer group">
                 <p className="text-sm text-slate-400 font-medium leading-relaxed group-hover:text-white transition-colors">{q}</p>
                 <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Answer Node ➔</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. NEXT STEP CTA */}
      <section className="py-40 px-8 text-center bg-black">
        <div className="max-w-xl mx-auto space-y-12">
           <div className="flex flex-wrap justify-center gap-8">
             <button className="px-16 py-8 bg-orange-600 text-white font-black uppercase text-xs tracking-[0.5em] rounded-full hover:bg-white hover:text-black transition-all transform active:scale-95 shadow-[0_0_40px_rgba(234,88,12,0.4)]">
               ADD_TO_MY_ROADMAP_➔
             </button>
             <button className="px-16 py-8 bg-white/5 border border-white/10 text-white font-black uppercase text-xs tracking-[0.5em] rounded-full hover:bg-slate-900 transition-all">
               VALIDATE_DNA_NOW
             </button>
           </div>
        </div>
      </section>

      {/* 14. ETHICS & TRANSPARENCY NOTE */}
      <section className="py-24 px-8 text-center bg-black border-t border-white/5">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-10">
          <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[35px] flex items-center justify-center text-4xl grayscale opacity-30 shadow-2xl">🛡️</div>
          <p className="text-[11px] font-black text-slate-700 uppercase tracking-[0.5em] leading-relaxed max-w-xl">
            Simulation presents possible journeys based on patterns, not predictions. Real life outcomes depend on consistent effort, local context, and dynamic opportunity sequences.
          </p>
        </div>
      </section>

      <style>{`
        .shadow-3xl { box-shadow: 0 40px 120px -20px rgba(0,0,0,0.9); }
      `}</style>
    </div>
  );
};

export default LifeSimulation;
