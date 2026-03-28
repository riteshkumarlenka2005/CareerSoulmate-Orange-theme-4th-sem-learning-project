
import React, { useState, useMemo } from 'react';

interface PhaseAction {
  learn: string[];
  practice: string[];
  explore: string[];
  build: string[];
}

interface RoadmapPhase {
  title: string;
  focus: {
    skills: string[];
    knowledge: string[];
    mindset: string;
  };
  actions: PhaseAction;
  output: string;
  checkpoint?: string;
}

interface RoadmapData {
  id: string;
  name: string;
  workNature: string;
  growthPattern: string;
  skillFocus: string;
  stabilityType: string;
  effortLevel: 'Short' | 'Moderate' | 'Long';
  phases: RoadmapPhase[];
  mustHaveSkills: string[];
  supportingSkills: string[];
  optionalSkills: string[];
  mistakes: string[];
  adjacentPaths: { name: string; type: string }[];
}

const ROADMAP_DATABASE: Record<string, RoadmapData> = {
  'Software Engineer': {
    id: 'se',
    name: 'Software Engineer',
    workNature: 'Systems & Logic Architecture',
    growthPattern: 'Technical Depth to Leadership',
    skillFocus: 'Problem Solving & Pattern Matching',
    stabilityType: 'High - Critical Infrastructure',
    effortLevel: 'Moderate',
    mustHaveSkills: ['Data Structures', 'Version Control', 'Clean Code', 'API Design'],
    supportingSkills: ['Cloud Infrastructure', 'Agile/Scrum', 'Documentation', 'Security'],
    optionalSkills: ['Machine Learning', 'Blockchain', 'Web3', 'System Design'],
    mistakes: ['Skipping fundamentals', 'Learning too many frameworks at once', 'Not reading documentation'],
    adjacentPaths: [{ name: 'QA Automation', type: 'Testing' }, { name: 'Product Management', type: 'Strategy' }],
    phases: [
      {
        title: 'Awareness & Foundation',
        focus: { 
          skills: ['Basic Syntax', 'CLI'], 
          knowledge: ['Internet protocols', 'OS basics'], 
          mindset: 'Embrace logical frustration as learning' 
        },
        actions: {
          learn: ['Variables, Loops, Functions', 'Semantic HTML & CSS'],
          practice: ['Simple script automation', 'Clone a basic website layout'],
          explore: ['Industry role variants (Frontend vs Backend)', 'Open source ecosystems'],
          build: ['Personal static landing page']
        },
        output: 'Understand how computers interpret code and build basic interfaces.'
      },
      {
        title: 'Skill Building',
        focus: { 
          skills: ['Data Structures', 'DOM Manipulation'], 
          knowledge: ['Complexity (Big O)', 'Framework fundamentals'], 
          mindset: 'Focus on "Why" it works, not just "How"' 
        },
        actions: {
          learn: ['JavaScript (ES6+)', 'Introduction to a Framework (React/Vue)'],
          practice: ['Solving 50+ basic logic problems (Arrays/Strings)', 'Interactive UI components'],
          explore: ['Package managers', 'Component-driven design'],
          build: ['A functional calculator or Weather App']
        },
        output: 'Capable of creating dynamic interactions and structured logic.',
        checkpoint: 'Industry Readiness Check: Can you build a feature without a tutorial?'
      },
      {
        title: 'Practice & Exposure',
        focus: { 
          skills: ['Backend Basics', 'Auth Protocols'], 
          knowledge: ['Relational vs NoSQL', 'State Management'], 
          mindset: 'Consistency over intensity' 
        },
        actions: {
          learn: ['Node.js basics', 'SQL/NoSQL database queries'],
          practice: ['CRUD operations with a database', 'State flow optimization'],
          explore: ['API patterns (REST/GraphQL)', 'Git collaborative workflow'],
          build: ['Full-stack To-Do list with login system']
        },
        output: 'Understand the end-to-end flow of data from DB to UI.'
      },
      {
        title: 'Industry Readiness',
        focus: { 
          skills: ['Unit Testing', 'CI/CD basics'], 
          knowledge: ['Code review culture', 'System design basics'], 
          mindset: 'Think about scalability and maintenance' 
        },
        actions: {
          learn: ['Jest/Testing Library', 'Docker basics'],
          practice: ['Optimizing a project for performance', 'Writing technical documentation'],
          explore: ['Cloud deployments (AWS/Vercel)', 'Agile methodologies'],
          build: ['Production-ready Portfolio project (e.g., E-commerce Lite)']
        },
        output: 'Ready to contribute to a professional codebase with team standards.',
        checkpoint: 'Checkpoint: Code is clean, documented, and tested.'
      },
      {
        title: 'Growth & Specialization',
        focus: { 
          skills: ['Design Patterns', 'Mentorship'], 
          knowledge: ['Distributed systems', 'Industrial trends'], 
          mindset: 'System-wide ownership' 
        },
        actions: {
          learn: ['Advanced Microservices', 'Performance Profiling'],
          practice: ['Refactoring legacy code', 'Contributing to major Open Source'],
          explore: ['Engineering Management', 'Deep-tech specializations'],
          build: ['A custom library or specialized system tool']
        },
        output: 'Expertise in a specific domain while maintaining broad systems view.'
      }
    ]
  },
  'UX Designer': {
    id: 'ux',
    name: 'UX Designer',
    workNature: 'Human-Centered Design',
    growthPattern: 'User-Focus to Product Strategy',
    skillFocus: 'Empathy, Visualization, Flow',
    stabilityType: 'Moderate to High - Essential Product Role',
    effortLevel: 'Short',
    mustHaveSkills: ['User Research', 'Figma/Sketch', 'Prototyping', 'Visual Theory'],
    supportingSkills: ['Workshop Facilitation', 'Basic HTML/CSS', 'Copywriting', 'Accessibility'],
    optionalSkills: ['Motion Design', 'Coding', '3D Design', 'Branding'],
    mistakes: ['Designing for aesthetics only', 'Skipping user research', 'Not testing on real users'],
    adjacentPaths: [{ name: 'UI Illustrator', type: 'Creative' }, { name: 'Product Manager', type: 'Business' }],
    phases: [
      {
        title: 'Awareness & Foundation',
        focus: { 
          skills: ['Visual Observation', 'Empathy'], 
          knowledge: ['Design history', 'Human psychology basics'], 
          mindset: 'Design is about solving problems, not art' 
        },
        actions: {
          learn: ['Principles of Design (Contrast, Grid)', 'Color Theory'],
          practice: ['Reverse-engineering a popular app interface', 'Daily sketching'],
          explore: ['UX vs UI differences', 'Nielsen Normann Group resources'],
          build: ['Analysis of a poorly designed physical object']
        },
        output: 'Identify design patterns in everyday life and understand basic layout rules.'
      },
      {
        title: 'Skill Building',
        focus: { 
          skills: ['Figma Mastery', 'Wireframing'], 
          knowledge: ['Information Architecture', 'Interaction Design'], 
          mindset: 'Iteration is the only path to quality' 
        },
        actions: {
          learn: ['Auto Layout, Components, Variants', 'User Journey Mapping'],
          practice: ['Low-fidelity wireframing for 10 screens', 'Rapid prototyping'],
          explore: ['Heuristic Evaluation', 'Design Systems (Material/Human Interface)'],
          build: ['A set of interactive screens for a simple utility app']
        },
        output: 'Fluent in industry-standard tools and core design workflows.',
        checkpoint: 'Industry Readiness Check: Can you justify every design decision?'
      },
      {
        title: 'Practice & Exposure',
        focus: { 
          skills: ['User Research', 'Interviewing'], 
          knowledge: ['Persona creation', 'Affinity mapping'], 
          mindset: 'You are not the user' 
        },
        actions: {
          learn: ['Qualitative vs Quantitative research', 'Usability Testing methods'],
          practice: ['Conducting 3-5 user interviews', 'Synthesizing research data'],
          explore: ['Product constraints', 'Business goals in design'],
          build: ['A detailed UX Case Study for a specific problem']
        },
        output: 'Able to validate design choices through user feedback and research data.'
      },
      {
        title: 'Industry Readiness',
        focus: { 
          skills: ['Handover Skills', 'Documentation'], 
          knowledge: ['Accessibility standards (WCAG)', 'Stakeholder management'], 
          mindset: 'Collaborative problem solving' 
        },
        actions: {
          learn: ['Design-to-Dev handoff tools', 'Responsive design edge-cases'],
          practice: ['Presenting work to a mock stakeholder', 'Accessibility auditing'],
          explore: ['Design Ethics', 'AI in design workflows'],
          build: ['Complete Professional Portfolio (3+ deep case studies)']
        },
        output: 'Ready to work within a product squad and deliver hand-off ready designs.',
        checkpoint: 'Checkpoint: Portfolio reflects logic, not just beauty.'
      },
      {
        title: 'Growth & Specialization',
        focus: { 
          skills: ['Service Design', 'Leadership'], 
          knowledge: ['Product strategy', 'Market psychology'], 
          mindset: 'Driving business impact through design' 
        },
        actions: {
          learn: ['Advanced Motion Design', 'Service Mapping'],
          practice: ['Leading a design sprint', 'Mentoring junior designers'],
          explore: ['Director roles', 'Design Agency Ownership'],
          build: ['A specialized design system or research methodology']
        },
        output: 'Specialized expertise with a seat at the strategy table.'
      }
    ]
  }
};

const RoadmapBuilder: React.FC = () => {
  const [selectedCareer, setSelectedCareer] = useState<string>('Software Engineer');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPhases, setExpandedPhases] = useState<Set<number>>(new Set([0]));

  const activeRoadmap = useMemo(() => {
    return ROADMAP_DATABASE[selectedCareer] || ROADMAP_DATABASE['Software Engineer'];
  }, [selectedCareer]);

  const careerPills = ['Software Engineer', 'UX Designer', 'Data Scientist', 'Product Manager', 'Digital Marketer'];

  const togglePhase = (idx: number) => {
    setExpandedPhases(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in duration-700 space-y-16 min-h-screen blueprint-bg">
      
      {/* 2. CAREER SELECTION SECTION */}
      <header className="text-center space-y-8">
        <div className="inline-flex items-center gap-3 bg-orange-600/10 border border-orange-500/20 px-6 py-2 rounded-full">
           <span className="text-orange-500 text-xs animate-pulse">●</span>
           <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.4em]">SOULMATE_STRATEGY_ENGINE</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase leading-none">
          Roadmap <span className="text-orange-500">Auto-Builder</span>
        </h1>
        
        <div className="max-w-4xl mx-auto bg-slate-900 border border-white/5 rounded-[50px] p-8 md:p-12 space-y-8 shadow-3xl">
          <div className="relative group">
            <div className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors">🔍</div>
            <input 
              type="text" 
              placeholder="Search Career Field (e.g. AI, Music, Surgeon)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black border border-white/5 rounded-[30px] py-6 pl-16 pr-8 text-white text-lg font-bold placeholder:text-slate-800 focus:border-orange-500 outline-none transition-all shadow-inner"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {careerPills.map(pill => (
              <button 
                key={pill}
                onClick={() => setSelectedCareer(pill)}
                className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${
                  selectedCareer === pill 
                  ? 'bg-orange-600 border-orange-600 text-white shadow-xl scale-105' 
                  : 'bg-white/5 border-white/10 text-slate-500 hover:text-white hover:border-orange-500'
                }`}
              >
                {pill}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        
        {/* LEFT COLUMN: PRIMARY ROADMAP TIMELINE */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* 3. ROADMAP OVERVIEW CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <OverviewCard icon="🏢" label="Work Nature" value={activeRoadmap.workNature} />
             <OverviewCard icon="📈" label="Growth Pattern" value={activeRoadmap.growthPattern} />
             <OverviewCard icon="⚡" label="Core Focus" value={activeRoadmap.skillFocus} />
             <OverviewCard icon="🛡️" label="Stability" value={activeRoadmap.stabilityType} />
          </div>

          {/* 4. VERTICAL TIMELINE ROADMAP */}
          <div className="relative border-l-2 border-white/5 ml-6 space-y-12 pb-12">
             {activeRoadmap.phases.map((phase, idx) => (
               <div key={idx} className="relative pl-12 group">
                 {/* Timeline Marker */}
                 <div 
                   onClick={() => togglePhase(idx)}
                   className={`absolute -left-[13px] top-0 w-6 h-6 rounded-full border-4 border-black cursor-pointer transition-all z-10 ${expandedPhases.has(idx) ? 'bg-orange-600 scale-125' : 'bg-slate-800 hover:bg-orange-500'}`}
                 ></div>
                 
                 {/* Phase Card */}
                 <div className={`bg-slate-900/40 border border-white/5 rounded-[40px] overflow-hidden transition-all duration-500 ${expandedPhases.has(idx) ? 'ring-1 ring-orange-500/20 shadow-2xl' : 'hover:border-white/20'}`}>
                    <button 
                      onClick={() => togglePhase(idx)}
                      className="w-full flex justify-between items-center p-8 text-left group/btn"
                    >
                       <div className="space-y-1">
                          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Phase_0{idx+1}</span>
                          <h3 className="text-2xl font-black uppercase text-white group-hover/btn:text-orange-500 transition-colors">{phase.title}</h3>
                       </div>
                       <span className={`text-xl transition-transform duration-500 ${expandedPhases.has(idx) ? 'rotate-180 text-orange-500' : 'text-slate-700'}`}>▾</span>
                    </button>

                    {expandedPhases.has(idx) && (
                      <div className="p-8 pt-0 space-y-10 animate-in fade-in slide-in-from-top-2 duration-500">
                         {/* Focus Section */}
                         <div className="grid md:grid-cols-3 gap-8 border-t border-white/5 pt-8">
                            <FocusBlock label="Technical Skills" items={phase.focus.skills} />
                            <FocusBlock label="Core Knowledge" items={phase.focus.knowledge} />
                            <FocusBlock label="Mindset" text={phase.focus.mindset} />
                         </div>

                         {/* Action Section */}
                         <div className="space-y-6">
                            <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Action_Items</h4>
                            <div className="grid sm:grid-cols-2 gap-4">
                               <ActionCard icon="📚" label="Learn" items={phase.actions.learn} />
                               <ActionCard icon="⚡" label="Practice" items={phase.actions.practice} />
                               <ActionCard icon="🔭" label="Explore" items={phase.actions.explore} />
                               <ActionCard icon="🛠️" label="Build" items={phase.actions.build} />
                            </div>
                         </div>

                         {/* Outcome Section */}
                         <div className="p-6 bg-black/40 border border-white/5 rounded-3xl">
                            <span className="text-[10px] font-black text-green-500 uppercase tracking-widest block mb-2">Target_Output</span>
                            <p className="text-sm text-slate-300 font-medium leading-relaxed italic">"{phase.output}"</p>
                         </div>

                         {/* 9. CHECKPOINT SECTION */}
                         {phase.checkpoint && (
                           <div className="p-8 bg-orange-600/5 border-l-4 border-orange-600 rounded-r-3xl space-y-2">
                              <div className="flex items-center gap-3">
                                 <span className="text-lg">🚩</span>
                                 <h4 className="text-xs font-black text-orange-500 uppercase tracking-widest">Industry_Expectation</h4>
                              </div>
                              <p className="text-sm text-slate-400 font-bold uppercase tracking-tight">{phase.checkpoint}</p>
                           </div>
                         )}
                      </div>
                    )}
                 </div>
               </div>
             ))}
          </div>
        </div>

        {/* RIGHT COLUMN: AUXILIARY INTELLIGENCE */}
        <aside className="lg:col-span-4 space-y-12 sticky top-28">
           
           {/* 12. EFFORT BAR */}
           <div className="p-10 bg-slate-900 border border-white/5 rounded-[50px] space-y-6 shadow-2xl">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Relative Effort Level</h4>
              <div className="h-2 w-full bg-white/5 rounded-full relative overflow-hidden">
                 <div className={`h-full bg-orange-600 transition-all duration-1000 ${activeRoadmap.effortLevel === 'Short' ? 'w-1/3' : activeRoadmap.effortLevel === 'Moderate' ? 'w-2/3' : 'w-full'}`} />
              </div>
              <div className="flex justify-between text-[8px] font-black text-slate-700 uppercase tracking-[0.2em]">
                 <span className={activeRoadmap.effortLevel === 'Short' ? 'text-white' : ''}>Short_Prep</span>
                 <span className={activeRoadmap.effortLevel === 'Moderate' ? 'text-white' : ''}>Moderate</span>
                 <span className={activeRoadmap.effortLevel === 'Long' ? 'text-white' : ''}>Long_Journey</span>
              </div>
           </div>

           {/* 6. SKILLS BREAKDOWN */}
           <div className="p-10 bg-slate-900 border border-white/5 rounded-[50px] space-y-10 shadow-2xl">
              <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Skill Sequence Breakdown</h4>
              <SkillGroup label="Must_Have (Primary)" items={activeRoadmap.mustHaveSkills} color="text-orange-400" />
              <SkillGroup label="Supporting (Industrial)" items={activeRoadmap.supportingSkills} color="text-slate-400" />
              <SkillGroup label="Optional (Specialized)" items={activeRoadmap.optionalSkills} color="text-slate-600" />
           </div>

           {/* 10. COMMON MISTAKES */}
           <div className="p-10 bg-red-600/5 border border-red-500/20 rounded-[50px] space-y-8">
              <div className="flex items-center gap-3">
                 <span className="text-2xl">⚠️</span>
                 <h4 className="text-[10px] font-black text-red-500 uppercase tracking-widest">Avoid Common Divergence</h4>
              </div>
              <div className="space-y-4">
                 {activeRoadmap.mistakes.map(m => (
                   <div key={m} className="flex gap-4 group">
                      <div className="w-1.5 h-1.5 bg-red-600 rounded-none mt-1" />
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-tight group-hover:text-white transition-colors">{m}</p>
                   </div>
                 ))}
              </div>
           </div>

           {/* 11. ALTERNATE PATHS */}
           <div className="p-10 bg-white/[0.01] border border-white/5 rounded-[50px] space-y-8">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Alternate Sequences</h4>
              <div className="space-y-4">
                 {activeRoadmap.adjacentPaths.map(path => (
                   <div key={path.name} className="flex justify-between items-center p-5 bg-black/40 border border-white/5 rounded-3xl group cursor-pointer hover:border-orange-500 transition-all">
                      <div className="space-y-1">
                        <p className="text-xs font-black text-white uppercase group-hover:text-orange-500 transition-colors">{path.name}</p>
                        <p className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">{path.type}</p>
                      </div>
                      <span className="text-slate-700 group-hover:text-orange-500 transition-colors text-lg">➔</span>
                   </div>
                 ))}
              </div>
           </div>

           {/* 14. NEXT STEP CTA */}
           <div className="space-y-4">
              <button className="w-full py-6 bg-orange-600 text-white rounded-3xl font-black uppercase text-[10px] tracking-[0.4em] shadow-3xl hover:bg-white hover:text-black transition-all">Start_First_Phase ➔</button>
              <button className="w-full py-6 bg-white/5 border border-white/10 text-white rounded-3xl font-black uppercase text-[10px] tracking-[0.4em] hover:bg-slate-900 transition-all">Compare_With_Another</button>
           </div>
        </aside>
      </div>

      {/* 15. TRANSPARENCY & ETHICS FOOTER */}
      <footer className="pt-20 pb-12 flex flex-col items-center gap-8 text-center max-w-2xl mx-auto opacity-40">
        <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[35px] flex items-center justify-center text-4xl grayscale shadow-2xl">🛡️</div>
        <p className="text-[11px] font-black text-slate-700 uppercase tracking-[0.4em] leading-relaxed">
           This roadmap is an architectural framework based on verified industry patterns. Real progress depends on consistency, localized opportunity, and personal context sequences.
        </p>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
        <p className="text-[8px] font-bold text-slate-800 uppercase tracking-[0.2em] italic">System Update Protocol: 2024-10-29_Z // ANALYTIC_AUTHORIZED</p>
      </footer>

      <style>{`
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

const OverviewCard = ({ icon, label, value }: { icon: string, label: string, value: string }) => (
  <div className="p-6 bg-slate-900/60 border border-white/5 rounded-[30px] space-y-3 shadow-xl backdrop-blur-sm group hover:border-orange-500/20 transition-all">
     <div className="text-2xl group-hover:scale-110 transition-transform">{icon}</div>
     <div className="space-y-1">
        <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest">{label}</p>
        <p className="text-[10px] font-bold text-white uppercase tracking-tight leading-tight">{value}</p>
     </div>
  </div>
);

const FocusBlock = ({ label, items, text }: { label: string, items?: string[], text?: string }) => (
  <div className="space-y-4">
     <h4 className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{label}</h4>
     {items ? (
       <div className="flex flex-wrap gap-2">
          {items.map(i => (
            <span key={i} className="px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-[9px] font-black text-slate-300 uppercase">{i}</span>
          ))}
       </div>
     ) : (
       <p className="text-xs text-orange-500 font-bold uppercase tracking-tight italic">"{text}"</p>
     )}
  </div>
);

const ActionCard = ({ icon, label, items }: { icon: string, label: string, items: string[] }) => (
  <div className="p-6 bg-black/60 border border-white/5 rounded-3xl space-y-4 hover:border-orange-500/20 transition-all">
     <div className="flex items-center gap-3">
        <span className="text-xl">{icon}</span>
        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
     </div>
     <ul className="space-y-2">
        {items.map(i => (
          <li key={i} className="text-[11px] font-bold text-slate-400 uppercase tracking-tight flex items-start gap-2">
             <span className="text-orange-500/40">•</span>
             <span>{i}</span>
          </li>
        ))}
     </ul>
  </div>
);

const SkillGroup = ({ label, items, color }: { label: string, items: string[], color: string }) => (
  <div className="space-y-4">
     <h5 className="text-[9px] font-black text-slate-700 uppercase tracking-widest">{label}</h5>
     <div className="flex flex-wrap gap-2">
        {items.map(i => (
          <span key={i} className={`px-4 py-2 bg-black/40 border border-white/5 rounded-xl text-[10px] font-black uppercase tracking-tight ${color} hover:text-white transition-colors`}>{i}</span>
        ))}
     </div>
  </div>
);

export default RoadmapBuilder;
