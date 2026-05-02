import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Upload, MessageSquare, Send, CheckCircle2, Heart } from 'lucide-react';

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-8">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center text-primary"
        >
          <CheckCircle2 size={64} />
        </motion.div>
        <h2 className="text-5xl font-display font-black uppercase tracking-tighter">Mission <span className="text-primary italic">Debriefed</span></h2>
        <p className="font-display font-bold text-slate-400 max-w-md mx-auto">Your intel has been recorded. We will use this to optimize future sequence parameters.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-display font-black uppercase tracking-widest text-xs hover:bg-primary transition-all shadow-xl"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12 max-w-4xl mx-auto pb-24">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary font-display font-black text-[10px] uppercase tracking-widest italic">
          Tactical Debriefing
        </div>
        <h1 className="text-6xl md:text-8xl font-display font-black uppercase tracking-tighter leading-none">Trip <br/> <span className="text-primary italic">Intelligence</span></h1>
        <p className="font-display font-bold text-slate-400 text-xl">How was your Goa mission? Your feedback trains our neural networks.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 pt-8">
        <div className="space-y-10">
          <section className="space-y-6">
            <h3 className="text-2xl font-display font-black uppercase tracking-tighter">Mission Rating</h3>
            <div className="flex gap-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button 
                  key={star} 
                  onClick={() => setRating(star)}
                  className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all ${rating >= star ? 'bg-primary border-primary text-slate-900 shadow-lg scale-110' : 'bg-white border-slate-200 text-slate-300 hover:border-primary'}`}
                >
                  <Star size={24} fill={rating >= star ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-2xl font-display font-black uppercase tracking-tighter">Detailed Analysis</h3>
            <textarea 
              placeholder="Tell us about the highlights, bottlenecks, and surprises..."
              className="w-full h-48 bg-white border border-slate-200 rounded-[2rem] p-8 font-display font-bold text-sm outline-none focus:border-primary transition-all resize-none shadow-sm shadow-slate-100"
            />
          </section>

          <button 
            onClick={() => setSubmitted(true)}
            className="w-full py-6 bg-slate-900 text-white rounded-3xl font-display font-black uppercase tracking-widest text-sm hover:bg-primary transition-all shadow-2xl flex items-center justify-center gap-4 group"
          >
            Submit Debrief <Send className="group-hover:translate-x-2 transition-transform" size={20} />
          </button>
        </div>

        <div className="space-y-12">
          <section className="space-y-6 bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5 text-primary rotate-12">
               <Upload size={120} />
             </div>
             <div className="relative z-10 space-y-6 text-center">
                <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-white/10">
                  <Upload size={32} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-3xl font-display font-black uppercase tracking-tighter">Media Log</h4>
                  <p className="text-slate-400 font-display font-bold mt-2">Upload photos from your trip to enhance the group memory.</p>
                </div>
                <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-display font-black uppercase tracking-widest text-xs hover:bg-primary transition-all">
                  Browse Files
                </button>
             </div>
          </section>

          <section className="p-10 bg-white border border-slate-200 rounded-[3rem] shadow-xl space-y-6">
             <div className="flex items-center gap-4 mb-4">
                <Heart size={24} className="text-rose-500 fill-rose-500" />
                <h4 className="text-2xl font-display font-black uppercase tracking-tighter">Why Feedback Matters?</h4>
             </div>
             <p className="font-display font-bold text-sm text-slate-500 leading-relaxed italic">
               "Each mission completion feed our AI's learning model. Your real-world experience helps us predict traffic, verify safety, and discover hidden gems for the entire WANDR community."
             </p>
          </section>
        </div>
      </div>
    </div>
  );
}
