import React from 'react';
import { BodyScanData, BodyScanResults } from '../../types';
import { toBanglaDigits } from '../../utils/bengaliUtils';

interface PdfReportBengaliProps {
  data: BodyScanData;
  results: BodyScanResults;
  includePhoto?: boolean;
  idPrefix?: string;
}

export const PdfReportBengali: React.FC<PdfReportBengaliProps> = ({
  data,
  results,
  includePhoto = false,
  idPrefix = 'pdf-page-bn',
}) => {
  const ws = results.wellnessScore || ({} as any);
  const ageBn = toBanglaDigits(results.age || 30);
  const sexLabelBn = results.calculationSex === 'female' ? 'মহিলা' : 'পুরুষ';
  const weight = Math.round(results.weightKg) || 68;
  const weightBn = toBanglaDigits(weight);
  const bmiValBn = toBanglaDigits(results.bmiFormatted || '22.7');
  const calories = results.targetCalories || 2505;
  const caloriesBn = toBanglaDigits(calories);
  const bmrVal = results.bmr || 1616;
  const bmrValBn = toBanglaDigits(bmrVal);
  const score = ws.total || 87;
  const scoreBn = toBanglaDigits(score);

  // BMI Category label
  let bmiCategoryBn = 'সুস্থ পরিসীমা';
  if (results.bmi < 18.5) bmiCategoryBn = 'স্বল্প ওজনের সীমা';
  else if (results.bmi >= 25 && results.bmi < 30) bmiCategoryBn = 'অতিরিক্ত ওজনের সীমা';
  else if (results.bmi >= 30) bmiCategoryBn = 'স্থূলতার সীমা';

  // Domain scores
  const bodyScore = ws.bodyProfileScore ?? 20;
  const nutritionScore = ws.nutritionScore ?? 18;
  const movementScore = ws.movementScore ?? 17;
  const sleepScore = ws.sleepScore ?? 14;
  const mindScore = ws.mindScore ?? 11;
  const habitsScore = ws.habitsScore ?? 8;

  // Protein targets
  const minProtein = results.proteinRangeMin || Math.round(weight * 1.4);
  const maxProtein = results.proteinRangeMax || Math.round(weight * 1.7);
  const avgProtein = results.proteinTarget || Math.round((minProtein + maxProtein) / 2);
  const minProteinBn = toBanglaDigits(minProtein);
  const maxProteinBn = toBanglaDigits(maxProtein);
  const avgProteinBn = toBanglaDigits(avgProtein);

  // Protein meal distributions
  const bFastPBn = results.breakfastProtein ? toBanglaDigits(results.breakfastProtein) : `${toBanglaDigits(Math.round(minProtein * 0.25))}–${toBanglaDigits(Math.round(maxProtein * 0.25))} গ্রাম`;
  const lunchPBn = results.lunchProtein ? toBanglaDigits(results.lunchProtein) : `${toBanglaDigits(Math.round(minProtein * 0.35))}–${toBanglaDigits(Math.round(maxProtein * 0.35))} গ্রাম`;
  const snackPBn = results.snackProtein ? toBanglaDigits(results.snackProtein) : `${toBanglaDigits(Math.round(minProtein * 0.10))}–${toBanglaDigits(Math.round(maxProtein * 0.10))} গ্রাম`;
  const dinnerPBn = results.dinnerProtein ? toBanglaDigits(results.dinnerProtein) : `${toBanglaDigits(Math.round(minProtein * 0.30))}–${toBanglaDigits(Math.round(maxProtein * 0.30))} গ্রাম`;

  // Activity profile label
  let activityProfileBn = results.activityDescBn || 'মাঝারি সক্রিয় (সপ্তাহে ৩–৪ দিন ব্যায়াম)';
  if (data.activityLevel === 'mostly_sitting' || (data.activityLevel as any) === 'sedentary') {
    activityProfileBn = 'কায়িক পরিশ্রম কম (ডেস্কে বসা / কম ব্যায়াম)';
  } else if (data.activityLevel === 'lightly_active') {
    activityProfileBn = 'হালকা সক্রিয় (সপ্তাহে ১–২ দিন ব্যায়াম)';
  } else if (data.activityLevel === 'very_active') {
    activityProfileBn = 'অত্যন্ত সক্রিয় (সপ্তাহে ৫+ দিন নিবিড় ব্যায়াম)';
  }

  // Primary Goal
  let goalLabelBn = results.goalFramingBn || 'সুস্থ ওজন নিয়ন্ত্রণ: আনুমানিক দৈনিক খরচের সাথে সামঞ্জস্যপূর্ণ ক্যালোরি গ্রহণ।';

  // Water & Sleep range
  const rawWaterBn = results.waterTargetBn || toBanglaDigits(results.waterTarget || '2.2-2.7');
  const waterRangeBn = rawWaterBn.includes('লিটার') ? rawWaterBn : `${rawWaterBn} লিটার/দিন`;
  const sleepRangeBn = toBanglaDigits('7.5-8.5') + ' ঘণ্টা';

  // Strongest and focus area
  const strongestTitleBn = ws.strongestArea?.titleBn || '👤 শারীরিক গঠন ও মুভমেন্ট — ২০/২০';
  const strongestDescBn = ws.strongestArea?.descBn || 'আপনার শারীরিক গঠনের সূচকগুলো ভবিষ্যৎ স্বাস্থ্য উন্নতির জন্য একটি চমৎকার ভিত্তি প্রদান করে।';
  const focusTitleBn = ws.biggestOpportunity?.titleBn || '🧠 মানসিক প্রশান্তি ও স্ট্রেস — ১১/১৫';
  const focusDescBn = ws.biggestOpportunity?.descBn || 'দৈনিক ৫–১০ মিনিট গভীর শ্বাস-প্রশ্বাসের ব্যায়াম বা মাইন্ডফুলনেস মানসিক চাপ কমাতে সাহায্য করবে।';

  const userHeaderString = `ব্যবহারকারী: ${ageBn} বছর / ${sexLabelBn} / ${weightBn} কেজি · সুস্থতা স্কোর: ${scoreBn}/১০০`;

  // Shared reusable domain progress bar renderer
  const renderDomainBar = (label: string, earned: number, max: number, barColor = '#0f172a') => {
    const percentage = Math.min(100, Math.max(0, (earned / max) * 100));
    return (
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', fontWeight: 700, marginBottom: '3px' }}>
          <span style={{ color: '#0f172a' }}>{label}</span>
          <span style={{ color: barColor === '#0f172a' ? '#0f172a' : barColor }}>
            {toBanglaDigits(earned)}/{toBanglaDigits(max)}
          </span>
        </div>
        <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ width: `${percentage}%`, height: '100%', background: barColor, borderRadius: '3px' }}></div>
        </div>
      </div>
    );
  };

  const allPhotos: string[] = (data.photoUrls && data.photoUrls.length > 0)
    ? data.photoUrls
    : (data.photoUrl ? [data.photoUrl] : []);
  const photoSrc = allPhotos[0] || (data as any).frontPhoto;
  const hasPhoto = Boolean(includePhoto && allPhotos.length > 0);

  return (
    <div
      id={`${idPrefix}-container`}
      style={{
        fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif",
        color: '#1e293b',
        lineHeight: 1.6,
        backgroundColor: '#ffffff',
        fontSize: '12.5px',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <style>{`
        :root {
          --card-padding: 12px 14px;
        }
        .qbs-bn-page {
          width: 794px;
          min-height: 1123px;
          height: 1123px;
          padding: 32px 36px 28px;
          background: #ffffff;
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          margin-bottom: 24px;
          border: 1px solid #e2e8f0;
          font-family: 'Noto Serif Bengali', serif;
        }
        .qbs-bn-page h1,
        .qbs-bn-page h2,
        .qbs-bn-page h3,
        .qbs-bn-page h4,
        .qbs-bn-page .qbs-header-title,
        .qbs-bn-page .qbs-header-subtitle,
        .qbs-bn-page .qbs-card-title,
        .qbs-bn-page .qbs-page-badge,
        .qbs-bn-page .qbs-headline {
          font-family: 'Hind Siliguri', sans-serif !important;
        }
        .qbs-bn-page p,
        .qbs-bn-page .qbs-desc,
        .qbs-bn-page .qbs-hanging-bullet,
        .qbs-bn-page li {
          font-family: 'Noto Serif Bengali', serif;
        }
        .qbs-bn-page:last-child {
          margin-bottom: 0;
        }
        .qbs-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding-bottom: 12px;
          border-bottom: 1px solid #e2e8f0;
          margin-bottom: 12px;
        }
        .qbs-header-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .qbs-logo-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #1a2e26;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-weight: 800;
          font-size: 15px;
        }
        .qbs-header-title {
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.04em;
          color: #0f172a;
          text-transform: uppercase;
        }
        .qbs-header-subtitle {
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: #475569;
        }
        .qbs-header-right {
          text-align: right;
        }
        .qbs-header-right .conf {
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: #0f172a;
          margin-bottom: 2px;
        }
        .qbs-header-right .user-meta {
          font-size: 10.5px;
          color: #475569;
          font-weight: 500;
        }
        .qbs-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 10px;
          border-top: 1px solid #e2e8f0;
          font-size: 9.5px;
          color: #64748b;
          margin-top: auto;
        }
        .qbs-page-badge {
          background: #dcfce7;
          color: #15803d;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 9999px;
          font-size: 9.5px;
        }
        .qbs-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 12px 14px;
          box-sizing: border-box;
        }
        .qbs-card-title {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.04em;
          color: #0f172a;
          margin-bottom: 6px;
        }
        .qbs-hanging-bullet {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          margin-bottom: 6px;
        }
        .qbs-hanging-bullet:last-child {
          margin-bottom: 0;
        }
        .qbs-bullet-dot {
          flex-shrink: 0;
          color: #0f172a;
          font-weight: 800;
          line-height: 1.45;
        }
      `}</style>

      {/* ========================================================================= */}
      {/* PAGE 1: ব্যক্তিগত সুস্থতা ও কর্মপরিকল্পনা ব্লুপ্রিন্ট */}
      {/* ========================================================================= */}
      <div id={`${idPrefix}-1`} className="qbs-bn-page">
        <div>
          {/* Header */}
          <div className="qbs-header">
            <div className="qbs-header-left">
              <div className="qbs-logo-icon">Q</div>
              <div>
                <div className="qbs-header-title">QUICK BODY SCAN</div>
                <div className="qbs-header-subtitle">ব্যক্তিগত সুস্থতা ও ৩০ দিনের কর্মপরিকল্পনা ব্লুপ্রিন্ট</div>
              </div>
            </div>
            <div className="qbs-header-right">
              <div className="conf">গোপনীয় ও ব্যক্তিগত প্রতিবেদন</div>
              <div className="user-meta">{userHeaderString}</div>
            </div>
          </div>

          {/* Top Assessment Badge */}
          <div style={{ marginBottom: '8px' }}>
            <span style={{
              display: 'inline-block',
              background: '#f1f5f9',
              color: '#334155',
              fontSize: '9.5px',
              fontWeight: 800,
              letterSpacing: '0.04em',
              padding: '3px 10px',
              borderRadius: '4px',
            }}>
              মূল্যায়ন সম্পন্ন · ২০/২১টি স্বাস্থ্য সূচক বিশ্লেষণকৃত
            </span>
          </div>

          {/* Hero Title & Score Badge Flex Row - Normalized Top Alignment */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginBottom: '14px' }}>
            <div style={{ flex: 1 }}>
              <h1 style={{
                fontFamily: "'Cormorant Garamond', 'Hind Siliguri', serif",
                fontSize: '24px',
                fontWeight: 700,
                color: '#0f172a',
                lineHeight: 1.2,
                margin: 0,
                padding: 0,
              }}>
                ব্যক্তিগত সুস্থতা মূল্যায়ন ও<br />কর্মপরিকল্পনা ব্লুপ্রিন্ট
              </h1>
              <p style={{ fontSize: '10.5px', color: '#475569', marginTop: '4px', marginBottom: 0 }}>
                শরীরের গঠন, দৈনিক শক্তি ও টেকসই জীবনযাপনের জন্য ৩০ দিনের বৈজ্ঞানিক দিকনির্দেশনা
              </p>
            </div>

            {/* Wellness Score Card */}
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              minWidth: '220px',
              boxSizing: 'border-box',
              marginTop: '1px',
            }}>
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                border: '3px solid #1a2e26',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                flexShrink: 0,
              }}>
                <span style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', lineHeight: 1 }}>{scoreBn}</span>
                <span style={{ fontSize: '8.5px', color: '#64748b', fontWeight: 600 }}>/১০০</span>
              </div>
              <div>
                <div style={{ fontSize: '9px', fontWeight: 800, letterSpacing: '0.04em', color: '#64748b' }}>
                  সুস্থতা স্কোর
                </div>
                <div style={{
                  display: 'inline-block',
                  background: '#047857',
                  color: '#ffffff',
                  fontSize: '9px',
                  fontWeight: 800,
                  padding: '1px 6px',
                  borderRadius: '3px',
                  marginTop: '1px',
                  marginBottom: '1px',
                }}>
                  {score >= 80 ? 'চমৎকার' : score >= 65 ? 'ভালো' : 'মাঝারি'}
                </div>
                <div style={{ fontSize: '8.5px', color: '#64748b', lineHeight: 1.2 }}>
                  শারীরিক গঠন, শক্তি ও বিশ্রামের সমন্বয়ে মূল্যায়িত
                </div>
              </div>
            </div>
          </div>

          {/* Row 1: Equal-Height Stretched Photo / BMI Spectrum / Daily Energy Baseline */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: hasPhoto ? '140px 1fr 1fr' : '1fr 1fr',
            gap: '12px',
            alignItems: 'stretch',
            marginBottom: '12px',
          }}>
            {/* Optional Photo Card */}
            {hasPhoto && (
              <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '9.5px', fontWeight: 800, color: '#475569' }}>
                    স্ক্যান ক্যাপচার {allPhotos.length > 1 ? `(${toBanglaDigits(allPhotos.length)}টি ভিউ)` : ''}
                  </span>
                  <span style={{ fontSize: '8px', color: '#059669', fontWeight: 700 }}>ইন-মেমোরি</span>
                </div>
                <div style={{
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: allPhotos.length > 1 ? (allPhotos.length === 2 ? '1fr 1fr' : '1fr 1fr') : '1fr',
                  gap: '3px',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  borderRadius: '4px',
                  background: '#f1f5f9',
                  minHeight: '80px',
                }}>
                  {allPhotos.map((pUrl, pIdx) => (
                    <img
                      key={pIdx}
                      src={pUrl}
                      alt={`স্ক্যান ক্যাপচার ${pIdx + 1}`}
                      crossOrigin="anonymous"
                      referrerPolicy="no-referrer"
                      style={{
                        width: '100%',
                        height: '100%',
                        maxHeight: allPhotos.length > 2 ? '42px' : '90px',
                        objectFit: 'cover',
                        borderRadius: '2px',
                      }}
                    />
                  ))}
                </div>
                <div style={{ fontSize: '8.5px', color: '#64748b', marginTop: 'auto', paddingTop: '4px' }}>
                  {allPhotos.length > 1 ? 'মাল্টি-ভিউ পোস্টারাল রেফারেন্স' : 'শারীরিক কাঠামোর রেফারেন্স'}
                </div>
              </div>
            )}

            {/* BMI Card */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '9.5px', fontWeight: 800, color: '#475569' }}>
                    বডি ম্যাস ইনডেক্স (BMI) পরিসীমা
                  </span>
                  <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '9px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px' }}>
                    {bmiCategoryBn}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>{bmiValBn}</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>বিএমআই</span>
                </div>
                {/* Spectrum Scale Bar */}
                <div style={{ height: '6px', borderRadius: '3px', display: 'flex', overflow: 'hidden', marginBottom: '4px' }}>
                  <div style={{ flex: 1, background: '#38bdf8' }}></div>
                  <div style={{ flex: 1.5, background: '#22c55e' }}></div>
                  <div style={{ flex: 1, background: '#f59e0b' }}></div>
                  <div style={{ flex: 1, background: '#ef4444' }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8.5px', color: '#64748b', fontWeight: 600, marginBottom: '6px' }}>
                  <span>&lt;১৮.৫</span>
                  <span>১৮.৫–২৪.৯</span>
                  <span>২৫.০–২৯.৯</span>
                  <span>৩০.০+</span>
                </div>
              </div>
              {/* Bottom Pinned Footer Note */}
              <div style={{ marginTop: 'auto', paddingTop: '4px', fontSize: '9.5px', color: '#475569', lineHeight: 1.35 }}>
                <strong>লক্ষ্য:</strong> {goalLabelBn}
              </div>
            </div>

            {/* Daily Energy Card */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div>
                <div style={{ fontSize: '9.5px', fontWeight: 800, color: '#475569', marginBottom: '4px' }}>
                  দৈনিক ক্যালোরি বেসলাইন
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>~ {caloriesBn}</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>কিলোক্যালোরি/দিন</span>
                </div>
                <div style={{ display: 'flex', gap: '14px', fontSize: '10px', color: '#0f172a', fontWeight: 700, marginBottom: '6px' }}>
                  <span>BMR: ~{bmrValBn} Kcal</span>
                  <span>TDEE: ~{caloriesBn} Kcal</span>
                </div>
              </div>
              {/* Bottom Pinned Footer Note */}
              <div style={{ marginTop: 'auto', paddingTop: '4px', fontSize: '9.5px', color: '#475569', lineHeight: 1.35 }}>
                <strong>সক্রিয়তার ধরন:</strong> {activityProfileBn}
              </div>
            </div>
          </div>

          {/* Row 2: 6-Domain Score Breakdown - Refactored Reusable Bars */}
          <div className="qbs-card" style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                ৬টি মূল ক্ষেত্রের সুস্থতা বিশ্লেষণ (মোট স্কোর: {scoreBn}/১০০)
              </span>
              <span style={{ fontSize: '9.5px', color: '#64748b', fontWeight: 500 }}>
                বৈজ্ঞানিক পয়েন্ট ক্যালিব্রেশন
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 24px' }}>
              {renderDomainBar('শারীরিক গঠন ও পরিমাপ', bodyScore, 20, '#0f172a')}
              {renderDomainBar('পুষ্টি ও খাদ্যাভ্যাস', nutritionScore, 20, '#0f172a')}
              {renderDomainBar('শারীরিক ব্যায়াম ও গতিশীলতা', movementScore, 20, '#0f172a')}
              {renderDomainBar('ঘুম ও বিশ্রাম', sleepScore, 20, '#0f172a')}
              {renderDomainBar('মানসিক প্রশান্তি ও স্ট্রেস', mindScore, 15, '#ea580c')}
              {renderDomainBar('দৈনন্দিন সু-অভ্যাস', habitsScore, 15, '#ea580c')}
            </div>
          </div>

          {/* Row 3: Strongest Area & Biggest Opportunity Callouts */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'stretch', marginBottom: '12px' }}>
            {/* Strongest */}
            <div style={{
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
              borderRadius: '8px',
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
              boxSizing: 'border-box',
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                  <span style={{ fontSize: '12px' }}>✔</span>
                  <span style={{ fontSize: '9.5px', fontWeight: 800, letterSpacing: '0.04em', color: '#166534' }}>
                    সবচেয়ে শক্তিশালী দিক
                  </span>
                </div>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#0f172a', marginBottom: '2px' }}>
                  {strongestTitleBn}
                </div>
              </div>
              <div style={{ fontSize: '9.5px', color: '#334155', lineHeight: 1.35, marginTop: '4px' }}>
                {strongestDescBn}
              </div>
            </div>

            {/* Opportunity */}
            <div style={{
              background: '#fff7ed',
              border: '1px solid #fed7aa',
              borderRadius: '8px',
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
              boxSizing: 'border-box',
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                  <span style={{ fontSize: '12px' }}>🎯</span>
                  <span style={{ fontSize: '9.5px', fontWeight: 800, letterSpacing: '0.04em', color: '#9a3412' }}>
                    উন্নতির মূল ক্ষেত্র
                  </span>
                </div>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#0f172a', marginBottom: '2px' }}>
                  {focusTitleBn}
                </div>
              </div>
              <div style={{ fontSize: '9.5px', color: '#334155', lineHeight: 1.35, marginTop: '4px' }}>
                {focusDescBn}
              </div>
            </div>
          </div>

          {/* Row 4: Primary Strategic Direction Card */}
          <div className="qbs-card" style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                মূল কৌশলগত দিকনির্দেশনা ও ৩০ দিনের ফোকাস (মন + প্রোটিন + ব্যায়াম)
              </span>
              <span style={{ fontSize: '9px', color: '#64748b', fontWeight: 600 }}>
                ব্যক্তিগত ব্লুপ্রিন্ট
              </span>
            </div>
            <p style={{ fontSize: '10px', color: '#334155', margin: '0 0 8px 0', lineHeight: 1.45 }}>
              আপনার পরিগণিত সুস্থতা স্কোর <strong>{scoreBn}/১০০ ({score >= 80 ? 'চমৎকার' : 'ভালো'})</strong> এবং আনুমানিক বিএমআই {bmiValBn}। অতি-কঠোর ডায়েটের পরিবর্তে আপনার মূল লক্ষ্য হবে <strong>ভারসাম্যপূর্ণ ক্যালোরি গ্রহণ, নিয়মিত স্ট্রেন্থ ট্রেনিং, সার্কেডিয়ান রুটিন অনুযায়ী গভীর ঘুম ও পর্যাপ্ত প্রোটিন গ্রহণ।</strong>
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px 12px', fontSize: '9.5px', color: '#0f172a' }}>
              <div>• <strong>ক্যালোরি:</strong> ভারসাম্যপূর্ণ বিপাকীয় নিয়ন্ত্রণ</div>
              <div>• <strong>প্রোটিন:</strong> ~{avgProteinBn} গ্রাম হোল-ফুড প্রোটিন</div>
              <div>• <strong>হাইড্রেশন:</strong> {waterRangeBn} পানি পান</div>
              <div>• <strong>ব্যায়াম:</strong> প্রোগ্রেসিভ শক্তি ও পদক্ষেপ</div>
              <div>• <strong>ঘুম:</strong> {sleepRangeBn} সার্কেডিয়ান ঘুম</div>
              <div>• <strong>অভ্যাস:</strong> কাজের মাঝে নিয়মিত বিরতি</div>
            </div>
          </div>

          {/* Row 5: 4 Bottom Metric Highlights */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', alignItems: 'stretch' }}>
            <div className="qbs-card" style={{ background: '#f8fafc', padding: '10px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b' }}>লক্ষ্য ক্যালোরি</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>~{caloriesBn} Kcal</div>
              <div style={{ fontSize: '8.5px', color: '#64748b' }}>দৈনিক শক্তি বেসলাইন</div>
            </div>

            <div className="qbs-card" style={{ background: '#f8fafc', padding: '10px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b' }}>দৈনিক প্রোটিন</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>~{avgProteinBn} গ্রাম</div>
              <div style={{ fontSize: '8.5px', color: '#64748b' }}>{minProteinBn}–{maxProteinBn} গ্রাম পরিসীমা</div>
            </div>

            <div className="qbs-card" style={{ background: '#f8fafc', padding: '10px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b' }}>দৈনিক হাইড্রেশন</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>{waterRangeBn}</div>
              <div style={{ fontSize: '8.5px', color: '#64748b' }}>শরীরের ফ্লুইড ব্যালেন্স</div>
            </div>

            <div className="qbs-card" style={{ background: '#f8fafc', padding: '10px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b' }}>ঘুম ও রিকভারি</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>{sleepRangeBn}</div>
              <div style={{ fontSize: '8.5px', color: '#64748b' }}>সার্কেডিয়ান পুনরুজ্জীবন</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="qbs-footer">
          <div>Quick Body Scan™ · ব্যক্তিগত সুস্থতা ও কর্মপরিকল্পনা ব্লুপ্রিন্ট</div>
          <div>ব্যক্তিগত সুস্থতার পরামর্শ · শিক্ষামূলক ও অভ্যাস-ভিত্তিক, চিকিৎসকের বিকল্প নয়</div>
          <div className="qbs-page-badge">পৃষ্ঠা ১ / ৫</div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PAGE 2: পুষ্টি ও ম্যাক্রোনিউট্রিয়েন্ট আর্কিটেকচার */}
      {/* ========================================================================= */}
      <div id={`${idPrefix}-2`} className="qbs-bn-page">
        <div>
          {/* Header */}
          <div className="qbs-header">
            <div className="qbs-header-left">
              <div className="qbs-logo-icon">Q</div>
              <div>
                <div className="qbs-header-title">QUICK BODY SCAN</div>
                <div className="qbs-header-subtitle">ব্যক্তিগত সুস্থতা ও ৩০ দিনের কর্মপরিকল্পনা ব্লুপ্রিন্ট</div>
              </div>
            </div>
            <div className="qbs-header-right">
              <div className="conf">গোপনীয় ও ব্যক্তিগত প্রতিবেদন</div>
              <div className="user-meta">{userHeaderString}</div>
            </div>
          </div>

          {/* Page Title */}
          <div style={{ marginBottom: '14px' }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', 'Hind Siliguri', serif",
              fontSize: '24px',
              fontWeight: 700,
              color: '#0f172a',
              margin: '0 0 2px 0',
            }}>
              পুষ্টি ও ম্যাক্রোনিউট্রিয়েন্ট আর্কিটেকচার
            </h1>
            <p style={{ fontSize: '10.5px', color: '#475569', margin: 0 }}>
              ক্যালিব্রেটেড শক্তির বেসলাইন: <strong>~{caloriesBn} কিলোক্যালোরি/দিন</strong> · দৈনিক প্রোটিন লক্ষ্য: <strong>~{avgProteinBn} গ্রাম ({minProteinBn}–{maxProteinBn} গ্রাম)</strong>
            </p>
          </div>

          {/* Daily Protein Distribution Row - Flush Right Alignment */}
          <div className="qbs-card" style={{ marginBottom: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '8px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                প্রতি বেলার খাবারে দৈনিক প্রোটিনের বণ্টন বিন্যাস
              </span>
              <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a', margin: 0, padding: 0, textAlign: 'right' }}>
                লক্ষ্য: {minProteinBn}–{maxProteinBn} গ্রাম
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', alignItems: 'stretch' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '9.5px', color: '#64748b', fontWeight: 600 }}>সকালের নাস্তা</div>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{bFastPBn}</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '9.5px', color: '#64748b', fontWeight: 600 }}>দুপুরের খাবার</div>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{lunchPBn}</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '9.5px', color: '#64748b', fontWeight: 600 }}>বিকেলের নাস্তা</div>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{snackPBn}</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '9.5px', color: '#64748b', fontWeight: 600 }}>রাতের খাবার</div>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{dinnerPBn}</div>
              </div>

              <div style={{ background: '#1a2e26', border: '1px solid #1a2e26', borderRadius: '6px', padding: '10px 8px', textAlign: 'center', color: '#ffffff', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '9.5px', color: '#cbd5e1', fontWeight: 600 }}>দৈনিক মোট লক্ষ্য</div>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>{minProteinBn}–{maxProteinBn} গ্রাম</div>
              </div>
            </div>
          </div>

          {/* Food Matrix Table - Adjusted Column Widths */}
          <div style={{ marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
              <span style={{ fontSize: '13px' }}>🍽</span>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                হোল-ফুড প্রোটিন ও পুষ্টি ঘনত্বের ম্যাট্রিক্স তালিকা
              </span>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9.5px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
              <thead>
                <tr style={{ background: '#f1f5f9', borderBottom: '1px solid #cbd5e1', textAlign: 'left', color: '#334155' }}>
                  <th style={{ padding: '7px 10px', fontWeight: 700, width: '27%' }}>খাদ্য উপাদান</th>
                  <th style={{ padding: '7px 10px', fontWeight: 700, width: '18%' }}>পরিমাপ / অংশ</th>
                  <th style={{ padding: '7px 10px', fontWeight: 700, width: '15%' }}>প্রোটিন মাত্রা</th>
                  <th style={{ padding: '7px 10px', fontWeight: 700, width: '40%' }}>পুষ্টিগত গুরুত্ব ও বিপাকীয় প্রভাব</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '6px 10px', fontWeight: 700, color: '#0f172a' }}>সেদ্ধ ডিম (কুসুমসহ ও সাদা অংশ)</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>২টি সম্পূর্ণ + ২টি সাদা অংশ</td>
                  <td style={{ padding: '6px 10px', fontWeight: 800, color: '#0f172a' }}>১৮–২০ গ্রাম</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>সম্পূর্ণ অ্যামিনো অ্যাসিড · উচ্চ লিউসিন ও কোলিন সমৃদ্ধ</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9', background: '#fafafa' }}>
                  <td style={{ padding: '6px 10px', fontWeight: 700, color: '#0f172a' }}>রুই / কাতলা / যেকোনো তাজা মাছ</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>১৫০ গ্রাম রান্না করা অংশ</td>
                  <td style={{ padding: '6px 10px', fontWeight: 800, color: '#0f172a' }}>২৬–৩০ গ্রাম</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>লিন প্রোটিন · হার্টের জন্য উপকারী ওমেগা-৩ ফ্যাটি অ্যাসিড</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '6px 10px', fontWeight: 700, color: '#0f172a' }}>চামড়াহীন মুরগির মাংস (ব্রেস্ট)</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>১৫০ গ্রাম গ্রিল বা কারি</td>
                  <td style={{ padding: '6px 10px', fontWeight: 800, color: '#0f172a' }}>৩৮–৪২ গ্রাম</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>পেশি গঠনে সর্বোচ্চ কার্যকারিতা ও দীর্ঘমেয়াদী তৃপ্তি</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9', background: '#fafafa' }}>
                  <td style={{ padding: '6px 10px', fontWeight: 700, color: '#0f172a' }}>ঘন মসুর / মুগ / ছোলার ডাল</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>১ বড় বাটি (২০০ গ্রাম)</td>
                  <td style={{ padding: '6px 10px', fontWeight: 800, color: '#0f172a' }}>১৪–১৬ গ্রাম</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>উদ্ভিজ্জ প্রোটিন · অন্ত্রের জন্য উপকারী প্রিবায়োটিক ফাইবার</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '6px 10px', fontWeight: 700, color: '#0f172a' }}>তাজা টক দই (গ্রীক ইয়োগার্ট)</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>১ কাপ (১৫০ গ্রাম)</td>
                  <td style={{ padding: '6px 10px', fontWeight: 800, color: '#0f172a' }}>১০–১৪ গ্রাম</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>অন্ত্রের স্বাস্থ্যরক্ষায় প্রোবায়োটিকস ও প্রাকৃতিক ক্যালসিয়াম</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9', background: '#fafafa' }}>
                  <td style={{ padding: '6px 10px', fontWeight: 700, color: '#0f172a' }}>সেদ্ধ ছোলা / বুট / স্প্রাউট</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>১ কাপ সেদ্ধ (১৬০ গ্রাম)</td>
                  <td style={{ padding: '6px 10px', fontWeight: 800, color: '#0f172a' }}>১২–১৪ গ্রাম</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>লো-জিআই কার্বোহাইড্রেট ও দীর্ঘস্থায়ী স্থির শক্তির যোগান</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '6px 10px', fontWeight: 700, color: '#0f172a' }}>ভাজা চীনাবাদাম / কাঠবাদাম / আখরোট</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>১ মুঠো (৩০ গ্রাম)</td>
                  <td style={{ padding: '6px 10px', fontWeight: 800, color: '#0f172a' }}>৭–৮ গ্রাম</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>স্বাস্থ্যকর আনস্যাচুরেটেড ফ্যাট · ভিটামিন ই অ্যান্টিঅক্সিডেন্ট</td>
                </tr>
                <tr>
                  <td style={{ padding: '6px 10px', fontWeight: 700, color: '#0f172a' }}>তাজা ছানা / পনির</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>১০০ গ্রাম পরিবেশন</td>
                  <td style={{ padding: '6px 10px', fontWeight: 800, color: '#0f172a' }}>১৮–২০ গ্রাম</td>
                  <td style={{ padding: '6px 10px', color: '#475569' }}>রাতে পেশি পুনর্গঠনের জন্য দীর্ঘমেয়াদী কেসিন প্রোটিন</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Bottom 2 Guidance Boxes - Guaranteed Equal Height */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'stretch' }}>
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <span style={{ fontSize: '12px' }}>🍽</span>
                <span className="qbs-card-title" style={{ margin: 0 }}>৫০ / ২৫ / ২৫ প্লেট নিয়ম</span>
              </div>
              <p style={{ fontSize: '9.5px', color: '#334155', margin: 0, lineHeight: 1.45 }}>
                <strong>প্লেটের ১/২ অংশ</strong> ফাইবারযুক্ত শাকসবজি ও সালাদ, <strong>১/৪ অংশ</strong> প্রোটিন (মাছ, মাংস, ডিম) এবং <strong>১/৪ অংশ</strong> লো-জিআই জটিল শর্করা (লাল চাল, ওটস) দিয়ে সাজান।
              </p>
            </div>

            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <span style={{ fontSize: '12px' }}>💧</span>
                <span className="qbs-card-title" style={{ margin: 0 }}>দৈনিক হাইড্রেশন লক্ষ্য: {waterRangeBn}</span>
              </div>
              <p style={{ fontSize: '9.5px', color: '#334155', margin: 0, lineHeight: 1.45 }}>
                সারাদিনে পর্যাপ্ত পানি পান করুন। ঘুম থেকে ওঠার সাথে সাথে <strong>৪০০–৫০০ মিলি পানি</strong> পান করে শরীরের সেলুলার টিস্যু সতেজ করুন ও বিপাক প্রক্রিয়া সক্রিয় করুন।
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="qbs-footer">
          <div>Quick Body Scan™ · ব্যক্তিগত সুস্থতা ও কর্মপরিকল্পনা ব্লুপ্রিন্ট</div>
          <div>ব্যক্তিগত সুস্থতার পরামর্শ · শিক্ষামূলক ও অভ্যাস-ভিত্তিক, চিকিৎসকের বিকল্প নয়</div>
          <div className="qbs-page-badge">পৃষ্ঠা ২ / ৫</div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PAGE 3: ৩০ দিনের ব্যায়াম ও শারীরিক গঠন রূপান্তর প্রোটোকল */}
      {/* ========================================================================= */}
      <div id={`${idPrefix}-3`} className="qbs-bn-page">
        <div>
          {/* Header */}
          <div className="qbs-header">
            <div className="qbs-header-left">
              <div className="qbs-logo-icon">Q</div>
              <div>
                <div className="qbs-header-title">QUICK BODY SCAN</div>
                <div className="qbs-header-subtitle">ব্যক্তিগত সুস্থতা ও ৩০ দিনের কর্মপরিকল্পনা ব্লুপ্রিন্ট</div>
              </div>
            </div>
            <div className="qbs-header-right">
              <div className="conf">গোপনীয় ও ব্যক্তিগত প্রতিবেদন</div>
              <div className="user-meta">{userHeaderString}</div>
            </div>
          </div>

          {/* Page Title */}
          <div style={{ marginBottom: '12px' }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', 'Hind Siliguri', serif",
              fontSize: '23px',
              fontWeight: 700,
              color: '#0f172a',
              margin: '0 0 2px 0',
            }}>
              ৩০ দিনের ব্যায়াম ও শারীরিক গঠন রূপান্তর প্রোটোকল
            </h1>
            <p style={{ fontSize: '10px', color: '#475569', margin: 0 }}>
              সক্রিয়তার ধরন: <strong>{activityProfileBn}</strong> · প্রাথমিক লক্ষ্য: <strong>{goalLabelBn}</strong>
            </p>
          </div>

          {/* Section 1: 4-Phase Progression (Heading Outside Container) */}
          <div style={{ marginTop: '12px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
              <span style={{ fontSize: '12px' }}>📅</span>
              <span className="qbs-card-title" style={{ margin: 0 }}>৪-ধাপে ৩০ দিনের ধারাবাহিক অগ্রগতি কাঠামো</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', alignItems: 'stretch' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 10px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b' }}>ধাপ ০১ — দিন ১–৭</div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>ভিত্তি ও অঙ্গবিন্যাস</div>
                <div style={{ fontSize: '9px', color: '#475569', lineHeight: 1.3, marginTop: 'auto' }}>সঠিক ভঙ্গিতে ব্যায়ামের ফর্ম রপ্ত করা, দৈনিক পদক্ষেপের অভ্যাস ও শারীরিক সচেতনতা।</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 10px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b' }}>ধাপ ০২ — দিন ৮–১৪</div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>ভলিউম ও পেশির শক্তি</div>
                <div style={{ fontSize: '9px', color: '#475569', lineHeight: 1.3, marginTop: 'auto' }}>পুনরাবৃত্তি বা রেপস বাড়ানো, মাইন্ড-মাসল সংযোগ স্থাপন ও পর্যাপ্ত প্রোটিন গ্রহণ।</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 10px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b' }}>ধাপ ০৩ — দিন ১৫–২১</div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>স্ট্যামিনা ও কার্ডিও</div>
                <div style={{ fontSize: '9px', color: '#475569', lineHeight: 1.3, marginTop: 'auto' }}>কার্ডিও সক্ষমতা বৃদ্ধি, ব্যায়ামের মাঝে বিশ্রামের সময় নিয়ন্ত্রণ ও প্রাণশক্তি বাড়ানো।</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 10px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b' }}>ধাপ ০৪ — দিন ২২–৩০</div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>স্থায়িত্ব ও মূল্যায়ন</div>
                <div style={{ fontSize: '9px', color: '#475569', lineHeight: 1.3, marginTop: 'auto' }}>অভ্যাসগুলোকে স্থায়ী করা, ৩০ দিনের ফলাফল মূল্যায়ন ও পরবর্তী রক্ষণাবেক্ষণ পরিকল্পনা।</div>
              </div>
            </div>
          </div>

          {/* Section 2: Weekly Training Split (Heading Outside Container) */}
          <div style={{ marginTop: '12px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                সাপ্তাহিক ব্যায়ামের রুটিন বিন্যাস (১–৪ সপ্তাহ পর্যন্ত নিয়মিত)
              </span>
              <span style={{ fontSize: '9px', color: '#64748b', fontStyle: 'italic' }}>
                উপরের ৪টি ধাপ অনুযায়ী লোড ও রেপস বাড়ান
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {/* Day 1 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#1a2e26', color: '#ffffff', fontSize: '9px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>দিন ০১</span>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>দিন ১: সম্পূর্ণ শরীরের বডিওয়েট ব্যায়াম</span>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', marginLeft: '8px' }}>মৌলিক মুভমেন্ট</span>
                    <div style={{ fontSize: '9.5px', color: '#64748b', marginTop: '1px' }}>চেয়ার স্কোয়াট, পুশ-আপ, ডোরফ্রেম রো, স্ট্যান্ডিং কাফ রেইজ (৩ সেটে ১২ বার)</div>
                  </div>
                </div>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a' }}>⏱ ৩৫ মিনিট</span>
              </div>

              {/* Day 2 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#1a2e26', color: '#ffffff', fontSize: '9px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>দিন ০২</span>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>দিন ২: লো-ইমপ্যাক্ট কার্ডিও প্রশিক্ষণ</span>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', marginLeft: '8px' }}>কার্ডিওভাসকুলার শক্তি</span>
                    <div style={{ fontSize: '9.5px', color: '#64748b', marginTop: '1px' }}>দ্রুত শ্যাডো বক্সিং, হাই-নি মার্চ, স্টেপ টাচ, শ্বাস-প্রশ্বাসের রিকভারি</div>
                  </div>
                </div>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a' }}>⏱ ৩৫ মিনিট</span>
              </div>

              {/* Day 3 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#1a2e26', color: '#ffffff', fontSize: '9px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>দিন ০৩</span>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>দিন ৩: নমনীয়তা ও কোর পেশির শক্তি</span>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', marginLeft: '8px' }}>মেরুদণ্ড ও জয়েন্ট মোবেলিটি</span>
                    <div style={{ fontSize: '9.5px', color: '#64748b', marginTop: '1px' }}>ক্যাট-কাউ স্ট্রেচ, বার্ড-ডগ কোর স্ট্যাবিলিটি, হ্যামস্ট্রিং স্ট্রেচ</div>
                  </div>
                </div>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a' }}>⏱ ২৫ মিনিট</span>
              </div>

              {/* Day 4 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#1a2e26', color: '#ffffff', fontSize: '9px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>দিন ০৪</span>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>দিন ৪: ডায়নামিক রিকম্পজিশন</span>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', marginLeft: '8px' }}>মেটাবলিক টোন</span>
                    <div style={{ fontSize: '9.5px', color: '#64748b', marginTop: '1px' }}>রিভার্স লাঞ্জেস, রেজিস্ট্যান্স ব্যান্ড কার্ল ও প্রেস, গ্লুট ব্রিজেস</div>
                  </div>
                </div>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a' }}>⏱ ৪০ মিনিট</span>
              </div>

              {/* Day 5 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#1a2e26', color: '#ffffff', fontSize: '9px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>দিন ০৫</span>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>দিন ৫: বর্ধিত হাঁটার থ্রেশহোল্ড</span>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', marginLeft: '8px' }}>ক্যালোরি ব্যালেন্স</span>
                    <div style={{ fontSize: '9.5px', color: '#64748b', marginTop: '1px' }}>বাইরে বা ট্রেডমিলে ৪৫ মিনিট একনাগাড়ে দ্রুত হাঁটা (৭,৫০০+ পদক্ষেপের লক্ষ্য)</div>
                  </div>
                </div>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a' }}>⏱ ৪৫ মিনিট</span>
              </div>
            </div>
          </div>

          {/* Section 3: Postural Alignment & Desk-Worker Corrections (Heading Standardized OUTSIDE Container) */}
          <div style={{ marginTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
              <span style={{ fontSize: '11px' }}>⭕</span>
              <span className="qbs-card-title" style={{ margin: 0 }}>ডেস্ক-কর্মীদের জন্য পোস্টারাল অ্যালাইনমেন্ট ও সংশোধন</span>
            </div>
            <div className="qbs-card">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', fontSize: '9.5px', color: '#334155', lineHeight: 1.4 }}>
                <div>
                  <strong>১. সার্ভাইকাল চিন টাকস:</strong> ঘাড় সামনের দিকে ঝুঁকে পড়া ও ক্লান্তি দূর করতে দিনে দুবার ১৫ বার করে অনুশীলন।
                </div>
                <div>
                  <strong>২. গ্লুট ব্রিজেস ও ডেডবাগ:</strong> নিতম্বের পেশি সক্রিয় করতে এবং পিঠের নিচের অংশ সুরক্ষিত রাখতে ১২ বার করে ৩ সেট।
                </div>
                <div>
                  <strong>৩. থোরাসিক ওপেনার:</strong> কাঁধ সোজা রাখতে এবং বুকের আঁটসাঁট ভাব দূর করতে ৬০ সেকেন্ড দরজার ফ্রেমে স্ট্রেচ।
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="qbs-footer">
          <div>Quick Body Scan™ · ব্যক্তিগত সুস্থতা ও কর্মপরিকল্পনা ব্লুপ্রিন্ট</div>
          <div>ব্যক্তিগত সুস্থতার পরামর্শ · শিক্ষামূলক ও অভ্যাস-ভিত্তিক, চিকিৎসকের বিকল্প নয়</div>
          <div className="qbs-page-badge">পৃষ্ঠা ৩ / ৫</div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PAGE 4: লাইফস্টাইল, ঘুম ও প্রতিরোধমূলক স্বাস্থ্য আলোচনা */}
      {/* ========================================================================= */}
      <div id={`${idPrefix}-4`} className="qbs-bn-page">
        <div>
          {/* Header */}
          <div className="qbs-header">
            <div className="qbs-header-left">
              <div className="qbs-logo-icon">Q</div>
              <div>
                <div className="qbs-header-title">QUICK BODY SCAN</div>
                <div className="qbs-header-subtitle">ব্যক্তিগত সুস্থতা ও ৩০ দিনের কর্মপরিকল্পনা ব্লুপ্রিন্ট</div>
              </div>
            </div>
            <div className="qbs-header-right">
              <div className="conf">গোপনীয় ও ব্যক্তিগত প্রতিবেদন</div>
              <div className="user-meta">{userHeaderString}</div>
            </div>
          </div>

          {/* Page Title */}
          <div style={{ marginBottom: '14px' }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', 'Hind Siliguri', serif",
              fontSize: '23px',
              fontWeight: 700,
              color: '#0f172a',
              margin: '0 0 2px 0',
            }}>
              লাইফস্টাইল, ঘুম ও প্রতিরোধমূলক স্বাস্থ্য আলোচনা
            </h1>
            <p style={{ fontSize: '10.5px', color: '#475569', margin: 0 }}>
              সার্কেডিয়ান ছন্দ, স্ট্রেস সহনশীলতা ও প্রমাণ-ভিত্তিক সুস্থতার বেঞ্চমার্ক
            </p>
          </div>

          {/* 3 Lifestyle Pillars - Equal Height and Uniform Icon Normalization */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', alignItems: 'stretch', width: '100%', marginBottom: '14px' }}>
            {/* Pillar 1 */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <span style={{ fontSize: '15px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px' }}>☀️</span>
                <span className="qbs-card-title" style={{ margin: 0 }}>১. সার্কেডিয়ান ছন্দ ও ঘুম</span>
              </div>
              <div style={{ fontSize: '9.5px', color: '#334155', lineHeight: 1.45 }}>
                <div style={{ marginBottom: '5px' }}>
                  <strong>সকালের রোদ:</strong> ঘুম ভাঙার পর ১০–১৫ মিনিট প্রাকৃতিক আলোতে সময় কাটিয়ে সার্কেডিয়ান ছন্দ ঠিক রাখুন।
                </div>
                <div style={{ marginBottom: '5px' }}>
                  <strong>ঠাণ্ডা ঘর:</strong> গভীর ও নিরবচ্ছিন্ন ঘুমের জন্য শোবার ঘরে ১৮–২০ ডিগ্রি তাপমাত্রার অনুকূল পরিবেশ রাখুন।
                </div>
                <div>
                  <strong>স্ক্রিন কার্ফিউ:</strong> ঘুমানোর ৬০ মিনিট আগে কৃত্রিম নীল আলো ও মোবাইল ব্যবহার বন্ধ করুন।
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <span style={{ fontSize: '15px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px' }}>🤍</span>
                <span className="qbs-card-title" style={{ margin: 0 }}>২. মানসিক চাপ নিয়ন্ত্রণ</span>
              </div>
              <div style={{ fontSize: '9.5px', color: '#334155', lineHeight: 1.45 }}>
                <div style={{ marginBottom: '5px' }}>
                  <strong>হাঁটার বিরতি:</strong> একটানা ডেস্কে কাজ করার মাঝে প্রতি ঘণ্টায় ২ মিনিটের হাঁটার বিরতি নিন।
                </div>
                <div style={{ marginBottom: '5px' }}>
                  <strong>শ্বাস-প্রশ্বাসের বিশ্রাম:</strong> দীর্ঘ শ্বাস নিয়ে ধীরে ধীরে ছাড়লে স্নায়ুতন্ত্র শান্ত হয় ও কর্টিসল কমে।
                </div>
                <div>
                  <strong>রুটিন আনওয়াইন্ড:</strong> প্রতিদিন নির্দিষ্ট সময়ে মানসিক চাপমুক্তির অভ্যাস বজায় রাখুন।
                </div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <span style={{ fontSize: '15px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px' }}>🛡️</span>
                <span className="qbs-card-title" style={{ margin: 0 }}>৩. সেলুলার সুস্বাস্থ্য</span>
              </div>
              <div style={{ fontSize: '9.5px', color: '#334155', lineHeight: 1.45 }}>
                <div style={{ marginBottom: '5px' }}>
                  <strong>পানি পানের ভারসাম্য:</strong> সারাদিনে নিয়মিত পানি পান করলে মেটাবলিক স্বচ্ছতা ও ক্লান্তিহীনতা বজায় থাকে।
                </div>
                <div style={{ marginBottom: '5px' }}>
                  <strong>খাবারের বৈচিত্র্য:</strong> রঙিন শাকসবজি, মৌসুমি ফল ও প্রয়োজনীয় মাইক্রোনিউট্রিয়েন্ট গ্রহণ করুন।
                </div>
                <div>
                  <strong>অপ্রক্রিয়াজাত খাদ্য:</strong> হোল-ফুড প্রোটিন ও ফাইবার সেলুলার টিস্যু মেরামত ও দীর্ঘায়ু বৃদ্ধি করে।
                </div>
              </div>
            </div>
          </div>

          {/* Preventive Health Discussion & Reference Standards */}
          <div style={{ marginBottom: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                প্রতিরোধমূলক স্বাস্থ্য আলোচনা ও নির্দেশক মানদণ্ড
              </span>
              <span style={{ fontSize: '9px', color: '#64748b', fontStyle: 'italic' }}>
                *আপনার চিকিৎসকের সাথে স্বাস্থ্য বিষয়ক আলোচনার রেফারেন্স বেঞ্চমার্ক
              </span>
            </div>

            <div className="qbs-card" style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <span>📈</span>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>
                  প্রতিরোধমূলক স্বাস্থ্য বেঞ্চমার্ক ও প্রাসঙ্গিক আলোচনার বিষয়
                </span>
              </div>
              <p style={{ fontSize: '9.5px', color: '#475569', margin: 0, lineHeight: 1.4 }}>
                এই প্রতিবেদনে কোনো ল্যাব টেস্ট অন্তর্ভুক্ত করা হয়নি। তবে নিয়মিত রুটিন চেকআপের সময় আপনার চিকিৎসকের সাথে নিচের বেঞ্চমার্কগুলো নিয়ে আলোচনা করে নিজের মেটাবলিক বেসলাইন যাচাই করতে পারেন।
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', alignItems: 'stretch' }}>
              <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <div style={{ fontSize: '9px', color: '#64748b', fontWeight: 700 }}>ফাস্টিং ব্লাড গ্লুকোজ</div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>৭৫–৯৫ mg/dL</div>
                <div style={{ fontSize: '8.5px', color: '#64748b' }}>সুস্থতার মানদণ্ড · ইনসুলিন সংবেদনশীলতা</div>
              </div>

              <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <div style={{ fontSize: '9px', color: '#64748b', fontWeight: 700 }}>রেস্টিং হার্ট রেট (RHR)</div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>৫০–৬৫ bpm</div>
                <div style={{ fontSize: '8.5px', color: '#64748b' }}>সুস্থতার মানদণ্ড · হার্টের সক্ষমতা</div>
              </div>

              <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <div style={{ fontSize: '9px', color: '#64748b', fontWeight: 700 }}>রক্তচাপের লক্ষ্যমাত্রা</div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>&lt; ১২০ / ৮০ mmHg</div>
                <div style={{ fontSize: '8.5px', color: '#64748b' }}>সুস্থতার মানদণ্ড · রক্তনালীর স্বাস্থ্য</div>
              </div>
            </div>
          </div>

          {/* Evidence-Aware Long-Term Wellness Principles - Fixed Hanging Indent */}
          <div className="qbs-card">
            <div className="qbs-card-title">প্রমাণ-ভিত্তিক দীর্ঘমেয়াদী সুস্থতার নীতিমালা</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', fontSize: '9.5px', color: '#334155', lineHeight: 1.45 }}>
              <div className="qbs-hanging-bullet">
                <span className="qbs-bullet-dot">•</span>
                <div>
                  <strong>চরমপন্থার চেয়ে ধারাবাহিকতা শ্রেষ্ঠ:</strong> ১২ মাস ধরে ৮০% নিয়ম মেনে চলা স্বল্পমেয়াদী কঠোর ডায়েটের চেয়ে বহুগুণ বেশি টেকসই ফল বয়ে আনে।
                </div>
              </div>
              <div className="qbs-hanging-bullet">
                <span className="qbs-bullet-dot">•</span>
                <div>
                  <strong>পেশিই মেটাবলিক ভিত্তি:</strong> শরীরে সক্রিয় লিন পেশি বজায় রাখলে তা বার্ধক্য প্রতিরোধ করে, গতিশীলতা বাড়ায় ও বিপাক ক্রিয়া শক্তিশালী রাখে।
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="qbs-footer">
          <div>Quick Body Scan™ · ব্যক্তিগত সুস্থতা ও কর্মপরিকল্পনা ব্লুপ্রিন্ট</div>
          <div>ব্যক্তিগত সুস্থতার পরামর্শ · শিক্ষামূলক ও অভ্যাস-ভিত্তিক, চিকিৎসকের বিকল্প নয়</div>
          <div className="qbs-page-badge">পৃষ্ঠা ৪ / ৫</div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PAGE 5: ৩০ দিনের অ্যাকশন ট্র্যাকার ও সুস্থতার ব্লুপ্রিন্ট */}
      {/* ========================================================================= */}
      <div id={`${idPrefix}-5`} className="qbs-bn-page">
        <div>
          {/* Header */}
          <div className="qbs-header">
            <div className="qbs-header-left">
              <div className="qbs-logo-icon">Q</div>
              <div>
                <div className="qbs-header-title">QUICK BODY SCAN</div>
                <div className="qbs-header-subtitle">ব্যক্তিগত সুস্থতা ও ৩০ দিনের কর্মপরিকল্পনা ব্লুপ্রিন্ট</div>
              </div>
            </div>
            <div className="qbs-header-right">
              <div className="conf">গোপনীয় ও ব্যক্তিগত প্রতিবেদন</div>
              <div className="user-meta">{userHeaderString}</div>
            </div>
          </div>

          {/* Page Title */}
          <div style={{ marginBottom: '12px' }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', 'Hind Siliguri', serif",
              fontSize: '23px',
              fontWeight: 700,
              color: '#0f172a',
              margin: '0 0 2px 0',
            }}>
              ৩০ দিনের অ্যাকশন ট্র্যাকার ও সুস্থতার ব্লুপ্রিন্ট
            </h1>
            <p style={{ fontSize: '10.5px', color: '#475569', margin: 0 }}>
              দৈনিক জবাবদিহিতা ম্যাট্রিক্স, মাইন্ডফুল অভ্যাস ও বার্ষিক প্রতিরোধমূলক যত্ন
            </p>
          </div>

          {/* Printable 30-Day Daily Accountability & Habit Tracker */}
          <div className="qbs-card" style={{ marginBottom: '14px', padding: '10px 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                প্রিন্টযোগ্য ৩০ দিনের দৈনন্দিন অভ্যাস ট্র্যাকার
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px' }}>
                  দিন ১–৩০
                </span>
                <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px' }}>
                  সাপ্তাহিক চেকপয়েন্ট: দিন ৭, ১৪, ২১, ২৮
                </span>
              </div>
            </div>
            <p style={{ fontSize: '9px', color: '#64748b', margin: '0 0 8px 0' }}>
              এই পৃষ্ঠাটি প্রিন্ট করে রাখুন এবং প্রতিদিন আপনার প্রতিশ্রুতি পূরণ হলে টিক (✓) দিন।
            </p>

            {/* Habit Grid Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '8px' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', width: '25%', padding: '4px 6px', color: '#0f172a', fontWeight: 800, fontSize: '8.5px' }}>
                      মূল দৈনিক প্রতিশ্রুতি
                    </th>
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
                      const isCheckpoint = [7, 14, 21, 28].includes(d);
                      return (
                        <th
                          key={d}
                          style={{
                            textAlign: 'center',
                            padding: '3px 1px',
                            background: isCheckpoint ? '#0f172a' : 'transparent',
                            color: isCheckpoint ? '#ffffff' : '#475569',
                            borderRadius: isCheckpoint ? '2px' : '0',
                            fontWeight: isCheckpoint ? 800 : 600,
                            minWidth: '15px',
                          }}
                        >
                          {toBanglaDigits(d)}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {/* Row 1: Hydration */}
                  <tr style={{ borderTop: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '5px 6px' }}>
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '9px' }}>পর্যাপ্ত পানি পান</div>
                      <div style={{ fontSize: '7.5px', color: '#64748b' }}>লক্ষ্য: {waterRangeBn} তরল</div>
                    </td>
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                      <td key={d} style={{ textAlign: 'center', padding: '3px 1px' }}>
                        <div style={{ width: '11px', height: '11px', border: '1px solid #cbd5e1', borderRadius: '2px', margin: '0 auto' }}></div>
                      </td>
                    ))}
                  </tr>

                  {/* Row 2: Protein */}
                  <tr style={{ borderTop: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '5px 6px' }}>
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '9px' }}>দৈনিক প্রোটিন লক্ষ্য</div>
                      <div style={{ fontSize: '7.5px', color: '#64748b' }}>~{avgProteinBn} গ্রাম প্রোটিন নিশ্চিত</div>
                    </td>
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                      <td key={d} style={{ textAlign: 'center', padding: '3px 1px' }}>
                        <div style={{ width: '11px', height: '11px', border: '1px solid #cbd5e1', borderRadius: '2px', margin: '0 auto' }}></div>
                      </td>
                    ))}
                  </tr>

                  {/* Row 3: Movement */}
                  <tr style={{ borderTop: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '5px 6px' }}>
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '9px' }}>ব্যায়াম ও হাঁটা</div>
                      <div style={{ fontSize: '7.5px', color: '#64748b' }}>ব্যায়ামের রুটিন বা ৮,০০০+ ধাপ</div>
                    </td>
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                      <td key={d} style={{ textAlign: 'center', padding: '3px 1px' }}>
                        <div style={{ width: '11px', height: '11px', border: '1px solid #cbd5e1', borderRadius: '2px', margin: '0 auto' }}></div>
                      </td>
                    ))}
                  </tr>

                  {/* Row 4: Mindful */}
                  <tr style={{ borderTop: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '5px 6px' }}>
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '9px' }}>সচেতনভাবে আহার</div>
                      <div style={{ fontSize: '7.5px', color: '#64748b' }}>স্ক্রিন ছাড়া খাওয়া, চিবিয়ে খাওয়া</div>
                    </td>
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                      <td key={d} style={{ textAlign: 'center', padding: '3px 1px' }}>
                        <div style={{ width: '11px', height: '11px', border: '1px solid #cbd5e1', borderRadius: '2px', margin: '0 auto' }}></div>
                      </td>
                    ))}
                  </tr>

                  {/* Row 5: Sleep */}
                  <tr style={{ borderTop: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '5px 6px' }}>
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '9px' }}>সার্কেডিয়ান ঘুম</div>
                      <div style={{ fontSize: '7.5px', color: '#64748b' }}>{sleepRangeBn}, নির্দিষ্ট সময়ে ঘুমানো</div>
                    </td>
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                      <td key={d} style={{ textAlign: 'center', padding: '3px 1px' }}>
                        <div style={{ width: '11px', height: '11px', border: '1px solid #cbd5e1', borderRadius: '2px', margin: '0 auto' }}></div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Reset Box & Preventive Screening Row - Equal Height Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'stretch', marginBottom: '14px' }}>
            {/* Box Breathing */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <span>🤍</span>
                  <span className="qbs-card-title" style={{ margin: 0 }}>৫ মিনিটের বক্স ব্রিদিং রিসেট</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '6px' }}>
                  <div style={{ background: '#f1f5f9', borderRadius: '4px', padding: '4px', textAlign: 'center', fontWeight: 700, fontSize: '9.5px', color: '#0f172a' }}>
                    ৪ সে. শ্বাস গ্রহণ
                  </div>
                  <div style={{ background: '#f1f5f9', borderRadius: '4px', padding: '4px', textAlign: 'center', fontWeight: 700, fontSize: '9.5px', color: '#0f172a' }}>
                    ৪ সে. ধরে রাখা
                  </div>
                  <div style={{ background: '#f1f5f9', borderRadius: '4px', padding: '4px', textAlign: 'center', fontWeight: 700, fontSize: '9.5px', color: '#0f172a' }}>
                    ৪ সে. শ্বাস ত্যাগ
                  </div>
                  <div style={{ background: '#f1f5f9', borderRadius: '4px', padding: '4px', textAlign: 'center', fontWeight: 700, fontSize: '9.5px', color: '#0f172a' }}>
                    ৪ সে. ধরে রাখা
                  </div>
                </div>
              </div>
              <p style={{ fontSize: '9px', color: '#475569', margin: 0, lineHeight: 1.35 }}>
                সকালে অথবা প্রধান খাবারের আগে ৫ মিনিট এই শ্বাস-প্রশ্বাসের চর্চা করুন। এটি স্নায়ুতন্ত্রকে শান্ত করে, মনোযোগ বৃদ্ধি করে এবং হজমে সহায়তা করে।
              </p>
            </div>

            {/* Preventive Screening */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <span>📈</span>
                  <span className="qbs-card-title" style={{ margin: 0 }}>বার্ষিক প্রতিরোধমূলক স্বাস্থ্য পরীক্ষা</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 8px', fontSize: '9px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
                  <span>✓ সিবিসি (রক্তের সামগ্রিক পরীক্ষা)</span>
                  <span>✓ ফাস্টিং লিপিড প্রোফাইল</span>
                  <span>✓ HbA1c (গ্লুকোজ গড়)</span>
                  <span>✓ ভিটামিন ডি৩</span>
                  <span>✓ রেস্টিং রক্তচাপ</span>
                </div>
              </div>
              <p style={{ fontSize: '9px', color: '#475569', margin: 0, lineHeight: 1.35 }}>
                আপনার বয়স, পারিবারিক ইতিহাস এবং বর্তমান স্বাস্থ্যের ওপর ভিত্তি করে একজন যোগ্য চিকিৎসকের পরামর্শ অনুযায়ী প্রয়োজনীয় স্বাস্থ্য পরীক্ষাগুলো নিয়মিত করান।
              </p>
            </div>
          </div>

          {/* Important Educational & Wellness Disclaimer */}
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '6px', padding: '10px 12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
              <span>📄</span>
              <span style={{ fontSize: '9.5px', fontWeight: 800, letterSpacing: '0.04em', color: '#166534' }}>
                গুরুত্বপূর্ণ শিক্ষামূলক ও সুস্থতা অস্বীকৃতি (DISCLAIMER)
              </span>
            </div>
            <p style={{ fontSize: '8.5px', color: '#334155', margin: 0, lineHeight: 1.4 }}>
              এই প্রতিবেদনটি শুধুমাত্র তথ্যগত, শিক্ষামূলক এবং টেকসই জীবনযাপন অনুসরণের উদ্দেশ্যে প্রস্তুত করা হয়েছে। এটি কোনো চিকিৎসাগত পরামর্শ বা প্রেসক্রিপশন নয়। খাদ্যতালিকায় বড় পরিবর্তন বা নতুন কোনো ব্যায়ামের রুটিন শুরু করার পূর্বে একজন যোগ্য চিকিৎসক বা স্বাস্থ্য বিশেষজ্ঞের পরামর্শ গ্রহণ করুন।
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="qbs-footer">
          <div>Quick Body Scan™ · ব্যক্তিগত সুস্থতা ও কর্মপরিকল্পনা ব্লুপ্রিন্ট</div>
          <div>ব্যক্তিগত সুস্থতার পরামর্শ · শিক্ষামূলক ও অভ্যাস-ভিত্তিক, চিকিৎসকের বিকল্প নয়</div>
          <div className="qbs-page-badge">পৃষ্ঠা ৫ / ৫</div>
        </div>
      </div>
    </div>
  );
};
