import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Compass, Map as MapIcon, Plus, Calendar, Star, Users, ArrowRight, Zap, Cloud, DollarSign, Heart, Sparkles, X } from 'lucide-react';

interface DashboardProps {
  missions: any[];
  onStartPlanning: (destination?: string, mode?: string) => void;
  onSelectTrip: (id: string) => void;
  userName?: string;
}

export default function Dashboard({ missions, onStartPlanning, onSelectTrip, userName = "Voyager" }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<any>(null);

  const featuredDestinations = [
    { 
      id: 1, 
      name: 'Paris', 
      desc: 'The City of Light', 
      img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=400', 
      mood: 'Romantic', 
      budget: 'Luxury',
      crowd: 'High',
      bestSeason: 'Spring (April-June)',
      intel: 'Peak crowds at Eiffel Tower between 11 AM - 3 PM. Recommended: Evening cruise.'
    },
    { 
      id: 2, 
      name: 'Bali', 
      desc: 'Tropical Paradise', 
      img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=400', 
      mood: 'Relaxing', 
      budget: 'Moderate',
      crowd: 'Moderate',
      bestSeason: 'Dry Season (April-Oct)',
      intel: 'East Bali remains 40% less crowded than Ubud/Seminyak.'
    },
    { 
      id: 3, 
      name: 'Tokyo', 
      desc: 'City of the Future', 
      img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=400', 
      mood: 'Tech', 
      budget: 'Moderate',
      crowd: 'Extreme',
      bestSeason: 'Cherry Blossom (March-April)',
      intel: 'Train congestion is highest 8-9 AM. Shibuya Crossing is best viewed from rooftop cafes.'
    }
  ];

  const recentTrips = missions.slice(0, 2);

  return (
    <div className="space-y-12 pb-20">
      {/* Destination Modal */}
      <AnimatePresence>
        {selectedDestination && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 sm:p-12">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDestination(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-4xl bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-200"
            >
              <div className="flex flex-col md:flex-row h-full">
                <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                  <img src={selectedDestination.img} className="w-full h-full object-cover" alt={selectedDestination.name} />
                  <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200">
                    <span className="text-[10px] font-black uppercase tracking-widest">{selectedDestination.mood}</span>
                  </div>
                </div>
                <div className="flex-1 p-10 md:p-14 space-y-8 flex flex-col">
                  <div className="space-y-2">
                    <h2 className="text-5xl font-display font-black uppercase tracking-tighter leading-none">{selectedDestination.name}</h2>
                    <p className="text-slate-400 font-display font-bold italic">{selectedDestination.desc}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <p className="text-[8px] font-black uppercase text-slate-400">Crowding Index</p>
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-primary" />
                        <span className="font-display font-black uppercase text-lg">{selectedDestination.crowd}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[8px] font-black uppercase text-slate-400">Optimal Season</p>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-sky-400" />
                        <span className="font-display font-black uppercase text-lg">Active Now</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 italic font-display font-medium text-slate-600 leading-snug">
                    "{selectedDestination.intel}"
                  </div>

                  <div className="pt-4 flex gap-4 mt-auto">
                    <button 
                      onClick={() => {
                        onStartPlanning(selectedDestination.name);
                        setSelectedDestination(null);
                      }}
                      className="flex-1 py-5 bg-slate-900 text-white rounded-2xl font-display font-black uppercase text-sm tracking-widest hover:bg-primary transition-all shadow-xl"
                    >
                      Start AI Mission
                    </button>
                    <button 
                      onClick={() => setSelectedDestination(null)}
                      className="w-16 h-16 border border-slate-200 rounded-2xl flex items-center justify-center hover:bg-slate-50 transition-colors"
                    >
                      <X size={24} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 1. Top Section - Welcome & Smart Input */}
      <section className="space-y-8">
        <div>
          <h1 className="text-5xl font-display font-black uppercase tracking-tighter text-slate-900 leading-none mb-2">
            Welcome back, <span className="text-primary italic">{userName}</span>
          </h1>
          <p className="text-slate-500 font-display font-bold text-lg">Ready for your next adventure?</p>
        </div>

        {/* Smart Input Container */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition-opacity" />
          <div className="relative bg-white border border-slate-200 p-2 rounded-[2.5rem] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.1)] flex items-center gap-4">
             <div className="w-14 h-14 bg-slate-900 rounded-full flex items-center justify-center text-white shrink-0">
                <Search size={28} />
             </div>
             <input 
                type="text" 
                placeholder="Where do you want to go? 'Plan a 4-day trip to Manali...'" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onStartPlanning(searchQuery)}
                className="flex-1 bg-transparent border-none outline-none font-display font-black text-xl placeholder:text-slate-300"
             />
             <button 
               onClick={() => onStartPlanning(searchQuery)}
               className="h-14 px-8 bg-primary rounded-[2rem] border border-slate-200 font-display font-black text-sm uppercase tracking-widest hover:brightness-110 transition-all text-white"
             >
                Start AI
             </button>
          </div>
        </div>
      </section>

      {/* 2. Quick Filters / Modes */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Budget-Wise', mode: 'budget', icon: <DollarSign />, color: 'bg-accent/40' },
          { label: 'Map Explorer', mode: 'map', icon: <MapIcon />, color: 'bg-blue/40' },
          { label: 'Group Plan', mode: 'group', icon: <Users />, color: 'bg-secondary/40' },
          { label: 'Quick Start', mode: 'quick', icon: <Zap />, color: 'bg-primary/10' }
        ].map((mode, i) => (
          <button 
            key={i} 
            onClick={() => onStartPlanning('', mode.mode)}
            className={`${mode.color} border border-slate-100 p-6 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col items-center gap-3 group`}
          >
             <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 flex items-center justify-center group-hover:rotate-6 transition-transform">
                {React.cloneElement(mode.icon as React.ReactElement<any>, { size: 24 })}
             </div>
             <span className="font-display font-black text-[10px] uppercase tracking-widest">{mode.label}</span>
          </button>
        ))}
      </section>

      {/* 3. Action Buttons & Discover */}
      <div className="grid lg:grid-cols-3 gap-12 mt-12">
        <div className="lg:col-span-2 space-y-8">
           <div className="flex justify-between items-end border-b-2 border-slate-200 pb-4">
              <h2 className="text-3xl font-display font-black uppercase tracking-tighter">Discover Destinations</h2>
              <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">See all →</button>
           </div>
           
           <div className="grid md:grid-cols-3 gap-6">
              {featuredDestinations.map((dest) => (
                <div key={dest.id} className="group cursor-pointer" onClick={() => setSelectedDestination(dest)}>
                   <div className="relative h-60 rounded-3xl overflow-hidden border border-slate-200 shadow-sm mb-4">
                      <img src={dest.img} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute top-4 right-4 w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-900 opacity-0 group-hover:opacity-100 transition-opacity">
                         <Heart size={18} />
                      </div>
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 border border-slate-200 rounded-lg">
                         <span className="text-[8px] font-black uppercase tracking-widest">{dest.mood}</span>
                      </div>
                   </div>
                   <h4 className="text-xl font-display font-black uppercase tracking-tighter mb-1">{dest.name}</h4>
                   <p className="text-xs font-bold text-slate-400 uppercase italic">{dest.desc}</p>
                </div>
              ))}
           </div>

           {/* Mood Swiper / Recommendation Engine */}
           <div className="space-y-6">
              <h3 className="text-2xl font-display font-black uppercase tracking-tighter">Mission Moods</h3>
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                 {[
                    { mood: 'Cyberpunk', city: 'Tokyo', color: 'bg-rose-500' },
                    { mood: 'Zen', city: 'Kyoto', color: 'bg-emerald-500' },
                    { mood: 'Nomad', city: 'Bali', color: 'bg-amber-500' },
                    { mood: 'Viking', city: 'Oslo', color: 'bg-sky-500' }
                 ].map((m, i) => (
                    <motion.div 
                       key={i} 
                       whileHover={{ y: -5 }}
                       className="shrink-0 w-44 h-56 rounded-3xl bg-slate-900 border border-white/10 p-6 flex flex-col justify-between group cursor-pointer shadow-xl"
                    >
                       <div className={`w-8 h-8 rounded-full ${m.color} shadow-lg shadow-white/5`} />
                       <div>
                          <p className="text-[8px] font-black uppercase text-slate-500">{m.mood} Vector</p>
                          <p className="text-xl font-display font-black uppercase text-white leading-tight">{m.city}</p>
                       </div>
                    </motion.div>
                 ))}
                 <div className="shrink-0 w-44 h-56 rounded-3xl border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-300 hover:text-primary hover:border-primary transition-all cursor-pointer">
                    <p className="text-[10px] font-black uppercase tracking-widest">+ EXPLORE MOODS</p>
                 </div>
              </div>
           </div>

           {/* AI Insight Card */}
           <div className="bg-slate-900 rounded-[2.5rem] p-10 relative overflow-hidden text-white shadow-2xl">
              <div className="relative z-10 space-y-6">
                 <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary text-slate-900 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
                    <Sparkles size={12} /> AI Recommendation
                 </div>
                 <h3 className="text-4xl font-display font-black uppercase tracking-tighter leading-tight max-w-md">Why not visit <span className="text-primary italic">Hampi</span> this month?</h3>
                 <p className="font-display font-bold text-slate-400 max-w-sm">The climate is currently optimal, and crowd levels are 30% lower than usual seasonally.</p>
                 <button onClick={() => onStartPlanning()} className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-primary hover:translate-x-2 transition-transform">Get Hampi Plan <ArrowRight size={18} /></button>
              </div>
              <Compass className="absolute top-1/2 -right-12 -translate-y-1/2 text-white/5" size={320} />
           </div>
        </div>

        {/* 4. Right Column: Saved Trips Preview & Status */}
        <div className="space-y-10">
           <div>
              <div className="flex items-center gap-3 border-b-2 border-slate-200 pb-3 mb-6">
                 <Calendar className="text-primary" size={24} />
                 <h2 className="text-2xl font-display font-black uppercase tracking-tighter">Your Trips</h2>
              </div>
              
              <div className="space-y-6">
                 {recentTrips.length > 0 ? (
                    recentTrips.map((trip) => (
                      <div 
                        key={trip.id} 
                        onClick={() => onSelectTrip(trip.id)}
                        className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm hover:shadow-md hover:border-primary/30 cursor-pointer transition-all active:scale-[0.98]"
                      >
                         <div className="flex justify-between items-start mb-6">
                            <span className="px-3 py-1 bg-secondary border border-slate-200 rounded-lg text-[8px] font-black uppercase tracking-widest">Active</span>
                            <span className="text-[10px] font-black uppercase tracking-widest opacity-30 italic">{trip.days?.length || 0} Days</span>
                         </div>
                         <h3 className="text-2xl font-display font-black uppercase tracking-tighter leading-none mb-2">{trip.destination}</h3>
                         <div className="flex items-center gap-4 text-slate-400">
                            <div className="flex items-center gap-1">
                               <MapIcon size={12} />
                               <span className="text-[8px] font-black uppercase tracking-widest">Full Access</span>
                            </div>
                         </div>
                      </div>
                    ))
                 ) : (
                    <div className="p-8 border-2 border-dashed border-slate-200 rounded-3xl text-center flex flex-col items-center gap-4 opacity-50">
                       <Plus size={40} className="text-slate-300" />
                       <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">No active trips found.</p>
                       <button onClick={() => onStartPlanning()} className="text-xs font-black uppercase tracking-widest underline underline-offset-4">Create your first</button>
                    </div>
                 )}
              </div>
           </div>

           <div className="sticky-note bg-blue/10 rotate-1 border border-slate-200 shadow-sm">
              <h4 className="font-display font-black text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Cloud className="text-sky-400" size={16} /> Traveler Status
              </h4>
              <div className="space-y-4">
                 <div>
                    <div className="flex justify-between mb-1">
                       <span className="text-[8px] font-black uppercase text-slate-500">Explorer Level</span>
                       <span className="text-[8px] font-black uppercase text-slate-900">v2.4 Ready</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden border border-slate-100">
                       <div className="h-full bg-slate-900 w-1/3" />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="text-center">
                       <p className="text-2xl font-display font-black uppercase">12</p>
                       <p className="text-[7px] font-black uppercase text-slate-400">Sectors Explored</p>
                    </div>
                    <div className="text-center">
                       <p className="text-2xl font-display font-black uppercase">5k</p>
                       <p className="text-[7px] font-black uppercase text-slate-400">Points Earned</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
