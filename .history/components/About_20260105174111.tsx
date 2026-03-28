
import React, { useEffect, useState } from 'react';

const About: React.FC = () => {
  const [scrolled, setScrolled] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const team = [
    {
      name: "Ritesh Kumar Lenka",
      role: "Machine Learning Engineer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      description: "Architecting the predictive models that form the core of the Career Soulmate DNA protocol."
    },
    {
      name: "Mayank Mishra",
      role: "Backend Developer",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80",
      description: "Engineering the high-security distributed systems that power our global career mapping."
    },
    {
      name: "Lipsita Mishra",
      role: "Frontend Developer (UI/UX)",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80",
      description: "Designing the intuitive, emotion-driven interfaces that simplify career exploration."
    }
  ];

  return (
    <div className="bg-black text-white selection:bg-orange-600 font-sans overflow-x-hidden">
      
      {/* 1. HERO SECTION – Identity & Purpose */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-8">
        <div className="absolute inset-0 blueprint-bg opacity-10 pointer-events-none"></div>
        
        {/* HERO BACKGROUND IMAGE - MATCHING THE HERO BRIGHTNESS */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=2000&q=80" 
            className="w-full h-full object-cover opacity-50 grayscale saturate-0 brightness-90"
            alt="Futuristic Vision Background"
          />
          {/* Multi-layered gradient for depth and text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 animate-in fade-in duration-1000">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-orange-600/10 border border-orange-500/20 rounded-full">
            <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,1)]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-orange-500">The_Foundation_V4</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
            CareerSoulmate — Building <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 italic drop-shadow-2xl">Clear Futures.</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed">
            A research-driven, AI-assisted career discovery platform designed to help students and individuals make confident, independent, and future-ready career decisions.
          </p>

          <div className="pt-8">
            <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full"></div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM WE SOLVE – Reality Check */}
      <section className="py-32 px-8 bg-[#050505] border-y border-white/5">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="max-w-3xl space-y-6">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">The Reality Check.</h2>
            <p className="text-xl text-slate-400 font-light">
              Millions struggle not because they lack talent — but because they lack clarity, guidance, and structured exploration.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🌪️', title: 'Choice Paralysis', text: 'Struggling with infinite choices after school with no clear direction.' },
              { icon: '🔭', title: 'Zero Exposure', text: 'Lack of exposure to actual day-to-day realities of modern career paths.' },
              { icon: '🧩', title: 'Skill Mismatch', text: 'Choosing degrees that don\'t align with natural cognitive strengths.' },
              { icon: '🧠', title: 'Emotional Stress', text: 'Societal pressure leading to indecision, anxiety, and career depression.' }
            ].map((card, i) => (
              <div key={i} className="p-8 bg-slate-900/30 border border-white/5 rounded-[40px] hover:border-orange-500/30 transition-all hover:-translate-y-2 group">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{card.icon}</div>
                <h3 className="text-xl font-black uppercase tracking-tight text-white mb-3">{card.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR VISION – Future-Facing Statement */}
      <section className="py-40 px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-orange-600/5 opacity-50 blur-[120px]"></div>
        <div className="max-w-5xl mx-auto text-center space-y-12 relative z-10">
          <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.6em]">Visionary_Roadmap</h2>
          <p className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight">
            Our vision is to create a world where every individual understands their strengths, explores all possibilities, and chooses a career path with <span className="text-orange-500">confidence.</span>
          </p>
          <div className="flex items-center justify-center gap-8 pt-10">
            <div className="text-center">
              <span className="block text-4xl font-black">2025</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Foundation</span>
            </div>
            <div className="w-32 h-[1px] bg-orange-600/40"></div>
            <div className="text-center">
              <span className="block text-4xl font-black text-orange-500">2030+</span>
              <span className="text-[10px] text-orange-500/60 font-bold uppercase tracking-widest">Global Clarity</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW CAREERSOULMATE WORKS – Visual Process Flow */}
      <section className="py-32 px-8 bg-[#080808]">
        <div className="max-w-7xl mx-auto space-y-24">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-center">The Evolution Cycle</h2>
          
          <div className="grid md:grid-cols-5 gap-4 relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-orange-500/10 hidden md:block"></div>
            
            {[
              { step: '01', title: 'Explore', icon: '🌳', desc: 'Visual Career Tree discovery' },
              { step: '02', title: 'Validate', icon: '⚡', desc: 'Action-based skill testing' },
              { step: '03', title: 'Insights', icon: '🧬', desc: 'AI DNA-matching analysis' },
              { step: '04', title: 'Blueprint', icon: '🗺️', desc: 'Step-by-step success roadmaps' },
              { step: '05', title: 'Deploy', icon: '🚀', desc: 'Execute your future today' }
            ].map((item, i) => (
              <div key={i} className="relative z-10 bg-black border border-white/5 p-8 rounded-[40px] text-center space-y-6 hover:border-orange-500 transition-all">
                <div className="w-12 h-12 bg-orange-600 rounded-full mx-auto flex items-center justify-center font-black text-xs shadow-lg">
                  {item.step}
                </div>
                <div className="text-3xl">{item.icon}</div>
                <h3 className="font-black uppercase tracking-widest text-sm">{item.title}</h3>
                <p className="text-[10px] text-slate-500 uppercase font-bold leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHAT MAKES US DIFFERENT – Uniqueness Section */}
      <section className="py-40 px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <h2 className="text-5xl font-black uppercase tracking-tighter leading-tight">
              A Higher Form <br />Of <span className="text-orange-500">Intelligence.</span>
            </h2>
            <div className="space-y-6">
              {[
                { title: 'Visual Career Tree', detail: 'No more boring lists. Navigate careers like a natural ecosystem.' },
                { title: 'Skill-Based Validation', detail: 'We test actions, not just memory. Real challenges for real careers.' },
                { title: 'Actionable Roadmaps', detail: 'Concrete, zero-to-one steps with vetted resources and timing.' },
                { title: 'Inclusive Support', detail: 'We respect trades, arts, and sports as much as degrees.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full border border-orange-500 flex items-center justify-center text-[10px] group-hover:bg-orange-600 transition-all">✓</div>
                  <div className="space-y-1">
                    <h4 className="font-black uppercase text-sm">{item.title}</h4>
                    <p className="text-slate-500 text-sm font-light">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80" className="w-full aspect-square object-cover rounded-[40px] grayscale hover:grayscale-0 transition-all" alt="Microscope" />
              <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400&q=80" className="w-full aspect-[4/5] object-cover rounded-[40px] grayscale hover:grayscale-0 transition-all" alt="Code" />
            </div>
            <div className="space-y-4 pt-12">
              <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&q=80" className="w-full aspect-[4/5] object-cover rounded-[40px] grayscale hover:grayscale-0 transition-all" alt="Design tools" />
              <img src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=400&q=80" className="w-full aspect-square object-cover rounded-[40px] grayscale hover:grayscale-0 transition-all" alt="Drawing" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR CORE PRINCIPLES – Values Section */}
      <section className="py-32 px-8 bg-[#050505] border-y border-white/5">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center">
            <h2 className="text-4xl font-black uppercase tracking-tighter">The Soulmate Code.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '💎', title: 'Clarity over Confusion', desc: 'Cutting through the noise to find your singular focus.' },
              { icon: '🛠️', title: 'Skills over Assumptions', desc: 'Validating potential through actual professional action.' },
              { icon: '🗺️', title: 'Exploration First', desc: 'Broad exposure before final narrow-down decisions.' },
              { icon: '⚖️', title: 'Equal Respect', desc: 'A doctor and a game designer share equal societal value.' },
              { icon: '📊', title: 'Data + Human', desc: 'AI efficiency met with deep human understanding.' },
              { icon: '⛓️', title: 'Success Continuity', desc: 'Providing support from school to your first high-paid job.' }
            ].map((item, i) => (
              <div key={i} className="p-10 bg-black border border-white/5 rounded-[50px] space-y-6 hover:border-orange-500 transition-all">
                <div className="text-3xl">{item.icon}</div>
                <h3 className="text-xl font-black uppercase tracking-tight">{item.title}</h3>
                <p className="text-slate-500 text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. IMPACT WE AIM TO CREATE – Outcome-Driven */}
      <section className="py-40 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {[
            { label: 'Confusion Reduction', value: '75%' },
            { label: 'Decision Confidence', value: 'High' },
            { label: 'Skill Awareness', value: '100%' },
            { label: 'Future Readiness', value: 'Stable' }
          ].map((stat, i) => (
            <div key={i} className="space-y-4">
              <div className="text-6xl font-black text-orange-500 uppercase tracking-tighter">{stat.value}</div>
              <div className="text-xs font-black text-slate-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. WHO THIS PLATFORM IS FOR – Inclusivity Section */}
      <section className="py-32 px-8 bg-[#080808] border-y border-white/5">
        <div className="max-w-7xl mx-auto space-y-20">
          <h2 className="text-4xl font-black uppercase tracking-tighter text-center">Engineered for Everyone.</h2>
          <div className="flex flex-wrap justify-center gap-12">
            {[
              { avatar: '🎓', label: 'School Students' },
              { avatar: '🏢', label: 'College Students' },
              { avatar: '🔄', label: 'Career Switchers' },
              { avatar: '👪', label: 'Parents' },
              { avatar: '👩‍🏫', label: 'Educators' },
              { avatar: '📖', label: 'Self-Learners' }
            ].map((group, i) => (
              <div key={i} className="flex flex-col items-center gap-4 group">
                <div className="w-24 h-24 bg-slate-900 border border-white/10 rounded-full flex items-center justify-center text-4xl group-hover:bg-orange-600 group-hover:scale-110 transition-all">
                  {group.avatar}
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white">{group.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TECHNOLOGY & RESEARCH PHILOSOPHY */}
      <section className="py-40 px-8">
        <div className="max-w-5xl mx-auto space-y-12 text-center">
          <h2 className="text-4xl font-black uppercase tracking-tighter">Research & Technology.</h2>
          <p className="text-xl text-slate-400 leading-relaxed font-light">
            CareerSoulmate is built using a modern React-Tailwind stack and an AI-ready architecture. We integrate real-world labor statistics and cognitive psychology research to evolve our predictive models daily.
          </p>
          <div className="flex justify-center gap-6 pt-6">
            <span className="px-6 py-2 bg-slate-900 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest">Ethical AI</span>
            <span className="px-6 py-2 bg-slate-900 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest">Scalable Engine</span>
            <span className="px-6 py-2 bg-slate-900 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest">Data Privacy</span>
          </div>
        </div>
      </section>

      {/* 10. THE ARCHITECTS (TRIO PROFILE SECTION) */}
      <section className="py-40 px-8 bg-[#050505] border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center space-y-4">
            <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-[0.6em]">TEAM_OVERVIEW</h4>
            <h2 className="text-6xl font-black uppercase tracking-tighter">The Architects.</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <div key={i} className="group relative">
                <div className="relative bg-slate-900/40 border border-white/10 rounded-[60px] p-10 space-y-8 transition-all duration-700 group-hover:border-orange-500/50 overflow-hidden">
                  
                  <div className="relative w-full aspect-square mb-12 overflow-hidden rounded-[40px] grayscale group-hover:grayscale-0 transition-all duration-700">
                    <img src={member.image} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000" alt={member.name} />
                  </div>

                  <div className="space-y-4 text-center">
                    <h3 className="text-3xl font-black tracking-tighter uppercase group-hover:text-orange-500 transition-colors">{member.name}</h3>
                    <div className="inline-block px-4 py-1.5 bg-orange-600/10 border border-orange-500/20 text-[10px] font-black uppercase tracking-widest text-orange-400">
                      {member.role}
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed font-light">
                      {member.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. LONG-TERM COMMITMENT – Trust Section */}
      <section className="py-40 px-8 text-center bg-black border-t border-white/5">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
            A Long-Term <br /><span className="text-orange-500 italic">Legacy of Clarity.</span>
          </h2>
          <p className="text-xl text-slate-400 font-light leading-relaxed">
            CareerSoulmate is not a project; it is a movement. We are committed to evolving this platform to serve as the definitive compass for future generations.
          </p>
          <div className="pt-12">
            <button className="px-16 py-8 bg-orange-600 text-white rounded-full font-black text-sm uppercase tracking-[0.5em] shadow-[0_0_50px_rgba(234,88,12,0.4)] hover:bg-white hover:text-black transition-all transform hover:scale-105">
              Launch_DNA_Protocol
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
