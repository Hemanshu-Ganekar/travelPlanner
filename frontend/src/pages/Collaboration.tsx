import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, UserPlus, MessageSquare, PieChart, CheckCircle2, X, Send, Crown } from 'lucide-react';

export default function Collaboration() {
  const [members, setMembers] = useState([
    { id: 1, name: 'Alex (You)', role: 'Commander', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix' },
    { id: 2, name: 'Sarah', role: 'Navigator', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { id: 3, name: 'Mike', role: 'Support', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike' }
  ]);

  const [votes, setVotes] = useState([
    { id: 1, item: 'Swap Day 2 Beach for Museum', votes: 2, total: 3, status: 'active' },
    { id: 2, item: 'Increase Budget by 5000', votes: 1, total: 3, status: 'active' }
  ]);

  return (
    <div className="space-y-12 pb-24">
      <div className="space-y-2">
        <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-none">Collaboration <span className="text-primary italic">Sector</span></h1>
        <p className="font-display font-bold text-slate-400">Sync with your group in real-time. Share the mission.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* 1. Members List */}
        <div className="space-y-6">
          <div className="flex justify-between items-end">
            <h3 className="text-2xl font-display font-black uppercase tracking-tighter">Mission Team</h3>
            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:brightness-110 transition-all">
              <UserPlus size={14} /> Invite Member
            </button>
          </div>
          
          <div className="space-y-4">
            {members.map(member => (
              <div key={member.id} className="bg-white border border-slate-100 p-4 rounded-3xl flex items-center gap-4 shadow-sm">
                <div className="relative">
                  <img src={member.avatar} alt={member.name} className="w-12 h-12 rounded-2xl bg-slate-100" />
                  {member.role === 'Commander' && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-slate-900 border-2 border-white">
                      <Crown size={10} />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-display font-black text-sm uppercase tracking-tighter leading-none">{member.name}</h4>
                  <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mt-1">{member.role}</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        {/* 2. Group Chat / Activity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-end">
            <h3 className="text-2xl font-display font-black uppercase tracking-tighter">Strategic Comms</h3>
            <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 italic">Encrypted Connection: ACTIVE</span>
          </div>

          <div className="bg-slate-900 rounded-[3rem] p-8 h-[500px] border border-white/10 shadow-2xl flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-6 pr-4 no-scrollbar">
              <ChatMessage name="Sarah" text="Hey! Should we check out Hampi instead of Goa? The AI recommendation looks solid." time="12:45" isMe={false} />
              <ChatMessage name="Mike" text="I'm down if we can keep the budget under 20k." time="12:46" isMe={false} />
              <ChatMessage name="Alex" text="Let's put it to a vote. I'll create a proposal." time="12:48" isMe={true} />
            </div>

            <div className="pt-6 border-t border-white/5">
              <div className="relative">
                <input 
                  placeholder="Type message..." 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-display font-bold text-sm outline-none focus:border-primary transition-all pr-16"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-slate-900 hover:brightness-110 transition-all">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Voting System */}
      <div className="space-y-6">
        <h3 className="text-2xl font-display font-black uppercase tracking-tighter">Current Proposals</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {votes.map(vote => (
            <div key={vote.id} className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center gap-2 mb-6">
                <PieChart size={18} className="text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Live Vote</span>
              </div>
              <h4 className="text-2xl font-display font-black uppercase tracking-tighter leading-tight mb-6">"{vote.item}"</h4>
              
              <div className="space-y-4">
                <div className="flex justify-between items-end px-1">
                  <span className="text-[10px] font-black uppercase text-slate-900">{vote.votes}/{vote.total} Votes</span>
                  <span className="text-[10px] font-black uppercase text-primary italic">Requires Majority</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-50">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(vote.votes/vote.total) * 100}%` }}
                    className="h-full bg-primary"
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-display font-black uppercase text-[10px] tracking-widest hover:bg-emerald-500 transition-all">Approve</button>
                  <button className="px-6 py-3 border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-all">
                    <X size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          <button className="border-2 border-dashed border-slate-200 rounded-[2.5rem] p-8 flex flex-col items-center justify-center gap-4 text-slate-300 hover:text-primary hover:border-primary transition-all group">
            <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
              <PieChart size={32} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">Create New Proposal</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ChatMessage({ name, text, time, isMe }: { name: string, text: string, time: string, isMe: boolean }) {
  return (
    <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[70%] space-y-2 ${isMe ? 'text-right' : ''}`}>
        <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">{name} • {time}</span>
        <div className={`p-4 rounded-3xl font-display font-medium text-sm leading-snug ${isMe ? 'bg-primary text-slate-900 rounded-tr-none' : 'bg-white/5 text-white border border-white/10 rounded-tl-none'}`}>
          {text}
        </div>
      </div>
    </div>
  );
}
