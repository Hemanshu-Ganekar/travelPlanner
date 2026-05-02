import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, ArrowRight, Github, Chrome, Zap } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
  onBack: () => void;
}

export default function Login({ onLogin, onBack }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:40px_40px]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl bg-white border border-slate-200 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row"
      >
        {/* Visual Side */}
        <div className="md:w-5/12 bg-slate-900 p-12 text-white flex flex-col justify-between relative overflow-hidden">
           <Zap className="absolute -bottom-10 -left-10 text-primary opacity-10" size={200} />
           <div className="relative z-10">
              <h2 className="text-4xl font-display font-black uppercase tracking-tighter leading-none mb-4">Tactical <br/> <span className="text-primary italic">Access</span></h2>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Secure Voyager Terminal</p>
           </div>
           
           <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-3">
                 <Shield size={16} className="text-primary" />
                 <span className="text-[8px] font-black uppercase tracking-widest leading-none">Encrypted Connection</span>
              </div>
              <div className="h-0.5 w-12 bg-primary" />
           </div>
        </div>

        {/* Form Side */}
        <div className="flex-1 p-12 space-y-8">
           <div className="flex justify-between items-center">
              <button 
                onClick={onBack}
                className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
              >
                ← Return to Base
              </button>
           </div>

           <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Voyager Identification (Email)</label>
                    <input 
                      required
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@voyage.sys"
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 font-display font-bold text-sm outline-none focus:border-primary transition-all"
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Access Cipher (Password)</label>
                    <div className="relative">
                       <input 
                        required
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 font-display font-bold text-sm outline-none focus:border-primary transition-all"
                       />
                       <Lock className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                    </div>
                 </div>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-slate-900 text-white rounded-2xl font-display font-black uppercase tracking-widest text-xs hover:bg-primary transition-all shadow-xl group flex items-center justify-center gap-3"
              >
                Initiate Sequence <ArrowRight className="group-hover:translate-x-2 transition-transform" size={18} />
              </button>
           </form>

           <div className="relative py-4 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
              <span className="relative bg-white px-4 text-[8px] font-black uppercase text-slate-300 tracking-widest">External Auth</span>
           </div>

           <div className="grid grid-cols-2 gap-4">
              <button className="py-4 border border-slate-200 rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-50 transition-all">
                 <Chrome size={18} />
                 <span className="text-[10px] font-black uppercase tracking-widest">Google</span>
              </button>
              <button className="py-4 border border-slate-200 rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-50 transition-all">
                 <Github size={18} />
                 <span className="text-[10px] font-black uppercase tracking-widest">GitHub</span>
              </button>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
