
import React, { useState } from 'react';

interface Review {
  id: string;
  name: string;
  role: string;
  location: string;
  summary: string;
  rating: number;
  category: string;
  avatar: string;
}

const Reviews: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Students');

  const categories = ['Students', 'Parents', 'Teachers / Educators', 'Professionals / Mentors'];

  const reviewsData: Record<string, Review[]> = {
    'Students': [
      { id: '1', name: 'Aman S.', role: 'Class 12 Student', location: 'New Delhi', summary: 'I was confused after Class 12 and didn’t know what to choose. Exploring the career tree helped me see many options clearly and without pressure.', rating: 5, category: 'Students', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop' },
      { id: '2', name: 'Priya K.', role: 'Aspirant', location: 'Bangalore', summary: 'The skill tests made me realize what I’m actually good at, not what others expect from me. It gave me the permission to explore.', rating: 5, category: 'Students', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
      { id: '3', name: 'Rohan M.', role: 'Freshman', location: 'Mumbai', summary: 'I felt like someone finally understood how my brain works. I found my direction in just 2 days after exploring the tree.', rating: 5, category: 'Students', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }
    ],
    'Parents': [
      { id: '4', name: 'Dr. Vikram M.', role: 'Parent', location: 'Pune', summary: 'As a parent, I finally understood my child’s interests instead of pushing my own expectations. This platform helped us talk calmly about choices.', rating: 5, category: 'Parents', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
      { id: '5', name: 'Savitri D.', role: 'Parent', location: 'Hyderabad', summary: 'This platform helped us talk calmly about career choices and reduced the constant stress at home.', rating: 5, category: 'Parents', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' }
    ],
    'Teachers / Educators': [
      { id: '6', name: 'Mrs. Kapoor', role: 'School Principal', location: 'Chandigarh', summary: 'CareerSoulmate encourages students to explore before deciding, which is exactly what modern education needs.', rating: 5, category: 'Teachers / Educators', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop' },
      { id: '7', name: 'Prof. Iyer', role: 'Career Counselor', location: 'Chennai', summary: 'The visual career tree makes guidance easier and more practical for counselors and students alike.', rating: 5, category: 'Teachers / Educators', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' }
    ],
    'Professionals / Mentors': [
      { id: '8', name: 'Sameer L.', role: 'Senior Mentor', location: 'Remote', summary: 'I wish I had this level of clarity when I was 18. The transition from study to work would have been much smoother.', rating: 5, category: 'Professionals / Mentors', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop' }
    ]
  };

  return (
    <div className="bg-black text-white font-sans selection:bg-orange-600 overflow-x-hidden">
      
      {/* 2. Top Section – Trust Introduction */}
      <section className="relative min-h-[50vh] flex flex-col items-center justify-center px-8 text-center overflow-hidden border-b border-white/5 bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/5 via-transparent to-transparent opacity-40"></div>
        <div className="absolute top-20 left-[15%] text-3xl opacity-10 animate-pulse text-orange-500">💬</div>
        
        <div className="relative z-10 space-y-8 animate-in fade-in duration-1000 slide-in-from-bottom-5">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
            Trusted by Students, <br />
            <span className="text-orange-500 italic">Parents, and Educators</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
            Real experiences from people who explored career paths, understood their strengths, and found clarity using CareerSoulmate.
          </p>
        </div>
      </section>

      {/* 3. Review Types (Tabs) */}
      <section className="py-20 px-8 sticky top-20 z-40 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                  ? 'bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/40 shadow-[0_0_20px_rgba(56,189,248,0.2)]' 
                  : 'bg-white/5 text-slate-500 hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4, 5, 6. Role-Based Review Cards */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {reviewsData[activeCategory]?.map((rev) => (
              <div key={rev.id} className="p-10 bg-slate-900/30 border border-white/5 rounded-[40px] space-y-8 hover:border-orange-500/30 transition-all hover:-translate-y-2 group shadow-2xl relative">
                <div className="flex gap-1 text-[8px] text-orange-500/40">
                  {[...Array(rev.rating)].map((_, i) => <span key={i}>★</span>)}
                </div>
                
                <p className="text-xl text-slate-300 leading-relaxed font-light italic">
                  "{rev.summary}"
                </p>
                
                <div className="flex items-center gap-5 pt-8 border-t border-white/5">
                  <img src={rev.avatar} className="w-12 h-12 rounded-2xl grayscale group-hover:grayscale-0 transition-all border border-white/10" alt="" />
                  <div>
                    <h4 className="font-black uppercase tracking-tight text-white group-hover:text-orange-500 transition-colors">{rev.name}</h4>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{rev.role} • {rev.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Before & After Experience */}
      <section className="py-32 px-8 bg-[#050505] border-y border-white/5">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Concrete Transformation.</h2>
            <p className="text-orange-500 font-bold uppercase tracking-[0.4em] text-[10px]">REAL_HUMAN_IMPACT</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="p-16 bg-slate-950 border border-white/5 rounded-[60px] space-y-12 shadow-2xl">
              <div className="space-y-6">
                <span className="text-6xl opacity-20">🌪️</span>
                <h3 className="text-4xl font-black uppercase tracking-tighter">The Before.</h3>
                <p className="text-slate-500 uppercase text-[10px] font-black tracking-widest">Pre-Soulmate State</p>
              </div>
              <div className="space-y-6">
                {['Confused about choices', 'Anxious regarding future', 'Limited awareness of options'].map(t => (
                  <div key={t} className="flex items-center gap-6 text-slate-500">
                    <div className="w-2 h-2 bg-red-600 rounded-none"></div>
                    <span className="font-bold text-lg uppercase tracking-widest italic">{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-16 bg-black border border-orange-500/20 rounded-[60px] space-y-12 shadow-2xl">
              <div className="space-y-6">
                <span className="text-6xl opacity-30 text-orange-500">✨</span>
                <h3 className="text-4xl font-black uppercase tracking-tighter text-orange-500">The After.</h3>
                <p className="text-orange-500/60 uppercase text-[10px] font-black tracking-widest">Synced Clarity</p>
              </div>
              <div className="space-y-6">
                {['Clear understanding', 'Confidence in decision', 'Direction found'].map(t => (
                  <div key={t} className="flex items-center gap-6 text-white">
                    <div className="w-2 h-2 bg-orange-600 rounded-none shadow-[0_0_10px_rgba(234,88,12,1)]"></div>
                    <span className="font-bold text-lg uppercase tracking-widest italic">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Short Anonymous Feedback */}
      <section className="py-40 px-8 relative overflow-hidden bg-black">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black uppercase tracking-tighter">Honest Whispers.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "I felt less scared about my future.",
              "It’s okay to explore — I learned that here.",
              "This platform didn’t judge me."
            ].map((quote, i) => (
              <div key={i} className="p-12 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-[40px] group transition-all">
                <p className="text-slate-300 font-light italic leading-relaxed text-xl group-hover:text-white transition-colors">"{quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Impact Without Fake Numbers */}
      <section className="py-24 px-8 bg-[#080808] border-y border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 text-center">
          {[
            { icon: '🗺️', label: 'Improved Clarity', desc: 'Users report a structured understanding of their future path.' },
            { icon: '🌳', label: 'Wide Exploration', desc: 'Students explored careers they never considered possible.' },
            { icon: '👪', label: 'Family Understanding', desc: 'Parents found a better way to communicate with their children.' }
          ].map((stat, i) => (
            <div key={i} className="space-y-6 group">
              <div className="w-20 h-20 bg-slate-900 border border-white/10 rounded-3xl mx-auto flex items-center justify-center text-4xl group-hover:bg-orange-600 group-hover:scale-110 transition-all shadow-2xl">
                {stat.icon}
              </div>
              <h4 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-orange-500 transition-colors">{stat.label}</h4>
              <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-[250px] mx-auto">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Review Submission Section */}
      <section className="py-40 px-8 bg-black border-t border-white/5 relative">
        <div className="max-w-3xl mx-auto space-y-16">
          <div className="text-center space-y-6">
            <h2 className="text-5xl font-black uppercase tracking-tighter">Sync Your Voice.</h2>
            <p className="text-slate-400 font-medium text-lg">Share your experience to help others make better career decisions.</p>
          </div>
          
          <div className="bg-slate-900/40 border border-white/10 rounded-[60px] p-12 space-y-10 shadow-3xl">
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase tracking-widest text-orange-500 ml-2">Role</label>
                <select className="w-full bg-black border border-white/10 rounded-3xl py-5 px-8 focus:border-orange-500 outline-none transition-all text-white text-sm appearance-none cursor-pointer">
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase tracking-widest text-orange-500 ml-2">Rating</label>
                <div className="flex gap-4 h-[62px] items-center bg-black border border-white/10 rounded-3xl px-8">
                  {[1, 2, 3, 4, 5].map(n => <button key={n} className="text-2xl text-slate-700 hover:text-orange-500 transition-colors">★</button>)}
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase tracking-widest text-orange-500 ml-2">Experience</label>
              <textarea rows={4} className="w-full bg-black border border-white/10 rounded-[40px] py-6 px-8 focus:border-orange-500 outline-none transition-all text-white text-lg font-light placeholder:text-slate-700"></textarea>
            </div>
            
            <div className="flex items-center gap-4 ml-2">
              <input type="checkbox" id="anon-log" className="w-5 h-5 accent-orange-500 rounded bg-black border-white/10" />
              <label htmlFor="anon-log" className="text-[11px] font-bold text-slate-500 uppercase tracking-widest cursor-pointer hover:text-white">Post Anonymously</label>
            </div>
            
            <button className="w-full py-8 bg-orange-600 text-white rounded-[40px] font-black uppercase text-sm tracking-[0.4em] shadow-3xl hover:bg-white hover:text-black transition-all transform active:scale-[0.98]">
              PUBLISH_TESTIMONIAL_➔
            </button>
          </div>
        </div>
      </section>

      {/* 12. Transparency Note */}
      <section className="py-24 px-8 text-center bg-black">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-8">
          <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-[25px] flex items-center justify-center text-3xl grayscale opacity-30 shadow-xl">🛡️</div>
          <p className="text-[11px] font-black text-slate-600 uppercase tracking-[0.4em] leading-relaxed max-w-xl">
            Reviews are shared voluntarily and moderated only for safety and relevance. No paid or manipulated testimonials are displayed.
          </p>
        </div>
      </section>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .shadow-3xl { box-shadow: 0 40px 120px -20px rgba(0,0,0,0.9); }
      `}</style>
    </div>
  );
};

export default Reviews;
