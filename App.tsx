
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CareerTree from './components/CareerTree';
import NodeDetails from './components/NodeDetails';
import AICompanion from './components/AICompanion';
import Motivation from './components/Motivation';
import Blog from './components/Blog';
import Reviews from './components/Reviews';
import About from './components/About';
import Login from './components/Login';
import Signup from './components/Signup';
import CareerDashboard from './components/CareerDashboard';
import LifeSimulation from './components/LifeSimulation';
import RoadmapBuilder from './components/RoadmapBuilder';
import CompareCareers from './components/CompareCareers';
import Community from './components/Community';
import SkillVerifier from './components/SkillVerifier';
import CareerDNABlueprint from './components/CareerDNABlueprint';
import { CareerNode } from './types';

const FooterLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_10px_rgba(234,88,12,0.3)]">
    <defs>
      <linearGradient id="footerHeartGrad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#ea580c', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path 
      d="M50 85 C50 85 15 65 15 35 A18 18 0 0 1 50 35 A18 18 0 0 1 85 35 C85 65 50 85 50 85" 
      fill="none" 
      stroke="url(#footerHeartGrad)" 
      strokeWidth="6" 
      strokeLinecap="round"
    />
    <rect x="36" y="42" width="28" height="20" rx="3" fill="#ea580c" />
    <path d="M43 42 V37 Q43 34 46 34 H54 Q57 34 57 37 V42" fill="none" stroke="#ea580c" strokeWidth="3" />
  </svg>
);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('Home');
  const [selectedNode, setSelectedNode] = useState<CareerNode | null>(null);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.style.backgroundColor = '#000000';
    document.body.style.color = '#ffffff';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case 'Home':
        return <Hero onStart={(path) => setCurrentPage(path || 'Career Tree')} />;
      case 'Career Tree':
        return (
          <div className="animate-in fade-in zoom-in-95 duration-700">
            <CareerTree
              onSelectNode={(node) => setSelectedNode(node)}
            />
          </div>
        );
      case 'Career DNA Blueprint':
      case 'Blueprint':
        return <CareerDNABlueprint />;
      case 'Skill Verifier AI':
        return <SkillVerifier />;
      case 'Life Simulation':
        return <LifeSimulation />;
      case 'Career Dashboard':
        return <CareerDashboard />;
      case 'Roadmap Builder':
        return <RoadmapBuilder />;
      case 'Compare Careers':
        return <CompareCareers />;
      case 'Community':
        return <Community />;
      case 'Motivation':
        return <Motivation />;
      case 'Blog':
        return <Blog />;
      case 'Reviews':
        return <Reviews />;
      case 'About':
        return <About />;
      case 'Login':
        return <Login onSwitch={() => setCurrentPage('Signup')} onLogin={() => setCurrentPage('Career Dashboard')} />;
      case 'Signup':
        return <Signup onSwitch={() => setCurrentPage('Login')} onSignup={() => setCurrentPage('Career Dashboard')} />;
      default:
        return (
          <div className="min-h-screen flex items-center justify-center text-slate-400">
            <h2 className="text-2xl font-bold opacity-50">{currentPage} Under Construction</h2>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-500 bg-black text-white selection:bg-orange-600 selection:text-white flex flex-col">
      <Navbar onNavClick={setCurrentPage} />

      <main className="relative z-10 page-enter flex-grow">
        {renderContent()}
      </main>

      <footer className="bg-[#050505] border-t border-white/5 pt-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
            
            {/* 1. BRAND COLUMN - MATCHING IMAGE SPECS */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-6">
                <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setCurrentPage('Home')}>
                  <div className="w-16 h-16 transform group-hover:scale-110 transition-transform duration-500">
                    <FooterLogo />
                  </div>
                  <div className="flex items-center gap-2 text-4xl font-black tracking-tighter uppercase leading-none">
                    <span className="text-white">Career</span>
                    <span className="text-orange-500">Soulmate</span>
                  </div>
                </div>
                <div className="pl-20">
                  <p className="text-orange-500 font-bold uppercase tracking-[0.4em] text-[11px] opacity-90">AI FOR THE FUTURE OF WORK</p>
                </div>
              </div>
              
              <div className="pl-20">
                <button 
                  onClick={() => setCurrentPage('Career Tree')}
                  className="group relative inline-flex items-center gap-5 bg-slate-900 border border-white/10 px-10 py-5 rounded-2xl transition-all hover:border-orange-500/50 hover:bg-black"
                >
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-white">Experience Soulmate</span>
                  <span className="group-hover:translate-x-2 transition-transform text-orange-500">➔</span>
                  <div className="absolute -inset-0.5 bg-orange-600/10 blur opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                </button>
              </div>
            </div>

            {/* 2. NAVIGATION COLUMNS */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12">
              <div className="space-y-2">
                <h3 className="footer-nav-title">Products</h3>
                <nav className="flex flex-col gap-2">
                  <button onClick={() => setCurrentPage('Career Tree')} className="footer-link text-left">Career Tree</button>
                  <button onClick={() => setCurrentPage('Career DNA Blueprint')} className="footer-link text-left">DNA Blueprint</button>
                  <button onClick={() => setCurrentPage('Skill Verifier AI')} className="footer-link text-left">Skill Verifier</button>
                  <button onClick={() => setCurrentPage('Life Simulation')} className="footer-link text-left">Life Simulator</button>
                </nav>
              </div>

              <div className="space-y-2">
                <h3 className="footer-nav-title">Platform</h3>
                <nav className="flex flex-col gap-2">
                  <button onClick={() => setCurrentPage('Roadmap Builder')} className="footer-link text-left">Roadmap Engine</button>
                  <button onClick={() => setCurrentPage('Compare Careers')} className="footer-link text-left">Comparison</button>
                  <button onClick={() => setCurrentPage('Community')} className="footer-link text-left">Commune</button>
                  <button onClick={() => setCurrentPage('Career Dashboard')} className="footer-link text-left">Dashboard</button>
                </nav>
              </div>

              <div className="space-y-2">
                <h3 className="footer-nav-title">About</h3>
                <nav className="flex flex-col gap-2">
                  <button onClick={() => setCurrentPage('About')} className="footer-link text-left">Our Mission</button>
                  <button onClick={() => setCurrentPage('Blog')} className="footer-link text-left">Insights Hub</button>
                  <button onClick={() => setCurrentPage('Reviews')} className="footer-link text-left">Verification</button>
                  <button className="footer-link text-left">AI Policy</button>
                </nav>
              </div>
            </div>
          </div>

          {/* 3. SUB-FOOTER */}
          <div className="border-t border-white/5 pt-16 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="space-y-3 text-center md:text-left">
              <p className="text-slate-500 text-[11px] font-black uppercase tracking-[0.3em]">
                © 2025 CareerSoulmate AI / SoulLink Technologies
              </p>
              <div className="flex items-center justify-center md:justify-start gap-4">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-slate-700 text-[9px] font-bold uppercase tracking-[0.4em]">SYSTEM_STABLE // VERSION_4.2.0_BENGALURU</span>
              </div>
            </div>

            <div className="flex items-center gap-16">
              <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">
                <button className="hover:text-orange-500 transition-colors">Terms_of_Sync</button>
                <button className="hover:text-orange-500 transition-colors">Privacy_Layer</button>
              </div>
              
              <div className="flex gap-8 items-center">
                <a href="#" className="text-slate-600 hover:text-orange-500 transition-all hover:scale-110">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" className="text-slate-600 hover:text-white transition-all text-xl font-black hover:scale-110">𝕏</a>
                <a href="#" className="text-slate-600 hover:text-red-500 transition-all hover:scale-110">
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="decorative-pattern opacity-30 mt-12"></div>
      </footer>

      {selectedNode && (
        <NodeDetails
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
        />
      )}

      <AICompanion />
    </div>
  );
};

export default App;
