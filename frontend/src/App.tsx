import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Bell, Settings, User } from 'lucide-react';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Planner from './pages/Planner';
import TripResult from './pages/TripResult';
import MapPage from './pages/MapPage';
import Collaboration from './pages/Collaboration';
import Feedback from './pages/Feedback';
import Login from './pages/Login';
import FloatingAssistant from './components/FloatingAssistant';

type AppTab = 'landing' | 'dashboard' | 'history' | 'planner' | 'result' | 'map' | 'collaboration' | 'feedback';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [missions, setMissions] = useState<any[]>([]);
  const [activeMissionId, setActiveMissionId] = useState<string | null>(null);
  const [planningContext, setPlanningContext] = useState<{ destination: string, mode?: string }>({ destination: '' });

  // Mock data initialization
  useEffect(() => {
    const saved = localStorage.getItem('wandr_missions');
    if (saved) {
      const parsed = JSON.parse(saved);
      setMissions(parsed);
      if (parsed.length > 0 && !activeMissionId) {
        setActiveMissionId(parsed[0].id);
      }
    } else {
      const defaultMissions = [
        {
          id: '1',
          destination: 'Goa',
          summary: 'Beaches & Nightlife',
          crowd_density: 'High',
          traffic: 'Moderate',
          weather: { temp: '31°C', condition: 'Sunny' },
          days: [
            {
              day: 1,
              places: [
                { id: 'p1', name: 'Baga Beach', time: '10:00 AM', category: 'Beach', duration: '3h', estimated_cost: '200', description: 'Famous beach known for water sports and shacks.' },
                { id: 'p2', name: 'Curlies shack', time: '8:00 PM', category: 'Nightlife', duration: '4h', estimated_cost: '1500', description: 'Legendary beach shack with great music.' }
              ]
            }
          ],
          completedPlaces: []
        }
      ];
      setMissions(defaultMissions);
      setActiveMissionId('1');
      localStorage.setItem('wandr_missions', JSON.stringify(defaultMissions));
    }
  }, []);

  const handleStartPlanning = (destination: string = '', mode?: string) => {
    setPlanningContext({ destination, mode });
    setActiveTab('planner');
  };

  const handleSelectTrip = (id: string) => {
    setActiveMissionId(id);
    setActiveTab('result');
  };

  const handleTripGenerated = (tripData: any) => {
    const newMission = { ...tripData, id: Date.now().toString(), completedPlaces: [] };
    const updated = [newMission, ...missions];
    setMissions(updated);
    localStorage.setItem('wandr_missions', JSON.stringify(updated));
    setActiveMissionId(newMission.id);
    setActiveTab('result');
  };

  const currentMission = missions.find(m => m.id === activeMissionId);

  return (
    <div className="min-h-screen bg-paper text-slate-900 font-sans selection:bg-primary/20 relative overflow-x-hidden">
      {/* Top Header/Nav - Only visible if authenticated and not in full map mode */}
      {isAuthenticated && activeTab !== 'map' && (
        <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-sm border-b border-slate-200 px-8 py-5">
          <div className="max-w-screen-xl mx-auto flex justify-between items-center gap-8">
            <div className="flex items-baseline gap-3 cursor-pointer group shrink-0" onClick={() => setActiveTab('dashboard')}>
              <h1 className="font-display font-black text-3xl tracking-tighter text-slate-900 uppercase">
                WANDR <span className="text-slate-300 font-medium normal-case text-lg">/ v2.4</span>
              </h1>
            </div>

            {/* Global Chatbot/Search Input */}
            <div className="flex-1 max-w-md hidden lg:block">
               <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-slate-200 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex items-center bg-white border border-slate-200 rounded-full py-2 px-5 gap-3 shadow-sm">
                     <Search size={16} className="text-slate-400" />
                     <input 
                        type="text" 
                        placeholder="Ask AI partner..." 
                        className="bg-transparent border-none outline-none text-xs font-display font-bold w-full"
                     />
                  </div>
               </div>
            </div>

            <nav className="hidden md:flex items-center gap-2">
              {[
                { id: 'dashboard', label: 'Home' },
                { id: 'history', label: 'Missions' },
                { id: 'planner', label: 'Plan New' },
                { id: 'collaboration', label: 'Collab' },
                { id: 'feedback', label: 'Feedback' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as AppTab)}
                  className={`font-display font-black text-[10px] uppercase tracking-widest transition-all px-5 py-2.5 rounded-full border-[1.5px] ${
                    activeTab === item.id 
                      ? 'bg-slate-900 text-white border-slate-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.15)]' 
                      : 'text-slate-900 border-transparent hover:border-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <div className="flex gap-1">
                 <button className="p-2 text-slate-300 hover:text-rose-500 transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-rose-500 rounded-full" />
                 </button>
                 <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                    <Settings size={20} />
                 </button>
              </div>
              <button 
                onClick={() => setIsAuthenticated(false)}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors overflow-hidden"
              >
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-full h-full object-cover" />
              </button>
            </div>
          </div>
        </header>
      )}

      {!isAuthenticated ? (
        showLogin ? (
          <Login 
            onLogin={() => {
              setIsAuthenticated(true);
              setActiveTab('dashboard');
            }} 
            onBack={() => setShowLogin(false)} 
          />
        ) : (
          <Landing onStart={(mode) => {
            if (mode === 'login') {
              setShowLogin(true);
            } else {
              setIsAuthenticated(true);
              setActiveTab('dashboard');
            }
          }} />
        )
      ) : (
        <main className={`${activeTab === 'map' ? '' : 'max-w-screen-xl mx-auto px-8 pt-12 pb-24'}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (activeMissionId || '')}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'dashboard' && (
                <Dashboard 
                  missions={missions} 
                  onStartPlanning={handleStartPlanning} 
                  onSelectTrip={handleSelectTrip} 
                />
              )}
              {activeTab === 'history' && (
                <History 
                  onPlanClick={handleStartPlanning} 
                  onSelectMission={handleSelectTrip} 
                  missions={missions} 
                />
              )}
              {activeTab === 'planner' && (
                <Planner 
                  initialContext={planningContext}
                  onResult={handleTripGenerated} 
                />
              )}
              {activeTab === 'result' && currentMission && (
                <TripResult 
                  data={currentMission} 
                  onViewMap={() => setActiveTab('map')}
                  onUpdateMission={(updated) => {
                    const newMissions = missions.map(m => m.id === updated.id ? updated : m);
                    setMissions(newMissions);
                    localStorage.setItem('wandr_missions', JSON.stringify(newMissions));
                  }}
                />
              )}
              {activeTab === 'map' && currentMission && (
                <MapPage 
                  trip={currentMission} 
                  onBack={() => setActiveTab('result')} 
                />
              )}
              {activeTab === 'collaboration' && (
                <Collaboration />
              )}
              {activeTab === 'feedback' && (
                <Feedback />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      )}

      {isAuthenticated && <FloatingAssistant />}
    </div>
  );
}
