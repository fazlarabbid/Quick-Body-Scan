import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Brain,
  Moon,
  TrendingUp,
  Activity,
  Zap,
  HeartHandshake,
  Scale,
  Utensils,
  Heart,
  Compass,
  Smile,
  Clock,
  Lock,
  Target,
  FileText,
} from 'lucide-react';
import { Language } from '../utils/translations';

interface HeroScreenProps {
  language: Language;
  onStartAssessment: () => void;
}

export const HeroScreen: React.FC<HeroScreenProps> = ({
  language,
  onStartAssessment,
}) => {
  const [activePreviewTab, setActivePreviewTab] = useState<'mind' | 'sleep' | 'body'>('mind');
  const isBn = language === 'bn';

  return (
    <div className="w-full bg-[#FAF8F3]">
      {/* ========================================================================= */}
      {/* 1. HERO & WELLNESS PREVIEW SECTION */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F3] via-[#F5F1E7]/50 to-[#FAF8F3] py-12 sm:py-16 lg:py-20 border-b border-[#EAE6DC]">
        {/* Ambient subtle glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[320px] bg-gradient-to-br from-[#B9CBB0]/25 via-[#EFF4ED]/30 to-transparent blur-3xl rounded-full"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* LEFT COLUMN: HERO CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF4ED] border border-[#D8E4D5]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#2F3B24]" />
                <span className="text-[12px] sm:text-[13px] font-semibold text-[#2F3B24] tracking-wide font-sans">
                  {isBn ? '🌿 হোলিস্টিক ওয়েলনেস অ্যাসেসমেন্ট' : '🌿 Holistic Wellness Assessment'}
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif-brand font-semibold text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.2] sm:leading-[1.16] text-[#22231F] tracking-tight">
                {isBn
                  ? 'নিজের যত্ন নেওয়ার প্রথম ধাপ—নিজের শরীর ও মনকে গভীরভাবে বোঝা।'
                  : 'The first step to self-care is understanding your body and mind deeply.'}
              </h1>

              {/* Supporting Text */}
              <p className="text-[15px] sm:text-[17px] text-[#686963] leading-relaxed font-sans max-w-2xl">
                {isBn
                  ? 'আপনার দৈনন্দিন শরীর, জীবনধারা, মুভমেন্ট, পুষ্টি, ঘুম, মানসিক চাপ, হাইড্রেশন এবং রিকভারি সম্পর্কে কয়েকটি সহজ প্রশ্নের উত্তর দিন এবং পেয়ে যান একটি সুনির্দিষ্ট ব্যক্তিগত ওয়েলনেস সামারি।'
                  : 'Answer a few simple questions about your body, lifestyle, movement, nutrition, sleep, stress, hydration, and recovery to get a personalized wellness summary.'}
              </p>

              {/* Primary CTA & Privacy Badge */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  id="hero-top-cta"
                  onClick={onStartAssessment}
                  className="group relative inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-[16px] bg-[#2F3B24] hover:bg-[#242E1C] active:bg-[#1C2416] text-white font-semibold text-[15px] sm:text-[16px] shadow-[0_1px_3px_rgba(34,35,31,0.08)] transition-all duration-150 cursor-pointer"
                >
                  <span>{isBn ? 'আপনার পার্সোনাল অ্যাসেসমেন্ট শুরু করুন →' : 'Start Your Personal Assessment →'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>

                <div className="flex items-center gap-2 text-[12px] font-semibold text-[#686963] bg-white px-3.5 py-2.5 rounded-[16px] border border-[#EAE6DC] shadow-[0_1px_2px_rgba(34,35,31,0.03)]">
                  <ShieldCheck className="w-4 h-4 text-[#3D5A32] shrink-0" />
                  <span>{isBn ? 'এআই বিশ্লেষিত ও মেমোরিতে সীমাবদ্ধ' : 'AI-Analyzed & Never Stored'}</span>
                </div>
              </div>

              {/* Micro-proofs Row */}
              <div className="pt-4 border-t border-[#EAE6DC] grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="flex items-start gap-2.5 p-3.5 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_2px_rgba(34,35,31,0.02)]">
                  <div className="w-7 h-7 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center shrink-0 mt-0.5 border border-[#D8E4D5]">
                    <Sparkles className="w-3.5 h-3.5 stroke-[1.75]" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-[#22231F] leading-tight">
                      {isBn ? 'সহজ ও স্পষ্ট ভাষা' : 'No Medical Jargon'}
                    </div>
                    <div className="text-[12px] text-[#686963] mt-0.5">
                      {isBn ? 'সহজ ও বোধগম্য ব্যাখ্যা' : 'Clear & friendly insights'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_2px_rgba(34,35,31,0.02)]">
                  <div className="w-7 h-7 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center shrink-0 mt-0.5 border border-[#D8E4D5]">
                    <Clock className="w-3.5 h-3.5 stroke-[1.75]" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-[#22231F] leading-tight">
                      {isBn ? 'সময় মাত্র ২–৩ মিনিট' : 'Takes 2–3 Minutes'}
                    </div>
                    <div className="text-[12px] text-[#686963] mt-0.5">
                      {isBn ? 'দ্রুত ও স্বাচ্ছন্দ্যময় ফ্লো' : 'Fast & effortless flow'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_2px_rgba(34,35,31,0.02)]">
                  <div className="w-7 h-7 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center shrink-0 mt-0.5 border border-[#D8E4D5]">
                    <Activity className="w-3.5 h-3.5 stroke-[1.75]" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-[#22231F] leading-tight">
                      {isBn ? 'লাইভ ওয়েলনেস স্কোর' : 'Live Wellness Score'}
                    </div>
                    <div className="text-[12px] text-[#686963] mt-0.5">
                      {isBn ? 'রিয়েল-টাইম স্ন্যাপশট' : 'Personalized metrics'}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: FLOATING PREVIEW CARD */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_4px_16px_rgba(34,35,31,0.06)] p-5 sm:p-6 space-y-5">
                
                {/* Header: Live Sample Flag */}
                <div className="flex items-center justify-between pb-3 border-b border-[#EAE6DC]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center border border-[#D8E4D5]">
                      <HeartHandshake className="w-4 h-4 stroke-[1.75]" />
                    </div>
                    <div>
                      <div className="text-[12px] font-semibold uppercase tracking-wider text-[#22231F]">
                        {isBn ? 'ওয়েলনেস ওভারভিউ' : 'Wellness Overview'}
                      </div>
                      <div className="text-[12px] text-[#686963]">
                        {isBn ? 'হোলিস্টিক ব্লুপ্রিন্ট স্যাম্পল' : 'Holistic Blueprint Sample'}
                      </div>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EFF4ED] text-[#2F3B24] text-[11px] font-semibold border border-[#D8E4D5]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2F3B24]" />
                    <span>{isBn ? 'লাইভ স্যাম্পল' : 'Live Sample'}</span>
                  </div>
                </div>

                {/* Score Dial Hero */}
                <div className="p-4 rounded-[16px] bg-[#FAF8F3] border border-[#EAE6DC] flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2F3B24] flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-[#2F3B24]" />
                      {isBn ? 'ওভারঅল ওয়েলনেস স্কোর' : 'Overall Wellness Score'}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[32px] sm:text-[36px] font-semibold text-[#22231F] tracking-tight font-serif-brand">
                        {isBn ? '৮২%' : '82%'}
                      </span>
                      <span className="text-[12px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">
                        {isBn ? 'উন্নত ও সুষম' : 'Optimal'}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#686963] leading-tight pt-0.5">
                      {isBn ? 'শরীর ও মনের চমৎকার সামঞ্জস্য' : 'Harmonious lifestyle balance'}
                    </p>
                  </div>

                  <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        className="stroke-[#EAE6DC]"
                        strokeWidth="3.5"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        stroke="#2F3B24"
                        strokeWidth="3.5"
                        strokeDasharray="94.2"
                        strokeDashoffset="16.9"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <Activity className="w-4 h-4 text-[#2F3B24]" />
                    </div>
                  </div>
                </div>

                {/* Key Pillars */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#686963] flex items-center justify-between">
                    <span>{isBn ? 'মূল স্বাস্থ্য স্তম্ভসমূহ' : 'Key Health Pillars'}</span>
                    <span className="text-[11px] text-[#2F3B24] font-medium">
                      {isBn ? '৩টি সূচক সক্রিয়' : '3 active metrics'}
                    </span>
                  </div>

                  {/* Mind Balance */}
                  <div
                    onClick={() => setActivePreviewTab('mind')}
                    className={`p-3 rounded-[12px] border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      activePreviewTab === 'mind'
                        ? 'bg-[#EFF4ED] border-[#B9CBB0]'
                        : 'bg-[#FAF8F3] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-[8px] bg-white text-[#2F3B24] flex items-center justify-center shrink-0 border border-[#EAE6DC]">
                        <Brain className="w-4 h-4 stroke-[1.75]" />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-[#22231F]">
                          {isBn ? 'মানসিক ভারসাম্য (Mind Balance)' : 'Mind Balance'}
                        </div>
                        <div className="text-[12px] text-[#686963]">
                          {isBn ? 'দৈনন্দিন স্ট্রেস ও ফোকাস' : 'Stress & mental clarity'}
                        </div>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-[#2E4624]" />
                      <span>{isBn ? 'সন্তোষজনক' : 'Good'}</span>
                    </div>
                  </div>

                  {/* Sleep Quality */}
                  <div
                    onClick={() => setActivePreviewTab('sleep')}
                    className={`p-3 rounded-[12px] border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      activePreviewTab === 'sleep'
                        ? 'bg-[#FCF6EC] border-[#F3E0C1]'
                        : 'bg-[#FAF8F3] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-[8px] bg-white text-[#8A5A12] flex items-center justify-center shrink-0 border border-[#EAE6DC]">
                        <Moon className="w-4 h-4 stroke-[1.75]" />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-[#22231F]">
                          {isBn ? 'ঘুমের মান (Sleep Quality)' : 'Sleep Quality'}
                        </div>
                        <div className="text-[12px] text-[#686963]">
                          {isBn ? 'গভীর রিকভারি ও বিশ্রাম' : 'Restorative rest cycles'}
                        </div>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#8A5A12] bg-[#FCF6EC] border border-[#F3E0C1] px-2 py-0.5 rounded-full">
                      <AlertCircle className="w-3 h-3 text-[#8A5A12]" />
                      <span>{isBn ? 'মনোযোগ প্রয়োজন' : 'Needs Attention'}</span>
                    </div>
                  </div>

                  {/* Physical Vitality */}
                  <div
                    onClick={() => setActivePreviewTab('body')}
                    className={`p-3 rounded-[12px] border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      activePreviewTab === 'body'
                        ? 'bg-[#EFF4ED] border-[#B9CBB0]'
                        : 'bg-[#FAF8F3] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-[8px] bg-white text-[#2F3B24] flex items-center justify-center shrink-0 border border-[#EAE6DC]">
                        <TrendingUp className="w-4 h-4 stroke-[1.75]" />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-[#22231F]">
                          {isBn ? 'শারীরিক শক্তি (Body Vitality)' : 'Body Vitality'}
                        </div>
                        <div className="text-[12px] text-[#686963]">
                          {isBn ? 'মেটাবলিজম ও মুভমেন্ট' : 'Daily energy & nutrition'}
                        </div>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-[#2E4624]" />
                      <span>{isBn ? 'সক্রিয়' : 'Active'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 text-center text-[12px] text-[#686963] italic border-t border-[#EAE6DC]">
                  {isBn
                    ? '“ছোট ছোট পরিবর্তনই দীর্ঘমেয়াদে সুস্থ জীবনের চাবিকাঠি।”'
                    : '“Gentle daily adjustments unlock lasting vitality.”'}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. HOW THIS CAN HELP YOUR LIFE (5 Benefit Points, No Medical Claims) */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFF4ED] text-[#2F3B24] border border-[#D8E4D5] text-[12px] font-semibold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>{isBn ? 'আপনার উপকারে যেভাবে আসবে' : 'How This Helps Your Life'}</span>
            </div>
            <h2 className="font-serif-brand font-semibold text-[26px] sm:text-[32px] lg:text-[36px] text-[#22231F] tracking-tight">
              {isBn
                ? 'আপনার অভ্যাসকে বুঝুন। গড়ে তুলুন স্বাস্থ্যসম্মত পছন্দ।'
                : 'Understand Your Habits. Make Better Everyday Choices.'}
            </h2>
            <p className="text-[14px] sm:text-[16px] text-[#686963] leading-relaxed">
              {isBn
                ? 'একটি সুষম ও বাস্তবসম্মত জীবনধারা গড়ে তোলার জন্য আপনার দৈনন্দিন রুটিনের স্পষ্ট ধারণা পাওয়া জরুরি—কোনো ডাক্তারি বিচার ছাড়া।'
                : 'A supportive, non-judgmental look into your daily rhythms — no medical diagnosis, just clear personal insights.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {/* Point 1 */}
            <div className="p-6 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center border border-[#D8E4D5] font-semibold">
                <Activity className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#22231F]">
                {isBn ? '১. বর্তমান সুস্থতার সামগ্রিক চিত্র জানুন' : '1. Understand Your Current Wellness'}
              </h3>
              <p className="text-[13px] sm:text-[14px] text-[#686963] leading-relaxed">
                {isBn
                  ? 'আপনার শক্তি, ঘুম, শারীরিক সচলতা ও পুষ্টি আজ কোন পর্যায়ে রয়েছে তার একটি স্বচ্ছ ও সমন্বিত মূল্যায়ন পান।'
                  : 'Gain a clear, multidimensional look at where your energy, sleep, movement, and nutrition stand today.'}
              </p>
            </div>

            {/* Point 2 */}
            <div className="p-6 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#FCF6EC] text-[#8A5A12] flex items-center justify-center border border-[#F3E0C1] font-semibold">
                <AlertCircle className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#22231F]">
                {isBn ? '২. যে ক্ষেত্রগুলোতে নজর দেওয়া প্রয়োজন' : '2. Find Areas That Need Attention'}
              </h3>
              <p className="text-[13px] sm:text-[14px] text-[#686963] leading-relaxed">
                {isBn
                  ? 'ঘুমের ঘাটতি, কম পানি পান বা অতিরিক্ত বসে থাকার মতো ছোট ছোট অভ্যাসগুলো চিহ্নিত করুন যা আপনার উদ্যম কমিয়ে দিতে পারে।'
                  : 'Identify subtle lifestyle friction points in sleep, hydration, sitting time, or stress before they accumulate.'}
              </p>
            </div>

            {/* Point 3 */}
            <div className="p-6 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center border border-[#D8E4D5] font-semibold">
                <Sparkles className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#22231F]">
                {isBn ? '৩. ব্যক্তিগত পরামর্শ ও গাইডলাইন' : '3. Get Personalized Recommendations'}
              </h3>
              <p className="text-[13px] sm:text-[14px] text-[#686963] leading-relaxed">
                {isBn
                  ? 'আপনার নির্দিষ্ট শারীরিক গঠন ও দৈনন্দিন রুটিনের সাথে সামঞ্জস্য রেখে তৈরি ব্যবহারিক টিপস ও নির্দেশনা।'
                  : 'Receive tailored, non-judgmental guidance adapted to your specific daily routine and personal goals.'}
              </p>
            </div>

            {/* Point 4 */}
            <div className="p-6 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center border border-[#D8E4D5] font-semibold">
                <Smile className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#22231F]">
                {isBn ? '৪. উন্নত দৈনন্দিন অভ্যাস গড়ে তুলুন' : '4. Build Better Daily Habits'}
              </h3>
              <p className="text-[13px] sm:text-[14px] text-[#686963] leading-relaxed">
                {isBn
                  ? 'কঠিন নিয়মের বদলে বাস্তবসম্মত ও টেকসই ছোট ছোট পরিবর্তন আয়ত্ত করুন যা দীর্ঘমেয়াদে কার্যকর থাকে।'
                  : 'Practical, evidence-informed habit suggestions designed for sustainable everyday consistency.'}
              </p>
            </div>

            {/* Point 5 */}
            <div className="p-6 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3 md:col-span-2 lg:col-span-2">
              <div className="w-10 h-10 rounded-[12px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center border border-[#D8E4D5] font-semibold">
                <TrendingUp className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#22231F]">
                {isBn ? '৫. আপনার অগ্রগতি ও পরিবর্তন পর্যবেক্ষণ করুন' : '5. Track Your Progress'}
              </h3>
              <p className="text-[13px] sm:text-[14px] text-[#686963] leading-relaxed">
                {isBn
                  ? 'আপনার সুস্থতার প্রাথমিক ভিত্তি তৈরি করে নিন এবং পরবর্তীতে নতুন অভ্যাসের মাধ্যমে যে ইতিবাচক উন্নতি আসছে তা লক্ষ করুন।'
                  : 'Establish your personal wellness baseline and monitor meaningful lifestyle improvements and vitality over time.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. "HOW IT WORKS" — 4-STEP VISUAL OVERVIEW */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-18 bg-white border-y border-[#EAE6DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFF4ED] text-[#2F3B24] border border-[#D8E4D5] text-[12px] font-semibold uppercase tracking-wider">
              <Target className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>{isBn ? 'যেভাবে কাজ করে' : 'How It Works'}</span>
            </div>
            <h2 className="font-serif-brand font-semibold text-[26px] sm:text-[32px] lg:text-[36px] text-[#22231F] tracking-tight">
              {isBn ? '৪টি সহজ ধাপে সম্পূর্ণ মূল্যায়ন' : '4 Gentle Steps to Your Full Assessment'}
            </h2>
            <p className="text-[14px] sm:text-[16px] text-[#686963]">
              {isBn
                ? 'সহজ ও ধাপে ধাপে সংগঠিত প্রশ্নমালা—যাতে আপনি খুব দ্রুত আপনার তথ্য প্রদান করতে পারেন।'
                : 'A clean, guided 4-step progression designed to take just 2–3 minutes.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Step 01 */}
            <div className="p-5 rounded-[16px] bg-[#FAF8F3] border border-[#EAE6DC] space-y-3">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#2F3B24] flex items-center justify-between">
                <span>01</span>
                <Scale className="w-4 h-4 text-[#2F3B24] stroke-[1.75]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#22231F]">
                {isBn ? '০১. আপনার শরীর (Your Body)' : '01. Your Body'}
              </h3>
              <p className="text-[13px] text-[#686963] leading-relaxed">
                {isBn
                  ? 'প্রাথমিক শারীরিক তথ্য, মাপজোখ ও ঐচ্ছিক বডি ফটো।'
                  : 'Basic body info, biometric dimensions, and optional posture photos.'}
              </p>
            </div>

            {/* Step 02 */}
            <div className="p-5 rounded-[16px] bg-[#FAF8F3] border border-[#EAE6DC] space-y-3">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#2F3B24] flex items-center justify-between">
                <span>02</span>
                <Activity className="w-4 h-4 text-[#2F3B24] stroke-[1.75]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#22231F]">
                {isBn ? '০২. জীবনধারা ও মুভমেন্ট' : '02. Lifestyle & Movement'}
              </h3>
              <p className="text-[13px] text-[#686963] leading-relaxed">
                {isBn
                  ? 'দৈনন্দিন কায়িক শ্রম, মূল লক্ষ্য ও শরীরচর্চার ধরন ও পরিবেশ।'
                  : 'Daily activity level, primary goal, exercise frequency, type, and location.'}
              </p>
            </div>

            {/* Step 03 */}
            <div className="p-5 rounded-[16px] bg-[#FAF8F3] border border-[#EAE6DC] space-y-3">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#2F3B24] flex items-center justify-between">
                <span>03</span>
                <Utensils className="w-4 h-4 text-[#2F3B24] stroke-[1.75]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#22231F]">
                {isBn ? '০৩. আপনার পুষ্টি (Nutrition)' : '03. Your Nutrition'}
              </h3>
              <p className="text-[13px] text-[#686963] leading-relaxed">
                {isBn
                  ? 'প্রোটিন গ্রহণ, পছন্দের খাদ্য তালিকা ও আহারের সময়ানুবর্তিতা।'
                  : 'Protein intake servings, preferred food sources, and meal consistency.'}
              </p>
            </div>

            {/* Step 04 */}
            <div className="p-5 rounded-[16px] bg-[#FAF8F3] border border-[#EAE6DC] space-y-3">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#2F3B24] flex items-center justify-between">
                <span>04</span>
                <Heart className="w-4 h-4 text-[#2F3B24] stroke-[1.75]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#22231F]">
                {isBn ? '০৪. রিকভারি ও সুস্বাস্থ্য' : '04. Recovery & Health'}
              </h3>
              <p className="text-[13px] text-[#686963] leading-relaxed">
                {isBn
                  ? 'ঘুমের মান, মানসিক চাপ, পানি পান, বসে থাকার সময় ও ঐচ্ছিক স্বাস্থ্য পরিমাপ।'
                  : 'Sleep hours, stress level, hydration, sitting time, habits, and optional health metrics.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. "WHAT USERS WILL PROVIDE" SECTION (Info Only, No Live Forms) */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFF4ED] text-[#2F3B24] border border-[#D8E4D5] text-[12px] font-semibold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>{isBn ? 'প্রয়োজনীয় তথ্যাবলীর বিবরণ' : 'What You Will Provide'}</span>
            </div>
            <h2 className="font-serif-brand font-semibold text-[26px] sm:text-[32px] lg:text-[36px] text-[#22231F] tracking-tight">
              {isBn ? 'যেসব তথ্যের ভিত্তিতে তৈরি হবে আপনার সারসংক্ষেপ' : 'What Information Is Included'}
            </h2>
            <p className="text-[14px] sm:text-[16px] text-[#686963]">
              {isBn
                ? 'নিচের ক্ষেত্রগুলো থেকে সহজ কিছু তথ্য নেওয়ার মাধ্যমে আপনার সামগ্রিক জীবনধারার একটি ব্যালান্স তৈরি করা হয়।'
                : 'A transparent preview of what you will answer — clean, concise, with optional sections.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {/* Card 1: Your Body */}
            <div className="p-6 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center font-semibold border border-[#D8E4D5]">
                    <Scale className="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#22231F]">
                    {isBn ? 'আপনার শারীরিক পরিমাপ (Your Body)' : 'Your Body'}
                  </h3>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#686963] bg-[#FAF8F3] border border-[#EAE6DC] px-2.5 py-0.5 rounded-full">
                  Step 1
                </span>
              </div>
              <ul className="space-y-2 text-[13px] sm:text-[14px] text-[#686963]">
                <li className="flex items-center justify-between gap-2 border-b border-[#FAF8F3] pb-1.5">
                  <span>{isBn ? 'বয়স, উচ্চতা ও ওজন' : 'Age, Height, and Weight'}</span>
                  <span className="text-[11px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">{isBn ? 'প্রয়োজনীয়' : 'Required'}</span>
                </li>
                <li className="flex items-center justify-between gap-2 border-b border-[#FAF8F3] pb-1.5">
                  <span>{isBn ? 'হিসাব গণনার জন্য জেন্ডার অপশন' : 'Sex for Body Calculations'}</span>
                  <span className="text-[11px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">{isBn ? 'প্রয়োজনীয়' : 'Required'}</span>
                </li>
                <li className="flex items-center justify-between gap-2 border-b border-[#FAF8F3] pb-1.5">
                  <span>{isBn ? 'কোমরের পরিধি (Waist Circumference)' : 'Waist Circumference'}</span>
                  <span className="text-[11px] font-semibold text-[#686963] bg-[#FAF8F3] border border-[#EAE6DC] px-2 py-0.5 rounded-full">{isBn ? 'ঐচ্ছিক' : 'Optional'}</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>{isBn ? 'বডি ছবি (১–৪টি ভিউ)' : 'Full-Body Photos (1–4 Views)'}</span>
                  <span className="text-[11px] font-semibold text-[#686963] bg-[#FAF8F3] border border-[#EAE6DC] px-2 py-0.5 rounded-full">{isBn ? 'ঐচ্ছিক' : 'Optional'}</span>
                </li>
              </ul>
            </div>

            {/* Card 2: Lifestyle & Movement */}
            <div className="p-6 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center font-semibold border border-[#D8E4D5]">
                    <Activity className="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#22231F]">
                    {isBn ? 'জীবনধারা ও মুভমেন্ট (Lifestyle)' : 'Lifestyle & Movement'}
                  </h3>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#686963] bg-[#FAF8F3] border border-[#EAE6DC] px-2.5 py-0.5 rounded-full">
                  Step 2
                </span>
              </div>
              <ul className="space-y-2 text-[13px] sm:text-[14px] text-[#686963]">
                <li className="flex items-center justify-between gap-2 border-b border-[#FAF8F3] pb-1.5">
                  <span>{isBn ? 'দৈনন্দিন কায়িক সচলতার মাত্রা' : 'Daily Activity Level'}</span>
                  <span className="text-[11px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">{isBn ? 'প্রয়োজনীয়' : 'Required'}</span>
                </li>
                <li className="flex items-center justify-between gap-2 border-b border-[#FAF8F3] pb-1.5">
                  <span>{isBn ? 'মূল ওয়েলনেস লক্ষ্য (Primary Goal)' : 'Primary Wellness Goal'}</span>
                  <span className="text-[11px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">{isBn ? 'প্রয়োজনীয়' : 'Required'}</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>{isBn ? 'শরীরচর্চার ফ্রিকোয়েন্সি, ধরন ও স্থান' : 'Exercise Frequency, Type & Location'}</span>
                  <span className="text-[11px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">{isBn ? 'প্রয়োজনীয়' : 'Required'}</span>
                </li>
              </ul>
            </div>

            {/* Card 3: Nutrition */}
            <div className="p-6 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center font-semibold border border-[#D8E4D5]">
                    <Utensils className="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#22231F]">
                    {isBn ? 'আপনার পুষ্টি (Nutrition)' : 'Your Nutrition'}
                  </h3>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#686963] bg-[#FAF8F3] border border-[#EAE6DC] px-2.5 py-0.5 rounded-full">
                  Step 3
                </span>
              </div>
              <ul className="space-y-2 text-[13px] sm:text-[14px] text-[#686963]">
                <li className="flex items-center justify-between gap-2 border-b border-[#FAF8F3] pb-1.5">
                  <span>{isBn ? 'দৈনিক প্রোটিন গ্রহণের পরিমাণ (Servings)' : 'Protein Servings Per Day'}</span>
                  <span className="text-[11px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">{isBn ? 'প্রয়োজনীয়' : 'Required'}</span>
                </li>
                <li className="flex items-center justify-between gap-2 border-b border-[#FAF8F3] pb-1.5">
                  <span>{isBn ? 'নিয়মিত খাওয়া খাদ্য উৎসসমূহ' : 'Common Protein Food Sources'}</span>
                  <span className="text-[11px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">{isBn ? 'প্রয়োজনীয়' : 'Required'}</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>{isBn ? 'খাবারের সময়সূচীর ধারাবাহিকতা' : 'Meal Time Regularity & Consistency'}</span>
                  <span className="text-[11px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">{isBn ? 'প্রয়োজনীয়' : 'Required'}</span>
                </li>
              </ul>
            </div>

            {/* Card 4: Recovery & Health */}
            <div className="p-6 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center font-semibold border border-[#D8E4D5]">
                    <Heart className="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#22231F]">
                    {isBn ? 'রিকভারি ও স্বাস্থ্য অভ্যাস' : 'Recovery & Health'}
                  </h3>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#686963] bg-[#FAF8F3] border border-[#EAE6DC] px-2.5 py-0.5 rounded-full">
                  Step 4
                </span>
              </div>
              <ul className="space-y-2 text-[13px] sm:text-[14px] text-[#686963]">
                <li className="flex items-center justify-between gap-2 border-b border-[#FAF8F3] pb-1.5">
                  <span>{isBn ? 'ঘুমের সময় ও ঘুম ভাঙার অনুভূতি' : 'Sleep Duration & Morning Energy'}</span>
                  <span className="text-[11px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">{isBn ? 'প্রয়োজনীয়' : 'Required'}</span>
                </li>
                <li className="flex items-center justify-between gap-2 border-b border-[#FAF8F3] pb-1.5">
                  <span>{isBn ? 'স্ট্রেস লেভেল, পানি পান ও বসে থাকার সময়' : 'Stress, Hydration & Daily Sitting'}</span>
                  <span className="text-[11px] font-semibold text-[#2E4624] bg-[#EFF5EC] border border-[#D4E5CE] px-2 py-0.5 rounded-full">{isBn ? 'প্রয়োজনীয়' : 'Required'}</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>{isBn ? 'ঐচ্ছিক স্বাস্থ্য পরিমাপ (BP, Glucose, HbA1c, etc.)' : 'Optional Health Metrics (BP, Glucose, etc.)'}</span>
                  <span className="text-[11px] font-semibold text-[#686963] bg-[#FAF8F3] border border-[#EAE6DC] px-2 py-0.5 rounded-full">{isBn ? 'ঐচ্ছিক' : 'Optional'}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. QUICK BENEFITS (Compact Cards) */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 bg-[#F5F1E7]/50 border-t border-[#EAE6DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Quick Assessment */}
            <div className="p-5 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_2px_rgba(34,35,31,0.03)] space-y-2">
              <div className="w-8 h-8 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center font-semibold border border-[#D8E4D5]">
                <Clock className="w-4 h-4 stroke-[1.75]" />
              </div>
              <h4 className="text-[14px] font-semibold text-[#22231F]">
                {isBn ? 'দ্রুত অ্যাসেসমেন্ট' : 'Quick Assessment'}
              </h4>
              <p className="text-[12px] text-[#686963]">
                {isBn ? 'মাত্র ২–৩ মিনিটে পূর্ণাঙ্গ তথ্য প্রদান ও তাৎক্ষণিক মূল্যায়ন।' : 'Takes only 2–3 minutes with a smooth, effortless question flow.'}
              </p>
            </div>

            {/* Personalized Insights */}
            <div className="p-5 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_2px_rgba(34,35,31,0.03)] space-y-2">
              <div className="w-8 h-8 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center font-semibold border border-[#D8E4D5]">
                <Sparkles className="w-4 h-4 stroke-[1.75]" />
              </div>
              <h4 className="text-[14px] font-semibold text-[#22231F]">
                {isBn ? 'ব্যক্তিগত পর্যবেক্ষণ' : 'Personalized Insights'}
              </h4>
              <p className="text-[12px] text-[#686963]">
                {isBn ? 'আপনার সুনির্দিষ্ট দৈনন্দিন অভ্যাস ও লক্ষ্য অনুযায়ী গণনা।' : 'Real-time evaluation calculated specifically from your daily habits.'}
              </p>
            </div>

            {/* Simple & Practical */}
            <div className="p-5 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_2px_rgba(34,35,31,0.03)] space-y-2">
              <div className="w-8 h-8 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center font-semibold border border-[#D8E4D5]">
                <Smile className="w-4 h-4 stroke-[1.75]" />
              </div>
              <h4 className="text-[14px] font-semibold text-[#22231F]">
                {isBn ? 'সহজ ও বাস্তবসম্মত' : 'Simple & Practical'}
              </h4>
              <p className="text-[12px] text-[#686963]">
                {isBn ? 'জটিল পরিভাষা এড়িয়ে জীবনধারায় সহজে প্রয়োগযোগ্য পরামর্শ।' : 'Clear, actionable habits without complex medical jargon.'}
              </p>
            </div>

            {/* Privacy Focused */}
            <div className="p-5 rounded-[16px] bg-white border border-[#EAE6DC] shadow-[0_1px_2px_rgba(34,35,31,0.03)] space-y-2">
              <div className="w-8 h-8 rounded-[10px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center font-semibold border border-[#D8E4D5]">
                <Lock className="w-4 h-4 stroke-[1.75]" />
              </div>
              <h4 className="text-[14px] font-semibold text-[#22231F]">
                {isBn ? 'গোপনীয়তা সুরক্ষিত' : 'Privacy Focused'}
              </h4>
              <p className="text-[12px] text-[#686963]">
                {isBn ? 'এককালীন নিরাপদ এআই মূল্যায়ন; কোনো সার্ভার ডিস্কে জমা রাখা হয় না।' : 'Secure one-time AI evaluation; never stored or profiled on disk.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. FINAL CTA SECTION */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-[#FAF8F3] border-t border-[#EAE6DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFF4ED] text-[#2F3B24] border border-[#D8E4D5] text-[12px] font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>{isBn ? 'শুরু করুন আজই' : 'Get Started'}</span>
          </div>

          <h2 className="font-serif-brand font-semibold text-[28px] sm:text-[36px] text-[#22231F] tracking-tight">
            {isBn
              ? 'নিজের শরীর ও মনকে আরও গভীরভাবে বুঝতে প্রস্তুত?'
              : 'Ready to understand your wellness better?'}
          </h2>

          <p className="text-[15px] sm:text-[17px] text-[#686963] leading-relaxed max-w-xl mx-auto">
            {isBn
              ? 'কয়েকটি সহজ প্রশ্নের উত্তর দিন এবং আপনার ব্যক্তিগত ওয়েলনেস সামারি তৈরি করুন।'
              : 'Start with a few simple questions and create your personalized wellness summary.'}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              id="hero-bottom-cta"
              onClick={onStartAssessment}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-[16px] bg-[#2F3B24] hover:bg-[#242E1C] active:bg-[#1C2416] text-white font-semibold text-[15px] sm:text-[16px] shadow-[0_1px_3px_rgba(34,35,31,0.08)] transition-all duration-150 cursor-pointer w-full sm:w-auto"
            >
              <span>{isBn ? 'আপনার পার্সোনাল অ্যাসেসমেন্ট শুরু করুন →' : 'Start Your Personal Assessment →'}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[12px] text-[#686963] pt-2">
            <ShieldCheck className="w-4 h-4 text-[#3D5A32]" />
            <span>{isBn ? 'নিরাপদ এককালীন এআই বিশ্লেষণ • কোনো সাইন-আপের প্রয়োজন নেই' : 'Secure one-time AI evaluation • No account sign-up needed'}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
);
};
