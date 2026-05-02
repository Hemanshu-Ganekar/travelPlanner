import React, { useMemo } from 'react';
import { User, Settings, Shield, Bell, HelpCircle, LogOut, ChevronRight, Camera, Star, Award } from 'lucide-react';

interface ProfileProps {
  missions: any[];
}

export default function Profile({ missions }: ProfileProps) {
  const stats = useMemo(() => {
    const finalized = missions.filter(m => {
      const total = m.days.reduce((acc: number, d: any) => acc + d.places.length, 0);
      return total > 0 && (m.completedPlaces?.length || 0) === total;
    }).length;

    const nodes = missions.reduce((acc, m) => acc + (m.completedPlaces?.length || 0), 0);
    
    const totalPossible = missions.reduce((acc, m) => {
       const total = m.days.reduce((pa: number, d: any) => pa + d.places.length, 0);
       return acc + total;
    }, 0);

    const rate = totalPossible > 0 ? Math.round((nodes / totalPossible) * 100) : 100;

    const sideMissionsCount = missions.reduce((acc, m) => acc + (m.completedSideMissions?.length || 0), 0);

    return { finalized, nodes, rate, sideMissionsCount };
  }, [missions]);

  return (
    <div className="max-w-3xl mx-auto pb-16">
      <header className="flex flex-col md:flex-row items-center gap-8 bg-white border border-slate-300 p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] mb-12 relative overflow-hidden">
        <div className="relative z-10">
          <div className="w-32 h-32 rounded-[32px] bg-secondary/40 border-[2px] border-slate-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] flex items-center justify-center text-slate-900 transform -rotate-3 overflow-hidden">
             <User size={64} strokeWidth={1.5} />
          </div>
          <button className="absolute -bottom-2 -right-2 p-3 bg-primary text-slate-900 border border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
             <Camera size={18} />
          </button>
        </div>
        
        <div className="relative z-10 flex-1 text-center md:text-left space-y-3">
           <div className="bg-slate-900 text-white px-3 py-1 inline-block font-display font-black text-[8px] uppercase tracking-[0.3em]">Master Voyager</div>
           <h2 className="text-4xl font-display font-black uppercase tracking-tighter leading-none mb-1">Charlie Anderson</h2>
           <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-1">
              <span className="px-2 py-0.5 bg-accent border border-slate-300 text-[8px] font-black uppercase shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,0.05)] flex items-center gap-1.5">
                 <Star size={10} /> 4.9 Rep
              </span>
              <span className="px-2 py-0.5 bg-blue border border-slate-300 text-[8px] font-black uppercase shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,0.05)] flex items-center gap-1.5">
                 <Award size={10} /> Elite Guide
              </span>
           </div>
        </div>

        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 rotate-45 translate-x-1/2 -translate-y-1/2" />
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="sticky-note bg-white -rotate-1">
           <h3 className="font-display font-black text-[10px] uppercase tracking-widest mb-6 border-b border-slate-200 pb-1.5">Voyager Settings</h3>
           <div className="space-y-3">
            {[
              { icon: User, label: 'DNA Matrix' },
              { icon: Bell, label: 'Telemetry Alerts' },
              { icon: Shield, label: 'Privacy Crypt' },
              { icon: Settings, label: 'Engine Config' },
            ].map((item, idx) => (
              <div key={idx} className="bg-paper p-3 border border-slate-300 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.05)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none">
                 <div className="flex items-center gap-3">
                    <item.icon size={16} className="text-slate-400" />
                    <span className="font-display font-black text-[10px] uppercase tracking-widest">{item.label}</span>
                 </div>
                 <ChevronRight size={14} />
              </div>
            ))}
           </div>
           
           <button className="mt-8 w-full py-4 bg-slate-900 text-white font-display font-black text-lg uppercase tracking-tighter border border-slate-900 hover:bg-primary hover:text-slate-900 transition-all shadow-[4px_4px_0px_0px_rgba(255,133,208,0.2)]">
              Terminate Session
           </button>
        </div>

        <div className="sticky-note bg-accent/40 rotate-1">
           <h3 className="font-display font-black text-[10px] uppercase tracking-widest mb-6 border-b border-slate-300/50 pb-1.5">Network Statistics</h3>
           <div className="grid grid-cols-2 gap-6">
              <div className="bg-white border border-slate-300 p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.05)]">
                 <p className="text-4xl font-display font-black leading-none mb-1">{stats.finalized}</p>
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Missions Finalized</p>
              </div>
              <div className="bg-white border border-slate-300 p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.05)]">
                 <p className="text-4xl font-display font-black leading-none mb-1">{stats.nodes}</p>
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Nodes Navigated</p>
              </div>
              <div className="bg-white border border-slate-300 p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.05)]">
                 <p className="text-4xl font-display font-black leading-none mb-1">{stats.sideMissionsCount}</p>
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Side Mission Accrued</p>
              </div>
              <div className="bg-white border border-slate-300 p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.05)] col-span-2">
                 <p className="text-4xl font-display font-black leading-none mb-1">{stats.rate}%</p>
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Mission Success Rate</p>
              </div>
           </div>
           
           <div className="mt-8 p-4 bg-paper/50 border border-slate-300 border-dashed">
              <p className="font-hand text-lg italic text-slate-700 leading-tight">"Your journey data helps optimize voyagers across {missions.length} active vectors."</p>
           </div>
        </div>
      </div>
    </div>
  );
}
