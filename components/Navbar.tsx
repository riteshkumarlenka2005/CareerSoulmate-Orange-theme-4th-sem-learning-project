
import React, { useState } from 'react';

interface NavbarProps {
  onNavClick: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const featureItems = [
    'Skill Verifier AI',
    'Career DNA Blueprint',
    'Life Simulation',
    'Career Dashboard',
    'Roadmap Builder',
    'Compare Careers',
    'Community'
  ];

  const resourceItems = ['Motivation', 'Blog', 'Reviews'];

  return (
    <nav className="sticky top-0 z-50 transition-all duration-300 bg-black/80 text-white backdrop-blur-md border-b border-orange-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavClick('Home')}>
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full transform group-hover:scale-110 transition-transform duration-500">
                  <path 
                    d="M50 85 C50 85 15 65 15 35 A18 18 0 0 1 50 35 A18 18 0 0 1 85 35 C85 65 50 85 50 85" 
                    fill="none" 
                    stroke="url(#grad1)" 
                    strokeWidth="6" 
                    strokeLinecap="round"
                  />
                  <rect x="35" y="40" width="30" height="22" rx="3" fill="#ea580c" />
                  <path d="M42 40 V35 Q42 32 45 32 H55 Q58 32 58 35 V40" fill="none" stroke="#ea580c" strokeWidth="3" />
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#ea580c', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute -inset-2 bg-orange-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex items-center gap-2 text-xl font-black tracking-tighter uppercase leading-none">
                <span className="text-white">Career</span>
                <span className="text-orange-500">Soulmate</span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {/* 1. Home */}
            <button
              onClick={() => onNavClick('Home')}
              className="hover:text-orange-400 transition-colors font-black text-[10px] uppercase tracking-[0.2em]"
            >
              Home
            </button>

            {/* 2. Features Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setFeaturesOpen(true)}
              onMouseLeave={() => setFeaturesOpen(false)}
            >
              <button className="flex items-center gap-1 hover:text-orange-400 transition-colors font-black text-[10px] uppercase tracking-[0.2em] py-8">
                Features {featuresOpen ? '▴' : '▾'}
              </button>
              
              {featuresOpen && (
                <div className="absolute top-full left-0 w-64 bg-slate-900 border border-orange-500/20 shadow-2xl rounded-2xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {featureItems.map(item => (
                    <button
                      key={item}
                      onClick={() => {
                        onNavClick(item);
                        setFeaturesOpen(false);
                      }}
                      className="w-full text-left px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-300 hover:bg-orange-500 hover:text-white transition-colors border-b border-white/5 last:border-0"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Career Tree */}
            <button
              onClick={() => onNavClick('Career Tree')}
              className="hover:text-orange-400 transition-colors font-black text-[10px] uppercase tracking-[0.2em]"
            >
              Career Tree
            </button>

            {/* 4. Resources Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button className="flex items-center gap-1 hover:text-orange-400 transition-colors font-black text-[10px] uppercase tracking-[0.2em] py-8">
                Resources {resourcesOpen ? '▴' : '▾'}
              </button>
              
              {resourcesOpen && (
                <div className="absolute top-full left-0 w-64 bg-slate-900 border border-orange-500/20 shadow-2xl rounded-2xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {resourceItems.map(item => (
                    <button
                      key={item}
                      onClick={() => {
                        onNavClick(item);
                        setResourcesOpen(false);
                      }}
                      className="w-full text-left px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-300 hover:bg-orange-500 hover:text-white transition-colors border-b border-white/5 last:border-0"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 5. About */}
            <button
              onClick={() => onNavClick('About')}
              className="hover:text-orange-400 transition-colors font-black text-[10px] uppercase tracking-[0.2em]"
            >
              About
            </button>
            
            {/* 6 & 7. Auth Buttons */}
            <div className="flex items-center gap-4 ml-4">
              <button 
                onClick={() => onNavClick('Login')}
                className="text-orange-500 font-black text-[10px] uppercase tracking-[0.2em] hover:text-white transition-all px-4 py-2"
              >
                Login
              </button>
              <button 
                onClick={() => onNavClick('Signup')}
                className="bg-orange-600 text-white px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.2em] hover:bg-orange-700 hover:shadow-[0_0_20px_rgba(234,88,12,0.4)] transition-all"
              >
                Sign Up
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-2xl">
              {isOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden p-4 space-y-4 shadow-xl bg-black border-b border-orange-500/20 max-h-[80vh] overflow-y-auto">
          <div className="space-y-2">
            <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest px-2 opacity-50">Systems</p>
            {featureItems.map(item => (
              <button
                key={item}
                onClick={() => { onNavClick(item); setIsOpen(false); }}
                className="block w-full text-left py-2 px-2 text-xs font-black uppercase tracking-widest hover:text-orange-500 border-l border-orange-500/10"
              >
                {item}
              </button>
            ))}
          </div>
          <hr className="border-orange-500/10" />
          <div className="space-y-2">
            <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest px-2 opacity-50">Resources</p>
            {resourceItems.map(item => (
              <button
                key={item}
                onClick={() => { onNavClick(item); setIsOpen(false); }}
                className="block w-full text-left py-2 px-2 text-xs font-black uppercase tracking-widest hover:text-orange-500 border-l border-orange-500/10"
              >
                {item}
              </button>
            ))}
          </div>
          <hr className="border-orange-500/10" />
          <button
            onClick={() => { onNavClick('Home'); setIsOpen(false); }}
            className="block w-full text-left py-2 text-xs font-black uppercase tracking-widest hover:text-orange-500"
          >
            Home
          </button>
          <button
            onClick={() => { onNavClick('Career Tree'); setIsOpen(false); }}
            className="block w-full text-left py-2 text-xs font-black uppercase tracking-widest hover:text-orange-500"
          >
            Career Tree
          </button>
          <button
            onClick={() => { onNavClick('About'); setIsOpen(false); }}
            className="block w-full text-left py-2 text-xs font-black uppercase tracking-widest hover:text-orange-500"
          >
            About
          </button>
          <hr className="border-orange-500/10" />
          <button 
            onClick={() => { onNavClick('Login'); setIsOpen(false); }}
            className="block w-full text-left py-2 text-orange-500 font-black uppercase tracking-widest"
          >
            Login
          </button>
          <button 
            onClick={() => { onNavClick('Signup'); setIsOpen(false); }}
            className="block w-full text-center py-4 bg-orange-600 text-white rounded-xl font-black uppercase tracking-widest"
          >
            Sign Up
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
