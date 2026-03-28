
import React from 'react';

interface HeroProps {
  onStart: (path?: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const partners = [
    { name: 'Google', logo: 'https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_light_color_92x30dp.svg' },
    { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/480px-Microsoft_logo.svg.png' },
    { name: 'Tata', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Tata_logo.svg/450px-Tata_logo.svg.png' },
    { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/450px-Amazon_logo.svg.png' },
    { name: 'ISRO', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/b/bd/Indian_Space_Research_Organisation_Logo.svg/300px-Indian_Space_Research_Organisation_Logo.svg.png' },
    { name: 'IIT', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/69/IIT_Madras_Logo.svg/300px-IIT_Madras_Logo.svg.png' },
    { name: 'Infosys', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/450px-Infosys_logo.svg.png' },
  ];

  const careerModules = [
    { 
      title: 'AI & NEURAL SYSTEMS', 
      label: 'DEEP_LEARNING_V8', 
      tags: ['TECH', 'ML', 'CORE'],
      description: 'Designing autonomous agents and neural architectures that solve complex global challenges in real-time.',
      img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80'
    },
    { 
      title: 'PRECISION BIOTECH', 
      label: 'BIO_ENG_MOD_7', 
      tags: ['SCIENCE', 'AGRI', 'INN'],
      description: 'Synthesizing genetic solutions for sustainable agriculture and next-gen healthcare protocols.',
      img: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=800&q=80'
    },
    { 
      title: 'SPACE LOGISTICS', 
      label: 'ORBITAL_OPS_9', 
      tags: ['AERO', 'ENG', 'PLAN'],
      description: 'Orchestrating complex supply chains and engineering structural integrity for lunar and orbital outposts.',
      img: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80'
    },
    { 
      title: 'QUANTUM DATA SEC', 
      label: 'CRYPT_PRO_6', 
      tags: ['CYBER', 'QUANT', 'DEF'],
      description: 'Securing the world\'s most sensitive data using quantum-resistant encryption and hardware-level defense.',
      img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80'
    },
    { 
      title: 'XR DESIGN ARCHITECT', 
      label: 'METAVERSE_V3', 
      tags: ['ART', 'UI', 'UX'],
      description: 'Crafting immersive digital realities and spatial interfaces for education, commerce, and entertainment.',
      img: 'https://images.unsplash.com/photo-1614850715649-1d0106293bd1?w=800&q=80'
    },
    { 
      title: 'AGRI-TECH SYSTEMS', 
      label: 'CLIMATE_SYNC_4', 
      tags: ['ENV', 'IOT', 'SOC'],
      description: 'Deploying IOT-driven climate-adaptive systems to ensure global food security and sustainable soil health.',
      img: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800&q=80'
    }
  ];

  const insights = [
    {
      category: 'STRATEGY',
      title: 'PRODUCT MANAGEMENT ORGANIZATION STRUCTURE: WHICH ONE TO CHOOSE?',
      date: '25 OCT, 2024',
      img: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80'
    },
    {
      category: 'FUTURE TECH',
      title: 'THE 2030 AI CAREER OUTLOOK: HOW TO FUTURE-PROOF YOUR GROWTH',
      date: '18 OCT, 2024',
      img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80'
    }
  ];

  const dnaTraits = [
    { label: 'LOGIC', value: '98%', angle: '0deg', color: 'orange' },
    { label: 'SOCIAL', value: '74%', angle: '45deg', color: 'white' },
    { label: 'CREATIVITY', value: '89%', angle: '90deg', color: 'orange' },
    { label: 'RESILIENCE', value: '92%', angle: '135deg', color: 'white' },
    { label: 'EMPATHY', value: '81%', angle: '180deg', color: 'orange' },
    { label: 'ANALYTICAL', value: '96%', angle: '225deg', color: 'white' },
    { label: 'STRATEGIC', value: '88%', angle: '270deg', color: 'orange' },
    { label: 'ADAPTABILITY', value: '85%', angle: '315deg', color: 'white' },
  ];

  return (
    <div className="relative bg-black overflow-hidden font-sans">
      <div className="absolute inset-0 blueprint-bg opacity-10 pointer-events-none"></div>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-6 lg:px-20 overflow-hidden">
        {/* HERO BACKGROUND IMAGE - ENHANCED VISIBILITY & BRIGHTNESS */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=2000&q=80" 
            className="w-full h-full object-cover opacity-50 grayscale saturate-0 brightness-90"
            alt="Futuristic Workspace Background"
          />
          {/* Adjusted gradients for better visibility of image while keeping text readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10 animate-in fade-in slide-in-from-left-10 duration-1000">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-600/10 border border-orange-500/20 rounded-full">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.8)]"></span>
              <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.4em]">SOULMATE_SYSTEM_V4.2</span>
            </div>
            
            <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter leading-[0.85] uppercase">
              Map Your <br />
              <span className="text-orange-500 italic drop-shadow-2xl">Core.</span>
            </h1>
            
            <p className="text-xl text-slate-400 font-light max-w-xl leading-relaxed">
              We've engineered a <span className="text-white font-bold">Government-Grade Career Intelligence</span> platform. No more depression, only data. No more guessing, only growth.
            </p>

            <div className="flex flex-wrap gap-6 pt-4">
              <button 
                onClick={() => onStart()}
                className="px-12 py-6 bg-orange-600 text-white font-black rounded-full uppercase tracking-widest text-xs hover:bg-orange-700 hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(234,88,12,0.4)]"
              >
                Launch DNA Scan
              </button>
              <button className="px-12 py-6 bg-white/5 border border-white/10 text-white font-black rounded-full uppercase tracking-widest text-xs hover:bg-slate-900 transition-all">
                The Methodology
              </button>
            </div>
          </div>

          <div className="relative group animate-in fade-in slide-in-from-right-10 duration-1000">
            <div className="absolute -inset-10 bg-orange-500/20 blur-[120px] rounded-full opacity-30 group-hover:opacity-60 transition-opacity"></div>
            <div className="relative rounded-[80px] overflow-hidden border border-white/10 shadow-3xl bg-slate-900 aspect-[4/5] lg:aspect-auto h-[600px]">
               <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&h=1200&fit=crop" 
                className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-105 group-hover:scale-100"
                alt="Researcher in Lab"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
               <div className="absolute bottom-12 left-12 space-y-2">
                  <div className="text-orange-500 font-black text-[10px] uppercase tracking-[0.5em]">SYSTEM_PRIMARY_INTERFACE</div>
                  <h3 className="text-3xl font-black text-white uppercase tracking-tighter">Research Laboratory V1</h3>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE KNOWLEDGE EXCHANGE */}
      <section className="py-40 px-8 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-20">
             <div className="space-y-4">
               <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-[0.6em]">SOULMATE_INSIGHTS</h4>
               <h3 className="text-6xl font-black text-white uppercase tracking-tighter">The Knowledge Exchange.</h3>
             </div>
             <button className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] border-b border-white/10 pb-2 hover:text-orange-500 hover:border-orange-500 transition-all">
               View All Resources
             </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {insights.map((item, i) => (
              <div key={i} className="group relative flex flex-col sm:flex-row items-center gap-8 p-8 bg-slate-900/40 border border-white/5 rounded-[40px] hover:border-orange-500/30 transition-all cursor-pointer">
                <div className="w-full sm:w-48 h-32 flex-shrink-0 rounded-[24px] overflow-hidden border border-white/10 group-hover:border-orange-500/40 transition-all">
                  <img src={item.img} className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" alt="" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-2 space-y-4">
                  <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.4em]">{item.category}</span>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight leading-tight group-hover:text-orange-400 transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DNA RADAR */}
      <section className="py-40 px-6 lg:px-24 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <div className="text-[10px] font-black text-orange-500 uppercase tracking-[0.6em]">/ 01_DNA_LOGIC</div>
            <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight uppercase">
              Biometric <br /><span className="text-orange-500">DNA Radar.</span>
            </h3>
            <p className="text-xl text-slate-400 font-light leading-relaxed max-w-lg">
              Our <span className="text-white font-bold italic">Round-Shaped UI architecture</span> visualizes your biometric potential across 8 cognitive axes. We map what's written in your biological code to global industry standards.
            </p>
            <button className="px-10 py-5 bg-white text-black font-black rounded-full uppercase text-[10px] tracking-[0.4em] hover:bg-orange-600 hover:text-white transition-all">
              Initialize DNA Scan ➔
            </button>
          </div>

          <div className="relative aspect-square max-w-[600px] mx-auto group">
             <div className="absolute inset-0 bg-orange-600/5 blur-[120px] rounded-full group-hover:bg-orange-600/10 transition-all"></div>
             
             <div className="relative w-full h-full rounded-full border border-orange-500/20 p-20 flex items-center justify-center animate-spin-slow-reverse">
                <div className="w-full h-full rounded-full border border-orange-500/30 p-16 flex items-center justify-center">
                   <div className="w-full h-full rounded-full border border-orange-500/50 p-12 flex items-center justify-center bg-slate-900/60 backdrop-blur-3xl shadow-3xl">
                      <div className="text-center space-y-4 animate-pulse">
                         <div className="text-orange-500 text-6xl drop-shadow-[0_0_15px_rgba(234,88,12,0.8)]">🧬</div>
                         <div className="text-[11px] font-black text-white tracking-[0.6em] uppercase">DNA_SYNC</div>
                         <div className="text-[8px] font-mono text-orange-500/60">VERSION_4.2.0</div>
                      </div>
                   </div>
                </div>
             </div>

             {dnaTraits.map((trait, i) => (
                <div 
                  key={i} 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] pointer-events-none"
                  style={{ transform: `translate(-50%, -50%) rotate(${trait.angle})` }}
                >
                   <div className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group-hover:scale-110 transition-transform">
                      <div 
                        className="p-4 bg-black/90 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl"
                        style={{ transform: `rotate(-${trait.angle})` }}
                      >
                         <div className="flex flex-col items-center gap-1">
                            <span className={`text-[8px] font-black uppercase tracking-widest ${trait.color === 'orange' ? 'text-orange-500' : 'text-slate-500'}`}>
                               {trait.label}
                            </span>
                            <span className="text-lg font-black text-white">
                               {trait.value}
                            </span>
                         </div>
                      </div>
                      <div className={`w-[2px] h-12 ${trait.color === 'orange' ? 'bg-orange-500/40' : 'bg-white/10'}`} />
                   </div>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* 4. GLOBAL GEOMAPPING SECTION */}
      <section className="py-40 px-6 lg:px-24 bg-[#080808] border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative h-[500px] bg-black border border-white/10 rounded-[60px] overflow-hidden p-8 flex items-center justify-center group">
             <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-center bg-no-repeat bg-contain saturate-0 transition-opacity group-hover:opacity-40"></div>
             <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-orange-500 rounded-full animate-ping"></div>
             <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-orange-500 rounded-full animate-ping delay-500"></div>
             <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-orange-500 rounded-full animate-ping delay-1000"></div>
             <div className="relative z-10 text-center space-y-6">
                <div className="w-20 h-20 bg-orange-600 rounded-3xl mx-auto flex items-center justify-center text-4xl shadow-3xl transform rotate-12 group-hover:rotate-0 transition-transform duration-700">📍</div>
                <h4 className="text-3xl font-black text-white uppercase tracking-tighter">Localized <br />Opportunity Context.</h4>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] max-w-[200px] mx-auto">Connecting 12k+ nodes in 28 states with global markets.</p>
             </div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <div className="text-[10px] font-black text-orange-500 uppercase tracking-[0.6em]">/ 02_GLOBAL_MAPPING</div>
            <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight uppercase">
              Opportunity <br />without <br /><span className="text-orange-500">Boundaries.</span>
            </h3>
            <p className="text-xl text-slate-400 font-light leading-relaxed max-lg">
              Our <span className="text-white font-bold italic">Global Opportunity Map</span> synchs your local context with worldwide mentorships and scholarships. Your location is no longer your limitation.
            </p>
            <button className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black rounded-full uppercase text-[10px] tracking-[0.4em] hover:bg-orange-600 transition-all">
              View Global Access ➔
            </button>
          </div>
        </div>
      </section>

      {/* 5. CAREER FIELD MODULES (MOVED ABOVE FINAL CTA) */}
      <section className="py-40 px-8 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-20">
             <div className="space-y-4">
               <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-[0.6em]">CAREER_FIELD_MODULES</h4>
               <h3 className="text-5xl font-black text-white uppercase tracking-tighter">Choose Your Specialization.</h3>
             </div>
             <div className="h-[1px] flex-grow bg-white/5 hidden md:block"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {careerModules.map((card, i) => (
              <div key={i} className="group cursor-pointer space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="relative aspect-[4/3] rounded-[40px] overflow-hidden bg-slate-900 border border-white/10 group-hover:border-orange-500/50 transition-all shadow-2xl">
                  <img 
                    src={card.img} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" 
                    alt={card.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm">
                    <div className="flex items-center gap-4 text-white font-black uppercase tracking-[0.4em] text-sm">
                      EXPLORE_DNA <span className="text-orange-500">➔</span>
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-8 flex gap-2">
                    {card.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-orange-600/20 backdrop-blur-md border border-orange-500/30 text-[8px] font-black text-orange-400 uppercase tracking-widest rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-4 px-2">
                  <div className="flex justify-between items-center">
                    <h4 className="text-2xl font-black text-white uppercase tracking-tighter group-hover:text-orange-500 transition-colors">
                      {card.title}
                    </h4>
                    <span className="text-[10px] font-mono text-slate-600">{card.label}</span>
                  </div>
                  <p className="text-sm text-slate-400 font-light leading-relaxed group-hover:text-slate-200 transition-colors">
                    {card.description}
                  </p>
                  <div className="pt-2 flex items-center gap-4">
                    <div className="h-[1px] flex-grow bg-white/5"></div>
                    <button className="text-[9px] font-black text-orange-500 uppercase tracking-[0.3em] hover:text-white transition-colors">INITIATE_PROTOCOL</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="py-40 px-6 text-center bg-[#050505] border-t border-white/5">
        <div className="max-w-4xl mx-auto bg-slate-900/40 border border-orange-500/20 p-24 rounded-[100px] space-y-12 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-transparent pointer-events-none group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10 space-y-8">
            <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none">Choose Your <br />Destiny.</h2>
            <p className="text-slate-400 text-xl font-light max-w-2xl mx-auto">Join the 50,000+ pioneers who have already secured their 10-year success blueprint.</p>
            <div className="pt-8">
              <button 
                onClick={() => onStart()}
                className="px-16 py-8 bg-white text-black font-black uppercase text-sm tracking-[0.5em] rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-3xl active:scale-95"
              >
                ACCESS_DNA_PROTOCOL
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LOGO MARQUEE (BOTTOM) */}
      <section className="py-24 border-y border-white/5 bg-slate-950/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex items-center gap-6">
           <div className="h-[1px] flex-grow bg-white/5"></div>
           <h2 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.6em] whitespace-nowrap">Authorized & Trusted By</h2>
           <div className="h-[1px] flex-grow bg-white/5"></div>
        </div>
        <div className="flex relative w-full overflow-hidden">
          <div className="flex animate-marquee-left gap-32 items-center whitespace-nowrap">
            {[...partners, ...partners, ...partners].map((p, i) => (
              <div key={i} className="flex-shrink-0 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                <img 
                  src={p.logo} 
                  alt={p.name} 
                  className="h-8 md:h-12 w-auto object-contain filter invert brightness-200"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      const fallback = document.createElement('span');
                      fallback.className = "text-white font-black uppercase text-xs tracking-widest";
                      fallback.innerText = p.name;
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee-left {
          animation: marquee-left 30s linear infinite;
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 60s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;
