
import React, { useRef, useEffect, useState } from 'react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  readTime: string;
}

const QUICK_READS: BlogPost[] = [
  { id: 1, title: "How to choose a career when you’re confused", excerpt: "A logical framework to navigate uncertainty and identify natural affinities without the noise.", category: "Career Planning", date: "Oct 24, 2024", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800", readTime: "3 min read" },
  { id: 2, title: "Why marks don’t define intelligence", excerpt: "Deconstructing the academic myth and understanding multi-dimensional cognitive potential.", category: "Career Awareness", date: "Oct 22, 2024", image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800", readTime: "2 min read" },
  { id: 3, title: "Skill vs Degree: Understanding the balance", excerpt: "The industrial reality of how hiring has shifted towards proven capability over credentials.", category: "Industry Trends", date: "Oct 20, 2024", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800", readTime: "4 min read" }
];

const MAIN_LIBRARY: BlogPost[] = [
  { id: 101, title: "Modern Portfolio Building", excerpt: "Moving beyond resumes to proof-of-work repositories that capture your real essence.", category: "Skill Development", date: "Oct 15", image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600", readTime: "5 min" },
  { id: 102, title: "The Hybrid Work Reality", excerpt: "Navigating the social dynamics of remote-first careers in an evolving digital landscape.", category: "Future Trends", date: "Oct 14", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600", readTime: "6 min" },
  { id: 103, title: "Mental Resilience in Tech", excerpt: "Avoiding burnout in high-velocity engineering roles and maintaining professional calm.", category: "Mental Health", date: "Oct 12", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600", readTime: "7 min" }
];

const Blog: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [readingProgress, setReadingProgress] = useState(0);

  const categories = [
    'All', 'Career Awareness', 'Career Planning', 'Skill Development', 
    'Education & Exams', 'Career Myths & Reality', 'Mental Health & Confidence', 
    'Parents & Educators', 'Industry & Future Trends'
  ];

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setReadingProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (scrollRef.current) {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          scrollRef.current.scrollLeft += e.deltaY;
        }
      }
    };
    const currentRef = scrollRef.current;
    if (currentRef) {
      currentRef.addEventListener('wheel', handleWheel, { passive: false });
    }
    return () => {
      if (currentRef) currentRef.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-600 overflow-x-hidden">
      {/* 13. Reading Progress Bar */}
      <div className="fixed top-0 left-0 h-1 bg-orange-600 z-[60] transition-all duration-300" style={{ width: `${readingProgress}%` }} />

      {/* 2. Hero Section – Knowledge Entry */}
      <section className="relative min-h-[60vh] flex flex-col items-center justify-center px-8 text-center overflow-hidden border-b border-white/5 bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-red-600/5 to-transparent opacity-40"></div>
        {/* Minimal abstract shapes */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-orange-500/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-orange-500/5 rounded-full animate-pulse delay-1000"></div>

        <div className="relative z-10 space-y-8 animate-in fade-in duration-1000 slide-in-from-bottom-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-600/10 border border-orange-500/20 rounded-full mb-4">
            <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.4em]">SYSTEM_KNOWLEDGE_BASE</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-tight max-w-4xl mx-auto">
            Career Knowledge & <br />
            <span className="text-orange-500 italic drop-shadow-2xl">Guidance Library</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
            Thoughtful insights, practical guidance, and real understanding to support informed career decisions.
          </p>
        </div>
      </section>

      {/* 3. Category Navigator */}
      <section className="sticky top-20 z-40 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-8 overflow-x-auto no-scrollbar">
          <div className="flex gap-4 py-6 whitespace-nowrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                  ? 'bg-orange-600 text-white shadow-xl scale-105' 
                  : 'bg-white/5 text-slate-500 hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Insight Section */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="group relative bg-slate-900/40 border border-white/10 rounded-[60px] overflow-hidden flex flex-col md:flex-row h-auto md:h-[500px] hover:border-orange-500/30 transition-all shadow-3xl">
            <div className="w-full md:w-1/2 h-64 md:h-full bg-[#0a0a0a] flex items-center justify-center p-20">
               <div className="relative w-full aspect-square border-2 border-orange-600/10 rounded-full flex items-center justify-center">
                  <div className="w-2/3 h-2/3 border-2 border-orange-600/20 rounded-full animate-spin-slow"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-8xl grayscale opacity-20">💡</div>
               </div>
            </div>
            <div className="w-full md:w-1/2 p-12 md:p-20 flex flex-col justify-center space-y-6">
               <div className="flex items-center gap-3">
                 <span className="px-3 py-1 bg-orange-600/20 border border-orange-500/20 text-[10px] font-black text-orange-500 uppercase tracking-[0.2em] rounded-full">Featured</span>
               </div>
               <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white transition-colors group-hover:text-orange-500">
                 Why Clarity Beats Speed.
               </h2>
               <p className="text-slate-400 text-lg font-light leading-relaxed italic">
                 "A fast start in the wrong direction is a long road back. Learn how to map your baseline before launching your professional journey."
               </p>
               <button className="text-[10px] font-black text-white uppercase tracking-widest border-b border-orange-500/40 pb-2 self-start hover:border-orange-500">Read in depth ➔</button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Horizontal Scroll Section (Must Read Insights) */}
      <section className="py-24 bg-[#050505] border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 mb-12 flex justify-between items-end">
           <div className="space-y-2">
             <h3 className="text-2xl font-black uppercase tracking-tighter text-white">Must Read Insights</h3>
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em]">ACTIONABLE_QUICK_READS</p>
           </div>
           <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-600"></div>
              <div className="w-2 h-2 rounded-full bg-white/10"></div>
           </div>
        </div>
        
        <div 
          ref={scrollRef}
          className="flex gap-10 px-10 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar cursor-grab active:cursor-grabbing py-8"
        >
          {QUICK_READS.map((post) => (
            <div key={post.id} className="flex-shrink-0 w-[420px] md:w-[500px] group relative snap-center">
              <div className="relative h-[550px] rounded-[60px] overflow-hidden border border-white/5 bg-slate-950 shadow-3xl transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:border-orange-500/40 group-hover:scale-[1.02]">
                <div className="absolute inset-0">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover opacity-20 grayscale transition-all duration-1000 group-hover:scale-110 group-hover:opacity-50 group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                </div>
                <div className="absolute inset-0 p-12 flex flex-col justify-end space-y-6">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.3em] text-orange-500">
                    <span className="bg-orange-600/20 border border-orange-500/20 px-3 py-1 rounded-full">{post.category}</span>
                    <span className="text-slate-500">{post.readTime}</span>
                  </div>
                  <h3 className="text-3xl font-black text-white leading-[1.1] transition-colors group-hover:text-orange-400 uppercase tracking-tighter">
                    {post.title}
                  </h3>
                  <p className="text-slate-400 line-clamp-2 text-base leading-relaxed font-light group-hover:text-slate-200">
                    {post.excerpt}
                  </p>
                  <div className="pt-6 flex items-center justify-between border-t border-white/10">
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{post.date}</span>
                    <button className="text-white font-black text-[10px] uppercase tracking-[0.4em] hover:text-orange-500">Read_Insight ➔</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="flex-shrink-0 w-20" />
        </div>
      </section>

      {/* 5. Blog Cards Grid (Main Section) */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <h3 className="text-3xl font-black uppercase tracking-tighter text-white">Main Library</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {MAIN_LIBRARY.map((post) => (
              <div key={post.id} className="p-8 bg-slate-900/20 border border-white/5 rounded-[40px] space-y-6 hover:border-orange-500/30 transition-all group shadow-2xl backdrop-blur-sm">
                <div className="aspect-video rounded-3xl overflow-hidden bg-black border border-white/5">
                   <img src={post.image} className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" alt="" />
                </div>
                <div className="space-y-4">
                  <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">{post.category}</span>
                  <h4 className="text-2xl font-black text-white uppercase tracking-tight group-hover:text-orange-500 transition-colors leading-tight">{post.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 font-medium">{post.excerpt}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest">{post.date} • {post.readTime}</span>
                    <button className="text-[9px] font-black text-white uppercase tracking-widest hover:text-orange-500">Read_Article</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Deep-Dive Articles Section */}
      <section className="py-32 px-8 bg-[#050505] border-y border-white/5">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black uppercase tracking-tighter">Decision Frameworks.</h2>
            <p className="text-slate-500 uppercase text-[10px] font-black tracking-widest">DEEP_DIVE_GUIDANCE</p>
          </div>
          
          <div className="space-y-6">
            {[
              { topic: "How to evaluate any career logically: The 5-Factor Score", time: "12 min" },
              { topic: "Understanding your strengths before choosing a path", time: "10 min" },
              { topic: "Career switching: when and how to secure the bridge", time: "15 min" },
              { topic: "The 10-year outlook for creative engineering roles", time: "14 min" }
            ].map((item, i) => (
              <div key={i} className="group p-8 bg-black border border-white/5 rounded-3xl flex justify-between items-center hover:border-orange-500 transition-all cursor-pointer">
                <div>
                  <h4 className="text-xl font-black uppercase tracking-tight text-slate-300 group-hover:text-white transition-colors">{item.topic}</h4>
                  <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mt-1">Read Time: {item.time}</p>
                </div>
                <button className="text-orange-500 font-black text-sm group-hover:translate-x-2 transition-transform">Read in depth ➔</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Career Myths vs Reality */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black uppercase tracking-tighter">Myths vs Reality.</h2>
            <p className="text-orange-500 font-bold uppercase tracking-[0.4em] text-[10px]">DEBUNKING_NARRATIVES</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { myth: "Only toppers succeed.", reality: "Grit and specialized skills predict success more than GPA." },
              { myth: "Arts has no future.", reality: "The experience economy is creating high-paid creative roles." },
              { myth: "Late starters fail.", reality: "Late blooming allows for diverse skill-stacking and maturity." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col bg-slate-900/40 border border-white/5 rounded-[50px] overflow-hidden hover:border-orange-500/20 transition-all shadow-3xl">
                <div className="p-10 bg-red-600/5 space-y-3">
                  <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Myth</span>
                  <p className="text-xl font-black uppercase tracking-tight text-white/30 italic">"{item.myth}"</p>
                </div>
                <div className="p-10 bg-orange-600/5 flex-1 border-t border-white/5 group hover:bg-orange-600/10 transition-all">
                  <span className="text-[10px] font-black text-green-500 uppercase tracking-widest mb-4 block">Reality</span>
                  <p className="text-xl font-black uppercase tracking-tight text-white group-hover:text-orange-500 transition-colors leading-relaxed">{item.reality}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Quotes & Insights (Micro-Learning) */}
      <section className="py-40 px-8 relative overflow-hidden bg-black">
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
           <p className="text-3xl md:text-5xl font-serif italic text-white/90 leading-tight transition-all duration-700">
             “A good career decision reduces <span className="text-orange-500 font-black uppercase font-sans tracking-tighter text-3xl not-italic">regret</span>, not risk.”
           </p>
           <div className="w-16 h-1 bg-orange-600 mx-auto rounded-full"></div>
           <p className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-600">Exploration is part of success.</p>
        </div>
      </section>

      {/* 11. Parent & Educator Corner */}
      <section className="py-32 px-8 bg-[#050505] border-y border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <h2 className="text-5xl font-black uppercase tracking-tighter leading-tight">Parent & <br /><span className="text-orange-500">Educator Corner.</span></h2>
            <p className="text-xl text-slate-400 font-light leading-relaxed">
              Understand how to facilitate discovery without forcing outcomes. We provide the tools to talk about modern careers calmly and scientifically.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-8 bg-slate-900 border border-white/5 rounded-3xl space-y-4">
                <h4 className="text-sm font-black uppercase text-white">How to guide</h4>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-tight">Communicating career choices without generating pressure.</p>
              </div>
              <div className="p-8 bg-slate-900 border border-white/5 rounded-3xl space-y-4">
                <h4 className="text-sm font-black uppercase text-white">Modern Careers</h4>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-tight">Understanding high-paid specialized roles in 2030.</p>
              </div>
            </div>
          </div>
          <div className="aspect-video rounded-[60px] bg-slate-800 border border-white/10 flex items-center justify-center grayscale opacity-30">
             <span className="text-4xl">👪</span>
          </div>
        </div>
      </section>

      {/* 12. Knowledge → Action Bridge */}
      <section className="py-40 px-8 text-center bg-black relative border-t border-white/5">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="space-y-4">
            <h2 className="text-7xl font-black uppercase tracking-tighter">Ready to Evolve?</h2>
            <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-xs italic">Transform_Insight_To_Action</p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8">
            <button className="p-12 bg-slate-900/40 border border-white/10 rounded-[60px] hover:border-orange-500 transition-all group shadow-3xl">
               <span className="text-5xl block mb-6 group-hover:scale-125 transition-transform duration-700">🌳</span>
               <h4 className="font-black uppercase tracking-[0.2em] text-lg mb-3">Explore Related Careers</h4>
               <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Discover new nodes ➔</p>
            </button>
            <button className="p-12 bg-slate-900/40 border border-white/10 rounded-[60px] hover:border-orange-500 transition-all group shadow-3xl">
               <span className="text-5xl block mb-6 group-hover:scale-125 transition-transform duration-700">⚡</span>
               <h4 className="font-black uppercase tracking-[0.2em] text-lg mb-3">Try Skill Assessment</h4>
               <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Validate what you learned ➔</p>
            </button>
          </div>
        </div>
      </section>

      {/* 14. Content Ethics & Trust Note */}
      <section className="py-24 px-8 text-center bg-black border-t border-white/5">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-10">
          <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-[30px] flex items-center justify-center text-3xl grayscale opacity-30 shadow-xl">🛡️</div>
          <p className="text-[11px] font-black text-slate-700 uppercase tracking-[0.5em] leading-relaxed max-w-xl">
            Articles are created with research, real-world context, and educational intent — not trends or promotion.
          </p>
        </div>
      </section>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 15s linear infinite; }
        .shadow-3xl { box-shadow: 0 40px 120px -20px rgba(0,0,0,0.9); }
      `}</style>
    </div>
  );
};

export default Blog;
