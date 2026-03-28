
import React, { useState, useMemo } from 'react';

interface CommunitySpace {
  id: string;
  title: string;
  icon: string;
  description: string;
  memberCount: string;
  image: string;
}

interface Post {
  id: string;
  title: string;
  tag: 'Question' | 'Experience' | 'Guidance' | 'Resource' | 'Event';
  content: string;
  role: 'Student' | 'Parent' | 'Teacher' | 'Professional';
  author: string;
  isAnonymous?: boolean;
  timestamp: string;
  reactions: { helpful: number; thanks: number };
  isAnswerAccepted?: boolean;
  timeline?: { phase: string; details: string }[];
}

const SPACES: CommunitySpace[] = [
  { id: 'creative', title: 'Creative Careers', icon: '🎨', description: 'Designers, artists, and storytellers building the experience economy.', memberCount: '12k', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200&q=80' },
  { id: 'tech', title: 'Tech & Engineering', icon: '👨‍💻', description: 'Architecting digital systems and frontier technologies.', memberCount: '45k', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80' },
  { id: 'science', title: 'Science & Research', icon: '🧪', description: 'Deep inquiry into natural laws and applied breakthroughs.', memberCount: '8k', image: 'https://images.unsplash.com/photo-1532187875460-12849841261d?w=1200&q=80' },
  { id: 'healthcare', title: 'Healthcare', icon: '🏥', description: 'The frontlines of clinical excellence and patient empathy.', memberCount: '18k', image: 'https://images.unsplash.com/photo-1505751172107-573220a96cd0?w=1200&q=80' },
  { id: 'business', title: 'Business & Management', icon: '📊', description: 'Strategy, growth, and organizational leadership.', memberCount: '22k', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80' },
  { id: 'sports', title: 'Sports & Physical', icon: '🏃', description: 'Athletes and professionals in the world of high performance.', memberCount: '5k', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80' },
  { id: 'agri', title: 'Agriculture & Sustainability', icon: '🌱', description: 'Sustainable food systems and climate-adaptive innovation.', memberCount: '6k', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200&q=80' },
  { id: 'edu', title: 'Education & Teaching', icon: '🧑‍🏫', description: 'Mentors and educators shaping the next generation.', memberCount: '9k', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80' },
  { id: 'skill', title: 'Skill-Based & Vocational', icon: '🛠️', description: 'Mastering specific crafts and trade-based expertise.', memberCount: '14k', image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&q=80' },
  { id: 'general', title: 'Career Exploration', icon: '🌍', description: 'For those navigating the crossroads and seeking general direction.', memberCount: '50k', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&q=80' },
];

const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    title: "Is it normal to feel confused after choosing a stream?",
    tag: 'Question',
    content: "I just started my Engineering foundation, but I find myself looking at UI Design courses every night. Has anyone felt this 'split' interest early on?",
    role: 'Student',
    author: 'Arjun_V',
    timestamp: '2h ago',
    reactions: { helpful: 24, thanks: 8 },
    isAnswerAccepted: true
  },
  {
    id: 'p2',
    title: "My 4-year journey from Stagnation to Senior Dev",
    tag: 'Experience',
    content: "Sharing the mistakes I made so you don't have to. I spent 2 years chasing frameworks instead of fundamentals.",
    role: 'Professional',
    author: 'Sarah_Codes',
    timestamp: '5h ago',
    reactions: { helpful: 156, thanks: 42 },
    timeline: [
      { phase: 'Year 1: Confusion', details: 'Followed tutorials blindly, felt like I knew nothing.' },
      { phase: 'Year 2: The Pivot', details: 'Stopped chasing trends, started learning Data Structures.' },
      { phase: 'Year 3: Consistency', details: 'Built 3 small projects from scratch. No tutorials allowed.' },
      { phase: 'Year 4: Mastery', details: 'Landed a role where I actually understand the system design.' }
    ]
  },
  {
    id: 'p3',
    title: "Why practice beats theory in Design",
    tag: 'Guidance',
    content: "Don't just read about color theory. Draw 10 variations of the same button today. Seeing is the only way to believe.",
    role: 'Teacher',
    author: 'Prof_Lipsita',
    timestamp: '1d ago',
    reactions: { helpful: 89, thanks: 12 }
  }
];

const Community: React.FC = () => {
  const [activeSpaceId, setActiveSpaceId] = useState<string | null>(null);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFeedTab, setActiveFeedTab] = useState<'Feed' | 'Q&A' | 'Experience' | 'Resources' | 'Events'>('Feed');

  const currentSpace = useMemo(() => SPACES.find(s => s.id === activeSpaceId), [activeSpaceId]);

  const filteredPosts = useMemo(() => {
    return MOCK_POSTS.filter(p => {
      if (activeFeedTab === 'Q&A') return p.tag === 'Question';
      if (activeFeedTab === 'Experience') return p.tag === 'Experience';
      if (activeFeedTab === 'Resources') return p.tag === 'Guidance' || p.tag === 'Resource';
      if (activeFeedTab === 'Events') return p.tag === 'Event';
      return true;
    }).filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [activeFeedTab, searchTerm]);

  if (activeSpaceId && currentSpace) {
    return (
      <div className="min-h-screen bg-black text-white selection:bg-orange-600 animate-in fade-in duration-700">
        <header className="relative py-32 px-8 border-b border-white/5 bg-slate-950 overflow-hidden">
           <div className="absolute inset-0">
              <img src={currentSpace.image} className="w-full h-full object-cover opacity-50 grayscale-[40%] brightness-[60%]" alt="" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/80 to-black" />
           </div>
           
           <div className="max-w-7xl mx-auto relative z-10 space-y-10">
              <button 
                onClick={() => setActiveSpaceId(null)}
                className="group flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] hover:text-orange-500 transition-all bg-black/40 backdrop-blur-md px-6 py-3 rounded-full border border-white/10"
              >
                <span>←</span> Back_To_Spaces
              </button>
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                <div className="space-y-6">
                   <div className="flex items-center gap-8">
                      <span className="text-7xl drop-shadow-[0_0_30px_rgba(234,88,12,0.8)] bg-black/40 p-4 rounded-3xl backdrop-blur-xl border border-white/10">{currentSpace.icon}</span>
                      <div className="space-y-2">
                        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white drop-shadow-2xl">{currentSpace.title}</h1>
                        <p className="text-orange-500 font-bold uppercase tracking-[0.3em] text-[11px] bg-orange-600/10 px-4 py-1.5 rounded-full inline-block border border-orange-500/20">SYNCED_SPACE // {currentSpace.memberCount} MEMBERS</p>
                      </div>
                   </div>
                   <p className="text-slate-200 text-xl font-light max-w-3xl italic leading-relaxed bg-black/20 backdrop-blur-sm p-6 rounded-[30px] border border-white/5">"{currentSpace.description}"</p>
                </div>
                
                <div className="flex flex-col gap-5 w-full md:w-auto">
                   <div className="flex items-center justify-between bg-black/60 backdrop-blur-xl border border-white/10 px-8 py-5 rounded-full gap-8">
                      <div className="space-y-1">
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest block">Safe_Doubts</span>
                        <p className="text-[8px] text-slate-500 uppercase tracking-widest font-bold">Ask anonymously for safety</p>
                      </div>
                      <button 
                        onClick={() => setIsAnonymous(!isAnonymous)}
                        className={`w-14 h-7 rounded-full transition-all relative ring-2 ring-offset-2 ring-offset-black ${isAnonymous ? 'bg-orange-600 ring-orange-500/50' : 'bg-slate-800 ring-transparent'}`}
                      >
                         <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-lg transition-all ${isAnonymous ? 'left-8' : 'left-1'}`} />
                      </button>
                   </div>
                   <button className="px-12 py-6 bg-orange-600 text-white rounded-full font-black uppercase text-xs tracking-widest hover:bg-white hover:text-black transition-all shadow-[0_0_50px_rgba(234,88,12,0.4)]">Start_Discussion_➔</button>
                </div>
              </div>
           </div>
        </header>

        <nav className="sticky top-20 z-40 bg-black/80 backdrop-blur-xl border-b border-white/5">
           <div className="max-w-7xl mx-auto px-8 flex overflow-x-auto no-scrollbar py-8 gap-10 whitespace-nowrap items-center">
              {['Feed', 'Q&A', 'Experience', 'Resources', 'Events'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveFeedTab(tab as any)}
                  className={`text-[11px] font-black uppercase tracking-[0.3em] pb-3 border-b-2 transition-all ${activeFeedTab === tab ? 'text-orange-500 border-orange-500' : 'text-slate-500 border-transparent hover:text-white'}`}
                >
                  {tab === 'Feed' ? 'All_Discussion' : tab}
                </button>
              ))}
              <div className="flex-1" />
              <div className="relative group min-w-[300px]">
                 <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 text-sm">🔍</span>
                 <input 
                  type="text" 
                  placeholder="Search topic or role..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-full py-4 pl-14 pr-6 text-[10px] text-white focus:border-orange-500 outline-none transition-all uppercase tracking-widest shadow-inner"
                 />
              </div>
           </div>
        </nav>

        <main className="max-w-7xl mx-auto px-8 py-20 grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-10 animate-in slide-in-from-bottom-5 duration-700">
             {filteredPosts.map(post => (
               <div key={post.id} className="p-12 bg-slate-900/30 border border-white/5 rounded-[60px] space-y-8 hover:border-orange-500/30 transition-all group relative overflow-hidden backdrop-blur-sm shadow-2xl">
                  <div className="flex justify-between items-start">
                     <div className="flex items-center gap-4">
                        <div className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                          post.tag === 'Question' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 
                          post.tag === 'Experience' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' : 
                          'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                        }`}>
                          {post.tag}
                        </div>
                        {post.isAnswerAccepted && (
                          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full">
                             <span className="text-[10px] text-green-500">✓</span>
                             <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">Answer_Accepted</span>
                          </div>
                        )}
                     </div>
                     <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">{post.timestamp}</span>
                  </div>
                  <div className="space-y-6">
                     <h3 className="text-3xl font-black uppercase tracking-tighter text-white group-hover:text-orange-500 transition-colors leading-tight">{post.title}</h3>
                     <p className="text-lg text-slate-400 font-light leading-relaxed">{post.content}</p>
                  </div>
                  {post.timeline && (
                    <div className="space-y-8 pt-8 border-t border-white/5">
                       <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em]">Personal_Growth_Sequence</p>
                       <div className="space-y-10 relative border-l border-white/5 ml-5">
                          {post.timeline.map((step, i) => (
                            <div key={i} className="pl-10 relative">
                               <div className="absolute -left-[6px] top-2 w-3 h-3 rounded-full bg-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.8)]" />
                               <h4 className="text-[11px] font-black uppercase text-white tracking-widest mb-2">{step.phase}</h4>
                               <p className="text-sm text-slate-500 font-medium leading-relaxed">{step.details}</p>
                            </div>
                          ))}
                       </div>
                    </div>
                  )}
                  <div className="flex flex-wrap justify-between items-center pt-10 border-t border-white/5 gap-8">
                     <div className="flex items-center gap-5">
                        <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-3xl shadow-xl">👤</div>
                        <div>
                           <div className="flex items-center gap-3">
                              <p className="text-sm font-black text-white uppercase tracking-widest">{post.author}</p>
                              <span className="text-[8px] bg-white/5 text-slate-500 px-2 py-0.5 rounded font-black tracking-widest">{post.id.toUpperCase()}</span>
                           </div>
                           <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">{post.role}</p>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <button className="flex items-center gap-3 px-6 py-3 bg-black/40 border border-white/5 rounded-full hover:bg-orange-600/10 transition-all text-slate-500 hover:text-orange-500 group/react">
                           <span className="text-sm group-hover/react:scale-125 transition-transform">💡</span>
                           <span className="text-[10px] font-black uppercase tracking-widest">Helpful ({post.reactions.helpful})</span>
                        </button>
                        <button className="flex items-center gap-3 px-6 py-3 bg-black/40 border border-white/5 rounded-full hover:bg-orange-600/10 transition-all text-slate-500 hover:text-orange-500 group/react">
                           <span className="text-sm group-hover/react:scale-125 transition-transform">🙏</span>
                           <span className="text-[10px] font-black uppercase tracking-widest">Thanks ({post.reactions.thanks})</span>
                        </button>
                     </div>
                  </div>
               </div>
             ))}
             <div className="p-16 bg-orange-600/5 border border-orange-500/20 rounded-[80px] text-center space-y-10 shadow-3xl">
                <div className="text-4xl">⚡</div>
                <h3 className="text-3xl font-black uppercase tracking-tighter">Ready to Verify?</h3>
                <p className="text-slate-400 text-lg font-light leading-relaxed max-w-xl mx-auto">Take what you've learned here and validate it through our AI Verifier system.</p>
                <div className="flex flex-wrap justify-center gap-6">
                   <button className="px-10 py-5 bg-orange-600 text-white rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-white hover:text-black transition-all">Try Skill Test ➔</button>
                   <button className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-slate-900 transition-all">Build Roadmap</button>
                </div>
             </div>
          </div>

          <aside className="lg:col-span-4 space-y-12">
             <div className="p-10 bg-slate-900 border border-white/10 rounded-[60px] space-y-10 shadow-2xl relative overflow-hidden group">
                <div className="space-y-2">
                  <h4 className="text-[11px] font-black text-orange-500 uppercase tracking-[0.5em] border-b border-white/5 pb-4">Community_Ethos</h4>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">Protecting our space for honest growth</p>
                </div>
                <div className="space-y-8">
                   {[
                     { icon: '⚖️', label: 'Growth over Ego', desc: 'No career shaming or comparison of individual paths.' },
                     { icon: '🛡️', label: 'Truth over Hype', desc: 'No sales pitches, course promos, or false success scripts.' },
                     { icon: '🧬', label: 'Context Matters', desc: 'Acknowledge that every sequence is personal and unique.' },
                     { icon: '🤝', label: 'Safe Curiosity', desc: 'There are no silly questions in the exploration phase.' }
                   ].map((rule, i) => (
                     <div key={i} className="flex gap-6 group/rule">
                        <span className="text-3xl opacity-20 group-hover/rule:opacity-100 group-hover/rule:scale-110 transition-all grayscale group-hover/rule:grayscale-0">{rule.icon}</span>
                        <div className="space-y-1">
                           <p className="text-[12px] font-black text-white uppercase tracking-tight">{rule.label}</p>
                           <p className="text-[11px] font-bold text-slate-600 uppercase tracking-widest leading-relaxed">{rule.desc}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>

             <div className="p-10 bg-[#050505] border border-white/5 rounded-[60px] space-y-10">
                <div className="space-y-2">
                  <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.5em]">Verified_Guidance</h4>
                  <p className="text-[9px] text-slate-700 font-bold uppercase tracking-widest">Industrial merit-based labelling</p>
                </div>
                <div className="space-y-6">
                   {[
                     { name: 'Dr. Elena Vance', role: 'Career Scientist', icon: '🧪' },
                     { name: 'Marcus Aurelius', role: 'Industrial Ethics', icon: '🏛️' },
                     { name: 'Ada Lovelace', role: 'Logical Systems', icon: '💻' }
                   ].map(mentor => (
                     <div key={mentor.name} className="flex items-center gap-5 group cursor-pointer hover:bg-white/[0.02] p-5 rounded-[30px] transition-all border border-transparent hover:border-white/10">
                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-orange-600 transition-all shadow-xl">{mentor.icon}</div>
                        <div>
                           <div className="flex items-center gap-3">
                             <p className="text-xs font-black text-white uppercase tracking-tight">{mentor.name}</p>
                             <span className="text-[7px] bg-orange-600/20 text-orange-500 px-2 py-0.5 rounded font-black tracking-[0.2em] border border-orange-500/20">MENTOR</span>
                           </div>
                           <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-1">{mentor.role}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>

             <div className="p-12 bg-orange-600/5 border border-orange-500/20 rounded-[60px] text-center space-y-8 shadow-3xl">
                <div className="w-20 h-20 bg-orange-600/10 border border-orange-500/20 rounded-[35px] flex items-center justify-center text-4xl mx-auto shadow-[0_0_30px_rgba(234,88,12,0.2)] animate-pulse">🛡️</div>
                <div className="space-y-3">
                   <p className="text-sm font-black text-white uppercase tracking-tighter">Content Integrity Protocol</p>
                   <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">System-moderated to maintain a supportive, educational environment. Reported violations result in immediate node disconnect.</p>
                </div>
             </div>
          </aside>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-600 overflow-x-hidden pb-32">
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center px-8 text-center overflow-hidden border-b border-white/5 bg-slate-950">
        <div className="absolute inset-0 blueprint-bg opacity-10 pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.08)_0%,transparent_70%)]" />
        
        <div className="absolute inset-0 opacity-25 pointer-events-none overflow-hidden">
           <svg className="w-full h-full" viewBox="0 0 1000 1000">
              <circle cx="200" cy="300" r="3" fill="#ea580c" className="animate-pulse" />
              <circle cx="800" cy="400" r="3" fill="#ea580c" className="animate-pulse delay-500" />
              <circle cx="500" cy="700" r="3" fill="#ea580c" className="animate-pulse delay-1000" />
              <path d="M200,300 L800,400 L500,700 L200,300" stroke="rgba(234,88,12,0.2)" strokeWidth="1.5" fill="none" strokeDasharray="5,5" />
           </svg>
        </div>

        <div className="relative z-10 space-y-14 animate-in fade-in duration-1000 slide-in-from-bottom-5">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 bg-orange-600/10 border border-orange-500/20 px-8 py-3 rounded-full backdrop-blur-md">
              <span className="text-orange-500 text-xs animate-pulse shadow-[0_0_10px_rgba(234,88,12,1)]">●</span>
              <span className="text-[11px] font-black text-orange-500 uppercase tracking-[0.5em]">SOULMATE_COMMUNE_V4.2</span>
            </div>
            <h1 className="text-6xl md:text-[10rem] font-black tracking-tighter uppercase leading-none text-white">
              Shared <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-yellow-500 to-red-600 italic drop-shadow-2xl">Evolution.</span>
            </h1>
            <p className="text-slate-400 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed bg-black/40 backdrop-blur-xl p-8 rounded-[40px] border border-white/5 shadow-3xl">
               A shared space to explore careers, learn from real experiences, and grow together with clarity and respect. This is not a social network — <span className="text-white font-bold italic underline decoration-orange-500 decoration-2 underline-offset-4">it is a growth protocol.</span>
            </p>
          </div>
          <div className="pt-10">
             <div className="w-px h-32 bg-gradient-to-b from-orange-500 via-yellow-500 to-transparent mx-auto shadow-[0_0_20px_rgba(234,88,12,0.5)]"></div>
          </div>
        </div>
      </section>

      <section className="py-40 px-8 max-w-[1400px] mx-auto space-y-32">
        <div className="text-center space-y-4">
           <h2 className="text-[12px] font-black text-slate-600 uppercase tracking-[0.6em]">SELECT_DNA_CHANNEL_ACCESS</h2>
           <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white">Career-Based Spaces</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-10">
           {SPACES.map((space) => (
             <div 
               key={space.id} 
               onClick={() => setActiveSpaceId(space.id)}
               className="group relative p-12 bg-slate-900/40 border border-white/5 rounded-[70px] space-y-12 hover:border-orange-500/40 hover:-translate-y-5 transition-all duration-700 cursor-pointer shadow-3xl overflow-hidden"
             >
                <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-40 transition-opacity duration-700">
                   <img src={space.image} className="w-full h-full object-cover grayscale-[30%] brightness-[130%] saturate-[150%]" alt="" />
                </div>
                
                <div className="relative z-10 flex flex-col justify-between h-full space-y-12">
                   <div className="space-y-8">
                      <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[35px] flex items-center justify-center text-5xl group-hover:bg-orange-600 group-hover:text-white transition-all shadow-2xl group-hover:rotate-12 group-hover:scale-110">
                         {space.icon}
                      </div>
                      <div className="space-y-3">
                         <h4 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white group-hover:text-orange-500 transition-colors leading-tight">{space.title}</h4>
                         <p className="text-[10px] font-black text-slate-700 uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full inline-block">Members: {space.memberCount}</p>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed font-medium line-clamp-4 italic group-hover:text-slate-100 transition-colors bg-black/10 p-2 rounded-xl">"{space.description}"</p>
                   </div>
                   
                   <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity group-hover:translate-x-2">Enter_Space</span>
                      <span className="text-slate-700 group-hover:text-orange-500 transition-colors text-2xl group-hover:translate-x-1">➔</span>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </section>

      <section className="py-48 px-8 bg-[#050505] border-y border-white/5 relative overflow-hidden">
         <div className="absolute inset-0 bg-orange-600/[0.02] animate-pulse" />
         <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center relative z-10">
            <div className="space-y-12">
               <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-tight text-white">Trust <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">Foundation.</span></h2>
               <div className="grid sm:grid-cols-2 gap-8">
                  {[
                    { title: 'Safe Doubts', desc: 'Every question is valid if it supports growth and understanding.' },
                    { title: 'Zero Pressure', desc: 'Comparing journeys is forbidden. Every sequence is valid.' },
                    { title: 'Verified Proof', desc: 'We value real industrial experience over fake success scripts.' },
                    { title: 'Role Labeling', desc: 'Mentors and students are clearly defined by merit nodes.' }
                  ].map((item, i) => (
                    <div key={i} className="p-10 bg-slate-900/60 border border-white/10 rounded-[40px] space-y-4 hover:border-orange-500/40 transition-all group/box">
                       <h4 className="text-sm font-black uppercase tracking-widest text-white group-hover/box:text-orange-500 transition-colors">{item.title}</h4>
                       <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
               </div>
            </div>
            <div className="relative aspect-square max-w-lg mx-auto group">
               <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80" className="w-full h-full object-cover rounded-[100px] shadow-[0_0_100px_rgba(0,0,0,0.8)] grayscale-[10%] brightness-[120%] saturate-[110%] group-hover:grayscale-0 transition-all duration-1000 border-2 border-white/5" alt="" />
               <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-transparent group-hover:opacity-40 transition-opacity" />
            </div>
         </div>
      </section>

      <style>{`
        .shadow-3xl { box-shadow: 0 40px 150px -30px rgba(0,0,0,0.9); }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-subtle { animation: bounce-subtle 4s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default Community;
