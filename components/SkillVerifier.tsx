
import React, { useState, useRef, useEffect } from 'react';
import { analyzeArt } from '../services/geminiService';

type VerifierStep = 'intro' | 'selector' | 'task' | 'analyzing' | 'results';
type SkillCategory = 'Creative' | 'Communication' | 'Technical' | 'Cognitive' | 'Physical' | 'Analytical';

interface SkillSignal {
  label: string;
  type: 'strength' | 'growth';
  description: string;
}

interface CareerMatch {
  name: string;
  type: 'Best-fit' | 'Adjacent' | 'Needs Prep';
  indicator: 'High' | 'Medium' | 'Explore';
}

const SkillVerifier: React.FC = () => {
  const [step, setStep] = useState<VerifierStep>('intro');
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string>('');
  const [signals, setSignals] = useState<SkillSignal[]>([]);
  const [level, setLevel] = useState<'Beginner' | 'Developing' | 'Strong' | 'Advanced'>('Developing');
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // 4. Categories Data
  const categories = [
    { id: 'Creative', title: 'Creative Skills', icon: '🎨', desc: 'Drawing, Design, Narrative Writing', color: 'orange' },
    { id: 'Communication', title: 'Communication & Expression', icon: '🎤', desc: 'Voice, Public Speaking, Rhetoric', color: 'red' },
    { id: 'Technical', title: 'Technical & Logical', icon: '👨‍💻', desc: 'Coding, Architectural Problem Solving', color: 'yellow' },
    { id: 'Cognitive', title: 'Cognitive & Strategy', icon: '🎮', desc: 'Pattern Recognition, Strategy, Reaction', color: 'orange' },
    { id: 'Physical', title: 'Physical & Sports Awareness', icon: '🏃', desc: 'Reaction, Speed, Spatial Decisions', color: 'red' },
    { id: 'Analytical', title: 'Analytical & Research', icon: '🧠', desc: 'Critical Thinking, Data Deduction', color: 'yellow' },
  ];

  // Logic for drawing
  const startDrawing = (e: any) => {
    setIsDrawing(true);
    draw(e);
  };
  const stopDrawing = () => setIsDrawing(false);
  const draw = (e: any) => {
    if (!isDrawing || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
    const y = (e.clientY || e.touches?.[0]?.clientY) - rect.top;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#f97316';
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handleStartTask = (cat: SkillCategory) => {
    setSelectedCategory(cat);
    setStep('task');
  };

  const handleFinishTask = async () => {
    setStep('analyzing');
    
    if (selectedCategory === 'Creative' && canvasRef.current) {
      const base64 = canvasRef.current.toDataURL('image/png').split(',')[1];
      const res = await analyzeArt(base64);
      setAnalysisResult(res);
      // Mocked signal parsing for demo
      setSignals([
        { label: 'Spatial Balance', type: 'strength', description: 'Strong awareness of composition and negative space.' },
        { label: 'Line Consistency', type: 'strength', description: 'Steady hand control visible in main outlines.' },
        { label: 'Proportion Accuracy', type: 'growth', description: 'Relative sizing of elements needs more focus.' },
      ]);
      setLevel('Strong');
    } else {
      // Mock logic for other tasks
      await new Promise(r => setTimeout(r, 2500));
      setAnalysisResult("We noticed good structural logic and pattern recognition. Your ability to deduce the next sequence step is above average for this stage.");
      setSignals([
        { label: 'Logical Deduction', type: 'strength', description: 'Rapid identification of underlying rule sets.' },
        { label: 'Pattern Efficiency', type: 'strength', description: 'Minimal moves used to reach the solution.' },
        { label: 'Complex Synthesis', type: 'growth', description: 'Struggles slightly when three variables overlap.' },
      ]);
      setLevel('Developing');
    }
    setStep('results');
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-600 overflow-x-hidden pb-20">
      
      {/* 13. Ethical Note - Top Fixed */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] pointer-events-none opacity-40">
        <div className="bg-slate-900/80 border border-white/5 px-4 py-1.5 rounded-full flex items-center gap-2">
           <span className="text-orange-500 text-[8px]">🛡️</span>
           <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-500">Protocol: GUIDANCE_NOT_JUDGMENT</span>
        </div>
      </div>

      {/* 3. Intro Section */}
      {step === 'intro' && (
        <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-8 animate-in fade-in duration-1000">
          <div className="relative mb-12">
            <div className="absolute inset-0 bg-orange-600/20 blur-[100px] rounded-full"></div>
            <div className="relative text-9xl">👤</div>
          </div>
          <div className="space-y-6 max-w-3xl">
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
              The Skill <br />
              <span className="text-orange-500 italic drop-shadow-2xl">Verifier AI</span>
            </h1>
            <p className="text-slate-500 text-lg md:text-xl font-light leading-relaxed">
              This is not an exam. It is a reflection tool designed to reveal your current strengths and growth signals through real-world action.
            </p>
            <div className="pt-10">
              <button 
                onClick={() => setStep('selector')}
                className="px-16 py-8 bg-orange-600 text-white rounded-full font-black uppercase tracking-[0.4em] text-xs shadow-3xl hover:bg-white hover:text-black transition-all"
              >
                Enter Verifier ➔
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 4. Category Selector */}
      {step === 'selector' && (
        <section className="py-32 px-8 max-w-7xl mx-auto space-y-20 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black uppercase tracking-tighter">Choose a Signal Channel.</h2>
            <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px]">Select a category to begin your real-action task</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <div 
                key={cat.id} 
                onClick={() => handleStartTask(cat.id as SkillCategory)}
                className="group p-10 bg-slate-900/40 border border-white/5 rounded-[50px] space-y-8 hover:border-orange-500/30 hover:-translate-y-2 transition-all cursor-pointer relative overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 text-8xl opacity-5 group-hover:opacity-10 transition-opacity grayscale group-hover:grayscale-0">{cat.icon}</div>
                <div className="text-5xl">{cat.icon}</div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white group-hover:text-orange-500 transition-colors">{cat.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">{cat.desc}</p>
                </div>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                   <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Protocol Sync: Ready</span>
                   <span className="text-orange-500 font-black text-sm transition-transform group-hover:translate-x-2">➔</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Skill Task Design */}
      {step === 'task' && (
        <section className="min-h-screen flex items-center justify-center px-8 py-20 animate-in fade-in zoom-in-95 duration-500">
          <div className="w-full max-w-5xl bg-slate-900/60 border border-white/10 rounded-[60px] p-12 md:p-20 space-y-12 relative overflow-hidden backdrop-blur-3xl shadow-3xl">
            {/* Progress / Focus Indicator */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-white/5">
              <div className="h-full bg-orange-600 animate-progress-flow w-1/2"></div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
               <div className="space-y-2">
                 <h2 className="text-[10px] font-black text-orange-500 uppercase tracking-[0.5em]">TASK_IN_PROGRESS: {selectedCategory?.toUpperCase()}</h2>
                 <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">
                   {selectedCategory === 'Creative' ? 'Visualize "Growth"' : 'Logic Sequencing Test'}
                 </h3>
               </div>
               <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-full flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Calm_Mode: ON</span>
               </div>
            </div>

            {selectedCategory === 'Creative' ? (
              <div className="space-y-8">
                <div className="relative bg-black rounded-[40px] border border-white/10 overflow-hidden cursor-crosshair group">
                  <canvas 
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseUp={stopDrawing}
                    onMouseMove={draw}
                    onTouchStart={startDrawing}
                    onTouchEnd={stopDrawing}
                    onTouchMove={draw}
                    width={1000}
                    height={500}
                    className="w-full h-[450px]"
                  />
                  <div className="absolute bottom-6 right-8 text-[9px] font-black text-slate-700 uppercase tracking-[0.4em] pointer-events-none group-hover:text-orange-900 transition-colors">
                    Canvas_Sync_Enabled
                  </div>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => {
                      const ctx = canvasRef.current?.getContext('2d');
                      ctx?.clearRect(0,0,1000,500);
                    }}
                    className="px-10 py-5 bg-white/5 text-slate-500 font-black uppercase text-[10px] tracking-widest rounded-full hover:bg-slate-800 transition-all"
                  >
                    Clear_Board
                  </button>
                  <button 
                    onClick={handleFinishTask}
                    className="flex-1 py-6 bg-orange-600 text-white font-black uppercase text-xs tracking-[0.4em] rounded-full shadow-3xl hover:bg-white hover:text-black transition-all active:scale-[0.98]"
                  >
                    Submit_For_Analysis_➔
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="p-10 bg-black/40 border border-white/5 rounded-[40px] text-center space-y-8">
                  <p className="text-xl text-slate-400 font-light max-w-2xl mx-auto leading-relaxed italic">
                    "A pattern is missing a singular component. Select the optimal sequence to restore the architectural integrity."
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map(n => (
                      <button key={n} className="aspect-square bg-slate-900 border border-white/5 rounded-3xl flex items-center justify-center text-4xl hover:border-orange-500 hover:scale-105 transition-all">
                        {n === 1 ? '△' : n === 2 ? '□' : n === 3 ? '◇' : '◯'}
                      </button>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={handleFinishTask}
                  className="w-full py-8 bg-orange-600 text-white font-black uppercase text-xs tracking-[0.4em] rounded-full"
                >
                  Verify_Sequence_➔
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. AI Analysis Experience */}
      {step === 'analyzing' && (
        <section className="min-h-screen flex flex-col items-center justify-center text-center space-y-12 px-8 animate-in fade-in duration-700">
           <div className="relative w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 border-4 border-orange-600/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
              <div className="text-4xl">🧬</div>
           </div>
           <div className="space-y-4">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Synthesizing Signals...</h2>
              <p className="text-orange-500 font-bold uppercase tracking-[0.6em] text-[10px] animate-pulse">Parsing_Affinities_V4.2</p>
              <div className="max-w-md mx-auto h-1 bg-white/5 mt-8 rounded-full overflow-hidden">
                 <div className="h-full bg-orange-600 animate-progress-flow w-2/3"></div>
              </div>
           </div>
        </section>
      )}

      {/* 5. Results & Interpretation */}
      {step === 'results' && (
        <section className="py-24 px-8 max-w-7xl mx-auto space-y-20 animate-in fade-in duration-1000">
          
          {/* Header Dashboard */}
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-[1px] bg-orange-600"></div>
                 <span className="text-[10px] font-black tracking-[0.5em] text-orange-500 uppercase">SIGNAL_VERIFIED</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
                Analysis <br /><span className="text-orange-500">Complete.</span>
              </h2>
            </div>
            
            {/* 7. Skill Level Interpretation */}
            <div className="lg:col-span-4 bg-slate-900 border border-white/10 p-10 rounded-[50px] space-y-6 relative overflow-hidden group shadow-3xl">
               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/5 blur-3xl"></div>
               <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">VERIFIED_LEVEL</span>
                  <span className="text-xs">{level === 'Beginner' ? '🌱' : level === 'Developing' ? '🌿' : level === 'Strong' ? '🌳' : '⭐'}</span>
               </div>
               <div className="space-y-1">
                 <h4 className="text-4xl font-black text-white uppercase tracking-tighter">{level}</h4>
                 <p className="text-[10px] font-bold text-orange-500 uppercase tracking-[0.2em]">{level === 'Strong' ? 'Ready for serious growth' : 'Skill emerging'}</p>
               </div>
               <div className="flex gap-1 h-1">
                 {[1,2,3,4].map(n => (
                   <div key={n} className={`flex-1 ${n <= (level === 'Beginner' ? 1 : level === 'Developing' ? 2 : level === 'Strong' ? 3 : 4) ? 'bg-orange-600' : 'bg-white/5'}`} />
                 ))}
               </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* 6. Signal Detail Cards */}
            <div className="lg:col-span-8 space-y-12">
               <div className="grid md:grid-cols-2 gap-8">
                 {signals.map((sig, i) => (
                   <div key={i} className={`p-8 rounded-[40px] border ${sig.type === 'strength' ? 'bg-green-600/5 border-green-500/20' : 'bg-orange-600/5 border-orange-500/20'} space-y-4 hover:border-white/20 transition-all`}>
                      <div className="flex items-center gap-3">
                         <span className={`w-2 h-2 rounded-full ${sig.type === 'strength' ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                         <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">{sig.label}</span>
                      </div>
                      <p className="text-sm text-slate-400 font-medium leading-relaxed">{sig.description}</p>
                   </div>
                 ))}
               </div>

               {/* AI Narrative Result */}
               <div className="p-12 bg-slate-900/40 border border-white/5 rounded-[60px] space-y-8 shadow-2xl backdrop-blur-sm">
                  <div className="flex items-center gap-4">
                     <span className="text-2xl">📝</span>
                     <h3 className="text-xs font-black uppercase tracking-[0.4em] text-slate-500">THE_AI_NARRATIVE</h3>
                  </div>
                  <p className="text-xl text-slate-200 font-light leading-relaxed italic">
                    "{analysisResult}"
                  </p>
               </div>
            </div>

            {/* Sidebar Tools */}
            <div className="lg:col-span-4 space-y-12">
               
               {/* 8. Improvement Guidance */}
               <div className="p-10 bg-slate-950 border border-white/10 rounded-[60px] space-y-10 shadow-3xl">
                  <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-[0.4em]">IMPROVEMENT_SYNC</h4>
                  <div className="space-y-6">
                    {[
                      { task: 'Spatial Ratio Practice', time: '15m / Daily' },
                      { task: 'Reference Mirroring', time: '1hr / Weekly' },
                      { task: 'Signal Consistency', time: '10m / Daily' },
                    ].map((guide, i) => (
                      <div key={i} className="flex items-center gap-6 group">
                         <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[10px] group-hover:bg-orange-600 transition-all">✓</div>
                         <div className="space-y-1">
                            <p className="text-sm font-black text-white uppercase tracking-tight">{guide.task}</p>
                            <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">{guide.time}</p>
                         </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full py-4 bg-white/5 text-[10px] font-black text-white uppercase tracking-widest rounded-full hover:bg-orange-600 transition-all">
                    Save to My Plan
                  </button>
               </div>

               {/* 9. Career Matching */}
               <div className="p-10 bg-orange-600/5 border border-orange-500/20 rounded-[60px] space-y-8">
                  <h4 className="text-[10px] font-black text-white uppercase tracking-[0.4em]">BEST_FIT_MATCHES</h4>
                  <div className="space-y-4">
                    {[
                      { name: 'UI Designer', match: 'High' },
                      { name: 'Concept Artist', match: 'Medium' },
                      { name: 'Architect', match: 'Explore' }
                    ].map((match, i) => (
                      <div key={i} className="flex justify-between items-center p-5 bg-black/40 border border-white/5 rounded-3xl group cursor-pointer hover:border-orange-500 transition-all">
                         <span className="text-xs font-black uppercase tracking-tight group-hover:text-orange-500 transition-colors">{match.name}</span>
                         <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-full ${match.match === 'High' ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-slate-500'}`}>
                           {match.match} Match
                         </span>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          </div>

          {/* 10. Multi-Skill Combo (Advanced) */}
          <div className="py-20 px-8 bg-black border-t border-white/5 text-center space-y-16">
             <div className="space-y-4">
               <h2 className="text-4xl font-black uppercase tracking-tighter">Hidden Synergy Paths.</h2>
               <p className="text-slate-500 uppercase text-[10px] font-black tracking-widest">Combining signals reveals deep-career affinities</p>
             </div>
             
             <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="p-10 bg-slate-900/40 border border-white/10 rounded-[60px] space-y-6 group">
                   <div className="flex justify-center items-center gap-6">
                      <span className="text-3xl grayscale group-hover:grayscale-0 transition-all">🎨</span>
                      <span className="text-slate-700">+</span>
                      <span className="text-3xl grayscale group-hover:grayscale-0 transition-all">👨‍💻</span>
                   </div>
                   <h4 className="text-xl font-black uppercase tracking-tighter text-orange-500">Design Technologist</h4>
                   <p className="text-xs text-slate-500 font-medium uppercase tracking-widest leading-relaxed">Where creative visualization meets logical structural integrity.</p>
                </div>
                <div className="p-10 bg-slate-900/40 border border-white/10 rounded-[60px] space-y-6 group opacity-40">
                   <div className="flex justify-center items-center gap-6">
                      <span className="text-3xl">🎤</span>
                      <span className="text-slate-700">+</span>
                      <span className="text-3xl">🧠</span>
                   </div>
                   <h4 className="text-xl font-black uppercase tracking-tighter text-slate-400">Strategic Consultant</h4>
                   <p className="text-xs text-slate-500 font-medium uppercase tracking-widest leading-relaxed">Communication of complex deduction needs a Communication verify.</p>
                </div>
             </div>
          </div>

          {/* 11. Emotional Support Section */}
          <div className="py-20 bg-slate-950 rounded-[80px] text-center space-y-10 border border-white/5 shadow-2xl">
             <div className="text-5xl">🌱</div>
             <p className="text-2xl md:text-4xl font-serif italic text-white/90 leading-tight max-w-3xl mx-auto">
               "Today’s result is not your limit — it’s your <span className="text-orange-500 font-black uppercase font-sans tracking-tighter text-2xl not-italic">starting point</span>."
             </p>
             <div className="pt-10 flex flex-wrap justify-center gap-6">
                <button 
                  onClick={() => setStep('intro')}
                  className="px-10 py-5 bg-white text-black font-black uppercase text-[10px] tracking-[0.4em] rounded-full hover:bg-orange-600 transition-all"
                >
                  Exit Verifier
                </button>
                <button 
                  onClick={() => setStep('selector')}
                  className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black uppercase text-[10px] tracking-[0.4em] rounded-full hover:bg-slate-800 transition-all"
                >
                  Retake Different Channel
                </button>
             </div>
          </div>

        </section>
      )}

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .shadow-3xl { box-shadow: 0 40px 120px -20px rgba(0,0,0,0.9); }
        @keyframes progress-flow {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-progress-flow {
          animation: progress-flow 3s infinite linear;
        }
      `}</style>
    </div>
  );
};

export default SkillVerifier;
