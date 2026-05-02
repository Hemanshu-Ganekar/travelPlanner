import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Navigation, Eye, EyeOff, Activity, Clock, Info, X, Sparkles } from 'lucide-react';
import TacticalMap from '../components/TacticalMap';

interface MapPageProps {
  trip: any;
  onBack: () => void;
}

function isValidCoord(lat: any, lng: any): boolean {
  const la = Number(lat);
  const lo = Number(lng);
  return (
    !isNaN(la) && !isNaN(lo) &&
    la !== 0 && lo !== 0 &&
    la >= -90 && la <= 90 &&
    lo >= -180 && lo <= 180
  );
}

export default function MapPage({ trip, onBack }: MapPageProps) {
  const [activeDay, setActiveDay] = useState(1);
  const [selectedPlace, setSelectedPlace] = useState<any>(null);
  const [showUI, setShowUI] = useState(true);

  if (!trip) return null;

  const currentDayData = trip.days.find((d: any) => d.day === activeDay);

  // FIX: guard against missing/malformed time values in sort
  // FIX: filter invalid coordinates so 0,0 (Africa) is never added to the route
  const routeCoordinates = useMemo(() => {
    const day = trip?.days?.find((d: any) => d.day === activeDay);
    if (!day?.places) return [];

    return [...day.places]
      .filter((p: any) => isValidCoord(p.lat, p.lng))
      .sort((a: any, b: any) => (a.time ?? '').localeCompare(b.time ?? ''))
      .map((p: any) => [Number(p.lat), Number(p.lng)] as [number, number]);
  }, [trip, activeDay]);

  // FIX: use place._id (not place.id) to match MongoDB documents
  // FIX: filter out places with invalid coordinates upstream
  const tacticalNodes = useMemo(() => {
    if (!trip?.days) return [];

    return trip.days.flatMap((day: any) =>
      day.places
        .filter((place: any) => isValidCoord(place.lat, place.lng))
        .map((place: any) => ({
          id: place._id,
          name: place.name,
          lat: place.lat,
          lng: place.lng,
          category: place.category,
          description: place.description,
          estimated_cost: place.estimatedCost,
          time: place.time,
          day: day.day,
        }))
    );
  }, [trip]);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900 flex flex-col overflow-hidden">
      <div className="flex-1 relative">
        {/* FIX: key={activeDay} forces TacticalMap to fully re-mount on day change,
            resetting Leaflet's center and clearing stale polyline state */}
        <TacticalMap
          key={activeDay}
          nodes={tacticalNodes.filter((n) => n.day === activeDay)}
          isExpanded={true}
          onClose={onBack}
          routeCoordinates={routeCoordinates}
          onNodeClick={(node) => {
            // FIX: match by _id (not id), with name as fallback
            const place = currentDayData?.places?.find(
              (p: any) => p._id === node.id || p.name === node.name
            );
            setSelectedPlace(place ?? null);
          }}
        />

        {/* Top Controls & Day Selector — FIX: z-[1000] to sit above Leaflet panes */}
        <AnimatePresence>
          {showUI && (
            <motion.div
              initial={{ y: -100 }}
              animate={{ y: 0 }}
              exit={{ y: -100 }}
              className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start pointer-events-none z-[1000]"
            >
              <div className="flex gap-4 pointer-events-auto">
                <button
                  onClick={onBack}
                  className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-900 shadow-lg hover:brightness-95 transition-all"
                >
                  <ArrowLeft size={28} />
                </button>
                <div className="bg-white border border-slate-200 px-8 py-3 rounded-2xl shadow-lg flex flex-col justify-center">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">Active Mission</p>
                  <h2 className="text-xl font-display font-black uppercase tracking-tighter leading-none">{trip.destination}</h2>
                </div>
              </div>

              <div className="flex gap-3 pointer-events-auto bg-white/90 backdrop-blur-md border border-slate-200 p-2 rounded-3xl shadow-lg">
                {trip.days.map((day: any) => (
                  <button
                    key={day.day}
                    onClick={() => {
                      setActiveDay(day.day);
                      setSelectedPlace(null); // clear stale panel when switching days
                    }}
                    className={`px-6 py-2 rounded-2xl font-display font-black text-xs uppercase transition-all ${
                      activeDay === day.day ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'
                    }`}
                  >
                    Day {day.day}
                  </button>
                ))}
              </div>

              <div className="flex gap-4 pointer-events-auto">
                <button
                  onClick={() => setShowUI(false)}
                  className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-900 shadow-lg"
                >
                  <EyeOff size={24} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Show UI button when hidden */}
        <AnimatePresence>
          {!showUI && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowUI(true)}
              className="absolute top-8 right-8 w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-900 shadow-lg z-[1000]"
            >
              <Eye size={24} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Bottom HUD — FIX: z-[1000] to sit above Leaflet panes */}
        <AnimatePresence>
          {showUI && !selectedPlace && (
            <motion.div
              initial={{ y: 200 }}
              animate={{ y: 0 }}
              exit={{ y: 200 }}
              className="absolute bottom-12 left-12 right-12 flex justify-between items-end pointer-events-none z-[1000]"
            >
              <div className="w-80 p-8 bg-slate-900 text-white rounded-3xl border border-white/10 pointer-events-auto shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Activity size={80} />
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-xs font-black uppercase tracking-widest italic text-white/80">Live Telemetry</span>
                    <Sparkles size={16} className="animate-pulse" />
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Atmosphere</span>
                      <span className="text-[10px] font-black uppercase text-white">Optimal Visibility</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Crowd Density</span>
                      <span className="text-[10px] font-black uppercase text-white">Moderate (±12%)</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-8 rounded-full pointer-events-auto shadow-xl flex gap-12 items-center">
                <div className="flex flex-col items-center">
                  <p className="text-2xl font-display font-black uppercase leading-none">{currentDayData?.places?.length ?? 0}</p>
                  <p className="text-[8px] font-black uppercase text-slate-400">Total Stops</p>
                </div>
                <div className="w-px h-8 bg-slate-200" />
                <button className="bg-slate-900 text-white px-8 py-3 rounded-full font-display font-black text-xs uppercase tracking-widest hover:brightness-110 transition-all">
                  Optimize Route
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Place Detail Card — FIX: z-[1100] to sit above HUD and Leaflet */}
        <AnimatePresence>
          {selectedPlace && (
            <motion.div
              initial={{ x: 500 }}
              animate={{ x: 0 }}
              exit={{ x: 500 }}
              className="absolute top-0 right-0 h-full w-full max-w-md bg-white border-l-4 border-slate-900 p-12 z-[1100] shadow-2xl flex flex-col"
            >
              <button
                onClick={() => setSelectedPlace(null)}
                className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex-1 space-y-10 overflow-y-auto pr-4 no-scrollbar">
                <div className="space-y-4">
                  {selectedPlace.category && (
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-yellow-300 text-slate-900 rounded-full border-2 border-slate-900 text-[10px] font-black uppercase tracking-widest">
                      {selectedPlace.category}
                    </div>
                  )}
                  <h2 className="text-5xl font-display font-black uppercase tracking-tighter leading-[0.85]">
                    {selectedPlace.name}
                  </h2>
                </div>

                {selectedPlace.time && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 bg-slate-50 border border-slate-200 rounded-3xl">
                      <Clock className="text-slate-400 mb-2" size={20} />
                      <p className="text-xs font-black uppercase text-slate-400 mb-1">Time Window</p>
                      <p className="text-lg font-display font-black uppercase">{selectedPlace.time}</p>
                    </div>
                  </div>
                )}

                {selectedPlace.description && (
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Info size={14} /> Description
                    </h4>
                    <p className="font-display font-bold text-lg text-slate-600 leading-snug">
                      {selectedPlace.description}
                    </p>
                  </div>
                )}

                <div className="space-y-4 pt-6 border-t border-slate-100">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">AI Intelligence Highlights</h4>
                  <ul className="space-y-3">
                    {['Best at sunset', 'Avoid 4PM peak', 'Local hidden entrance discovered'].map((tip, i) => (
                      <li key={i} className="flex items-center gap-3 font-display font-bold text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-sm" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-10 flex gap-4">
                <button className="flex-1 py-5 bg-slate-900 text-white rounded-2xl font-display font-black uppercase text-xs tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-3 shadow-lg">
                  <Navigation size={18} /> Navigate
                </button>
                <button
                  onClick={() => setSelectedPlace(null)}
                  className="w-16 h-16 border border-rose-200 text-rose-500 rounded-2xl flex items-center justify-center hover:bg-rose-50 transition-colors shadow-sm"
                >
                  <X size={24} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}