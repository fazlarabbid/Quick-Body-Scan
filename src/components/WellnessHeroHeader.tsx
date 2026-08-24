import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Clock,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Brain,
  Moon,
  Activity,
  Zap,
  TrendingUp,
  HeartHandshake
} from 'lucide-react';

interface WellnessHeroHeaderProps {
  onCtaClick?: () => void;
  language?: 'bn' | 'en';
}

export const WellnessHeroHeader: React.FC<WellnessHeroHeaderProps> = ({
  onCtaClick,
  language = 'bn',
}) => {
  const [activeTab, setActiveTab] = useState<'mind' | 'sleep' | 'body'>('mind');

  const isBn = language === 'bn';

  const copy = {
    badge: isBn ? '🌿 হোলিস্টিক ওয়েলনেস অ্যাসেসমেন্ট' : '🌿 Holistic Wellness Assessment',
    headline: isBn
      ? 'নিজের যত্ন নেওয়ার প্রথম ধাপ—নিজের শরীর ও মনকে গভীরভাবে বোঝা।'
      : 'The first step to self-care is understanding your body and mind deeply.',
    subheadline: isBn
      ? 'আপনার প্রতিদিনের খাবার, ঘুম ও চিন্তা কীভাবে আপনার জীবনকে পরিচালিত করছে? কয়েকটি সহজ প্রশ্নের উত্তর দিয়ে বুঝে নিন আপনার লাইফস্টাইলের কোথায় একটু বাড়তি যত্ন নেওয়া প্রয়োজন।'
      : 'How do your daily meals, sleep, and thoughts shape your vitality? Answer a few gentle questions to discover where your lifestyle needs a little extra care.',
    cta: isBn ? 'আপনার পার্সোনাল রিপোর্ট দেখুন →' : 'View Your Personal Report →',
    trust: [
      {
        icon: Sparkles,
        title: isBn ? 'কোনো জটিল ডাক্তারি পরিভাষা নেই' : 'No complex medical jargon',
        desc: isBn ? 'সহজ ও বোধগম্য ব্যাখ্যা' : 'Clear & friendly insights',
      },
      {
        icon: Clock,
        title: isBn ? 'সময় লাগবে মাত্র ২–৩ মিনিট' : 'Takes only 2–3 minutes',
        desc: isBn ? 'দ্রুত ও স্বাচ্ছন্দ্যময়' : 'Fast & effortless flow',
      },
      {
        icon: BarChart3,
        title: isBn ? 'তাৎক্ষণিক হেলথ & মাইন্ড স্কোর' : 'Instant Health & Mind Score',
        desc: isBn ? 'রিয়েল-টাইম স্ন্যাপশট' : 'Live personalized metrics',
      },
    ],
  };

  const handleScrollToAssessment = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      const target = document.getElementById('assessment-section') || document.getElementById('form-root');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9]/60 to-[#F8FAFC] py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80">
      {/* Subtle organic ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-gradient-to-br from-emerald-200/35 via-teal-100/20 to-transparent blur-3xl rounded-full"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ================= LEFT COLUMN: HERO CONTENT ================= */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Persona Tagline / Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 shadow-xs">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold text-emerald-800 tracking-wide font-sans">
                {copy.badge}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif-brand font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.25] sm:leading-[1.2] text-[#0F172A] tracking-tight">
              {copy.headline}
            </h1>

            {/* Sub-Headline */}
            <p className="text-base sm:text-lg text-[#334155] leading-relaxed font-sans max-w-2xl">
              {copy.subheadline}
            </p>

            {/* Primary CTA Button & Interaction */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                id="hero-primary-cta"
                onClick={handleScrollToAssessment}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#1E3A2F] hover:bg-[#142720] active:bg-[#0D1914] text-white font-bold text-base sm:text-lg shadow-lg shadow-[#1E3A2F]/20 transition-all duration-200 hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
              >
                <span>{copy.cta}</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <div className="flex items-center gap-2 text-xs text-slate-500 px-1 py-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{isBn ? '১০০% গোপনীয় ও সুরক্ষিত' : '100% On-Device & Private'}</span>
              </div>
            </div>

            {/* Trust & Micro-proofs Row */}
            <div className="pt-4 border-t border-slate-200/90 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {copy.trust.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white/80 border border-slate-200/70 shadow-2xs backdrop-blur-xs"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-100">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0F172A] leading-tight">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* ================= RIGHT COLUMN: FLOATING PREVIEW CARD ================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            {/* Ambient decorative backdrop accent */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-emerald-600/20 rounded-3xl blur-xl opacity-70" />

            <div className="relative rounded-3xl bg-white/95 border border-emerald-100/90 shadow-xl shadow-slate-900/5 p-5 sm:p-6 backdrop-blur-md space-y-5">
              
              {/* Card Header: Live Assessment Simulation */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200/60">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      {isBn ? 'ওয়েলনেস ওভারভিউ' : 'Wellness Overview'}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {isBn ? 'ব্যক্তিগত অ্যানালিটিক্স স্ন্যাপশট' : 'Holistic Blueprint Sample'}
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>{isBn ? 'লাইভ রেজাল্ট' : 'Live Sample'}</span>
                </div>
              </div>

              {/* OVERALL SCORE DIAL HERO */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50/90 via-slate-50 to-teal-50/50 border border-emerald-100/80 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-emerald-600" />
                    {isBn ? 'ওভারঅল ওয়েলনেস স্কোর' : 'Overall Wellness Score'}
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight font-serif-brand">
                      {isBn ? '৮২%' : '82%'}
                    </span>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-md">
                      {isBn ? 'উন্নত ও সুষম' : 'Optimal'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-tight pt-0.5">
                    {isBn ? 'শরীর ও মনের চমৎকার সামঞ্জস্য' : 'Harmonious lifestyle balance'}
                  </p>
                </div>

                {/* Circular SVG Gauge (82%) */}
                <div className="relative w-18 h-18 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      className="stroke-slate-200"
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      className="stroke-emerald-600"
                      strokeWidth="3.5"
                      strokeDasharray="94.2"
                      strokeDashoffset="16.9"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <Activity className="w-4 h-4 text-emerald-700" />
                  </div>
                </div>
              </div>

              {/* PILLAR MINI-DASHBOARD (Interactive Tabs / Breakdown) */}
              <div className="space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                  <span>{isBn ? 'মূল স্বাস্থ্য স্তম্ভসমূহ' : 'Key Health Pillars'}</span>
                  <span className="text-[10px] text-emerald-700 font-normal">
                    {isBn ? '৩টি সূচক সক্রিয়' : '3 active metrics'}
                  </span>
                </div>

                {/* 1. Mind Balance */}
                <div
                  onClick={() => setActiveTab('mind')}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    activeTab === 'mind'
                      ? 'bg-emerald-50/60 border-emerald-300 shadow-2xs'
                      : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-100/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-emerald-100/80 text-emerald-800 flex items-center justify-center shrink-0">
                      <Brain className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">
                        {isBn ? 'মানসিক ভারসাম্য (Mind Balance)' : 'Mind Balance'}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {isBn ? 'দৈনন্দিন স্ট্রেস ও ফোকাস' : 'Stress & mental clarity'}
                      </div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isBn ? 'সন্তোষজনক' : 'Good'}</span>
                  </div>
                </div>

                {/* 2. Sleep Quality */}
                <div
                  onClick={() => setActiveTab('sleep')}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    activeTab === 'sleep'
                      ? 'bg-amber-50/70 border-amber-300 shadow-2xs'
                      : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-100/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-amber-100/80 text-amber-800 flex items-center justify-center shrink-0">
                      <Moon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">
                        {isBn ? 'ঘুমের মান (Sleep Quality)' : 'Sleep Quality'}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {isBn ? 'গভীর রিকভারি ও বিশ্রাম' : 'Restorative rest cycles'}
                      </div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-full">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{isBn ? 'মনোযোগ প্রয়োজন' : 'Needs Attention'}</span>
                  </div>
                </div>

                {/* 3. Physical Vitality */}
                <div
                  onClick={() => setActiveTab('body')}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    activeTab === 'body'
                      ? 'bg-teal-50/70 border-teal-300 shadow-2xs'
                      : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-100/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-teal-100/80 text-teal-800 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">
                        {isBn ? 'শারীরিক শক্তি (Body Vitality)' : 'Body Vitality'}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {isBn ? 'মেটাবলিজম ও মুভমেন্ট' : 'Daily energy & nutrition'}
                      </div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 bg-teal-100/70 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isBn ? 'সক্রিয়' : 'Active'}</span>
                  </div>
                </div>
              </div>

              {/* Gentle Behavioral Coaching Footer Quote */}
              <div className="pt-2 text-center text-[11px] text-slate-500 italic border-t border-slate-100">
                {isBn
                  ? '“ছোট ছোট পরিবর্তনই দীর্ঘমেয়াদে সুস্থ জীবনের চাবিকাঠি।”'
                  : '“Gentle daily adjustments unlock lasting vitality.”'}
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
