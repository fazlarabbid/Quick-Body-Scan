import React from 'react';
import { ArrowRight, Lock, Scale, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-[calc(100vh-65px)] bg-[#F8FAFC] flex flex-col items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-lg w-full bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6 text-center"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 text-[#1E3A2F] border border-slate-200 text-[11px] font-bold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5" /> 60-Second Private Snapshot
        </div>

        {/* Title & Tagline */}
        <div className="space-y-2">
          <h1 className="font-serif-brand italic font-semibold text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
            Know Your Numbers. Not Your Judgment.
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            A private, 60-second wellness snapshot — your BMI and daily energy needs, calculated instantly on your own phone. No sign-up, no storage, no scoring your worth.
          </p>
        </div>

        {/* Feature List Cards */}
        <div className="grid grid-cols-1 gap-3 text-left">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-slate-100 text-[#1E3A2F] flex items-center justify-center shrink-0 font-bold border border-slate-200">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">100% Private</h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                Nothing you upload leaves your device unless you choose to share it.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-slate-100 text-[#1E3A2F] flex items-center justify-center shrink-0 font-bold border border-slate-200">
              <Scale className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Evidence-Based</h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                Built on standard clinical formulas used in wellness research (BMI, Mifflin-St Jeor energy estimation).
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-slate-100 text-[#1E3A2F] flex items-center justify-center shrink-0 font-bold border border-slate-200">
              <Heart className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Judgment-Free</h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                This is information, not a verdict. You decide what it means for you.
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={onStart}
            className="w-full py-4 px-6 rounded-2xl bg-[#1E3A2F] hover:bg-[#142720] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-xs flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer"
          >
            <span>GENERATE MY SNAPSHOT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <div className="flex items-center justify-center gap-1.5 mt-3 text-[11px] text-slate-500">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Takes under 60 seconds • Zero storage
          </div>
        </div>
      </motion.div>
    </div>
  );
};

