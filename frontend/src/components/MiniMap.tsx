import React, { useMemo } from 'react';
import { MapPin, Navigation, Info, Coffee, Utensils, Camera, Building2, Landmark, Waves, Tent, Trees, Bus, Bike } from 'lucide-react';
import { motion } from 'motion/react';

interface LandmarkItem {
  id: string;
  name: string;
  x: number; // 0-100
  y: number; // 0-100
  category: string;
  isCompleted?: boolean;
  isActualMission?: boolean;
}

interface MiniMapProps {
  landmarks: LandmarkItem[];
  onLandmarkClick?: (landmark: LandmarkItem) => void;
  onExpand?: () => void;
  className?: string;
  isExpanded?: boolean;
}

const getCategoryStyle = (category: string) => {
  const cat = category?.toLowerCase() || '';
  if (cat.includes('food') || cat.includes('restaurant')) return { color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-200', icon: <Utensils size={14} /> };
  if (cat.includes('cafe')) return { color: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-200', icon: <Coffee size={14} /> };
  if (cat.includes('attraction') || cat.includes('historic')) return { color: 'text-teal-500', bg: 'bg-teal-50', border: 'border-teal-200', icon: <Landmark size={14} /> };
  if (cat.includes('landmark')) return { color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200', icon: <Camera size={14} /> };
  if (cat.includes('beach')) return { color: 'text-cyan-500', bg: 'bg-cyan-50', border: 'border-cyan-200', icon: <Waves size={14} /> };
  if (cat.includes('adventure') || cat.includes('nature')) return { color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: <Trees size={14} /> };
  if (cat.includes('camping')) return { color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200', icon: <Tent size={14} /> };
  if (cat.includes('transport')) return { color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-200', icon: <Bus size={14} /> };
  if (cat.includes('bike')) return { color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200', icon: <Bike size={14} /> };
  return { color: 'text-slate-500', bg: 'bg-white', border: 'border-slate-300', icon: <MapPin size={14} /> };
};

export default function MiniMap({ landmarks, onLandmarkClick, onExpand, className = '', isExpanded = false }: MiniMapProps) {
  // Generate more complex paths for expanded view
  const paths = useMemo(() => {
    const p = [];
    if (landmarks.length < 2) return [];
    
    // Connect each mission landmark to the next one in chronological order
    const missionNodes = landmarks.filter(l => l.isActualMission);
    if (missionNodes.length > 1) {
       for (let i = 0; i < missionNodes.length - 1; i++) {
          p.push({ x1: missionNodes[i].x, y1: missionNodes[i].y, x2: missionNodes[i+1].x, y2: missionNodes[i+1].y, type: 'mission' });
       }
    }

    // Connect standard landmarks in sequence
    for (let i = 0; i < landmarks.length - 1; i++) {
       if (landmarks[i].isActualMission || landmarks[i+1].isActualMission) continue;
       p.push({
         x1: landmarks[i].x,
         y1: landmarks[i].y,
         x2: landmarks[i+1].x,
         y2: landmarks[i+1].y,
         type: 'standard'
       });
    }

    // Add some random background grid connections if expanded
    if (isExpanded) {
       for (let i = 0; i < 5; i++) {
          const l1 = landmarks[Math.floor(Math.random() * landmarks.length)];
          const l2 = landmarks[Math.floor(Math.random() * landmarks.length)];
          if (l1 && l2 && l1.id !== l2.id) {
             p.push({ x1: l1.x, y1: l1.y, x2: l2.x, y2: l2.y, type: 'grid' });
          }
       }
    }
    return p;
  }, [landmarks]);

  return (
    <div 
      onClick={(e) => {
        if (!isExpanded && onExpand && !(e.target as HTMLElement).closest('button')) {
          onExpand();
        }
      }}
      className={`relative bg-slate-50 border border-slate-300 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] overflow-hidden ${isExpanded ? 'h-full w-full rounded-none' : 'rounded-xl aspect-square md:aspect-video cursor-pointer hover:border-primary transition-all'} ${className}`}
    >
      {/* Map Background Grid */}
      <div className="absolute inset-0 opacity-20" 
           style={{ 
             backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
             backgroundSize: isExpanded ? '60px 60px' : '40px 40px' 
           }} 
      />

      {/* SVG Container for Paths */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        {paths.map((path, i) => (
          <motion.line
            key={i}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: path.type === 'mission' ? 0.6 : path.type === 'grid' ? 0.05 : 0.2 }}
            transition={{ duration: 1.5, delay: i * 0.1, ease: "easeInOut" }}
            x1={`${path.x1}%`}
            y1={`${path.y1}%`}
            x2={`${path.x2}%`}
            y2={`${path.y2}%`}
            stroke={path.type === 'mission' ? "#4F46E5" : "#0F172A"}
            strokeWidth={path.type === 'mission' ? "3" : path.type === 'grid' ? "0.5" : "1.5"}
            strokeDasharray={path.type === 'mission' ? "0" : path.type === 'grid' ? "2 4" : "4 2"}
            style={path.type === 'mission' ? { filter: 'url(#glow)' } : {}}
          />
        ))}
      </svg>

      {/* Landmarks / Nodes */}
      {landmarks.map((landmark) => {
        const style = getCategoryStyle(landmark.category);
        return (
          <motion.div
            key={landmark.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.2, zIndex: 10 }}
            onClick={() => onLandmarkClick?.(landmark)}
            className="absolute cursor-pointer -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
          >
            <div className={`p-2 rounded-full border-2 transition-all shadow-sm flex items-center justify-center ${landmark.isActualMission ? 'bg-indigo-600 border-white text-white animate-pulse shadow-[0_0_15px_rgba(79,70,229,0.5)]' : landmark.isCompleted ? 'bg-primary border-slate-900 text-slate-900' : `${style.bg} ${style.border} ${style.color}`}`}>
              {style.icon}
            </div>
            
            {/* Tooltip on Hover */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-slate-900 text-white text-[8px] font-black uppercase tracking-widest whitespace-nowrap hidden group-hover:block rounded shadow-lg">
               {landmark.name}
               <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-slate-900" />
            </div>
          </motion.div>
        );
      })}

      {/* Map UI Elements */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur border-2 border-slate-900 p-2 rounded shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
         <p className="text-[8px] font-black uppercase tracking-widest text-slate-500">Navigation Node Array</p>
         <div className="flex items-center gap-2 mt-1">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-black italic">GPS: SYNCED</span>
         </div>
      </div>

      <div className="absolute bottom-4 right-4 flex gap-2">
         {!isExpanded && (
            <button 
               onClick={onExpand}
               className="px-3 py-2 bg-slate-900 text-white border-2 border-slate-900 rounded font-display font-black text-[10px] uppercase tracking-widest hover:bg-primary hover:text-slate-900 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]"
            >
               Tactical View
            </button>
         )}
         <button className="p-2 bg-white border-2 border-slate-900 rounded shadow-[3px_3px_0px_0px_rgba(0,0,0,0.1)] hover:bg-slate-50 transition-colors">
            <Navigation size={14} className="text-slate-900" />
         </button>
      </div>
    </div>
  );
}
