
import React, { useState, useMemo } from 'react';

interface CareerComparison {
  id: string;
  name: string;
  icon: string;
  category: string;
  overview: {
    nature: string;
    skillFocus: string;
    learningStyle: string;
    growthPace: string;
    environment: string;
  };
  dimensions: {
    type: string;
    intensity: string;
    skillPattern: string;
    dailyNature: string;
    pressure: string;
    flexibility: string;
    stability: string;
    growthStyle: string;
    adaptability: string;
  };
  skills: {
    core: string[];
    supporting: string[];
    specialization: string[];
  };
  prep: {
    intensity: string;
    handsOn: string;
    time: 'Short' | 'Moderate' | 'Long';
  };
  dnaFit: string;
  reality: {
    industries: string[];
    demand: 'Stable' | 'Evolving' | 'Emerging';
  };
  lifestyle: {
    rhythm: string;
    interaction: string;
    location: string;
  };
  misconceptions: { myth: string; reality: string }[];
  tradeOff: { gain: string; giveUp: string };
}

const CAREER_POOL: CareerComparison[] = [
  {
    id: 'se',
    name: 'Software Engineer',
    icon: '👨‍💻',
    category: 'Technology',
    overview: { nature: 'Logic & Architecture', skillFocus: 'Abstract Solving', learningStyle: 'Structured', growthPace: 'Fast Early', environment: 'Tech Hubs' },
    dimensions: { type: 'Analytical / Logical', intensity: 'Deep & Constant', skillPattern: 'Fast Progression', dailyNature: 'Complex Task Solving', pressure: 'High (Deadlines)', flexibility: 'High (Remote)', stability: 'Long-term', growthStyle: 'T-Shaped Specialist', adaptability: 'Essential' },
    skills: { core: ['Algorithmic Logic', 'Clean Code'], supporting: ['Git', 'CI/CD'], specialization: ['Cloud', 'ML'] },
    prep: { intensity: 'High Practice', handsOn: 'Critical', time: 'Moderate' },
    dnaFit: 'Suits deep-focus learners who enjoy incremental progress and structured logic.',
    reality: { industries: ['Tech', 'Finance'], demand: 'Stable' },
    lifestyle: { rhythm: 'Screen-Heavy', interaction: 'Team / Solo Mix', location: 'Flexible' },
    misconceptions: [{ myth: 'Must be a math genius.', reality: 'Logic beats calculus.' }],
    tradeOff: { gain: 'High liquidity & freedom.', giveUp: 'Constant cognitive load.' }
  },
  {
    id: 'ux',
    name: 'UX Designer',
    icon: '🎨',
    category: 'Creative',
    overview: { nature: 'Empathy & Interaction', skillFocus: 'Visual Thinking', learningStyle: 'Iterative', growthPace: 'Portfolio-driven', environment: 'Product Teams' },
    dimensions: { type: 'Creative / Strategic', intensity: 'Moderate', skillPattern: 'Gradual Mastery', dailyNature: 'Dynamic Synthesis', pressure: 'Moderate', flexibility: 'High', stability: 'Mid-term', growthStyle: 'Generalist to Strategy', adaptability: 'High' },
    skills: { core: ['User Research', 'Prototyping'], supporting: ['Visual Design', 'Copywriting'], specialization: ['Motion', 'Service Design'] },
    prep: { intensity: 'Observation-based', handsOn: 'High (Portfolio)', time: 'Moderate' },
    dnaFit: 'Suits empathetic explorers who enjoy visualizing solutions and human psychology.',
    reality: { industries: ['SaaS', 'Agencies'], demand: 'Evolving' },
    lifestyle: { rhythm: 'Visual / Social', interaction: 'High Collaboration', location: 'Hybrid' },
    misconceptions: [{ myth: 'It is just making things look pretty.', reality: 'It is about how things work for humans.' }],
    tradeOff: { gain: 'Human impact & creativity.', giveUp: 'Design subjectivity & negotiation.' }
  },
  {
    id: 'ds',
    name: 'Data Scientist',
    icon: '📊',
    category: 'Technology',
    overview: { nature: 'Evidence & Insights', skillFocus: 'Stats Deduction', learningStyle: 'Research-based', growthPace: 'Knowledge-deepening', environment: 'Analytical Lab' },
    dimensions: { type: 'Analytical / Research', intensity: 'Deep Mathematical', skillPattern: 'Slow Rise - High Plateau', dailyNature: 'Pattern Extraction', pressure: 'Gradual', flexibility: 'Medium', stability: 'Early-mid term', growthStyle: 'Domain Specialist', adaptability: 'Medium' },
    skills: { core: ['Modeling', 'Python/R'], supporting: ['SQL', 'Viz'], specialization: ['NLP', 'Ethics'] },
    prep: { intensity: 'High Theory', handsOn: 'Moderate', time: 'Long' },
    dnaFit: 'Suits patient researchers who value evidence and enjoy deep detective work.',
    reality: { industries: ['Big Tech', 'Research'], demand: 'Evolving' },
    lifestyle: { rhythm: 'Screen / Theory', interaction: 'Independent', location: 'Flexible' },
    misconceptions: [{ myth: 'AI will do all the work.', reality: 'Cleaning data is 80% of the job.' }],
    tradeOff: { gain: 'Authority through evidence.', giveUp: 'Slow realization of results.' }
  },
  {
    id: 'pilot',
    name: 'Commercial Pilot',
    icon: '✈️',
    category: 'Transportation',
    overview: { nature: 'Operations & Safety', skillFocus: 'Spatial Awareness', learningStyle: 'Technical Mastery', growthPace: 'Rank-based', environment: 'Flight Deck' },
    dimensions: { type: 'Physical / Operational', intensity: 'High (Initial)', skillPattern: 'Steady Mastery', dailyNature: 'Protocol Execution', pressure: 'Critical (Safety)', flexibility: 'Low (Scheduled)', stability: 'High (Licensing)', growthStyle: 'Clear Specialist', adaptability: 'Regulation-based' },
    skills: { core: ['Navigation', 'Risk Mgmt'], supporting: ['Communication', 'Meteorology'], specialization: ['Type Rating'] },
    prep: { intensity: 'Very High (Simulation)', handsOn: 'Mandatory', time: 'Long' },
    dnaFit: 'Suits calm, process-oriented individuals with high spatial intelligence.',
    reality: { industries: ['Aviation', 'Logistics'], demand: 'Stable' },
    lifestyle: { rhythm: 'Mobile / Away', interaction: 'Crew-based', location: 'Non-remote' },
    misconceptions: [{ myth: 'Autopilot does everything.', reality: 'Critical thinking in emergencies is the core value.' }],
    tradeOff: { gain: 'Global mobility & high status.', giveUp: 'Standard life routine & home time.' }
  },
  {
    id: 'bio',
    name: 'Biotech Researcher',
    icon: '🔬',
    category: 'Science',
    overview: { nature: 'Invention & Lab Work', skillFocus: 'Molecular Inquiry', learningStyle: 'Discovery-based', growthPace: 'Publication-driven', environment: 'Bio-Labs' },
    dimensions: { type: 'Analytical / Physical', intensity: 'Extreme Theory', skillPattern: 'Long Horizon', dailyNature: 'Experimental Cycle', pressure: 'Scientific Rigor', flexibility: 'Low (Lab-bound)', stability: 'Research cycles', growthStyle: 'Extreme Specialist', adaptability: 'Medium' },
    skills: { core: ['Genetics', 'Lab Protocols'], supporting: ['Data Analysis', 'Writing'], specialization: ['CRISPR', 'Immunology'] },
    prep: { intensity: 'Academic Rigor', handsOn: 'High (Experimental)', time: 'Long' },
    dnaFit: 'Suits deeply curious minds who find peace in the micro-world and long projects.',
    reality: { industries: ['Healthcare', 'Agri-Tech'], demand: 'Emerging' },
    lifestyle: { rhythm: 'Physical / Focused', interaction: 'Peer-Review based', location: 'Lab-bound' },
    misconceptions: [{ myth: 'It is just like school labs.', reality: 'It is mostly debugging failing experiments.' }],
    tradeOff: { gain: 'Frontier discovery.', giveUp: 'Fast-paced rewards.' }
  }
];

const CompareCareers: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['se', 'ux']);
  const [showSelector, setShowSelector] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const activeCareers = useMemo(() => 
    CAREER_POOL.filter(c => selectedIds.includes(c.id)),
    [selectedIds]
  );

  const filteredPool = useMemo(() => 
    CAREER_POOL.filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      c.category.toLowerCase().includes(searchTerm.toLowerCase())
    ),
    [searchTerm]
  );

  const addCareer = (id: string) => {
    if (selectedIds.length < 3 && !selectedIds.includes(id)) {
      setSelectedIds([...selectedIds, id]);
      setShowSelector(false);
    }
  };

  const removeCareer = (id: string) => {
    if (selectedIds.length > 2) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-600 pb-32">
      {/* 2. PAGE ENTRY & ACTION */}
      <section className="relative py-24 px-8 border-b border-white/5 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto text-center space-y-12 animate-in fade-in duration-700">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 bg-orange-600/10 border border-orange-500/20 px-6 py-2 rounded-full">
              <span className="text-orange-500 text-xs animate-pulse">●</span>
              <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.4em]">SOULMATE_COMPARISON_V4</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              Dimensional <br /><span className="text-orange-500 italic drop-shadow-2xl">Sync.</span>
            </h1>
            <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Compare up to 3 careers across nature, lifestyle, and mindset. <br />
              <span className="text-white font-bold">Discover the trade-offs</span> before committing your time.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6">
            {activeCareers.map(c => (
              <div 
                key={c.id}
                className="group relative p-8 rounded-[40px] bg-orange-600 border border-orange-500 shadow-2xl w-64 text-left animate-in zoom-in-95 duration-300"
              >
                {selectedIds.length > 2 && (
                  <button 
                    onClick={() => removeCareer(c.id)}
                    className="absolute top-4 right-4 w-6 h-6 rounded-full bg-black/20 flex items-center justify-center text-[10px] hover:bg-black/40 transition-all"
                  >✕</button>
                )}
                <div className="text-4xl mb-4">{c.icon}</div>
                <h4 className="text-xl font-black uppercase tracking-tight text-white">{c.name}</h4>
                <p className="text-[9px] font-black uppercase tracking-widest mt-1 opacity-60">ACTIVE_SYNC</p>
              </div>
            ))}
            
            {selectedIds.length < 3 && (
              <button 
                onClick={() => setShowSelector(true)}
                className="p-8 rounded-[40px] border border-dashed border-white/20 bg-white/5 hover:border-orange-500/50 hover:bg-orange-600/5 transition-all w-64 group flex flex-col items-center justify-center gap-4 h-full min-h-[174px]"
              >
                <div className="text-4xl text-slate-700 group-hover:text-orange-500 transition-colors">+</div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-white transition-colors">Add_Field_To_Compare</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 3. COMPARISON OVERVIEW */}
      <section className="py-20 px-8 max-w-[1400px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-5 duration-1000">
        {activeCareers.map(c => (
          <div key={c.id} className="p-12 bg-slate-900/40 border border-white/5 rounded-[60px] space-y-8 shadow-3xl hover:border-orange-500/20 transition-all group">
            <div className="flex justify-between items-start">
              <span className="text-5xl group-hover:scale-110 transition-transform">{c.icon}</span>
              <div className="text-right">
                <h3 className="text-2xl font-black uppercase text-white tracking-tighter">{c.name}</h3>
                <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">DNA_Snapshot</span>
              </div>
            </div>
            <div className="space-y-6">
              <SummaryItem label="Work Nature" value={c.overview.nature} />
              <SummaryItem label="Core Focus" value={c.overview.skillFocus} />
              <SummaryItem label="Growth Pace" value={c.overview.growthPace} />
              <SummaryItem label="Environment" value={c.overview.environment} />
            </div>
          </div>
        ))}
      </section>

      {/* 4. MAIN COMPARISON TABLE */}
      <section className="py-20 bg-[#050505] border-y border-white/5 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-8 min-w-[800px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5">
                <th className="py-10 text-[10px] font-black text-slate-700 uppercase tracking-[0.4em] w-1/4">Dimension_Matrix</th>
                {activeCareers.map(c => (
                  <th key={c.id} className="py-10 px-8 text-xl font-black text-orange-500 uppercase tracking-tighter text-center">
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <ComparisonRow label="Work Style" values={activeCareers.map(c => c.dimensions.type)} />
              <ComparisonRow label="Intensity" values={activeCareers.map(c => c.dimensions.intensity)} />
              <ComparisonRow label="Skill Pattern" values={activeCareers.map(c => c.dimensions.skillPattern)} />
              <ComparisonRow label="Daily Life" values={activeCareers.map(c => c.dimensions.dailyNature)} />
              <ComparisonRow label="Pressure Level" values={activeCareers.map(c => c.dimensions.pressure)} />
              <ComparisonRow label="Flexibility" values={activeCareers.map(c => c.dimensions.flexibility)} />
              <ComparisonRow label="Long-term Stability" values={activeCareers.map(c => c.dimensions.stability)} />
              <ComparisonRow label="Adaptability" values={activeCareers.map(c => c.dimensions.adaptability)} />
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. SKILLS & REALITY */}
      <section className="py-32 px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <h2 className="text-3xl font-black uppercase tracking-tighter border-l-4 border-orange-600 pl-6 italic">Skill Architectures</h2>
          <div className="space-y-6">
            {activeCareers.map(c => (
              <div key={c.id} className="p-8 bg-slate-900/40 border border-white/10 rounded-[40px] space-y-6 group hover:border-orange-500/30 transition-all">
                <h4 className="text-sm font-black text-white uppercase flex items-center gap-3">
                  <span className="text-xl">{c.icon}</span> {c.name}
                </h4>
                <div className="space-y-4">
                  <SkillGroup label="Core" items={c.skills.core} />
                  <SkillGroup label="Supporting" items={c.skills.supporting} color="text-slate-500" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          <h2 className="text-3xl font-black uppercase tracking-tighter border-l-4 border-yellow-600 pl-6 italic">Preparation Path</h2>
          <div className="space-y-10">
            {activeCareers.map(c => (
              <div key={c.id} className="space-y-6 group">
                <div className="flex justify-between items-end">
                  <p className="text-sm font-black uppercase text-white group-hover:text-orange-500 transition-colors">{c.name}</p>
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Prep: {c.prep.time}</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
                  <div className={`h-full bg-orange-600 transition-all duration-1000 ${c.prep.time === 'Short' ? 'w-1/3' : c.prep.time === 'Moderate' ? 'w-2/3' : 'w-full'}`} />
                </div>
                <div className="flex gap-10">
                  <StatMini label="Intensity" value={c.prep.intensity} />
                  <StatMini label="Hands-On" value={c.prep.handsOn} />
                  <StatMini label="Demand" value={c.reality.demand} color="text-orange-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LIFESTYLE & RHYTHM */}
      <section className="py-32 px-8 bg-[#050505] border-y border-white/5">
        <div className="max-w-7xl mx-auto space-y-16">
          <h2 className="text-4xl font-black uppercase tracking-tighter text-center">Life Rhythm</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {activeCareers.map(c => (
              <div key={c.id} className="p-10 bg-slate-900 border border-white/10 rounded-[50px] space-y-8 hover:border-orange-500/20 transition-all">
                <div className="text-center space-y-2">
                  <span className="text-4xl">{c.icon}</span>
                  <h4 className="text-xl font-black text-white uppercase">{c.name}</h4>
                </div>
                <div className="space-y-6">
                  <LifestyleItem icon="🖥️" label="Interface" value={c.lifestyle.rhythm} />
                  <LifestyleItem icon="🤝" label="Social" value={c.lifestyle.interaction} />
                  <LifestyleItem icon="📍" label="Location" value={c.lifestyle.location} />
                </div>
                <div className="pt-6 border-t border-white/5">
                   <p className="text-[9px] font-black text-orange-500 uppercase tracking-[0.2em] mb-3">DNA_SYNC_FIT</p>
                   <p className="text-xs text-slate-400 font-light italic leading-relaxed">"{c.dnaFit}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. TRADE-OFFS */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <h2 className="text-4xl font-black uppercase tracking-tighter text-center">The Exchange Protocol</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeCareers.map(c => (
              <div key={c.id} className="p-12 bg-slate-950 border border-white/5 rounded-[60px] space-y-10 group hover:border-orange-500 transition-all shadow-3xl">
                <div className="text-center">
                  <h4 className="text-xl font-black uppercase text-white group-hover:text-orange-500 transition-colors">{c.name}</h4>
                </div>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">What you gain</span>
                    <p className="text-sm text-slate-400 leading-relaxed font-light">{c.tradeOff.gain}</p>
                  </div>
                  <div className="space-y-3">
                    <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">What you give up</span>
                    <p className="text-sm text-slate-400 leading-relaxed font-light">{c.tradeOff.giveUp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. MYTHS & REFLECTION */}
      <section className="py-32 px-8 bg-[#080808] border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="grid md:grid-cols-3 gap-12">
            {activeCareers.map(c => (
              <div key={c.id} className="space-y-6">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] text-center">{c.name}</h4>
                {c.misconceptions.map((m, i) => (
                  <div key={i} className="flex flex-col rounded-[40px] overflow-hidden border border-white/5">
                    <div className="p-8 bg-red-600/5 space-y-2">
                       <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">Myth</span>
                       <p className="text-sm font-medium text-slate-400 italic">"{m.myth}"</p>
                    </div>
                    <div className="p-8 bg-orange-600/5 border-t border-white/5">
                       <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">Reality</span>
                       <p className="text-sm font-bold text-white mt-2 leading-relaxed">{m.reality}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="text-center space-y-12">
             <h2 className="text-4xl font-black uppercase tracking-tighter">Human Perspective</h2>
             <div className="grid md:grid-cols-3 gap-8">
               {[
                 "Which daily rhythm feels most sustainable for 5 years?",
                 "Which effort intensity matches your current patience level?",
                 "Which specific trade-offs are you willing to accept?"
               ].map((q, i) => (
                 <div key={i} className="p-10 bg-slate-900/40 border border-white/5 rounded-[50px] text-left hover:border-orange-500 transition-all cursor-pointer group">
                   <p className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors">"{q}"</p>
                   <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">REF_SYNC_{i+1}</span>
                      <span className="text-orange-500">➔</span>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* 14. ETHICS FOOTER */}
      <footer className="py-24 px-8 text-center max-w-2xl mx-auto opacity-40">
        <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-[25px] flex items-center justify-center text-3xl mx-auto mb-8 grayscale shadow-2xl">🛡️</div>
        <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.4em] leading-relaxed">
          This comparison engine is designed to inform professional inquiry, not automate human destiny. Career choices are personal sequences that evolve with context and opportunity.
        </p>
      </footer>

      {/* CAREER SELECTOR MODAL */}
      {showSelector && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-8">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" onClick={() => setShowSelector(false)}></div>
          <div className="relative w-full max-w-5xl bg-[#0a0a0a] border border-white/10 rounded-[60px] p-12 md:p-16 space-y-10 shadow-3xl animate-in zoom-in-95 duration-500 max-h-[85vh] overflow-hidden flex flex-col">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 flex-shrink-0">
               <div className="space-y-3">
                 <h2 className="text-4xl font-black uppercase tracking-tighter text-white leading-none">Add Career <span className="text-orange-500 italic">Node.</span></h2>
                 <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.4em]">SYNC_POOL_V4.2 // SELECTING 1 OF {filteredPool.length}</p>
               </div>
               <div className="relative w-full md:w-80 group">
                 <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600">🔍</span>
                 <input 
                   type="text" 
                   autoFocus
                   placeholder="Search (AI, Pilot, UX...)" 
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   className="w-full bg-black border border-white/10 rounded-[30px] py-4 pl-14 pr-6 text-xs font-black text-white focus:border-orange-500 outline-none transition-all uppercase tracking-widest"
                 />
               </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-4 no-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-4">
                {filteredPool.map(c => {
                  const isSelected = selectedIds.includes(c.id);
                  return (
                    <button 
                      key={c.id}
                      disabled={isSelected}
                      onClick={() => addCareer(c.id)}
                      className={`p-8 rounded-[40px] border text-left transition-all group relative overflow-hidden h-full flex flex-col justify-between ${
                        isSelected 
                        ? 'opacity-40 grayscale cursor-not-allowed border-white/5' 
                        : 'bg-white/[0.02] border-white/10 hover:border-orange-500/50 hover:bg-orange-600/5'
                      }`}
                    >
                      <div>
                        <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{c.icon}</div>
                        <h4 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-orange-500 transition-colors">{c.name}</h4>
                        <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest mt-1">{c.category}</p>
                      </div>
                      <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between opacity-60">
                         <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{isSelected ? 'ACTIVE_SYNCED' : 'ADD_TO_COMPARE'}</span>
                         {!isSelected && <span className="text-orange-500">➔</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button 
              onClick={() => setShowSelector(false)}
              className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:bg-orange-600 transition-colors font-bold z-20"
            >✕</button>
          </div>
        </div>
      )}

      <style>{`
        .shadow-3xl { box-shadow: 0 40px 150px -30px rgba(0,0,0,0.9); }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

const SummaryItem = ({ label, value }: { label: string, value: string }) => (
  <div className="space-y-1 group">
    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest group-hover:text-orange-500 transition-colors">{label}</span>
    <p className="text-[11px] font-bold text-white uppercase tracking-tight leading-tight">{value}</p>
  </div>
);

const ComparisonRow = ({ label, values }: { label: string, values: string[] }) => (
  <tr className="group hover:bg-white/[0.02] transition-colors">
    <td className="py-10 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5">{label}</td>
    {values.map((v, i) => (
      <td key={i} className="py-10 px-8 text-[11px] font-bold text-slate-300 uppercase tracking-tight text-center leading-relaxed italic border-b border-white/5">
        {v}
      </td>
    ))}
  </tr>
);

const SkillGroup = ({ label, items, color = "text-white" }: { label: string, items: string[], color?: string }) => (
  <div className="space-y-3">
    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{label}_SYNC</span>
    <div className="flex flex-wrap gap-2">
      {items.map(i => (
        <span key={i} className={`text-[10px] font-bold uppercase tracking-tight px-3 py-1 bg-black/40 border border-white/5 rounded-lg ${color}`}>{i}</span>
      ))}
    </div>
  </div>
);

const StatMini = ({ label, value, color = "text-slate-400" }: { label: string, value: string, color?: string }) => (
  <div className="space-y-1">
    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">{label}</span>
    <p className={`text-[11px] font-bold uppercase ${color}`}>{value}</p>
  </div>
);

const LifestyleItem = ({ icon, label, value }: { icon: string, label: string, value: string }) => (
  <div className="flex items-center gap-5 group/item">
     <span className="text-xl opacity-40 group-hover/item:opacity-100 transition-opacity">{icon}</span>
     <div>
        <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">{label}</span>
        <p className="text-[11px] font-bold text-slate-300 uppercase tracking-tight group-hover/item:text-orange-500 transition-colors">{value}</p>
     </div>
  </div>
);

export default CompareCareers;
