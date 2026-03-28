
import React, { useState, useEffect } from 'react';
import { careerTreeData } from '../data/careerData';
import { CareerNode } from '../types';

// Recursive search helper to find any node in the deep-nested career tree
const findNodeByLabel = (nodes: CareerNode[], label: string): CareerNode | null => {
  for (const node of nodes) {
    if (node.label.toLowerCase().includes(label.toLowerCase())) return node;
    if (node.children) {
      const found = findNodeByLabel(node.children, label);
      if (found) return found;
    }
  }
  return null;
};

const CareerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Global Overview');
  const [selectedSector, setSelectedSector] = useState('Global');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeResult, setActiveResult] = useState<CareerNode | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Auto-hide notifications after sync
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const notify = (msg: string) => setNotification(msg);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const node = findNodeByLabel(careerTreeData, searchQuery);
    if (node) {
      setActiveResult(node);
      setActiveTab('Global Overview');
      notify(`Intelligence Dossier Found: ${node.label}`);
    } else {
      notify("Node not identified. Try: AI, Surgeon, Pilot, or Artist.");
    }
  };

  const sectorMetrics = {
    'Global': { goal: 'Industrial Convergence', trend: 'M0,80 Q100,20 200,60 T400,10', velocity: '94%', demand: 'Critical' },
    'Agriculture': { goal: 'Bio-Sustenance Systems', trend: 'M0,90 L100,70 L200,85 L300,40 L400,20', velocity: '68%', demand: 'Stable' },
    'Healthcare': { goal: 'Neural-Biotics & Care', trend: 'M0,80 C50,0 150,0 200,80 T400,40', velocity: '91%', demand: 'Surging' },
    'Creative': { goal: 'Experiential Meta-Design', trend: 'M0,50 Q100,100 200,50 T400,0', velocity: '82%', demand: 'Rising' },
  };

  const globalShiftLog = [
    { id: 'GS-882', sector: 'Agriculture', shift: 'IoT Precision Yields', status: 'Rising', date: 'Oct 29', impact: 'High', region: 'Global' },
    { id: 'GS-710', sector: 'Healthcare', shift: 'AI Diagnosis Sync', status: 'Stable', date: 'Oct 28', impact: 'Moderate', region: 'EU' },
    { id: 'GS-442', sector: 'Tech', shift: 'Edge Intelligence Hubs', status: 'Peaking', date: 'Oct 27', impact: 'Critical', region: 'Global' },
    { id: 'GS-102', sector: 'Arts', shift: 'NFT Curation Engines', status: 'Emerging', date: 'Oct 26', impact: 'Moderate', region: 'US' },
    { id: 'GS-095', sector: 'Transport', shift: 'Autonomous Freight', status: 'Rising', date: 'Oct 25', impact: 'High', region: 'APAC' },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-600 flex overflow-hidden">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] px-8 py-4 bg-orange-600 text-white font-black uppercase text-[10px] tracking-widest rounded-full shadow-3xl border border-white/20 animate-in fade-in slide-in-from-top-4 duration-300">
          {notification}
        </div>
      )}

      {/* 1. ARCHITECTURAL SIDEBAR (Simplified for Global Access) */}
      <aside className="w-80 border-r border-white/5 h-screen sticky top-0 hidden xl:flex flex-col p-8 space-y-12 bg-[#050505] z-50">
        <div className="space-y-10">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => { setActiveTab('Global Overview'); setActiveResult(null); }}>
            <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center font-black shadow-[0_0_30px_rgba(234,88,12,0.4)] group-hover:rotate-6 transition-transform">GS</div>
            <div className="flex flex-col">
              <span className="font-black uppercase tracking-tighter text-base">Soulmate_HQ</span>
              <span className="text-[8px] font-bold text-orange-500 uppercase tracking-[0.3em]">PUBLIC_SYNC_v4.2</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <p className="text-[9px] font-black text-slate-700 uppercase tracking-[0.4em] mb-6 pl-4">System Console</p>
          {[
            { label: 'Global Overview', icon: '🌐' },
            { label: 'Industrial Pulse', icon: '⚡' },
            { label: 'Strategic Roadmap', icon: '🗺️' },
            { label: 'DNA Repository', icon: '🧬' },
            { label: 'System Analytics', icon: '📊' }
          ].map(item => (
            <button 
              key={item.label}
              onClick={() => { setActiveTab(item.label); setActiveResult(null); }}
              className={`w-full text-left px-6 py-5 rounded-2xl flex items-center gap-4 transition-all duration-300 group ${activeTab === item.label ? 'bg-orange-600 text-white shadow-2xl' : 'text-slate-500 hover:bg-white/5 hover:text-white'}`}
            >
              <span className="text-xl opacity-70 group-hover:opacity-100">{item.icon}</span>
              <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="pt-10 border-t border-white/5">
          <p className="text-center text-[7px] font-black text-slate-800 uppercase tracking-[0.4em]">GATEWAY_STABLE // 2025_RELEASE</p>
        </div>
      </aside>

      {/* 2. PRIMARY INTELLIGENCE FEED */}
      <main className="flex-1 p-8 lg:p-12 space-y-12 max-w-[1600px] mx-auto overflow-y-auto h-screen no-scrollbar blueprint-bg relative">
        
        {/* Header Module */}
        <header className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-10 animate-in fade-in duration-1000">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-[1px] bg-orange-600"></div>
              <span className="text-[9px] font-black text-orange-500 uppercase tracking-[0.6em]">SOULMATE_SYSTEMS</span>
            </div>
            <h2 className="text-5xl font-black uppercase tracking-tighter leading-none">Intelligence <span className="text-orange-500 italic">Dossier.</span></h2>
          </div>
          
          <form onSubmit={handleSearch} className="flex items-center gap-4 w-full xl:w-auto">
            <div className="relative flex-1 xl:w-[450px] group">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-orange-500 transition-colors">🔍</span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Industrial Nodes (e.g. AI, Pilot, Music, Startup)..." 
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-[30px] py-5 pl-16 pr-8 text-[11px] font-bold text-white placeholder:text-slate-800 focus:border-orange-500 outline-none transition-all shadow-inner" 
              />
            </div>
            <button type="submit" className="px-10 py-5 bg-orange-600 text-white rounded-[30px] font-black uppercase text-[10px] tracking-widest hover:bg-white hover:text-black transition-all shadow-2xl">Execute_Query</button>
          </form>
        </header>

        {/* CONTENT DYNAMICS */}
        <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
          
          {activeTab === 'Global Overview' && (
            <div className="space-y-16">
              
              {/* SEARCH RESULT NODE DEEP-DIVE */}
              {activeResult ? (
                <section className="bg-[#050505] border border-orange-500/30 p-12 lg:p-20 rounded-[80px] shadow-3xl space-y-16 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/5 blur-[150px] rounded-full"></div>
                  
                  <div className="flex flex-col lg:flex-row items-start gap-16 relative z-10">
                    <div className="w-52 h-52 bg-orange-600 rounded-[50px] flex flex-shrink-0 items-center justify-center text-8xl shadow-[0_0_80px_rgba(234,88,12,0.3)] group-hover:scale-105 transition-transform duration-700">
                      {activeResult.type === 'leaf' ? '🌱' : '🌳'}
                    </div>
                    <div className="flex-1 space-y-8">
                      <div className="flex justify-between items-start">
                        <div className="space-y-2">
                           <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.5em]">ACTIVE_SCAN: {activeResult.id.toUpperCase()}</span>
                           <h2 className="text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white leading-none">{activeResult.label}</h2>
                        </div>
                        <button onClick={() => setActiveResult(null)} className="p-4 bg-white/5 border border-white/10 rounded-full hover:bg-orange-600 transition-colors">✕</button>
                      </div>
                      <p className="text-2xl text-slate-400 font-light leading-relaxed max-w-4xl italic">
                        "{activeResult.details?.overview || activeResult.description || "Synthesizing real-time industrial flow data for this specific professional node. High growth potential detected based on decentralized labor markets."}"
                      </p>
                    </div>
                  </div>

                  {activeResult.details && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16 relative z-10 border-t border-white/5 pt-16">
                      <div className="space-y-10">
                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em]">REQUIRED_DNA_STACK</h4>
                        <div className="flex flex-wrap gap-3">
                          {activeResult.details.skills.map(s => (
                            <span key={s} className="px-5 py-3 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black text-orange-400 uppercase tracking-widest hover:border-orange-500 transition-colors">{s}</span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-10">
                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em]">EVOLUTION_SEQUENCE</h4>
                        <div className="space-y-6">
                          {activeResult.details.roadmap.map((step, i) => (
                            <div key={i} className="flex gap-6 items-center group/step">
                              <span className="text-orange-500 font-black text-xs">0{i+1}</span>
                              <span className="text-sm font-bold uppercase tracking-tight text-slate-300 group-hover/step:text-white transition-colors">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-10">
                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em]">INDUSTRIAL_METRICS</h4>
                        <div className="space-y-8">
                          <MetricBar label="Market Velocity" value={activeResult.details.growthPotential} />
                          <MetricBar label="Earning Cap" value={activeResult.details.salary} />
                          <MetricBar label="System Stability" value={activeResult.details.stability} color="bg-yellow-500" />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-10 flex flex-wrap gap-6 relative z-10">
                    <button className="px-12 py-6 bg-orange-600 text-white rounded-full font-black uppercase text-xs tracking-widest shadow-2xl hover:bg-white hover:text-black transition-all">Launch_Deep_Test</button>
                    <button className="px-12 py-6 bg-white/5 border border-white/10 text-white rounded-full font-black uppercase text-xs tracking-widest hover:bg-slate-900 transition-all">Download_Dossier_PDF</button>
                  </div>
                </section>
              ) : (
                <>
                  {/* DEFAULT GLOBAL DASHBOARD STATE */}
                  <section className="grid lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-5 p-12 bg-white/[0.01] border border-white/5 rounded-[70px] space-y-12 shadow-3xl">
                      <div className="space-y-4">
                        <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-[0.6em]">SECTOR_MONITOR</h4>
                        <p className="text-4xl font-black text-white uppercase tracking-tighter leading-tight">
                          Syncing Focus: <br />
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-500">{sectorMetrics[selectedSector as keyof typeof sectorMetrics]?.goal}</span>
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                         {Object.keys(sectorMetrics).map(sector => (
                           <button 
                             key={sector} 
                             onClick={() => setSelectedSector(sector)} 
                             className={`p-6 rounded-[30px] border text-[10px] font-black uppercase tracking-widest transition-all ${
                               selectedSector === sector 
                               ? 'bg-orange-600 border-orange-600 text-white shadow-2xl scale-105' 
                               : 'bg-black border-white/10 text-slate-500 hover:text-white hover:border-white/30'
                             }`}
                           >
                             {sector}
                           </button>
                         ))}
                      </div>
                    </div>

                    <div className="lg:col-span-7 p-12 bg-white/[0.01] border border-white/5 rounded-[70px] flex flex-col justify-between shadow-3xl relative overflow-hidden group">
                      <div className="absolute top-10 right-10 text-right space-y-1">
                         <span className="text-6xl font-black text-white tracking-tighter drop-shadow-lg">{sectorMetrics[selectedSector as keyof typeof sectorMetrics]?.velocity}</span>
                         <p className="text-[9px] font-black text-orange-500 uppercase tracking-widest">Growth_Velocity</p>
                      </div>
                      
                      <div className="space-y-4">
                         <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Market_Trajectory_Index</h4>
                         <p className="text-sm text-slate-400 font-medium max-w-sm">Aggregated demand signals across 12,000+ specialized career nodes in the {selectedSector} sequence.</p>
                      </div>

                      <div className="h-64 w-full relative">
                         <svg viewBox="0 0 400 150" className="w-full h-full overflow-visible">
                            <defs>
                               <linearGradient id="glowGrad" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#ea580c" stopOpacity="0.4" />
                                  <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
                               </linearGradient>
                            </defs>
                            <path d={sectorMetrics[selectedSector as keyof typeof sectorMetrics]?.trend} stroke="#ea580c" strokeWidth="6" fill="none" className="active-path transition-all duration-1000" />
                            <path d={sectorMetrics[selectedSector as keyof typeof sectorMetrics]?.trend + " L400,150 L0,150 Z"} fill="url(#glowGrad)" className="transition-all duration-1000" />
                         </svg>
                      </div>

                      <div className="flex gap-12 pt-6">
                         {[
                           { label: 'Demand_Lvl', val: sectorMetrics[selectedSector as keyof typeof sectorMetrics]?.demand, color: 'text-white' },
                           { label: 'AI_Disruption', val: 'Low', color: 'text-green-500' },
                           { label: 'Sync_Integrity', val: '100%', color: 'text-orange-500' }
                         ].map(stat => (
                           <div key={stat.label} className="space-y-1">
                              <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{stat.label}</span>
                              <p className={`text-xl font-black uppercase ${stat.color}`}>{stat.val}</p>
                           </div>
                         ))}
                      </div>
                    </div>
                  </section>

                  <section className="grid lg:grid-cols-3 gap-10">
                    {[
                      { label: 'Hiring Flux', val: 'Exponential', icon: '🔥', detail: 'Surge in frontier engineering' },
                      { label: 'Stability Index', val: '92.4%', icon: '🛡️', detail: 'High retention across mid-levels' },
                      { label: 'Global Liquidity', val: 'Rising', icon: '💧', detail: 'Increased venture deployment' },
                    ].map((card, i) => (
                      <div key={i} className="p-12 bg-white/[0.01] border border-white/5 rounded-[60px] space-y-6 hover:border-orange-500/20 transition-all shadow-3xl relative overflow-hidden group">
                        <div className="absolute -right-4 -bottom-4 text-9xl opacity-5 group-hover:opacity-10 transition-opacity">{card.icon}</div>
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{card.label}</span>
                        <div className="space-y-2">
                           <h4 className="text-5xl font-black text-white uppercase tracking-tighter group-hover:text-orange-500 transition-colors">{card.val}</h4>
                           <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{card.detail}</p>
                        </div>
                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-8">
                           <div className="h-full bg-orange-600 w-3/4 shadow-[0_0_15px_rgba(234,88,12,0.6)]"></div>
                        </div>
                      </div>
                    ))}
                  </section>
                </>
              )}
            </div>
          )}

          {activeTab === 'Industrial Pulse' && (
            <div className="space-y-12">
               <div className="p-12 bg-[#050505] border border-white/5 rounded-[70px] shadow-3xl">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-12">
                    <div className="space-y-3">
                       <h3 className="text-5xl font-black uppercase tracking-tighter text-white leading-none">Industrial Stream.</h3>
                       <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.4em]">Real-time shift monitor // 28 sectors synchronized</p>
                    </div>
                    <button onClick={() => notify("CSV Payload Exporting...")} className="px-10 py-5 bg-orange-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all rounded-full shadow-2xl">Download_Pulse_Log</button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                       <thead>
                          <tr className="bg-white/[0.02]">
                             <th className="px-10 py-8 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5">Ref_ID</th>
                             <th className="px-10 py-8 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5">Sector</th>
                             <th className="px-10 py-8 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5">Shift_Type</th>
                             <th className="px-10 py-8 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5">Impact</th>
                             <th className="px-10 py-8 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5">Status</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-white/5">
                          {globalShiftLog.map((log) => (
                            <tr key={log.id} className="group hover:bg-white/[0.03] transition-all">
                               <td className="px-10 py-10 text-xs font-black text-slate-700 tracking-tighter group-hover:text-orange-500 transition-colors">#{log.id}</td>
                               <td className="px-10 py-10">
                                  <span className="px-6 py-2 bg-black border border-white/10 rounded-2xl text-[9px] font-black text-white uppercase tracking-widest">{log.sector}</span>
                               </td>
                               <td className="px-10 py-10 text-sm font-black text-white uppercase tracking-tight italic">{log.shift}</td>
                               <td className="px-10 py-10 font-black text-[10px] text-orange-500 uppercase">{log.impact}</td>
                               <td className="px-10 py-10">
                                  <div className="flex items-center gap-3">
                                     <div className={`w-2.5 h-2.5 rounded-full ${log.status === 'Rising' ? 'bg-orange-500 shadow-[0_0_10px_rgba(234,88,12,0.8)]' : log.status === 'Peaking' ? 'bg-red-600' : 'bg-green-500'} `}></div>
                                     <span className="text-[10px] font-black uppercase text-slate-400 group-hover:text-white transition-colors">{log.status}</span>
                                  </div>
                               </td>
                            </tr>
                          ))}
                       </tbody>
                    </table>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'System Analytics' && (
            <div className="space-y-16">
               <div className="p-16 bg-[#050505] border border-white/5 rounded-[80px] shadow-3xl">
                  <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-12 mb-16">
                     <div className="space-y-4">
                        <h3 className="text-5xl font-black uppercase tracking-tighter text-white">Market Trajectory.</h3>
                        <p className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.5em]">DEEP_PREDICTIVE_SYST_V4</p>
                     </div>
                     <div className="flex flex-wrap gap-12">
                        <div className="text-center space-y-1">
                           <span className="block text-5xl font-black text-orange-500">PEAKING</span>
                           <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Current_Phase</span>
                        </div>
                        <div className="text-center space-y-1">
                           <span className="block text-5xl font-black text-white">96.8%</span>
                           <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Sync_Integrity</span>
                        </div>
                     </div>
                  </div>

                  <div className="h-[450px] w-full bg-black border border-white/5 rounded-[50px] relative p-12 overflow-hidden group">
                     <div className="absolute inset-0 blueprint-bg opacity-10"></div>
                     <svg viewBox="0 0 800 200" className="w-full h-full overflow-visible relative z-10">
                        <path d="M0,180 Q100,20 200,60 T400,10 T600,40 T800,5" stroke="#ea580c" strokeWidth="6" fill="none" className="active-path transition-all duration-1000" />
                        <path d="M0,190 Q200,180 400,100 T800,20" stroke="#eab308" strokeWidth="2" strokeDasharray="5,5" fill="none" opacity="0.3" />
                        {[...Array(10)].map((_, i) => (
                           <line key={i} x1={i * 80} y1="0" x2={i * 80} y2="200" stroke="rgba(255,255,255,0.05)" />
                        ))}
                     </svg>
                  </div>
               </div>

               <div className="grid lg:grid-cols-4 gap-8">
                  {[
                    { label: 'Obsolescence Risk', val: '6%', color: 'text-green-500' },
                    { label: 'Innovation Velocity', val: 'Extreme', color: 'text-orange-500' },
                    { label: 'Global Liquidity', val: '9.4/10', color: 'text-yellow-500' },
                    { label: 'Labor Saturation', val: '12%', color: 'text-white' },
                  ].map((stat, i) => (
                    <div key={i} className="p-12 bg-white/[0.01] border border-white/5 rounded-[50px] text-center space-y-4 hover:border-white/20 transition-all shadow-xl">
                       <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">{stat.label}</span>
                       <p className={`text-4xl font-black uppercase tracking-tighter ${stat.color}`}>{stat.val}</p>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'Strategic Roadmap' && (
            <div className="p-16 bg-[#050505] border border-white/5 rounded-[80px] space-y-16 shadow-3xl">
               <div className="space-y-4">
                  <h3 className="text-5xl font-black uppercase tracking-tighter text-white leading-none">Strategic Evolution.</h3>
                  <p className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.5em]">PHASE_V4_INTEGRATION_MAP</p>
               </div>
               
               <div className="grid gap-10">
                {[
                  { task: 'Cross-Domain Logic Synchronization', time: 'Ongoing', type: 'CORE_ENGINE', icon: '🧩', progress: '72%' },
                  { task: 'Industry-Node DNA Mapping Protocol', time: 'Sync Complete', type: 'DATA_RESEARCH', icon: '🧬', progress: '100%' },
                  { task: 'Predictive Growth Simulation Launch', time: 'Initializing', type: 'AI_LAB_ALPHA', icon: '🚀', progress: '24%' }
                ].map((target, i) => (
                  <div key={i} className="p-12 bg-black/40 border border-white/5 rounded-[40px] flex flex-col md:flex-row justify-between items-center gap-10 group hover:border-orange-500/40 transition-all shadow-2xl">
                    <div className="flex items-center gap-10">
                      <div className="w-20 h-20 bg-slate-900 rounded-[30px] flex items-center justify-center text-4xl grayscale group-hover:grayscale-0 group-hover:rotate-6 transition-all">
                        {target.icon}
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-2xl font-black text-white uppercase tracking-tight">{target.task}</h4>
                        <div className="flex gap-4 items-center">
                           <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">{target.type}</span>
                           <div className="w-1 h-1 rounded-full bg-slate-700"></div>
                           <span className="text-[10px] font-black text-slate-500 uppercase">{target.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-8 w-full md:w-auto">
                       <div className="flex-1 md:w-64 h-2 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.6)]" style={{ width: target.progress }}></div>
                       </div>
                       <span className="text-2xl font-black text-white">{target.progress}</span>
                    </div>
                  </div>
                ))}
               </div>
            </div>
          )}

          {activeTab === 'DNA Repository' && (
            <div className="grid lg:grid-cols-12 gap-12">
               <div className="lg:col-span-8 p-16 bg-[#050505] border border-white/5 rounded-[80px] space-y-12 shadow-3xl">
                  <div className="space-y-4">
                    <h3 className="text-5xl font-black uppercase tracking-tighter text-white leading-none">Global Archetypes.</h3>
                    <p className="text-sm text-slate-500 font-light leading-relaxed italic uppercase tracking-tight">"A study of 1M+ professional signals reveals 12 distinct DNA clusters driving modern innovation."</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    {[
                      { label: 'The System Architect', match: '94%', detail: 'Logical structure dominance' },
                      { label: 'The Creative Flux', match: '88%', detail: 'Visual-spatial fluency' },
                      { label: 'The Analytic Core', match: '76%', detail: 'Deep data deduction' },
                      { label: 'The Strategy Node', match: '81%', detail: 'Cross-industry synergy' },
                    ].map(node => (
                      <div key={node.label} className="p-10 bg-white/[0.02] border border-white/5 rounded-[40px] flex justify-between items-center group hover:border-orange-500/40 transition-all cursor-pointer">
                         <div className="space-y-1">
                            <span className="text-base font-black uppercase text-slate-200 group-hover:text-orange-500 transition-colors">{node.label}</span>
                            <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{node.detail}</p>
                         </div>
                         <span className="text-orange-500 text-2xl font-black">{node.match}</span>
                      </div>
                    ))}
                  </div>
               </div>

               <div className="lg:col-span-4 p-12 bg-orange-600/5 border border-orange-500/20 rounded-[80px] flex flex-col justify-center text-center space-y-10 shadow-3xl">
                  <div className="w-32 h-32 bg-orange-600/10 border border-orange-500/20 rounded-full mx-auto flex items-center justify-center text-7xl shadow-2xl">🧬</div>
                  <div className="space-y-4">
                    <h4 className="text-3xl font-black text-white uppercase tracking-tighter">Sync DNA</h4>
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest leading-relaxed">Temporary session sync allows deep mapping without account storage.</p>
                  </div>
                  <button onClick={() => notify("Sync Initiated...")} className="px-10 py-6 bg-orange-600 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl hover:bg-white hover:text-black transition-all">Generate_Session_Token</button>
               </div>
            </div>
          )}
        </div>

        {/* 6. ETHICS & GLOBAL TRUST FOOTER (REFINED) */}
        <footer className="pt-32 pb-16 flex flex-col items-center gap-10 text-center max-w-3xl mx-auto">
          <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[45px] flex items-center justify-center text-5xl grayscale opacity-20 shadow-3xl animate-pulse">🛡️</div>
          <p className="text-xs font-black text-slate-600 uppercase tracking-[0.5em] leading-relaxed">
             The CareerSoulmate Global Dashboard reflects multi-industry behavioral patterns and automated industrial shifts. Accuracy is relative to real-time labor market synchronization protocols.
          </p>
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
          <p className="text-[10px] font-bold text-slate-800 uppercase tracking-[0.3em] italic">Intelligence Refresh: 2024-10-29_Z // GATEWAY_AUTHORIZED_STATUS: STABLE</p>
        </footer>
      </main>

      <style>{`
        .shadow-3xl { box-shadow: 0 40px 150px -30px rgba(0,0,0,0.9); }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes flowLine {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
        .active-path {
          stroke-dasharray: 12, 6;
          animation: flowLine 4s linear infinite;
        }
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

const MetricBar = ({ label, value, color = "bg-orange-600" }: { label: string, value: string, color?: string }) => {
  const getWidth = (val: string) => {
    if (val.includes('%')) return val;
    if (val.toLowerCase() === 'high' || val.toLowerCase() === 'exponential') return '94%';
    if (val.toLowerCase() === 'stable') return '75%';
    if (val.includes('LPA')) return '80%';
    return '50%';
  };

  return (
    <div className="space-y-4 group/bar">
      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover/bar:text-white transition-colors">
        <span>{label}</span>
        <span className="text-white">{value}</span>
      </div>
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full ${color} shadow-[0_0_10px_rgba(234,88,12,0.4)] transition-all duration-1000`} style={{ width: getWidth(value) }}></div>
      </div>
    </div>
  );
};

export default CareerDashboard;
