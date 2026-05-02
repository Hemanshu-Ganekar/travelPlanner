import React from 'react';
import { Search, Heart, MapPin, Bell, Zap, Plus, Sparkles, Share2, Star, User, Compass, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeProps {
   onPlanClick: (destination?: string, mode?: string) => void;
   missions: any[];
   onSelectMission: (id: string) => void;
}

export default function Home({ onPlanClick, missions, onSelectMission }: HomeProps) {
   const colors = ['bg-secondary/40', 'bg-accent/40', 'bg-blue/40', 'bg-primary/40'];

   return (
      <div className="space-y-16">
         {/* Hero Section */}
         <section className="flex flex-col md:flex-row gap-12 items-center min-h-[60vh]">
            <div className="flex-1 space-y-8 text-center md:text-left">
               <div className="bg-secondary/40 px-6 py-2 border-[2px] border-slate-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] inline-block rotate-[-2deg]">
                  <p className="font-display font-black text-xs uppercase tracking-widest flex items-center gap-3">
                     <Compass size={18} /> Welcome Back, Voyager
                  </p>
               </div>
               <h1 className="text-7xl lg:text-8xl font-display font-black uppercase tracking-tighter leading-[0.8]">Plan. <br />Voyage. <br /><span className="text-primary italic">Repeat.</span></h1>
               <p className="font-display font-bold text-xl text-slate-700 max-w-lg leading-snug mx-auto md:mx-0 font-medium">Advanced Agile AI for modern travel. Sync your schedule, budget, and mood in one matrix.</p>
               <button
                  onClick={() => onPlanClick()}
                  className="px-12 py-6 bg-slate-900 text-white border-[2px] border-slate-900 font-display font-black text-2xl uppercase tracking-tighter hover:bg-primary hover:text-slate-900 transition-all shadow-[8px_8px_0px_0px_rgba(255,133,208,0.25)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
               >
                  Initialize Mission →
               </button>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-6 w-full">
               {[
                  { label: 'Weather Compliance', val: '99%', color: 'bg-accent/40' },
                  { label: 'Budget Precision', val: '±2%', color: 'bg-blue/40' },
                  { label: 'Hidden Gem Index', val: 'High', color: 'bg-secondary/40' },
                  { label: 'Network Active', val: 'Sync', color: 'bg-white text-slate-300' }
               ].map((stat, i) => (
                  <div key={i} className={`${stat.color} border-[2px] border-slate-300 p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all`}>
                     <p className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-50">{stat.label}</p>
                     <p className="text-4xl font-display font-black tracking-tighter">{stat.val}</p>
                  </div>
               ))}
            </div>
         </section>

         {/* Archives Section */}
         <section className="space-y-10">
            <div className="flex justify-between items-end border-b-2 border-slate-200 pb-6">
               <h2 className="text-4xl font-display font-black uppercase tracking-tighter leading-none">Your Saved Missions</h2>
               <span className="text-xs font-black uppercase tracking-widest text-slate-400">Archive Data v2.4</span>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
               {missions.map((trip, idx) => {
                  const totalPlaces = trip.days.reduce((acc: number, day: any) => acc + day.places.length, 0);
                  const progress = totalPlaces > 0 ? Math.round((trip.completedPlaces?.length || 0) / totalPlaces * 100) : 0;
                  const isComplete = progress === 100;

                  return (
                     <div
                        key={trip.id}
                        onClick={() => onSelectMission(trip.id)}
                        className={`sticky-note p-8 ${colors[idx % colors.length]} group cursor-pointer hover:rotate-0 transition-transform ${idx % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}
                     >
                        <div className="flex justify-between items-start mb-16">
                           <div className="flex gap-3">
                              <span className={`px-4 py-1.5 text-white text-[10px] font-black uppercase border shadow-[2px_2px_0px_0px_white] ${isComplete ? 'bg-green-500 border-green-600' : 'bg-slate-900 border-slate-700'}`}>
                                 {isComplete ? 'Mission Complete' : 'Active Node'}
                              </span>
                              <span className="px-4 py-1.5 bg-white border border-slate-300 text-[10px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,0.05)]">{progress}% Progress</span>
                           </div>
                           <div className="w-10 h-10 border border-slate-300 rounded-lg flex items-center justify-center text-slate-600 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.05)]">
                              <Calendar size={20} />
                           </div>
                        </div>destination
                        <h3 className="text-5xl font-display font-black uppercase tracking-tighter leading-[0.85] mb-4">{
                        trip.destination
                          }</h3>
                        <p className="text-xs font-black text-slate-900/40 uppercase tracking-widest flex items-center gap-3">
                           <MapPin size={16} /> {trip.summary}
                        </p>
                        <div className="mt-10 pt-8 border-t-[2px] border-dashed border-black/10 flex justify-between items-center group-hover:border-slate-400 transition-colors">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-white border border-slate-300 flex items-center justify-center text-slate-400 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.05)]">
                                 <User size={24} />
                              </div>
                              <span className="text-[10px] font-black uppercase tracking-widest opacity-40 italic">Sync complete</span>
                           </div>
                           <ArrowRight size={32} className="group-hover:translate-x-3 transition-transform" />
                        </div>
                     </div>
                  );
               })}

               {/* Empty State / Large Add */}
               <div
                  onClick={() => onPlanClick()}
                  className="sticky-note p-8 bg-white border-[2px] border-dashed border-slate-200 flex flex-col items-center justify-center py-16 group hover:border-primary hover:bg-paper transition-all cursor-pointer opacity-40 hover:opacity-100 shadow-none border-spacing-8"
               >
                  <div className="w-20 h-20 bg-slate-100 rounded-full border border-slate-300 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-slate-900 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] mb-6">
                     <Plus size={40} className="group-hover:rotate-90 transition-transform duration-500" />
                  </div>
                  <p className="font-display font-black text-xs uppercase tracking-[0.4em] text-slate-900 text-center">Initialize New Vector</p>
               </div>
            </div>
         </section>

         {/* Quick Tips Sticker Wall */}
         <section className="grid lg:grid-cols-3 gap-8">
            <div className="bg-primary/10 border-[2px] border-slate-300 p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] rotate-[-1deg]">
               <h4 className="font-display font-black text-[10px] uppercase tracking-widest mb-4 border-b border-slate-300/20 pb-2">Mood Syncing</h4>
               <p className="font-display font-bold text-lg text-slate-700 italic">"Changing your mood to 'Adventurous' automatically prioritizes hidden paths over tourist highways."</p>
            </div>
            <div className="bg-secondary/10 border-[2px] border-slate-300 p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] rotate-[1deg]">
               <h4 className="font-display font-black text-[10px] uppercase tracking-widest mb-4 border-b border-slate-300/20 pb-2">Crowd Logic</h4>
               <p className="font-display font-bold text-lg text-slate-700 italic">"Our crowd prediction API helps you avoid the 4 PM rush at major landmarks."</p>
            </div>
            <div className="bg-accent/20 border-[2px] border-slate-300 p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] rotate-[-0.5deg]">
               <h4 className="font-display font-black text-[10px] uppercase tracking-widest mb-4 border-b border-slate-300/20 pb-2">Budget Guard</h4>
               <p className="font-display font-bold text-lg text-slate-700 italic">"We monitor real-time pricing to keep your 'Moderate' trip within ±₹200 of estimate."</p>
            </div>
         </section>
      </div>
   );
}
