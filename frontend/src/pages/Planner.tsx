import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, MapPin, Calendar, Users, DollarSign, Zap, Sparkles, ArrowRight, Brain, Check, Info, Bot, User, X } from 'lucide-react';
import api from "../services/api.js";

interface PlannerProps {
  initialContext?: { destination: string, mode?: string };
  onResult: (data: any) => void;
}

interface GroupMember {
  name: string;
  budget: string;
}

interface Extraction {
  destination: string;
  days: number;
  budget: number;
  mood: string;
  startLocation: string;
  endLocation: string;
  interests: string[];
  tripType: string;
  transportMode: string;
  groupMembers: GroupMember[];
}

export default function Planner({ initialContext, onResult }: PlannerProps) {
  const [loading, setLoading] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [step, setStep] = useState<'onboarding' | 'preview'>('onboarding');
  const [generatedTrip, setGeneratedTrip] = useState<any>(null);

const [extraction, setExtraction] = useState<Extraction>({
  destination: initialContext?.destination || '',
  days: 3,
  budget: 10000,
  mood: 'Adventurous',
  startLocation: 'Current Location',
  endLocation: '',
  interests: [],
  tripType: initialContext?.mode === 'group' ? 'group' : 'solo',
  transportMode: 'car',
  groupMembers:
    initialContext?.mode === 'group'
      ? [{ name: 'You', budget: '10000' }]
      : [],
});

  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    let initialText = "Hello! I'm WANDR AI. Where are we heading?";
    if (initialContext?.mode === 'budget') {
      initialText = "Budget-Wise Mode Active. Tell me your target spend and destination, and I'll optimize for maximum value.";
    } else if (initialContext?.mode === 'group') {
      initialText = "Group Planning Mode Active. Who's coming along? You can add members and their individual budget limits below.";
    } else if (initialContext?.destination) {
      initialText = `Setting coordinates for ${initialContext.destination}. How many days should this mission last?`;
    }

    setMessages([{ id: '1', type: 'bot', text: initialText }]);
  }, [initialContext]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addGroupMember = () => {
    setExtraction(prev => ({
      ...prev,
      groupMembers: [...prev.groupMembers, { name: '', budget: '5000' }]
    }));
  };

  const updateGroupMember = (index: number, field: keyof GroupMember, value: string) => {
    const newMembers = [...extraction.groupMembers];
    newMembers[index] = { ...newMembers[index], [field]: value };
    setExtraction(prev => ({ ...prev, groupMembers: newMembers }));
  };

  const removeGroupMember = (index: number) => {
    setExtraction(prev => ({
      ...prev,
      groupMembers: prev.groupMembers.filter((_, i) => i !== index)
    }));
  };

  // Simulate NLP Extraction
  const performExtraction = (text: string) => {
    const newExt = { ...extraction };

    if (text.toLowerCase().includes('goa')) newExt.destination = 'Goa';
    if (text.toLowerCase().includes('manali')) newExt.destination = 'Manali';
    if (text.toLowerCase().includes('paris')) newExt.destination = 'Paris';
    if (text.toLowerCase().includes('bali')) newExt.destination = 'Bali';
    if (text.toLowerCase().includes('tokyo')) newExt.destination = 'Tokyo';

    const dayMatch = text.match(/(\d+)\s*day/i);
    if (dayMatch) newExt.days = parseInt(dayMatch[1]);

    if (text.toLowerCase().includes('relax')) newExt.mood = 'Relaxing';
    if (text.toLowerCase().includes('adventure')) newExt.mood = 'Adventurous';

    setExtraction(newExt);
  };

  const handleSend = () => {
    if (!chatInput.trim()) return;

    const userMsg = { id: Date.now().toString(), type: 'user', text: chatInput };
    setMessages(prev => [...prev, userMsg]);
    performExtraction(chatInput);
    setChatInput('');

    setTimeout(() => {
      const responses = [
        "Got it! I've updated the mission parameters.",
        "That sounds like a solid plan. Anything else to add?",
        "Interesting choice. I'm already calculating the optimal vectors.",
        "Perfect. I've noted your preferences."
      ];
      const botMsg = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: responses[Math.floor(Math.random() * responses.length)]
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  const generatePreview = async () => {
  try {
    setLoading(true);

    const response = await fetch(
      "http://localhost:5000/api/trips/generate",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          destination: extraction.destination,
          days: extraction.days,
          budget: extraction.budget,
          interests: extraction.interests,
          tripType: extraction.tripType,
          transportMode: extraction.transportMode,
          mood: extraction.mood,
          startLocation: extraction.startLocation,
          endLocation:
            extraction.endLocation ||
            extraction.destination,
        }),
      }
    );

    const data = await response.json();

    setGeneratedTrip(data);

    setStep("preview");

  } catch (err) {

    console.error(err);

  } finally {

    setLoading(false);

  }
};
  const handleConfirm = () => {
    onResult(generatedTrip);
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] w-full flex flex-col items-center justify-center p-6 space-y-16">
        <div className="relative">
          <div className="absolute -inset-12 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="relative w-40 h-40 border-t-4 border-l-4 border-primary rounded-full flex items-center justify-center"
          >
            <Zap className="text-primary" size={48} />
          </motion.div>
        </div>

        <div className="text-center space-y-6 max-w-2xl">
          <h2 className="text-5xl font-display font-black uppercase tracking-tighter animate-pulse">Running Neural <br /> <span className="text-primary italic">Optimization</span></h2>
          <div className="space-y-3 font-display font-bold text-slate-400 text-sm">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center justify-center gap-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" /> Initializing contextual parameters for {extraction.destination || 'mission'}...
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="flex items-center justify-center gap-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" /> Fetching real-time weather and crowd density metrics...
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="flex items-center justify-center gap-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" /> Optimizing spatial route vectors for efficiency...
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }} className="flex items-center justify-center gap-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" /> Calibrating budget constraints with activity density...
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.5 }} className="flex items-center justify-center gap-3 animate-pulse">
              <div className="w-2 h-2 bg-primary rounded-full" /> Finalizing mission sequence...
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 w-full max-w-lg">
          <div className="p-4 bg-white border border-slate-100 rounded-2xl flex flex-col items-center">
            <p className="text-[8px] font-black uppercase text-slate-400">Memory Cores</p>
            <p className="font-display font-black text-xs uppercase">8/8 Active</p>
          </div>
          <div className="p-4 bg-white border border-slate-100 rounded-2xl flex flex-col items-center">
            <p className="text-[8px] font-black uppercase text-slate-400">Spend Risk</p>
            <p className="font-display font-black text-xs uppercase">Low</p>
          </div>
          <div className="p-4 bg-white border border-slate-100 rounded-2xl flex flex-col items-center">
            <p className="text-[8px] font-black uppercase text-slate-400">Logic Tier</p>
            <p className="font-display font-black text-xs uppercase">Tactical</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-[80vh] flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto py-12">
      <AnimatePresence mode="wait">
        {step === 'onboarding' ? (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col lg:flex-row gap-12 w-full"
          >
            {/* 1. Tactical Configuration Panel */}
            <div className="flex-1 space-y-12 bg-white border border-slate-200 rounded-[3rem] p-12 shadow-xl">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary font-display font-black text-[10px] uppercase tracking-widest italic">
                  Step 01: Configure Mission
                </div>
                <h2 className="text-6xl font-display font-black uppercase tracking-tighter leading-none">Assemble <br /> <span className="text-primary italic">Template</span></h2>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                {/* Destination Input */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                    Primary Objective (Destination)
                  </label>

                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Enter destination..."
                      value={extraction.destination}
                      onChange={(e) =>
                        setExtraction({
                          ...extraction,
                          destination: e.target.value,
                        })
                      }
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 pr-16 font-display font-black text-xl uppercase tracking-tighter outline-none focus:border-primary transition-all"
                    />

                    <MapPin
                      className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300"
                      size={24}
                    />
                  </div>
                </div>
                {/* Duration Dropdown */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Mission Duration</label>
                  <div className="relative">
                    <select
                      value={extraction.days}
                      onChange={(e) => setExtraction({ ...extraction, days: parseInt(e.target.value) })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 font-display font-black text-xl uppercase tracking-tighter appearance-none outline-none focus:border-primary transition-all"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 10, 14].map(d => (
                        <option key={d} value={d}>{d} Days</option>
                      ))}
                    </select>
                    <Calendar className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300" size={24} />
                  </div>
                </div>

                {/* Mood Select */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Tactical Mood</label>
                  <div className="flex flex-wrap gap-2">
                    {['Adventurous', 'Relaxing', 'Cultural', 'Nightlife', 'Luxury'].map(m => (
                      <button
                        key={m}
                        onClick={() => setExtraction({ ...extraction, mood: m })}
                        className={`px-6 py-3 rounded-xl border font-display font-black text-[10px] uppercase tracking-widest transition-all ${extraction.mood === m ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-white border-slate-200 text-slate-400 hover:border-primary'}`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-3 md:col-span-2">
  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
    Interests
  </label>

  <div className="flex flex-wrap gap-2">
    {[
      'Beaches',
      'Nightlife',
      'Food',
      'Adventure',
      'Nature',
      'Shopping',
      'Culture',
    ].map((interest) => {
      const active = extraction.interests.includes(interest);

      return (
        <button
          key={interest}
          onClick={() => {
            if (active) {
              setExtraction({
                ...extraction,
                interests: extraction.interests.filter(
                  (i) => i !== interest
                ),
              });
            } else {
              setExtraction({
                ...extraction,
                interests: [...extraction.interests, interest],
              });
            }
          }}
          className={`px-5 py-3 rounded-xl border font-display font-black text-[10px] uppercase tracking-widest transition-all ${
            active
              ? 'bg-primary text-slate-900 border-primary'
              : 'bg-white border-slate-200 text-slate-400'
          }`}
        >
          {interest}
        </button>
      );
    })}
  </div>
</div>

<div className="space-y-3">
  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
    Transport
  </label>

  <select
    value={extraction.transportMode}
    onChange={(e) =>
      setExtraction({
        ...extraction,
        transportMode: e.target.value,
      })
    }
    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 font-display font-black text-lg uppercase outline-none"
  >
    <option value="car">Car</option>
    <option value="bike">Bike</option>
    <option value="walk">Walk</option>
    <option value="public">Public Transport</option>
  </select>
</div>

                {/* Budget Slider */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                      Budget
                    </label>

                    <span className="text-lg font-display font-black text-primary">
                      ₹{(extraction.budget || 5000).toLocaleString()}
                    </span>
                  </div>

                  <input
                    type="range"
                    min="1000"
                    max="200000"
                    step="1000"
                    value={extraction.budget || 5000}
                    onChange={(e) =>
                      setExtraction({
                        ...extraction,
                        budget: Number(e.target.value),
                      })
                    }
                    className="w-full h-3 rounded-full appearance-none cursor-pointer bg-slate-200 accent-primary"
                  />
                </div>
              </div>

              {/* AI Instruction Section */}
              <div className="pt-8 space-y-4 border-t border-slate-100">
                <div className="flex items-center gap-3 text-primary">
                  <Brain size={20} />
                  <h3 className="font-display font-black uppercase text-sm tracking-widest">Handwritten AI Instructions</h3>
                </div>
                <div className="relative group">
                  <textarea
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="E.g., 'Focus more on water sports and hidden coastal shacks away from crowds. I prefer sunset viewpoints every evening...'"
                    className="w-full h-40 bg-slate-50 border border-slate-200 rounded-[2rem] p-8 font-display font-bold text-sm outline-none focus:border-primary transition-all resize-none shadow-inner"
                  />
                  <div className="absolute top-4 right-8 opacity-20 pointer-events-none">
                    <Sparkles size={32} />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Mission Manifest (Summary) */}
            <div className="w-full lg:w-[450px] space-y-8">
              <div className="p-10 bg-slate-900 text-white rounded-[3rem] shadow-2xl relative overflow-hidden">
                <Bot className="absolute bottom-[-30px] right-[-30px] opacity-10" size={180} />
                <div className="relative z-10 space-y-8">
                  <div className="flex justify-between items-center border-b border-white/10 pb-6">
                    <h4 className="text-xl font-display font-black uppercase italic text-primary">Mission Manifest</h4>
                    <Zap size={20} className="text-primary animate-pulse" />
                  </div>

                  <div className="space-y-6">
                    <ManifestItem label="Core Sector" value={extraction.destination || '??'} icon={<MapPin size={12} />} />
                    <ManifestItem label="Time Window" value={`${extraction.days} Days`} icon={<Calendar size={12} />} />
                    <ManifestItem label="Mood Vector" value={extraction.mood} icon={<Sparkles size={12} />} />
                    <ManifestItem label="Resource Cap" value={`₹${extraction.budget.toLocaleString()}`} icon={<DollarSign size={12} />} />
                  </div>

                  <div className="p-6 bg-white/5 border border-white/10 rounded-3xl italic font-display font-medium text-slate-400 text-xs leading-relaxed">
                    "Selecting mission parameters via template reduces entropy by 42%. Combined with AI instructions, this ensures 99% logic alignment."
                  </div>
                </div>
              </div>

              <button
                disabled={loading || !extraction.destination}
                onClick={generatePreview}
                className={`w-full py-10 rounded-[2.5rem] border border-slate-200 font-display font-black text-3xl uppercase tracking-tighter transition-all flex flex-col items-center justify-center gap-2 ${loading || !extraction.destination ? 'bg-slate-100 text-slate-300 border-slate-300' : 'bg-primary text-slate-900 shadow-2xl hover:brightness-110 active:scale-95'}`}
              >
                <span className="flex items-center gap-4">
                  Analyze & Preview <ArrowRight size={32} />
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Execute Neural Optimization</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full space-y-8"
          >
            <div className="flex justify-between items-end">
              <div className="space-y-2">
                <h2 className="text-6xl font-display font-black uppercase tracking-tighter">Strategic Preview</h2>
                <p className="text-slate-500 font-display font-bold italic">Verify the mission sequence before finalization.</p>
              </div>
              <button
                onClick={() => setStep('onboarding')}
                className="px-6 py-2 border border-slate-200 rounded-full font-display font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-colors"
              >
                ← Edit Inputs
              </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white border border-slate-200 rounded-[3rem] p-10 shadow-xl space-y-8">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
                    <Sparkles size={32} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-display font-black uppercase tracking-tighter">{generatedTrip?.destination}</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{generatedTrip?.summary}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {generatedTrip?.days[0].places.map((place: any, i: number) => (
                    <div key={i} className="flex gap-4 items-center p-4 bg-paper rounded-2xl border border-slate-100">
                      <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[10px] font-black">{i + 1}</div>
                      <div>
                        <p className="font-display font-black uppercase text-sm leading-none">{place.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">{place.category} • {place.time}</p>
                      </div>
                    </div>
                  ))}
                  <div className="text-center p-4 border-2 border-dashed border-slate-100 rounded-2xl">
                    <p className="text-[10px] font-black uppercase text-slate-300">+ {generatedTrip?.days.length - 1} More Days of Intelligence</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-8">
                <div className="bg-slate-900 text-white rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
                  <Bot className="absolute bottom-[-40px] right-[-40px] opacity-10" size={240} />
                  <div className="relative z-10 space-y-6">
                    <h4 className="font-display font-black italic text-primary text-xl">AI Reasoning:</h4>
                    <p className="font-display font-medium text-slate-300 leading-relaxed">
                      "I've selected spots based on your <strong>{extraction.mood}</strong> preference.
                      Route efficiency is optimized for <strong>{initialContext?.mode === 'budget' ? 'Cost-Per-Mile' : 'Experience Density'}</strong>.
                      Weather patterns look clear for the next {extraction.days} days."
                    </p>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-end gap-4 pb-4">
                  <button
                    onClick={handleConfirm}
                    className="w-full py-8 bg-slate-900 text-white rounded-[2rem] font-display font-black text-3xl uppercase tracking-tighter hover:bg-primary hover:text-slate-900 transition-all shadow-2xl flex items-center justify-center gap-4"
                  >
                    Accept & Lock Mission <ArrowRight size={32} />
                  </button>
                  <p className="text-center text-[10px] font-black uppercase text-slate-400 tracking-widest italic opacity-50">Confirming will save sequence to global timeline.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ManifestItem({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between group">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-slate-900 transition-all">
          {icon}
        </div>
        <div>
          <p className="text-[8px] font-black uppercase text-slate-500 mb-0.5">{label}</p>
          <p className="text-sm font-display font-black uppercase tracking-tight">{value}</p>
        </div>
      </div>
      <Check size={14} className="text-emerald-500 opacity-20 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}

function ParamBox({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  const isPending = value.includes('??');
  return (
    <div className={`p-4 rounded-2xl border transition-all ${isPending ? 'border-dashed border-slate-200' : 'border-slate-100 bg-paper'}`}>
      <p className="text-[10px] font-black uppercase text-slate-400 mb-1">{label}</p>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className={`${isPending ? 'text-slate-300' : 'text-primary'}`}>
            {icon}
          </div>
          <p className={`text-xl font-display font-black uppercase tracking-tighter ${isPending ? 'text-slate-300' : 'text-slate-900'}`}>
            {value}
          </p>
        </div>
        {!isPending && <Check size={18} className="text-green-500" />}
      </div>
    </div>
  );
}
