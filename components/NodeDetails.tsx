
import React, { useState } from 'react';
import { CareerNode } from '../types';
import SkillValidation from './SkillValidation';

interface NodeDetailsProps {
  node: CareerNode;
  onClose: () => void;
}

const NodeDetails: React.FC<NodeDetailsProps> = ({ node, onClose }) => {
  const [showTest, setShowTest] = useState(false);
  const details = node.details;

  if (!details) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" onClick={onClose}></div>

      <div className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-none shadow-[0_0_100px_rgba(234,88,12,0.15)] transition-all duration-700 animate-in slide-in-from-bottom-20 bg-black text-white border-l-4 border-orange-600 border-r border-white/5">
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 hover:bg-orange-600 hover:border-orange-600 transition-all z-20 font-bold group"
        >
          <span className="group-hover:rotate-90 transition-transform">✕</span>
        </button>

        <div className="p-8 md:p-16 relative">
          {/* Background watermark decorations */}
          <div className="absolute top-10 right-10 text-[120px] font-black text-white/[0.01] pointer-events-none select-none uppercase tracking-tighter leading-none">
            {node.type}
          </div>
          <div className="absolute top-1/2 left-0 w-[1px] h-32 bg-orange-600/30 -translate-y-1/2" />

          {/* Header Section */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-10 mb-16 relative z-10">
            {node.image && (
              <div className="relative flex-shrink-0">
                <div className="w-60 h-40 overflow-hidden shadow-2xl" style={{ clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)' }}>
                  <img src={node.image} className="w-full h-full object-cover saturate-150 brightness-75 hover:brightness-100 transition-all duration-700" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-orange-600" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-orange-600" />
              </div>
            )}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-[1px] bg-orange-600" />
                <span className="text-[9px] font-black tracking-[0.5em] text-orange-500 uppercase">ACCESSING_CAREER_DNA_NODE</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase leading-none break-words">
                {node.label}
              </h2>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="px-4 py-1.5 bg-white/5 border border-white/10 text-slate-400 text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${details.remoteFriendly ? 'bg-green-500' : 'bg-orange-500'}`} />
                  {details.remoteFriendly ? 'SYNERGY_SYNC: ACTIVE' : 'SYNERGY_SYNC: LOCAL'}
                </div>
                <div className="px-4 py-1.5 bg-orange-600 text-white text-[9px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(234,88,12,0.3)]">
                  STABILITY_INDEX: {details.stability}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-12 gap-16 relative z-10">
            <div className="lg:col-span-8 space-y-16">
              {/* Overview Section */}
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-[2px] bg-orange-600" />
                  <h3 className="text-xs font-black uppercase tracking-[0.4em] text-orange-500">OBJECTIVE_ANALYSIS</h3>
                </div>
                <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light max-w-4xl">
                  {details.overview}
                </p>
              </section>

              {/* Skills & Resources Grid */}
              <div className="grid sm:grid-cols-2 gap-12 border-t border-white/5 pt-12">
                <section>
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-8 flex items-center gap-2">
                    CORE_APTITUDES <span className="text-orange-900">/</span> {details.skills.length} POINTS
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {details.skills.map(s => (
                      <span key={s} className="px-4 py-2 bg-white/5 border border-white/10 text-[10px] font-bold text-orange-400 uppercase tracking-tight hover:border-orange-500/50 hover:bg-orange-500/5 transition-all">
                        {s}
                      </span>
                    ))}
                  </div>
                </section>
                <section>
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-8 flex items-center gap-2">
                    KNOWLEDGE_HUBS <span className="text-orange-900">/</span> RESOURCES
                  </h3>
                  <ul className="space-y-4">
                    {details.resources.map(r => (
                      <li key={r} className="text-[10px] text-white font-black flex items-center gap-3 group cursor-pointer uppercase tracking-widest hover:text-orange-500 transition-colors">
                        <span className="w-1.5 h-1.5 bg-orange-600 rounded-none transition-transform group-hover:rotate-45" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Timeline Section */}
              <section className="border-t border-white/5 pt-12">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-10 h-[2px] bg-orange-600" />
                  <h3 className="text-xs font-black uppercase tracking-[0.4em] text-orange-500">TIMELINE_SEQUENCE</h3>
                </div>
                <div className="space-y-0 relative border-l border-white/10 ml-4">
                  {details.roadmap.map((step, i) => (
                    <div key={i} className="flex gap-8 items-start group pb-14 last:pb-0 -ml-[17px]">
                      <div className="flex-shrink-0 w-8 h-8 bg-black border border-white/20 flex items-center justify-center font-black text-[12px] group-hover:bg-orange-600 group-hover:border-orange-600 transition-all z-10">
                        {i + 1}
                      </div>
                      <div className="pt-1">
                        <p className="text-sm md:text-base text-slate-200 font-black uppercase tracking-widest group-hover:text-orange-500 transition-colors">
                          {step}
                        </p>
                        <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-tight opacity-0 group-hover:opacity-100 transition-opacity">
                          EST_PHASE_COMPLETION: OPTIMAL
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar Analytics Panel */}
            <div className="lg:col-span-4 space-y-12">
              <div className="p-8 md:p-10 bg-white/[0.02] border border-white/10 relative overflow-hidden group">
                {/* Decorative border line on the right */}
                <div className="absolute top-0 right-0 bottom-0 w-1 bg-orange-600 opacity-20 group-hover:opacity-100 transition-opacity" />
                
                <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 border-b border-white/5 pb-6 mb-10 flex justify-between items-center">
                  ANALYTICS_PANEL
                  <span className="text-[8px] animate-pulse">● LIVE_SCAN</span>
                </h4>
                
                <div className="space-y-12">
                  <StatItem label="GROWTH_VELOCITY" value={details.growthPotential} />
                  <StatItem label="SATISFACTION_INDEX" value={details.satisfaction} />
                  <StatItem label="EARNING_CAPACITY" value={details.salary} />
                </div>

                <div className="pt-10 mt-10 border-t border-white/5">
                  <div className="flex flex-col gap-2 mb-4">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">AI_DISRUPTION_RISK</span>
                    <span className="text-[11px] font-black text-orange-500 uppercase tracking-tight">
                      {details.aiImpact}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.8)] transition-all duration-1000 w-[25%]" />
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="relative">
                <div className="absolute -inset-1 bg-orange-600 opacity-20 blur-lg group-hover:opacity-40 transition-opacity" />
                <button
                  onClick={() => setShowTest(true)}
                  className="relative w-full py-8 bg-orange-600 text-white font-black text-sm tracking-[0.5em] uppercase hover:bg-white hover:text-black transition-all shadow-2xl active:translate-y-1"
                >
                  INITIALIZE_VALIDATION
                </button>
              </div>

              <div className="p-6 border border-white/5 bg-white/[0.01]">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] leading-relaxed">
                  NOTE: Soulmate AI performs validation protocols based on current market sequences and historical career DNA matching.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showTest && (
        <SkillValidation
          type={details.validationType}
          career={node.label}
          onClose={() => setShowTest(false)}
        />
      )}
    </div>
  );
};

const StatItem = ({ label, value }: { label: string, value: string }) => {
  // Logic to determine percentage for progress bar
  const getPercentage = (val: string) => {
    if (val.includes('%')) return val;
    if (val.toLowerCase() === 'high' || val.toLowerCase() === 'exponential') return '90%';
    if (val.toLowerCase() === 'moderate') return '60%';
    if (val.includes('LPA')) return '75%';
    return '50%';
  };

  return (
    <div className="group">
      <div className="flex flex-col gap-1.5 mb-3">
        <span className="text-slate-500 uppercase tracking-[0.2em] text-[9px] font-black transition-colors group-hover:text-orange-500">
          {label}
        </span>
        <span className="text-white font-black tracking-tighter text-sm uppercase">
          {value}
        </span>
      </div>
      <div className="w-full h-1 bg-white/5 overflow-hidden rounded-full">
        <div
          className="h-full bg-orange-600 transition-all duration-1000 ease-out group-hover:bg-white shadow-[0_0_8px_rgba(234,88,12,0.4)]"
          style={{ width: getPercentage(value) }}
        ></div>
      </div>
    </div>
  );
};

export default NodeDetails;
