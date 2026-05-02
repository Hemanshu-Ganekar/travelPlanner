import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Map as MapIcon, Calendar, Info, Clock, IndianRupee as Rupee, Sparkles, Navigation, CheckCircle2, ChevronRight, Share2, Zap, Cloud, DollarSign, Activity, Brain, Send, Plus, Download, X } from 'lucide-react';

interface TripResultProps {
  data: any;
  onViewMap: () => void;
  onUpdateMission: (updated: any) => void;
}

interface Place {
  id?: string;
  name: string;
  description: string;
  time: string;
  duration: string;
  lat: number;
  lng: number;
  rating?: number;
  estimatedCost: number;
  category?: string;
}

interface Day {
  day: number;
  places: Place[];
}

interface TripData {
  tripId: string;
  destination: string;
  summary: string;
  estimatedCost: number;
  days: Day[];
  weather?: {
    temperature?: number;
    condition?: string;
  };
}

export default function TripResult({ data, onViewMap, onUpdateMission }: TripResultProps) {
  const [activeDay, setActiveDay] = useState(1);
  const [modifyInput, setModifyInput] = useState('');
  const [isModifying, setIsModifying] = useState(false);
  const [activeAlert, setActiveAlert] = useState<any>(null);
  const [isCustomizing, setIsCustomizing] = useState(false);
  
  // Simulate a proactive AI alert after 5 seconds
  // React.useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setActiveAlert({
  //       id: 'weather-warning',
  //       title: 'Weather Warning',
  //       text: 'Heavy rain predicted for today at 4 PM. Your slot at the open-air monument might be compromised. Should I reschedule your visit to tomorrow morning?',
  //       icon: <Cloud className="text-blue-500" />
  //     });
  //   }, 5000);
  //   return () => clearTimeout(timer);
  // }, []);

  const currentDayData = useMemo(() => {
    return data.days.find((d: any) => d.day === activeDay);
  }, [data, activeDay]);

const handleModify = async () => {

  if (!modifyInput.trim()) return;

  try {

    setIsModifying(true);

    const response = await fetch(
      "http://localhost:5000/api/chat/modify",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          tripId: data.tripId,
          message: modifyInput,
        }),
      }
    );

    const updatedTrip = await response.json();

    onUpdateMission(updatedTrip);

    setModifyInput("");

  } catch (err) {

    console.error(err);

  } finally {

    setIsModifying(false);

  }
};

  const handleAlertAction = (action: 'accept' | 'ignore') => {
    if (action === 'accept') {
      const updated = { ...data };
      updated.summary += " (Weather Rescheduled)";
      onUpdateMission(updated);
    }
    setActiveAlert(null);
  };

  const togglePlaceCompletion = (placeId: string) => {
    const completed = new Set(data.completedPlaces || []);
    if (completed.has(placeId)) {
      completed.delete(placeId);
    } else {
      completed.add(placeId);
    }
    onUpdateMission({ ...data, completedPlaces: Array.from(completed) });
  };

const totalCost = useMemo(() => {
  return data.days.reduce(
    (acc: number, day: any) =>
      acc +
      day.places.reduce(
        (pAcc: number, p: any) =>
          pAcc + Number(p.estimatedCost || 0),
        0
      ),
    0
  );
}, [data]);

  const movePlace = (day: number, index: number, direction: 'up' | 'down') => {
    const updated = { ...data };
    const dayData = updated.days.find((d: any) => d.day === day);
    if (!dayData) return;

    const newPlaces = [...dayData.places];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newPlaces.length) return;

    [newPlaces[index], newPlaces[targetIndex]] = [newPlaces[targetIndex], newPlaces[index]];
    dayData.places = newPlaces;
    onUpdateMission(updated);
  };

  const removePlace = (day: number, placeId: string) => {
    const updated = { ...data };
    const dayData = updated.days.find((d: any) => d.day === day);
    if (!dayData) return;

    dayData.places = dayData.places.filter((p: any) => p.id !== placeId);
    onUpdateMission(updated);
  };

  return (
    <div className="space-y-12">
      <AnimatePresence>
        {activeAlert && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 w-full max-w-xl px-6 z-[100]"
          >
            <div className="bg-slate-900 border border-white/20 text-white rounded-[2rem] p-8 shadow-2xl flex gap-6 items-start">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                {activeAlert.icon}
              </div>
              <div className="flex-1 space-y-4">
                <div className="space-y-1">
                  <h4 className="text-xl font-display font-black uppercase text-primary tracking-tighter italic">{activeAlert.title}</h4>
                  <p className="font-display font-medium text-slate-300 text-sm">{activeAlert.text}</p>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => handleAlertAction('accept')} className="px-6 py-2 bg-primary text-slate-900 rounded-full font-display font-black text-[10px] uppercase tracking-widest hover:brightness-110 transition-all">Reschedule Sequence</button>
                  <button onClick={() => handleAlertAction('ignore')} className="px-6 py-2 border border-white/20 rounded-full font-display font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all">Ignore Alert</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="bg-white border border-slate-200 rounded-[3rem] p-10 shadow-xl relative overflow-hidden">
         <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <MapIcon size={300} />
         </div>
         <div className="relative z-10 grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
               <div className="flex items-center gap-3">
                  <div className="px-4 py-1.5 bg-primary border border-slate-200 rounded-full text-[10px] font-black uppercase tracking-widest text-white italic">Live Logic Tracking: ACTIVE</div>
                  <div className="h-0.5 flex-1 bg-slate-200" />
               </div>
               <h1 className="text-6xl font-display font-black uppercase tracking-tighter leading-[0.8] mb-4">{data.destination} <span className="text-primary italic">Adventure</span></h1>
               <div className="bg-paper p-4 rounded-2xl border-l-4 border-primary font-display font-bold text-lg text-slate-500 italic">"{data.summary}"</div>
               <div className="flex gap-4 pt-4">
                  <button onClick={onViewMap} className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-display font-black text-xs uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-3 shadow-lg">
                     <Navigation size={20} /> View Tactical Map
                  </button>
                  <button className="w-14 h-14 border border-slate-200 rounded-2xl flex items-center justify-center hover:bg-slate-50 transition-colors"><Share2 size={24} /></button>
                  <button className="px-6 py-4 border border-slate-200 rounded-2xl flex items-center gap-2 font-display font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all"><Download size={18} /> Download</button>
               </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <StatCard label="Estimated Cost" value={`₹${totalCost}`} icon={<Rupee size={16}/>} color="bg-accent/20" />
               <StatCard label="Duration" value={`${data.days.length} Days`} icon={<Calendar size={16}/>} color="bg-secondary/20" />
               <StatCard label="Crowd Flux" value={data.crowd_density || 'Moderate'} icon={<Activity size={16}/>} color="bg-primary/20" />
               <StatCard label="Live Conditions" value={data.weather?.temperature || '28°C'} icon={<Cloud size={16}/>} color="bg-blue/10" />
            </div>
         </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-12">
         <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center gap-4 border-b-2 border-slate-200 pb-6 whitespace-nowrap overflow-x-auto no-scrollbar">
               <div className="flex gap-2">
                {data.days.map((day: any) => (
                    <button key={day.day} onClick={() => setActiveDay(day.day)} className={`px-8 py-3 rounded-2xl font-display font-black text-xs uppercase tracking-widest transition-all border ${activeDay === day.day ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-white border-slate-200 text-slate-400 hover:border-slate-400'}`}>Day {day.day}</button>
                ))}
               </div>
               <div className="h-8 w-px bg-slate-200 mx-4" />
               <button onClick={() => setIsCustomizing(!isCustomizing)} className={`px-6 py-3 rounded-2xl font-display font-black text-[10px] uppercase tracking-widest transition-all ${isCustomizing ? 'bg-rose-500 text-white shadow-lg' : 'bg-white border border-slate-200 text-slate-900'}`}>{isCustomizing ? 'Exit Customization' : 'Customize Plan'}</button>
            </div>

            <div className="space-y-12 relative py-4">
               <div className="absolute left-8 top-0 bottom-0 w-1 bg-slate-100 rounded-full z-0" />
               {currentDayData.places.map((place: any, i: number) => {
                  const placeKey = `${activeDay}-${i}-${place.name}`;
                  const isDone = data.completedPlaces?.includes(placeKey);  
                  return (
                     <motion.div key={place.id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="relative flex gap-12 group">
                        <div className={`absolute left-8 top-10 -translate-x-1/2 w-8 h-8 rounded-full border-4 border-white shadow-xl z-10 transition-all ${isDone ? 'bg-primary' : 'bg-slate-200'}`} />
                        <div className="w-16 pt-10 text-right shrink-0 relative z-20"><span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{place.time}</span></div>
                        <div className={`flex-1 bg-white border border-slate-100 p-8 rounded-[2rem] shadow-sm hover:border-primary/30 hover:shadow-md transition-all flex flex-col md:flex-row gap-8 ${isDone ? 'opacity-50' : ''}`}>
                           <div className="flex-1 cursor-pointer" onClick={() => togglePlaceCompletion(placeKey)}>
                             <div className="flex justify-between items-start mb-4">
                                <span className="px-3 py-1 bg-paper border border-slate-200 rounded-lg text-[8px] font-black uppercase tracking-widest">{place.category}</span>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isDone ? 'bg-primary text-slate-900' : 'bg-slate-100 text-slate-300'}`}><CheckCircle2 size={18} /></div>
                             </div>
                             <h3 className="text-3xl font-display font-black uppercase tracking-tighter mb-2 leading-none">{place.name}</h3>
                             <p className="font-display font-medium text-slate-500 mb-6 line-clamp-2">{place.description}</p>
                             <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400 border-t border-slate-100 pt-4">
                                <div className="flex items-center gap-1.5"><Clock size={12} /> {place.duration}</div>
                                <div className="flex items-center gap-1.5"><Rupee size={12} /> ₹{place.estimatedCost}</div>
                             </div>
                           </div>
                           <AnimatePresence>
                             {isCustomizing && (
                               <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex md:flex-col gap-2 justify-center border-l border-slate-100 pl-8">
                                  <button onClick={(e) => { e.stopPropagation(); movePlace(activeDay, i, 'up'); }} disabled={i === 0} className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-slate-900 disabled:opacity-30"><ChevronRight className="-rotate-90" size={18} /></button>
                                  <button onClick={(e) => { e.stopPropagation(); removePlace(activeDay, place.id); }} className="p-3 bg-rose-50 rounded-xl text-rose-500 hover:bg-rose-100"><X size={18} /></button>
                                  <button onClick={(e) => { e.stopPropagation(); movePlace(activeDay, i, 'down'); }} disabled={i === currentDayData.places.length - 1} className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-slate-900 disabled:opacity-30"><ChevronRight className="rotate-90" size={18} /></button>
                               </motion.div>
                             )}
                           </AnimatePresence>
                        </div>
                     </motion.div>
                  );
               })}
               <motion.button whileHover={{ scale: 1.02 }} className="ml-24 w-full h-24 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center gap-2 text-slate-300 hover:text-primary hover:border-primary transition-all group">
                 <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all"><Plus size={20} /></div>
                 <span className="text-[8px] font-black uppercase tracking-widest">Infiltrate New Location</span>
               </motion.button>
            </div>
         </div>

         <div className="space-y-10">
            <div className="p-8 bg-slate-900 rounded-[2.5rem] border border-white/10 shadow-2xl space-y-6">
               <div className="flex items-center gap-3">
                  <Brain className="text-primary" size={24} />
                  <h4 className="text-white font-display font-black text-sm uppercase tracking-widest">Tactical Adjustment</h4>
               </div>
               <p className="text-xs text-slate-400 font-display font-medium italic">"Tell me what to change. E.g., 'Make day 2 more budget friendly' or 'Swap museum for a park'"</p>
               <div className="relative">
                  <textarea value={modifyInput} onChange={(e) => setModifyInput(e.target.value)} placeholder="Enter command..." className="w-full h-24 bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-display font-bold text-sm outline-none focus:border-primary transition-all resize-none" />
                  <button onClick={handleModify} disabled={isModifying || !modifyInput.trim()} className="absolute bottom-3 right-3 w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-slate-900 hover:brightness-110 disabled:opacity-50 transition-all">
                    {isModifying ? <Zap size={18} className="animate-spin" /> : <Send size={18} />}
                  </button>
               </div>
            </div>
            <div className="sticky-note bg-primary/10 rotate-1 border border-slate-200">
               <h4 className="font-display font-black text-[10px] uppercase tracking-widest mb-6 flex items-center gap-2"><Sparkles size={16} className="text-slate-900" /> AI Recommendations</h4>
               <div className="space-y-6">
                  <RecommendationBox title="Stay Recommendation" value="The Heritage Grand" desc="Top choice for Heritage lovers." />
                  <RecommendationBox title="Culinary Focal Point" value="Mama's Kitchen" desc="Famous for local delicacies." />
                  <RecommendationBox title="Commute Strategy" value="Local Rickshaw" desc="Cheapest & fastest for today's route." />
               </div>
            </div>
            <div className="p-8 border border-slate-200 bg-white rounded-3xl shadow-sm">
               <h4 className="font-display font-black text-[10px] uppercase tracking-widest mb-6 flex items-center gap-2"><Info size={16} className="text-primary" /> Voyager Intel</h4>
               <div className="space-y-4">
                  <IntelRow label="Sustainability" value="98%" />
                  <IntelRow label="Cultural Impact" value="High" />
                  <IntelRow label="Safety Status" value="Secure" />
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }: { label: string, value: string, icon: React.ReactNode, color: string }) {
  return (
    <div className={`p-6 rounded-3xl border border-slate-100 ${color} shadow-sm`}>
       <div className="flex items-center gap-2 text-slate-400 mb-2">
          {icon}
          <span className="text-[10px] font-black uppercase tracking-widest leading-none">{label}</span>
       </div>
       <p className="text-2xl font-display font-black uppercase tracking-tighter leading-none">{value}</p>
    </div>
  );
}

function RecommendationBox({ title, value, desc }: { title: string, value: string, desc: string }) {
  return (
    <div className="space-y-1">
       <p className="text-[8px] font-black uppercase text-slate-500">{title}</p>
       <p className="text-lg font-display font-black uppercase tracking-tighter leading-none">{value}</p>
       <p className="text-[10px] font-bold text-slate-700">{desc}</p>
    </div>
  );
}

function IntelRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center border-b border-slate-100 pb-2 text-[10px] font-black uppercase">
       <span className="text-slate-400">{label}</span>
       <span className="text-slate-900">{value}</span>
    </div>
  );
}
