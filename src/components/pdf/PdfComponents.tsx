import React from 'react';

// =========================================================================
// COLOR SYSTEM (Professional Editorial & Longevity Deliverable)
// High-legibility slate neutrals + clean semantic tones + forest emerald
// =========================================================================
export const PDF_COLORS = {
  bg: '#F8FAFC',
  cardBg: '#FFFFFF',
  cardBorder: '#E2E8F0',
  cardBorderLight: '#F1F5F9',

  // High contrast typography
  inkPrimary: '#0F172A',       // Slate 900: Crisp titles and primary values
  inkSecondary: '#334155',     // Slate 700: High-legibility body & labels
  inkMuted: '#64748B',         // Slate 500: Subtitles, footnotes & metadata

  // Brand Forest Theme
  olive: '#1E3A2F',            // Deep botanical emerald / slate forest
  oliveDark: '#142720',
  oliveLight: '#E8F2EC',
  oliveTint: '#F4F8F5',

  // Semantic Alert & Progress States
  success: '#166534',
  successBg: '#F0FDF4',
  successBorder: '#BBF7D0',

  attention: '#9A3412',        // Amber / Rust 800
  attentionBg: '#FFF7ED',
  attentionBorder: '#FED7AA',

  risk: '#991B1B',             // Crimson 800
  riskBg: '#FEF2F2',
  riskBorder: '#FECACA',

  badgeBg: '#F1F5F9',
  badgeText: '#334155',
  badgeBorder: '#CBD5E1',
};

// =========================================================================
// SVG ICONS (16-20px, crisp 2.2px stroke)
// =========================================================================
export const Icons = {
  CheckCircle: ({ color = PDF_COLORS.success, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  OpportunityTarget: ({ color = PDF_COLORS.attention, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  TrendUp: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ),
  Activity: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
  Sun: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  ),
  Shield: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Heart: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  Droplet: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  Utensils: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
      <path d="M15 2v14" />
      <path d="M12 16h6" />
      <path d="M15 16v6" />
      <path d="M6 2v20" />
      <path d="M6 2a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3" />
    </svg>
  ),
  Calendar: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  CheckSquare: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  ),
  FileText: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  Clock: ({ color = PDF_COLORS.olive, size = 16 }: { color?: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
};

// =========================================================================
// HEADER SYSTEM — EXACTLY IDENTICAL ON ALL 5 PAGES (Issue 6 Fix)
// =========================================================================
export const ReportHeader: React.FC<{
  isBn: boolean;
  userMeta: string;
  isPageOne?: boolean;
}> = ({ isBn, userMeta }) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: `2px solid ${PDF_COLORS.cardBorder}`,
      paddingBottom: '10px',
      marginBottom: '12px',
      height: '48px',
      boxSizing: 'border-box',
      width: '100%',
    }}
  >
    {/* Left Logo + Brand */}
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div
        style={{
          width: '34px',
          height: '34px',
          backgroundColor: PDF_COLORS.olive,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontWeight: 900,
          fontSize: '17px',
          boxShadow: '0 1px 3px rgba(15, 23, 42, 0.12)',
          flexShrink: 0,
        }}
      >
        Q
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 style={{ fontSize: '15px', fontWeight: 900, margin: 0, color: PDF_COLORS.inkPrimary, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
          {isBn ? 'কুইক বডি স্ক্যান' : 'QUICK BODY SCAN'}
        </h1>
        <p style={{ margin: '2px 0 0 0', fontSize: '9.5px', color: PDF_COLORS.inkSecondary, fontWeight: 700, letterSpacing: '0.04em', lineHeight: 1 }}>
          {isBn ? 'ব্যক্তিগত সুস্থতা ও ৩০ দিনের অ্যাকশন ব্লুপ্রিন্ট' : 'PERSONAL WELLNESS & 30-DAY ACTION BLUEPRINT'}
        </p>
      </div>
    </div>

    {/* Right Metadata Badge & Info - Precisely Centered Vertically */}
    <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', gap: '4px' }}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#F1F5F9',
          color: '#334155',
          fontSize: '9.5px',
          fontWeight: 800,
          padding: '4px 10px',
          borderRadius: '12px',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          border: `1px solid ${PDF_COLORS.cardBorder}`,
          lineHeight: '1',
          boxSizing: 'border-box',
        }}
      >
        {isBn ? 'গোপনীয় ও ব্যক্তিগত' : 'CONFIDENTIAL & PERSONALIZED'}
      </div>
      <div style={{ fontSize: '10px', color: PDF_COLORS.inkSecondary, fontWeight: 600, lineHeight: 1.2 }}>
        {userMeta}
      </div>
    </div>
  </div>
);

// =========================================================================
// FOOTER SYSTEM — EXACTLY IDENTICAL ON ALL 5 PAGES
// =========================================================================
export const ReportFooter: React.FC<{
  isBn: boolean;
  pageNum: number;
  toBnDigit?: (n: number | string) => string;
}> = ({
  isBn,
  pageNum,
  toBnDigit = (n) => String(n),
}) => (
  <div
    style={{
      borderTop: `1px solid ${PDF_COLORS.cardBorder}`,
      paddingTop: '8px',
      marginTop: 'auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '9.5px',
      color: PDF_COLORS.inkSecondary,
      fontWeight: 600,
      height: '28px',
      boxSizing: 'border-box',
      width: '100%',
    }}
  >
    <span style={{ color: PDF_COLORS.inkPrimary, fontWeight: 700 }}>
      {isBn ? 'Quick Body Scan™ • ব্যক্তিগত সুস্থতা ও অ্যাকশন ব্লুপ্রিন্ট' : 'Quick Body Scan™ • Personal Wellness & Action Blueprint'}
    </span>
    <span style={{ color: PDF_COLORS.inkSecondary, fontStyle: 'italic' }}>
      {isBn ? 'ব্যক্তিগত সুস্থতা নির্দেশিকা • শিক্ষামূলক ও অভ্যাস-ভিত্তিক, কোনো চিকিৎসা পরামর্শ নয়' : 'Personal Wellness Guidance • Educational & Habit-Focused, Not Medical Advice'}
    </span>
    <span
      style={{
        fontWeight: 800,
        color: PDF_COLORS.olive,
        backgroundColor: PDF_COLORS.oliveLight,
        padding: '2px 10px',
        borderRadius: '10px',
        fontSize: '9.5px',
        border: `1px solid ${PDF_COLORS.cardBorder}`,
      }}
    >
      {isBn ? `পৃষ্ঠা ${toBnDigit(pageNum)} / ৫` : `Page ${pageNum} of 5`}
    </span>
  </div>
);

// =========================================================================
// HERO WELLNESS SCORE PROGRESS RING / BADGE (Issue 1 & 2 Alignment Fix)
// =========================================================================
export const HeroScoreBadge: React.FC<{
  score: number;
  ratingText: string;
  isBn: boolean;
  scoreFormatted: string | number;
}> = ({ score, ratingText, isBn, scoreFormatted }) => {
  const radius = 31;
  const strokeWidth = 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (Math.min(100, Math.max(0, score)) / 100) * circumference;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        backgroundColor: PDF_COLORS.oliveTint,
        border: `1px solid ${PDF_COLORS.cardBorder}`,
        borderRadius: '12px',
        padding: '8px 14px',
        height: '84px',
        boxSizing: 'border-box',
        flexShrink: 0,
      }}
    >
      <div style={{ position: 'relative', width: '68px', height: '68px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="68" height="68" viewBox="0 0 74 74" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="37"
            cy="37"
            r={radius}
            stroke="#CBD5E1"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx="37"
            cy="37"
            r={radius}
            stroke={PDF_COLORS.olive}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>
        <div style={{ position: 'absolute', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '20px', fontWeight: 900, color: PDF_COLORS.inkPrimary, lineHeight: '1', fontFamily: "'Noto Serif Bengali', 'Georgia', serif" }}>
            {scoreFormatted}
          </span>
          <span style={{ fontSize: '8.5px', fontWeight: 800, color: PDF_COLORS.inkMuted, marginTop: '2px', lineHeight: '1' }}>
            {isBn ? '/১০০' : '/100'}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: '3px' }}>
        <div style={{ fontSize: '9px', fontWeight: 800, color: PDF_COLORS.inkSecondary, textTransform: 'uppercase', letterSpacing: '0.04em', lineHeight: '1.2', margin: 0, padding: 0 }}>
          {isBn ? 'সামগ্রিক ওয়েলনেস স্কোর' : 'WELLNESS SCORE'}
        </div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: PDF_COLORS.olive,
            color: '#FFFFFF',
            fontSize: '9px',
            fontWeight: 800,
            padding: '2.5px 8px',
            borderRadius: '5px',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            lineHeight: '1.2',
            boxSizing: 'border-box',
          }}
        >
          {ratingText}
        </div>
        <div style={{ fontSize: '9px', color: PDF_COLORS.inkSecondary, lineHeight: '1.25', maxWidth: '185px', marginTop: '1px' }}>
          {isBn
            ? 'শারীরিক গঠন, শক্তি, ঘুম ও অভ্যাসের সমন্বয়ে পরিমাপকৃত'
            : 'Calibrated across body composition, energy, and recovery'}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// BMI HORIZONTAL SPECTRUM GAUGE (Issue 3 & 4 Tag Padding Fix)
// =========================================================================
export const BmiGradientGauge: React.FC<{
  bmi: number;
  bmiFormatted: string | number;
  categoryBadge: string;
  isBn: boolean;
}> = ({ bmi, bmiFormatted, categoryBadge, isBn }) => {
  let badgeBg = PDF_COLORS.successBg;
  let badgeColor = PDF_COLORS.success;
  let badgeBorder = PDF_COLORS.successBorder;

  if (bmi < 18.5) {
    badgeBg = PDF_COLORS.attentionBg;
    badgeColor = PDF_COLORS.attention;
    badgeBorder = PDF_COLORS.attentionBorder;
  } else if (bmi >= 25 && bmi < 30) {
    badgeBg = PDF_COLORS.attentionBg;
    badgeColor = PDF_COLORS.attention;
    badgeBorder = PDF_COLORS.attentionBorder;
  } else if (bmi >= 30) {
    badgeBg = PDF_COLORS.riskBg;
    badgeColor = PDF_COLORS.risk;
    badgeBorder = PDF_COLORS.riskBorder;
  }

  const minScale = 15;
  const maxScale = 35;
  const clampedBmi = Math.min(maxScale, Math.max(minScale, bmi));
  const pointerPercent = ((clampedBmi - minScale) / (maxScale - minScale)) * 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
      {/* Header Row: Large number + category badge cleanly separated with ample padding */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <span style={{ fontSize: '26px', fontWeight: 900, color: PDF_COLORS.inkPrimary, lineHeight: '1', fontFamily: "'Noto Serif Bengali', 'Georgia', serif" }}>
            {bmiFormatted}
          </span>
          <span style={{ fontSize: '11px', fontWeight: 800, color: PDF_COLORS.inkSecondary }}>
            {isBn ? 'বিএমআই' : 'BMI'}
          </span>
        </div>
        <div
          style={{
            backgroundColor: badgeBg,
            color: badgeColor,
            border: `1px solid ${badgeBorder}`,
            fontSize: '9.5px',
            fontWeight: 800,
            padding: '3.5px 8px',
            borderRadius: '8px',
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            lineHeight: '1',
            boxSizing: 'border-box',
          }}
        >
          {categoryBadge}
        </div>
      </div>

      {/* Horizontal Spectrum Bar with Pointer */}
      <div style={{ position: 'relative', marginTop: '6px', marginBottom: '3px' }}>
        <div
          style={{
            height: '8px',
            borderRadius: '4px',
            display: 'flex',
            overflow: 'hidden',
            backgroundColor: '#CBD5E1',
          }}
        >
          {/* Underweight: 15-18.5 (17.5%) */}
          <div style={{ width: '17.5%', backgroundColor: '#FDBA74' }} title="Underweight" />
          {/* Healthy: 18.5-25.0 (32.5%) */}
          <div style={{ width: '32.5%', backgroundColor: '#4ADE80' }} title="Healthy" />
          {/* Overweight: 25.0-30.0 (25%) */}
          <div style={{ width: '25%', backgroundColor: '#FB923C' }} title="Overweight" />
          {/* Obese: 30.0-35.0 (25%) */}
          <div style={{ width: '25%', backgroundColor: '#F87171' }} title="Obese" />
        </div>

        {/* Pointer Needle */}
        <div
          style={{
            position: 'absolute',
            top: '-2px',
            left: `${pointerPercent}%`,
            transform: 'translateX(-50%)',
            width: '12px',
            height: '12px',
            backgroundColor: PDF_COLORS.inkPrimary,
            border: '2px solid #FFFFFF',
            borderRadius: '50%',
            boxShadow: '0 1px 3px rgba(15,23,42,0.4)',
          }}
        />
      </div>

      {/* Spectrum Scale Legend */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8.5px', color: PDF_COLORS.inkSecondary, fontWeight: 700 }}>
        <span>{isBn ? '<১৮.৫' : '<18.5'}</span>
        <span>{isBn ? '১৮.৫–২৪.৯' : '18.5–24.9'}</span>
        <span>{isBn ? '২৫.০–২৯.৯' : '25.0–29.9'}</span>
        <span>{isBn ? '৩০.০+' : '30.0+'}</span>
      </div>
    </div>
  );
};

// =========================================================================
// REUSABLE DOMAIN PROGRESS BAR COMPONENT
// =========================================================================
export const DomainProgressBar: React.FC<{
  label: string;
  score: number;
  maxScore: number;
  assessed: boolean;
  isLowest?: boolean;
  scoreDisplay: string;
}> = ({ label, score, maxScore, assessed, isLowest = false, scoreDisplay }) => {
  const pct = Math.min(100, Math.max(0, (score / maxScore) * 100));

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        backgroundColor: isLowest ? PDF_COLORS.attentionBg : '#FFFFFF',
        border: `1px solid ${isLowest ? PDF_COLORS.attentionBorder : PDF_COLORS.cardBorder}`,
        borderRadius: '7px',
        padding: '6px 10px',
        boxSizing: 'border-box',
        height: '32px',
      }}
    >
      <div
        style={{
          width: '84px',
          flexShrink: 0,
          fontSize: '10.5px',
          fontWeight: 800,
          color: isLowest ? PDF_COLORS.attention : PDF_COLORS.inkPrimary,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {label}
      </div>

      {/* Reusable Progress Bar Track with identical pixel widths */}
      <div style={{ flex: 1, height: '7px', backgroundColor: '#E2E8F0', borderRadius: '4px', overflow: 'hidden', minWidth: '80px' }}>
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            backgroundColor: isLowest ? '#EA580C' : assessed ? PDF_COLORS.olive : '#94A3B8',
            borderRadius: '4px',
          }}
        />
      </div>

      <div
        style={{
          width: '42px',
          textAlign: 'right',
          flexShrink: 0,
          fontSize: '10.5px',
          fontWeight: 800,
          color: isLowest ? PDF_COLORS.attention : PDF_COLORS.olive,
          whiteSpace: 'nowrap',
        }}
      >
        {assessed ? scoreDisplay : 'N/A'}
      </div>
    </div>
  );
};

// =========================================================================
// 6-DOMAIN PROGRESS BARS (Symmetrical 2-column layout & High Contrast)
// =========================================================================
export const DomainProgressRow: React.FC<{
  domains: Array<{
    key: string;
    labelEn: string;
    labelBn: string;
    score: number;
    maxScore: number;
    assessed: boolean;
  }>;
  isBn: boolean;
  toBnDigit?: (n: number | string) => string;
}> = ({ domains, isBn, toBnDigit = (n) => String(n) }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '7px 14px', width: '100%', boxSizing: 'border-box' }}>
      {domains.map((dom) => {
        const pct = Math.min(100, Math.max(0, (dom.score / dom.maxScore) * 100));
        const label = isBn ? dom.labelBn : dom.labelEn;
        const scoreStr = isBn
          ? `${toBnDigit(dom.score)}/${toBnDigit(dom.maxScore)}`
          : `${dom.score}/${dom.maxScore}`;
        const isLowest = dom.key === 'habits' || pct < 40;

        return (
          <DomainProgressBar
            key={dom.key}
            label={label}
            score={dom.score}
            maxScore={dom.maxScore}
            assessed={dom.assessed}
            isLowest={isLowest}
            scoreDisplay={scoreStr}
          />
        );
      })}
    </div>
  );
};

// =========================================================================
// STRONGEST AREA & BIGGEST OPPORTUNITY (Equal Height Semantic Cards)
// =========================================================================
export const StrongestAndOpportunityCards: React.FC<{
  strongestTitle: string;
  strongestDesc: string;
  opportunityTitle: string;
  opportunityDesc: string;
  isBn: boolean;
}> = ({ strongestTitle, strongestDesc, opportunityTitle, opportunityDesc, isBn }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'stretch', width: '100%', boxSizing: 'border-box' }}>
    {/* Strongest Area - Green Tint */}
    <div
      style={{
        backgroundColor: PDF_COLORS.successBg,
        border: `1px solid ${PDF_COLORS.successBorder}`,
        borderRadius: '10px',
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '80px',
        boxSizing: 'border-box',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
          <Icons.CheckCircle color={PDF_COLORS.success} size={15} />
          <span style={{ fontSize: '10px', fontWeight: 800, color: PDF_COLORS.success, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {isBn ? 'সবচেয়ে শক্তিশালী দিক' : 'STRONGEST AREA'}
          </span>
        </div>
        <div style={{ fontSize: '12px', fontWeight: 800, color: PDF_COLORS.inkPrimary }}>
          {strongestTitle}
        </div>
      </div>
      <div style={{ fontSize: '10px', color: PDF_COLORS.inkSecondary, lineHeight: '1.4', marginTop: '4px' }}>
        {strongestDesc}
      </div>
    </div>

    {/* Biggest Opportunity - Amber Tint */}
    <div
      style={{
        backgroundColor: PDF_COLORS.attentionBg,
        border: `1px solid ${PDF_COLORS.attentionBorder}`,
        borderRadius: '10px',
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '80px',
        boxSizing: 'border-box',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
          <Icons.OpportunityTarget color={PDF_COLORS.attention} size={15} />
          <span style={{ fontSize: '10px', fontWeight: 800, color: PDF_COLORS.attention, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {isBn ? 'উন্নতির সবচেয়ে বড় সুযোগ' : 'BIGGEST OPPORTUNITY'}
          </span>
        </div>
        <div style={{ fontSize: '12px', fontWeight: 800, color: PDF_COLORS.inkPrimary }}>
          {opportunityTitle}
        </div>
      </div>
      <div style={{ fontSize: '10px', color: PDF_COLORS.inkSecondary, lineHeight: '1.4', marginTop: '4px' }}>
        {opportunityDesc}
      </div>
    </div>
  </div>
);

// =========================================================================
// 4-PILLAR BOTTOM METRIC CARDS (Standardized padding, uniform baseline alignment)
// =========================================================================
export const BottomPillarMetricBoxes: React.FC<{
  targetCalories: number | string;
  proteinTarget: number | string;
  totalProtein: number | string;
  waterTarget: string;
  sleepTarget?: string;
  isBn: boolean;
  toBnDigit?: (n: number | string) => string;
}> = ({
  targetCalories,
  proteinTarget,
  totalProtein,
  waterTarget,
  sleepTarget = '7.5–8.5 hrs',
  isBn,
  toBnDigit = (n) => String(n),
}) => {
  const cards = isBn
    ? [
        {
          title: 'দৈনিক এনার্জি বেসলাইন',
          value: `~${toBnDigit(targetCalories)} কিলোক্যালরি`,
          sub: 'মেটাবলিক ব্যালেন্স ও স্থায়িত্ব',
          highlight: true,
        },
        {
          title: 'দৈনিক প্রোটিন লক্ষ্য',
          value: `~${toBnDigit(proteinTarget)} গ্রাম`,
          sub: `${toBnDigit(totalProtein)} গ্রাম লক্ষ্যমাত্রা`,
          highlight: false,
        },
        {
          title: 'দৈনিক হাইড্রেশন',
          value: waterTarget || '২.১–২.৬ লিটার',
          sub: 'সেলুলার তরল ভারসাম্য',
          highlight: false,
        },
        {
          title: 'ঘুম ও রিকভারি',
          value: '৭.৫–৮.৫ ঘণ্টা',
          sub: 'সার্কাডিয়ান পুনরুজ্জীবন',
          highlight: false,
        },
      ]
    : [
        {
          title: 'Target Energy',
          value: `~${targetCalories} kcal`,
          sub: 'Daily energy baseline',
          highlight: true,
        },
        {
          title: 'Daily Protein',
          value: `~${proteinTarget}g`,
          sub: `${totalProtein}g target range`,
          highlight: false,
        },
        {
          title: 'Daily Hydration',
          value: waterTarget || '2.1L–2.6L',
          sub: 'Cellular fluid balance',
          highlight: false,
        },
        {
          title: 'Sleep & Recovery',
          value: sleepTarget,
          sub: 'Circadian restoration',
          highlight: false,
        },
      ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', width: '100%', boxSizing: 'border-box', alignItems: 'stretch' }}>
      {cards.map((card, idx) => (
        <div
          key={idx}
          style={{
            border: `1px solid ${PDF_COLORS.cardBorder}`,
            borderRadius: '10px',
            padding: '12px 14px',
            backgroundColor: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '84px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ fontSize: '9px', fontWeight: 800, color: PDF_COLORS.inkSecondary, textTransform: 'uppercase', letterSpacing: '0.03em', lineHeight: '1.2' }}>
            {card.title}
          </div>
          <div
            style={{
              fontSize: '16px',
              fontWeight: 900,
              color: card.highlight ? PDF_COLORS.olive : PDF_COLORS.inkPrimary,
              lineHeight: '1.2',
              marginTop: '4px',
              marginBottom: '4px',
            }}
          >
            {card.value}
          </div>
          <div style={{ fontSize: '9px', color: PDF_COLORS.inkMuted, lineHeight: '1.2' }}>
            {card.sub}
          </div>
        </div>
      ))}
    </div>
  );
};

// =========================================================================
// SEGMENTED PROTEIN DISTRIBUTION BAR (Issue 7 Bar & Card Alignment Fix)
// =========================================================================
export const ProteinDistributionBar: React.FC<{
  breakfastGrams: string;
  lunchGrams: string;
  snackGrams: string;
  dinnerGrams: string;
  totalGoal: string;
  isBn: boolean;
  toBnDigit?: (n: number | string) => string;
}> = ({ breakfastGrams, lunchGrams, snackGrams, dinnerGrams, totalGoal, isBn, toBnDigit = (n) => String(n) }) => {
  return (
    <div
      style={{
        backgroundColor: PDF_COLORS.oliveTint,
        border: `1px solid ${PDF_COLORS.cardBorder}`,
        borderRadius: '12px',
        padding: '12px 14px',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ fontSize: '10.5px', fontWeight: 800, color: PDF_COLORS.olive, textTransform: 'uppercase', letterSpacing: '0.04em', lineHeight: '1' }}>
          {isBn ? 'দৈনিক প্রোটিন গ্রহণের বিভাজন ও লক্ষ্য' : 'DAILY PROTEIN INTAKE DISTRIBUTION ACROSS MEALS'}
        </span>
        <span
          style={{
            fontSize: '9.5px',
            fontWeight: 800,
            color: PDF_COLORS.olive,
            backgroundColor: PDF_COLORS.oliveLight,
            padding: '3px 10px',
            borderRadius: '12px',
            border: `1px solid ${PDF_COLORS.cardBorder}`,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            lineHeight: '1',
          }}
        >
          {isBn ? `দৈনিক মোট: ${toBnDigit(totalGoal)} গ্রাম` : `Goal: ${totalGoal}g`}
        </span>
      </div>

      {/* 5-Column Aligned Structure for Bar and Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', marginBottom: '6px' }}>
        {/* Progress Bar Segment for Column 1: Breakfast */}
        <div style={{ height: '7px', borderRadius: '4px', backgroundColor: '#4D7C5D' }} title="Breakfast" />
        {/* Progress Bar Segment for Column 2: Lunch */}
        <div style={{ height: '7px', borderRadius: '4px', backgroundColor: '#1E3A2F' }} title="Lunch" />
        {/* Progress Bar Segment for Column 3: Snack */}
        <div style={{ height: '7px', borderRadius: '4px', backgroundColor: '#709775' }} title="Snack" />
        {/* Progress Bar Segment for Column 4: Dinner */}
        <div style={{ height: '7px', borderRadius: '4px', backgroundColor: '#142720' }} title="Dinner" />
        {/* Progress Bar Segment for Column 5: Daily Target */}
        <div style={{ height: '7px', borderRadius: '4px', backgroundColor: PDF_COLORS.olive }} title="Total Goal" />
      </div>

      {/* 5 Meal Cards Grid - Perfectly Symmetrical & Aligned with Progress Bars Above */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', textAlign: 'center', alignItems: 'stretch' }}>
        <div style={{ backgroundColor: '#FFFFFF', padding: '10px 4px', borderRadius: '8px', border: `1px solid ${PDF_COLORS.cardBorder}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '52px', boxSizing: 'border-box' }}>
          <div style={{ fontSize: '9.5px', color: PDF_COLORS.inkSecondary, fontWeight: 700, lineHeight: '1' }}>{isBn ? 'সকালের নাস্তা' : 'Breakfast'}</div>
          <div style={{ fontSize: '13.5px', fontWeight: 800, color: PDF_COLORS.olive, marginTop: '4px', lineHeight: '1' }}>{isBn ? `${toBnDigit(breakfastGrams)} গ্রাম` : `${breakfastGrams}g`}</div>
        </div>
        <div style={{ backgroundColor: '#FFFFFF', padding: '10px 4px', borderRadius: '8px', border: `1px solid ${PDF_COLORS.cardBorder}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '52px', boxSizing: 'border-box' }}>
          <div style={{ fontSize: '9.5px', color: PDF_COLORS.inkSecondary, fontWeight: 700, lineHeight: '1' }}>{isBn ? 'দুপুরের খাবার' : 'Lunch'}</div>
          <div style={{ fontSize: '13.5px', fontWeight: 800, color: PDF_COLORS.olive, marginTop: '4px', lineHeight: '1' }}>{isBn ? `${toBnDigit(lunchGrams)} গ্রাম` : `${lunchGrams}g`}</div>
        </div>
        <div style={{ backgroundColor: '#FFFFFF', padding: '10px 4px', borderRadius: '8px', border: `1px solid ${PDF_COLORS.cardBorder}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '52px', boxSizing: 'border-box' }}>
          <div style={{ fontSize: '9.5px', color: PDF_COLORS.inkSecondary, fontWeight: 700, lineHeight: '1' }}>{isBn ? 'বিকালের নাস্তা' : 'Snack'}</div>
          <div style={{ fontSize: '13.5px', fontWeight: 800, color: PDF_COLORS.olive, marginTop: '4px', lineHeight: '1' }}>{isBn ? `${toBnDigit(snackGrams)} গ্রাম` : `${snackGrams}g`}</div>
        </div>
        <div style={{ backgroundColor: '#FFFFFF', padding: '10px 4px', borderRadius: '8px', border: `1px solid ${PDF_COLORS.cardBorder}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '52px', boxSizing: 'border-box' }}>
          <div style={{ fontSize: '9.5px', color: PDF_COLORS.inkSecondary, fontWeight: 700, lineHeight: '1' }}>{isBn ? 'রাতের খাবার' : 'Dinner'}</div>
          <div style={{ fontSize: '13.5px', fontWeight: 800, color: PDF_COLORS.olive, marginTop: '4px', lineHeight: '1' }}>{isBn ? `${toBnDigit(dinnerGrams)} গ্রাম` : `${dinnerGrams}g`}</div>
        </div>
        <div style={{ backgroundColor: PDF_COLORS.olive, color: '#FFFFFF', padding: '10px 4px', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '52px', boxSizing: 'border-box' }}>
          <div style={{ fontSize: '9.5px', color: '#E2E8F0', fontWeight: 700, lineHeight: '1' }}>{isBn ? 'সর্বমোট লক্ষ্য' : 'Daily Target'}</div>
          <div style={{ fontSize: '13.5px', fontWeight: 800, marginTop: '4px', lineHeight: '1' }}>{isBn ? `${toBnDigit(totalGoal)} গ্রাম` : `${totalGoal}g`}</div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 4-PHASE 30-DAY PROGRESSION ROADMAP (Issue 9 Padding & Equal Height Fix)
// =========================================================================
export const PhasePeriodizationRoadmap: React.FC<{ isBn: boolean; toBnDigit?: (n: number | string) => string }> = ({ isBn, toBnDigit = (n) => String(n) }) => {
  const phases = isBn
    ? [
        { phase: `পর্যায় ১ (দিন ১–৭)`, title: 'ভিত্তি ও সঠিক ফর্ম', desc: 'মৌলিক মুভমেন্ট প্যাটার্ন অনুশীলন, দৈনিক স্টেপ বেসলাইন এবং সঠিক ভঙ্গি নিয়ন্ত্রণ।' },
        { phase: `পর্যায় ২ (দিন ৮–১৪)`, title: 'ভলিউম ও পেশির সক্রিয়তা', desc: 'রিপিটেশন বৃদ্ধি, পেশির স্নায়বিক সংযোগ এবং নিয়মিত দৈনিক প্রোটিন নিশ্চিতকরণ।' },
        { phase: `পর্যায় ৩ (দিন ১৫–২১)`, title: 'তীব্রতা ও কন্ডিশনিং', desc: 'কার্ডিওভাসকুলার সহনশীলতা বৃদ্ধি, পরিমিত বিশ্রামে মেটাবলিক টোন তৈরি করা।' },
        { phase: `পর্যায় ৪ (দিন ২২–৩০)`, title: 'স্থায়িত্ব ও লক্ষ্য মূল্যায়ন', desc: 'সুস্থ অভ্যাসের ধারাবাহিকতা বজায় রাখা, ৩০ দিনের অগ্রগতি পর্যবেক্ষণ ও পরবর্তী পরিকল্পনা।' },
      ]
    : [
        { phase: 'PHASE 1 — DAYS 1–7', title: 'Foundation & Motor Form', desc: 'Master movement technique, establish baseline daily steps, and calibrate posture.' },
        { phase: 'PHASE 2 — DAYS 8–14', title: 'Volume & Muscle Cadence', desc: 'Progressively increase repetitions, solidify mind-muscle tone, and hit daily protein goals.' },
        { phase: 'PHASE 3 — DAYS 15–21', title: 'Conditioning & Stamina', desc: 'Enhance cardiovascular capacity, optimize rest intervals, and sustain peak daily energy.' },
        { phase: 'PHASE 4 — DAYS 22–30', title: 'Consolidation & Milestone', desc: 'Solidify automatic habit loops, evaluate 30-day gains, and prepare maintenance plan.' },
      ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', alignItems: 'stretch', width: '100%', boxSizing: 'border-box' }}>
      {phases.map((p, idx) => (
        <div
          key={idx}
          style={{
            backgroundColor: '#FFFFFF',
            border: `1px solid ${PDF_COLORS.cardBorder}`,
            borderRadius: '8px',
            padding: '12px 12px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '88px',
            height: '100%',
            boxSizing: 'border-box',
          }}
        >
          <div>
            <div style={{ fontSize: '8.5px', fontWeight: 800, color: PDF_COLORS.olive, textTransform: 'uppercase', letterSpacing: '0.04em', lineHeight: '1.2' }}>
              {p.phase}
            </div>
            <div style={{ fontSize: '10.5px', fontWeight: 800, color: PDF_COLORS.inkPrimary, marginTop: '3px', lineHeight: '1.25' }}>
              {p.title}
            </div>
          </div>
          <div style={{ fontSize: '9px', color: PDF_COLORS.inkSecondary, lineHeight: '1.35', marginTop: '4px' }}>
            {p.desc}
          </div>
        </div>
      ))}
    </div>
  );
};

// =========================================================================
// DAILY 5-POINT HEALTH & RECOMPOSITION CHECKLIST (Centered checkboxes)
// =========================================================================
export const Daily5PointChecklist: React.FC<{
  isBn: boolean;
  waterGoal: string;
  proteinGoal: string;
  toBnDigit?: (n: number | string) => string;
}> = ({ isBn, waterGoal, proteinGoal, toBnDigit = (n) => String(n) }) => {
  const items = isBn
    ? [
        { title: '১. হাইড্রেশন প্রোটোকল', desc: `সকালে ৫০০ মিলি ও সারাদিনে মোট ${toBnDigit(waterGoal)} পানি পান নিশ্চিতকরণ` },
        { title: '২. প্রোটিন ডিস্ট্রিবিউশন', desc: `প্রতিটি প্রধান খাবারে সমভাবে মোট ~${toBnDigit(proteinGoal)} গ্রাম প্রোটিন গ্রহণ` },
        { title: '৩. দৈনিক মুভমেন্ট ও স্টেপস', desc: 'পরিকল্পিত এক্সারসাইজ অথবা কমপক্ষে ৭,৫০০–৮,০০০ স্টেপস সম্পন্ন করা' },
        { title: '৪. সচেতন পুষ্টি ও ভঙ্গি', desc: 'স্ক্রিন ছাড়া আহার, ধীরেসুস্থে চিবানো এবং কাজের মাঝে পসচার রিসেট' },
        { title: '৫. সার্কাডিয়ান উইন্ড-ডাউন', desc: 'ঘুমানোর ৬০ মিনিট পূর্বে স্ক্রিন বন্ধ ও ৭.৫–৮.৫ ঘণ্টা নিরবচ্ছিন্ন ঘুম' },
      ]
    : [
        { title: '1. Hydration Protocol', desc: `Drink 500ml upon waking and achieve ${waterGoal} fluids across the day` },
        { title: '2. Protein Cadence', desc: `Distribute ~${proteinGoal}g whole-food protein evenly across meals` },
        { title: '3. Movement Threshold', desc: 'Complete daily workout or accumulate 7,500–8,000+ total steps' },
        { title: '4. Mindful Nutrition & Posture', desc: 'Screen-free dining, thorough chewing, and regular desk posture checks' },
        { title: '5. Circadian Wind-Down', desc: 'Dim screens 60 mins before bed and target 7.5–8.5 hours restorative sleep' },
      ];

  return (
    <div
      style={{
        backgroundColor: PDF_COLORS.oliveTint,
        border: `1px solid ${PDF_COLORS.cardBorder}`,
        borderRadius: '10px',
        padding: '12px 14px',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icons.CheckSquare color={PDF_COLORS.olive} size={15} />
        </div>
        <span style={{ fontSize: '10.5px', fontWeight: 800, color: PDF_COLORS.olive, textTransform: 'uppercase', letterSpacing: '0.04em', lineHeight: '1' }}>
          {isBn ? 'দৈনিক ৫-দফা স্বাস্থ্য ও রিকম্পজিশন চেকলিস্ট' : 'DAILY 5-POINT HEALTH & RECOMPOSITION CHECKLIST'}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {items.map((item, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#FFFFFF',
              border: `1px solid ${PDF_COLORS.cardBorder}`,
              borderRadius: '8px',
              padding: '9px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              minHeight: '44px',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                width: '16px',
                height: '16px',
                border: `2px solid ${PDF_COLORS.olive}`,
                borderRadius: '3px',
                flexShrink: 0,
                boxSizing: 'border-box',
              }}
            />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 800, color: PDF_COLORS.inkPrimary, lineHeight: '1.2' }}>
                {item.title}
              </div>
              <div style={{ fontSize: '9px', color: PDF_COLORS.inkSecondary, marginTop: '2px', lineHeight: '1.25' }}>
                {item.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// =========================================================================
// 30-DAY PROGRESSION TARGETS & DAILY MOVEMENT THRESHOLDS
// =========================================================================
export const MovementProgressionTargets: React.FC<{ isBn: boolean; toBnDigit?: (n: number | string) => string }> = ({ isBn, toBnDigit = (n) => String(n) }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: '10px', alignItems: 'stretch', width: '100%', boxSizing: 'border-box' }}>
      {/* 30-Day Weekly Progression Targets */}
      <div
        style={{
          border: `1px solid ${PDF_COLORS.cardBorder}`,
          borderRadius: '9px',
          padding: '10px 14px',
          backgroundColor: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ fontSize: '10px', fontWeight: 800, color: PDF_COLORS.olive, textTransform: 'uppercase', letterSpacing: '0.03em', marginBottom: '5px' }}>
          {isBn ? '৩০ দিনের সাপ্তাহিক প্রোগ্রেসিভ লক্ষ্যমাত্রা' : '30-DAY PROGRESSION TARGETS'}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px 12px', fontSize: '9.5px', color: PDF_COLORS.inkSecondary }}>
          <div>
            <strong style={{ color: PDF_COLORS.inkPrimary }}>{isBn ? 'সপ্তাহ ১:' : 'Week 1:'}</strong> {isBn ? 'সঠিক টেকনিক ও ধারাবাহিকতা' : 'Technique + consistency'}
          </div>
          <div>
            <strong style={{ color: PDF_COLORS.inkPrimary }}>{isBn ? 'সপ্তাহ ২:' : 'Week 2:'}</strong> {isBn ? 'রিপিটেশন বা সেটের পরিধি বৃদ্ধি' : 'Increase reps or duration'}
          </div>
          <div>
            <strong style={{ color: PDF_COLORS.inkPrimary }}>{isBn ? 'সপ্তাহ ৩:' : 'Week 3:'}</strong> {isBn ? 'রেজিস্ট্যান্স বা তীব্রতা বৃদ্ধি' : 'Increase resistance / volume'}
          </div>
          <div>
            <strong style={{ color: PDF_COLORS.inkPrimary }}>{isBn ? 'সপ্তাহ ৪:' : 'Week 4:'}</strong> {isBn ? 'অর্জন সুদৃঢ় করা ও মূল্যায়ন' : 'Consolidate progress + reassess'}
          </div>
        </div>
      </div>

      {/* Daily Movement Thresholds */}
      <div
        style={{
          border: `1px solid ${PDF_COLORS.cardBorder}`,
          borderRadius: '9px',
          padding: '10px 14px',
          backgroundColor: PDF_COLORS.oliveTint,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ fontSize: '10px', fontWeight: 800, color: PDF_COLORS.olive, textTransform: 'uppercase', letterSpacing: '0.03em', marginBottom: '5px' }}>
          {isBn ? 'দৈনিক মুভমেন্ট ও সক্রিয়তার মানদণ্ড' : 'DAILY MOVEMENT TARGETS'}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '9.5px', color: PDF_COLORS.inkSecondary }}>
          <div>• <strong>{isBn ? '৭,৫০০–৮,০০০+ স্টেপ' : '7,500–8,000+ steps'}</strong> {isBn ? 'প্রতিদিন' : 'daily target'}</div>
          <div>• <strong>{isBn ? '২৫–৪৫ মিনিট' : '25–45 min'}</strong> {isBn ? 'পরিকল্পিত শারীরিক সক্রিয়তা' : 'structured movement'}</div>
          <div>• <strong>{isBn ? 'মুভমেন্ট ব্রেক:' : 'Movement breaks:'}</strong> {isBn ? 'প্রতি ৬০–৯০ মিনিট পর ২ মিনিট হাঁটা' : 'Every 60–90 min desk work'}</div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// PRINTABLE 30-DAY HABIT TRACKER (Issues 13, 14, 15 Fixes)
// =========================================================================
export const Printable30DayHabitTracker: React.FC<{
  isBn: boolean;
  waterGoal: string;
  proteinGoal: string;
  toBnDigit?: (n: number | string) => string;
}> = ({ isBn, waterGoal, proteinGoal, toBnDigit = (n) => String(n) }) => {
  const habits = isBn
    ? [
        { label: 'পর্যাপ্ত পানি পান', target: `${toBnDigit(waterGoal)} গ্রহণ ও ইলেক্ট্রোলাইট` },
        { label: 'দৈনিক প্রোটিন লক্ষ্য', target: `~${toBnDigit(proteinGoal)} গ্রাম প্রোটিন পূরণ` },
        { label: 'মুভমেন্ট ও স্টেপস', target: 'ওয়ার্কআউট অথবা ৮,০০০+ স্টেপস' },
        { label: 'সচেতন পুষ্টি গ্রহণ', target: 'স্ক্রিনমুক্ত আহার • ভালো করে চিবানো • ৮০% তৃপ্তি' },
        { label: 'সার্কাডিয়ান বিশ্রাম', target: '৭.৫–৮.৫ ঘণ্টা শান্ত ঘুম • নির্দিষ্ট ঘুমের সময়' },
      ]
    : [
        { label: 'Target Hydration', target: `Target: ${waterGoal} fluids daily` },
        { label: 'Daily Protein Target', target: `Hit ~${proteinGoal}g whole-food protein` },
        { label: 'Movement / Steps', target: 'Workout routine or 8,000+ steps' },
        { label: 'Mindful Nutrition', target: 'Screen-free meals • chew well • 80% fullness' },
        { label: 'Circadian Rest', target: '7.5–8.5 hrs • consistent sleep schedule' },
      ];

  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const checkpointDays = [7, 14, 21, 28];

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        border: `1px solid ${PDF_COLORS.cardBorder}`,
        borderRadius: '10px',
        padding: '12px 14px',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <div>
          <span style={{ fontSize: '11px', fontWeight: 800, color: PDF_COLORS.olive, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {isBn ? '৩০ দিনের ব্যক্তিগত জবাবদিহিতা ও অভ্যাস ট্র্যাকার (প্রিন্ট উপযোগী)' : 'PRINTABLE 30-DAY DAILY ACCOUNTABILITY & HABIT TRACKER'}
          </span>
          <p style={{ margin: '2px 0 0 0', fontSize: '9px', color: PDF_COLORS.inkMuted }}>
            {isBn ? 'প্রতিদিন আপনার লক্ষ্য পূরণ করে সংশ্লিষ্ট ঘরে টিকচিহ্ন (✓) দিন।' : 'Print this page and tick (✓) each day as you complete your personalized wellness commitments.'}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '9px', fontWeight: 800, color: PDF_COLORS.olive, backgroundColor: PDF_COLORS.oliveLight, padding: '2px 8px', borderRadius: '6px' }}>
            {isBn ? 'দিন ১–৩০' : 'Days 1–30'}
          </span>
          <span style={{ fontSize: '8.5px', fontWeight: 800, color: '#1E293B', backgroundColor: '#E2E8F0', padding: '2px 6px', borderRadius: '4px' }}>
            {isBn ? 'সাপ্তাহিক চেকপয়েন্ট: ৭, ১৪, ২১, ২৮' : 'Weekly Checkpoints: Days 7, 14, 21, 28'}
          </span>
        </div>
      </div>

      {/* Grid Layout: Habit row + 30 Days boxes */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {/* Dedicated Header row: Cleanly elevated Day numbers with milestone indicators */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '8.5px', color: PDF_COLORS.inkMuted, fontWeight: 800, textAlign: 'center', height: '18px' }}>
          <div style={{ width: '172px', flexShrink: 0, textAlign: 'left', fontSize: '9px', color: PDF_COLORS.inkSecondary, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
            {isBn ? 'দৈনিক অভ্যাসের স্তম্ভ' : 'CORE DAILY COMMITMENT'}
          </div>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(30, 1fr)', gap: '2px', alignItems: 'center' }}>
            {days.map((d) => {
              const isCheckpoint = checkpointDays.includes(d);
              return (
                <div
                  key={d}
                  style={{
                    color: isCheckpoint ? '#FFFFFF' : PDF_COLORS.inkSecondary,
                    backgroundColor: isCheckpoint ? PDF_COLORS.olive : 'transparent',
                    borderRadius: isCheckpoint ? '3px' : '0',
                    fontWeight: isCheckpoint ? 900 : 700,
                    height: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '8px',
                    lineHeight: '1',
                  }}
                  title={isCheckpoint ? `Day ${d} Milestone` : undefined}
                >
                  {isBn ? toBnDigit(d) : d}
                </div>
              );
            })}
          </div>
        </div>

        {/* 5 Habit Rows: Enhanced row height, vertical centering & unclipped subtext */}
        {habits.map((h, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: idx % 2 === 0 ? PDF_COLORS.oliveTint : '#FFFFFF',
              border: `1px solid ${PDF_COLORS.cardBorder}`,
              borderRadius: '6px',
              padding: '6px 8px',
              minHeight: '34px',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ width: '172px', flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontSize: '10px', fontWeight: 800, color: PDF_COLORS.inkPrimary, lineHeight: 1.15 }}>
                {h.label}
              </div>
              <div style={{ fontSize: '8px', color: PDF_COLORS.inkMuted, marginTop: '2px', lineHeight: 1.15 }}>
                {h.target}
              </div>
            </div>

            {/* Checkboxes: Centered horizontally and vertically */}
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(30, 1fr)', gap: '2px', alignItems: 'center' }}>
              {days.map((d) => {
                const isCheckpoint = checkpointDays.includes(d);
                return (
                  <div
                    key={d}
                    style={{
                      height: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: '12px',
                        height: '12px',
                        border: `1.5px solid ${isCheckpoint ? PDF_COLORS.olive : '#CBD5E1'}`,
                        backgroundColor: isCheckpoint ? PDF_COLORS.oliveLight : '#FFFFFF',
                        borderRadius: '2px',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
