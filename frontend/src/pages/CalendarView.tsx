import React, { useState, useMemo } from 'react';
import TripCalendar from '../components/TripCalendar';
import { Calendar as CalendarIcon, MapPin, Clock, Filter, List, Utensils, Coffee, Landmark, Camera, Waves, Trees, Tent, Bus, Bike } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CalendarViewProps {
  missions: any[];
}

const getCategoryStyle = (category: string, size = 12) => {
  const cat = category?.toLowerCase() || '';
  if (cat.includes('food') || cat.includes('restaurant')) return { icon: <Utensils size={size} />, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-200', label: 'Dining' };
  if (cat.includes('cafe') || cat.includes('breakfast')) return { icon: <Coffee size={size} />, color: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-200', label: 'Breakfast' };
  if (cat.includes('attraction') || cat.includes('historic') || cat.includes('museum')) return { icon: <Landmark size={size} />, color: 'text-teal-500', bg: 'bg-teal-50', border: 'border-teal-200', label: 'Culture' };
  if (cat.includes('landmark') || cat.includes('sight')) return { icon: <Camera size={size} />, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200', label: 'Sightseeing' };
  if (cat.includes('beach') || cat.includes('water')) return { icon: <Waves size={size} />, color: 'text-cyan-500', bg: 'bg-cyan-50', border: 'border-cyan-200', label: 'Beach' };
  if (cat.includes('adventure') || cat.includes('nature')) return { icon: <Trees size={size} />, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-200', label: 'Nature' };
  if (cat.includes('camping')) return { icon: <Tent size={size} />, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200', label: 'Camping' };
  if (cat.includes('transport')) return { icon: <Bus size={size} />, color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-200', label: 'Travel' };
  if (cat.includes('bike')) return { icon: <Bike size={size} />, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200', label: 'Cycling' };
  return { icon: <MapPin size={size} />, color: 'text-slate-500', bg: 'bg-slate-50', border: 'border-slate-200', label: 'Explore' };
};

export default function CalendarView({ missions }: CalendarViewProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  
  // Extract all events from all missions
  const events = useMemo(() => {
    return missions.flatMap(mission => {
      const start = new Date(mission.startDate);
      return mission.days.flatMap((day: any, dIdx: number) => {
        const currentDate = new Date(start);
        currentDate.setDate(start.getDate() + dIdx);
        const dateStr = currentDate.toISOString().split('T')[0];
        
        return day.places.map((place: any) => ({
          id: `${mission.id}-${place.id}`,
          title: place.name,
          time: place.time,
          date: dateStr,
          category: place.category,
          missionName: mission.destination
        }));
      });
    });
  }, [missions]);

  const filteredEvents = useMemo(() => {
    if (!selectedDate) return [];
    const dateStr = selectedDate.toISOString().split('T')[0];
    return events.filter(e => e.date === dateStr);
  }, [selectedDate, events]);

  const totalDays = useMemo(() => {
    return missions.reduce((acc, m) => acc + m.days.length, 0);
  }, [missions]);

  const totalPlaces = useMemo(() => {
    return missions.reduce((acc, m) => {
      const mPlaces = m.days.reduce((pa: number, d: any) => pa + d.places.length, 0);
      return acc + mPlaces;
    }, 0);
  }, [missions]);

  const totalCompleted = useMemo(() => {
    return missions.reduce((acc, m) => acc + (m.completedPlaces?.length || 0), 0);
  }, [missions]);

  const compliance = totalPlaces > 0 ? Math.round((totalCompleted / totalPlaces) * 100) : 100;

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-slate-300 p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]">
        <div>
           <p className="text-[8px] font-black uppercase text-slate-400 tracking-[0.4em] mb-1">Time-Space Continuum</p>
           <h2 className="text-4xl font-display font-black uppercase tracking-tighter leading-none">Global Mission Log</h2>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 border border-slate-300 font-display font-black text-[10px] uppercase tracking-widest bg-white hover:bg-slate-50 transition-all flex items-center gap-2">
              <Filter size={14} /> Filter Layer
           </button>
           <button className="px-4 py-2 border border-slate-300 font-display font-black text-[10px] uppercase tracking-widest bg-slate-900 text-white flex items-center gap-2">
              <List size={14} /> Sequence View
           </button>
        </div>
      </header>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <div className="sticky top-24">
              <TripCalendar 
                 variant="full" 
                 onDateClick={setSelectedDate}
                 completedDates={events.map(e => e.date)}
              />
              
              <div className="mt-6 sticky-note bg-primary/20 rotate-[-1deg]">
                 <div className="flex items-center gap-2 mb-2">
                    <CalendarIcon size={16} className="text-slate-900" />
                    <p className="text-[10px] font-black uppercase tracking-widest">Temporal Analysis</p>
                 </div>
                 <p className="text-xs font-bold leading-relaxed text-slate-700">
                    Your itinerary density is peak on weekends. {events.length} missions identified across all sectors.
                 </p>
              </div>
           </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
           <div className="bg-white border border-slate-300 p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]">
              <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
                 <h3 className="text-xl font-display font-black uppercase tracking-tighter">
                    Timeline: {selectedDate ? selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Select a date'}
                 </h3>
                 <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Nodes Active: {filteredEvents.length}</span>
              </div>

              <div className="space-y-6">
                {filteredEvents.length > 0 ? (
                    filteredEvents.map((event, idx) => {
                       const style = getCategoryStyle(event.category, 14);
                       return (
                          <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            key={event.id} 
                            className="flex gap-6 group"
                          >
                             <div className="flex flex-col items-center">
                                <div className={`w-10 h-10 rounded-full border bg-white flex items-center justify-center transition-colors ${style.border} ${style.color} group-hover:bg-secondary group-hover:border-slate-900 group-hover:text-slate-900`}>
                                   {style.icon}
                                </div>
                                {idx !== filteredEvents.length - 1 && (
                                   <div className="w-[1px] flex-1 bg-slate-200 my-2" />
                                )}
                             </div>
                             <div className="flex-1 bg-slate-50 border border-slate-200 p-4 rounded-xl group-hover:border-primary transition-colors">
                                <div className="flex justify-between items-start mb-2">
                                   <span className="text-[8px] font-black uppercase tracking-[0.2em] text-primary">{event.time}</span>
                                   <div className="flex gap-2">
                                      <span className="px-2 py-0.5 bg-slate-900 text-white text-[6px] font-black uppercase tracking-widest">{event.missionName}</span>
                                      <span className={`px-2 py-0.5 border ${style.bg} ${style.border} ${style.color} text-[6px] font-black uppercase tracking-widest rounded`}>{style.label}</span>
                                   </div>
                                </div>
                                <h4 className="text-lg font-display font-black uppercase tracking-tight text-slate-900 mb-1">{event.title}</h4>
                                <div className="flex items-center gap-1 text-[8px] font-black text-slate-400 uppercase">
                                   <MapPin size={8} /> Local Coordinates Locked
                                </div>
                             </div>
                          </motion.div>
                       );
                    }
                 )) : (
                    <div className="py-20 text-center">
                        <div className="w-16 h-16 bg-slate-50 border border-dashed border-slate-200 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                           <CalendarIcon size={24} />
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Void Detected: No Missions Scheduled</p>
                    </div>
                 )}
              </div>
           </div>

           <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900 text-white p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]">
                 <p className="text-4xl font-display font-black mb-1">{totalDays}</p>
                 <p className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">Days Navigated</p>
              </div>
              <div className="bg-secondary text-slate-900 p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]">
                 <p className="text-4xl font-display font-black mb-1">{compliance}%</p>
                 <p className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-600">Schedule Compliance</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
