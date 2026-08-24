import React from 'react';
import { BodyScanData, BodyScanResults } from '../../types';

interface PdfReportEnglishProps {
  data: BodyScanData;
  results: BodyScanResults;
  includePhoto?: boolean;
  idPrefix?: string;
}

export const PdfReportEnglish: React.FC<PdfReportEnglishProps> = ({
  data,
  results,
  includePhoto = false,
  idPrefix = 'pdf-page-en',
}) => {
  const ws = results.wellnessScore || ({} as any);
  const age = results.age || 30;
  const sexLabel = results.calculationSex === 'female' ? 'Female' : 'Male';
  const weight = Math.round(results.weightKg) || 68;
  const bmiVal = results.bmiFormatted || '22.7';
  const calories = results.targetCalories || 2505;
  const bmrVal = results.bmr || 1616;
  const score = ws.total || 87;

  // BMI Category label
  let bmiCategory = 'Healthy range';
  if (results.bmi < 18.5) bmiCategory = 'Underweight';
  else if (results.bmi >= 25 && results.bmi < 30) bmiCategory = 'Overweight';
  else if (results.bmi >= 30) bmiCategory = 'Obesity range';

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

  // Protein meal distributions
  const bFastP = results.breakfastProtein || `${Math.round(minProtein * 0.25)}-${Math.round(maxProtein * 0.25)}g`;
  const lunchP = results.lunchProtein || `${Math.round(minProtein * 0.35)}-${Math.round(maxProtein * 0.35)}g`;
  const snackP = results.snackProtein || `${Math.round(minProtein * 0.10)}-${Math.round(maxProtein * 0.10)}g`;
  const dinnerP = results.dinnerProtein || `${Math.round(minProtein * 0.30)}-${Math.round(maxProtein * 0.30)}g`;

  // Activity profile label
  let activityProfile = results.activityDescEn || 'Moderately Active (3–4 days/wk exercise)';
  if (data.activityLevel === 'mostly_sitting' || (data.activityLevel as any) === 'sedentary') {
    activityProfile = 'Sedentary (desk-bound / minimal exercise)';
  } else if (data.activityLevel === 'lightly_active') {
    activityProfile = 'Lightly Active (1–2 days/wk exercise)';
  } else if (data.activityLevel === 'very_active') {
    activityProfile = 'Very Active (5+ days/wk intense training)';
  }

  // Primary Goal
  let goalLabel = results.goalFramingEn || 'Healthy Weight Management: Energy intake aligns with estimated daily expenditure.';

  // Water & Sleep range
  const rawWaterEn = results.waterTarget || '2.2-2.7L/day';
  const waterRange = rawWaterEn.includes('L') ? rawWaterEn : `${rawWaterEn}L/day`;
  const sleepRange = '7.5-8.5 hrs';

  // Strongest and focus area
  const strongestTitleEn = ws.strongestArea?.titleEn || '👤 Body & Movement — 20/20';
  const strongestDescEn = ws.strongestArea?.descEn || 'Your physical metrics provide a solid baseline for continuing progressive health habits.';
  const focusTitleEn = ws.biggestOpportunity?.titleEn || '🧠 Mind & Resilience — 11/15';
  const focusDescEn = ws.biggestOpportunity?.descEn || 'Incorporating 5–10 minutes of daily mindfulness or breath resets will help buffer stress hormones.';

  const userHeaderString = `User: ${age} / ${sexLabel} / ${weight}kg · Wellness Score: ${score}/100`;

  // Shared reusable domain progress bar renderer
  const renderDomainBar = (label: string, earned: number, max: number, barColor = '#0f172a') => {
    const percentage = Math.min(100, Math.max(0, (earned / max) * 100));
    return (
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10.5px', fontWeight: 700, marginBottom: '3px' }}>
          <span style={{ color: '#0f172a' }}>{label}</span>
          <span style={{ color: barColor === '#0f172a' ? '#0f172a' : barColor }}>
            {earned}/{max}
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
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        color: '#1e293b',
        lineHeight: 1.5,
        backgroundColor: '#ffffff',
        fontSize: '13px',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <style>{`
        :root {
          --card-padding: 12px 14px;
        }
        .qbs-page {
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
        }
        .qbs-page:last-child {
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
          letter-spacing: 0.06em;
          color: #475569;
          text-transform: uppercase;
        }
        .qbs-header-right {
          text-align: right;
        }
        .qbs-header-right .conf {
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #0f172a;
          text-transform: uppercase;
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
          text-transform: uppercase;
          letter-spacing: 0.05em;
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
      {/* PAGE 1: PERSONALIZED WELLNESS & ACTION STRATEGY */}
      {/* ========================================================================= */}
      <div id={`${idPrefix}-1`} className="qbs-page">
        <div>
          {/* Header */}
          <div className="qbs-header">
            <div className="qbs-header-left">
              <div className="qbs-logo-icon">Q</div>
              <div>
                <div className="qbs-header-title">QUICK BODY SCAN</div>
                <div className="qbs-header-subtitle">PERSONAL WELLNESS & 30-DAY ACTION BLUEPRINT</div>
              </div>
            </div>
            <div className="qbs-header-right">
              <div className="conf">CONFIDENTIAL & PERSONALIZED</div>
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
              letterSpacing: '0.06em',
              padding: '3px 10px',
              borderRadius: '4px',
              textTransform: 'uppercase',
            }}>
              ASSESSMENT COMPLETE · 20/21 INPUTS ANALYZED
            </span>
          </div>

          {/* Hero Title & Score Badge Flex Row - Normalized Top Alignment */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginBottom: '14px' }}>
            <div style={{ flex: 1 }}>
              <h1 style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '25px',
                fontWeight: 700,
                color: '#0f172a',
                lineHeight: 1.15,
                textTransform: 'uppercase',
                letterSpacing: '-0.01em',
                margin: 0,
                padding: 0,
              }}>
                PERSONALIZED WELLNESS &<br />ACTION STRATEGY
              </h1>
              <p style={{ fontSize: '10.5px', color: '#475569', marginTop: '4px', marginBottom: 0 }}>
                A 30-Day Evidence-Informed Blueprint for Body Composition, Daily Energy, and Habit Sustainability
              </p>
            </div>

            {/* Wellness Score Card - Normalized visual top alignment */}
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
                <span style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', lineHeight: 1 }}>{score}</span>
                <span style={{ fontSize: '8.5px', color: '#64748b', fontWeight: 600 }}>/100</span>
              </div>
              <div>
                <div style={{ fontSize: '9px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b' }}>
                  WELLNESS SCORE
                </div>
                <div style={{
                  display: 'inline-block',
                  background: '#047857',
                  color: '#ffffff',
                  fontSize: '9px',
                  fontWeight: 800,
                  padding: '1px 6px',
                  borderRadius: '3px',
                  textTransform: 'uppercase',
                  marginTop: '1px',
                  marginBottom: '1px',
                }}>
                  {score >= 80 ? 'OPTIMAL' : score >= 65 ? 'GOOD' : 'MODERATE'}
                </div>
                <div style={{ fontSize: '8.5px', color: '#64748b', lineHeight: 1.2 }}>
                  Calibrated across composition, energy & recovery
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
                  <span style={{ fontSize: '9.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#475569' }}>
                    SCAN CAPTURE {allPhotos.length > 1 ? `(${allPhotos.length} VIEWS)` : ''}
                  </span>
                  <span style={{ fontSize: '8px', color: '#059669', fontWeight: 700 }}>IN-MEMORY</span>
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
                      alt={`Scan capture ${pIdx + 1}`}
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
                  {allPhotos.length > 1 ? 'Multi-view posture reference' : 'Postural reference view'}
                </div>
              </div>
            )}

            {/* BMI Card */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '9.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#475569' }}>
                    BODY MASS INDEX SPECTRUM
                  </span>
                  <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '9px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px' }}>
                    {bmiCategory}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>{bmiVal}</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>BMI</span>
                </div>
                {/* Spectrum Scale Bar */}
                <div style={{ height: '6px', borderRadius: '3px', display: 'flex', overflow: 'hidden', marginBottom: '4px' }}>
                  <div style={{ flex: 1, background: '#38bdf8' }}></div>
                  <div style={{ flex: 1.5, background: '#22c55e' }}></div>
                  <div style={{ flex: 1, background: '#f59e0b' }}></div>
                  <div style={{ flex: 1, background: '#ef4444' }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8.5px', color: '#64748b', fontWeight: 600, marginBottom: '6px' }}>
                  <span>&lt;18.5</span>
                  <span>18.5–24.9</span>
                  <span>25.0–29.9</span>
                  <span>30.0+</span>
                </div>
              </div>
              {/* Bottom Pinned Footer Note */}
              <div style={{ marginTop: 'auto', paddingTop: '4px', fontSize: '9.5px', color: '#475569', lineHeight: 1.35 }}>
                <strong>Goal:</strong> {goalLabel}
              </div>
            </div>

            {/* Daily Energy Card */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div>
                <div style={{ fontSize: '9.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#475569', marginBottom: '4px' }}>
                  DAILY ENERGY BASELINE
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>~ {calories}</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>kcal/day</span>
                </div>
                <div style={{ display: 'flex', gap: '14px', fontSize: '10px', color: '#0f172a', fontWeight: 700, marginBottom: '6px' }}>
                  <span>BMR: ~{bmrVal} kcal</span>
                  <span>TDEE: ~{calories} kcal</span>
                </div>
              </div>
              {/* Bottom Pinned Footer Note */}
              <div style={{ marginTop: 'auto', paddingTop: '4px', fontSize: '9.5px', color: '#475569', lineHeight: 1.35 }}>
                <strong>Activity:</strong> {activityProfile}
              </div>
            </div>
          </div>

          {/* Row 2: 6-Domain Score Breakdown - Refactored Reusable Bars */}
          <div className="qbs-card" style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                6-DOMAIN SCORE BREAKDOWN (TOTAL: {score}/100)
              </span>
              <span style={{ fontSize: '9.5px', color: '#64748b', fontWeight: 500 }}>
                Evidence-informed point calibration
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 24px' }}>
              {renderDomainBar('Body Composition', bodyScore, 20, '#0f172a')}
              {renderDomainBar('Nutrition & Diet', nutritionScore, 20, '#0f172a')}
              {renderDomainBar('Physical Movement', movementScore, 20, '#0f172a')}
              {renderDomainBar('Sleep & Rest', sleepScore, 20, '#0f172a')}
              {renderDomainBar('Stress & Mind', mindScore, 15, '#ea580c')}
              {renderDomainBar('Daily Habits', habitsScore, 15, '#ea580c')}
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
                  <span style={{ fontSize: '9.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#166534' }}>
                    STRONGEST AREA
                  </span>
                </div>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#0f172a', marginBottom: '2px' }}>
                  {strongestTitleEn}
                </div>
              </div>
              <div style={{ fontSize: '9.5px', color: '#334155', lineHeight: 1.35, marginTop: '4px' }}>
                {strongestDescEn}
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
                  <span style={{ fontSize: '9.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9a3412' }}>
                    BIGGEST OPPORTUNITY
                  </span>
                </div>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#0f172a', marginBottom: '2px' }}>
                  {focusTitleEn}
                </div>
              </div>
              <div style={{ fontSize: '9.5px', color: '#334155', lineHeight: 1.35, marginTop: '4px' }}>
                {focusDescEn}
              </div>
            </div>
          </div>

          {/* Row 4: Primary Strategic Direction Card - Codified Shared Padding */}
          <div className="qbs-card" style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                PRIMARY STRATEGIC DIRECTION & 30-DAY FOCUS (MIND + PROTEIN + MOVEMENT)
              </span>
              <span style={{ fontSize: '9px', color: '#64748b', fontWeight: 600 }}>
                Personalized Blueprint
              </span>
            </div>
            <p style={{ fontSize: '10px', color: '#334155', margin: '0 0 8px 0', lineHeight: 1.45 }}>
              Your computed Wellness Score is <strong>{score}/100 ({score >= 80 ? 'Optimal' : 'Good'})</strong> with an estimated BMI of {bmiVal}. Rather than aggressive quick-fixes, your primary focus is on <strong>balanced energy regulation, progressive muscular stimulus, circadian sleep alignment, and adequate daily whole-food protein.</strong>
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px 12px', fontSize: '9.5px', color: '#0f172a' }}>
              <div>• <strong>Energy:</strong> Balanced metabolic regulation</div>
              <div>• <strong>Protein:</strong> ~{avgProtein}g whole-food target</div>
              <div>• <strong>Hydration:</strong> {waterRange} fluid intake</div>
              <div>• <strong>Movement:</strong> Progressive strength & steps</div>
              <div>• <strong>Recovery:</strong> {sleepRange} circadian sleep</div>
              <div>• <strong>Habits:</strong> Regular movement breaks</div>
            </div>
          </div>

          {/* Row 5: 4 Bottom Metric Highlights - Equal Width & Height */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', alignItems: 'stretch' }}>
            <div className="qbs-card" style={{ background: '#f8fafc', padding: '10px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '8.5px', fontWeight: 800, textTransform: 'uppercase', color: '#64748b' }}>TARGET ENERGY</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>~{calories} kcal</div>
              <div style={{ fontSize: '8.5px', color: '#64748b' }}>Daily energy baseline</div>
            </div>

            <div className="qbs-card" style={{ background: '#f8fafc', padding: '10px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '8.5px', fontWeight: 800, textTransform: 'uppercase', color: '#64748b' }}>DAILY PROTEIN</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>~{avgProtein}g</div>
              <div style={{ fontSize: '8.5px', color: '#64748b' }}>{minProtein}-{maxProtein}g target range</div>
            </div>

            <div className="qbs-card" style={{ background: '#f8fafc', padding: '10px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '8.5px', fontWeight: 800, textTransform: 'uppercase', color: '#64748b' }}>DAILY HYDRATION</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>{waterRange}</div>
              <div style={{ fontSize: '8.5px', color: '#64748b' }}>Cellular fluid balance</div>
            </div>

            <div className="qbs-card" style={{ background: '#f8fafc', padding: '10px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '8.5px', fontWeight: 800, textTransform: 'uppercase', color: '#64748b' }}>SLEEP & RECOVERY</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>{sleepRange}</div>
              <div style={{ fontSize: '8.5px', color: '#64748b' }}>Circadian restoration</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="qbs-footer">
          <div>Quick Body Scan™ · Personal Wellness & Action Blueprint</div>
          <div>Personal Wellness Guidance · Educational & Habit-Focused, Not Medical Advice</div>
          <div className="qbs-page-badge">Page 1 of 5</div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PAGE 2: NUTRITION & MACRONUTRIENT ARCHITECTURE */}
      {/* ========================================================================= */}
      <div id={`${idPrefix}-2`} className="qbs-page">
        <div>
          {/* Header */}
          <div className="qbs-header">
            <div className="qbs-header-left">
              <div className="qbs-logo-icon">Q</div>
              <div>
                <div className="qbs-header-title">QUICK BODY SCAN</div>
                <div className="qbs-header-subtitle">PERSONAL WELLNESS & 30-DAY ACTION BLUEPRINT</div>
              </div>
            </div>
            <div className="qbs-header-right">
              <div className="conf">CONFIDENTIAL & PERSONALIZED</div>
              <div className="user-meta">{userHeaderString}</div>
            </div>
          </div>

          {/* Page Title */}
          <div style={{ marginBottom: '14px' }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '24px',
              fontWeight: 700,
              color: '#0f172a',
              textTransform: 'uppercase',
              margin: '0 0 2px 0',
            }}>
              NUTRITION & MACRONUTRIENT ARCHITECTURE
            </h1>
            <p style={{ fontSize: '10.5px', color: '#475569', margin: 0 }}>
              Calibrated energy baseline: <strong>~{calories} kcal/day</strong> · Daily protein target: <strong>~{avgProtein}g/day ({minProtein}–{maxProtein}g)</strong>
            </p>
          </div>

          {/* Daily Protein Distribution Row - Flush Right Alignment */}
          <div className="qbs-card" style={{ marginBottom: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '8px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                DAILY PROTEIN INTAKE DISTRIBUTION ACROSS MEALS
              </span>
              <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a', margin: 0, padding: 0, textAlign: 'right' }}>
                Goal: {minProtein}–{maxProtein}g
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', alignItems: 'stretch' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '9.5px', color: '#64748b', fontWeight: 600 }}>Breakfast</div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{bFastP}</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '9.5px', color: '#64748b', fontWeight: 600 }}>Lunch</div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{lunchP}</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '9.5px', color: '#64748b', fontWeight: 600 }}>Snack</div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{snackP}</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '9.5px', color: '#64748b', fontWeight: 600 }}>Dinner</div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{dinnerP}</div>
              </div>

              <div style={{ background: '#1a2e26', border: '1px solid #1a2e26', borderRadius: '6px', padding: '10px 8px', textAlign: 'center', color: '#ffffff', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '9.5px', color: '#cbd5e1', fontWeight: 600 }}>Daily Target</div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>{minProtein}–{maxProtein}g</div>
              </div>
            </div>
          </div>

          {/* Food Matrix Table - Adjusted Column Widths to eliminate orphan word wraps */}
          <div style={{ marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
              <span style={{ fontSize: '13px' }}>🍽</span>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                WHOLE-FOOD PROTEIN & NUTRIENT DENSITY MATRIX
              </span>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '10px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
              <thead>
                <tr style={{ background: '#f1f5f9', borderBottom: '1px solid #cbd5e1', textAlign: 'left', color: '#334155' }}>
                  <th style={{ padding: '7px 10px', fontWeight: 700, width: '27%' }}>Food Item / Staple</th>
                  <th style={{ padding: '7px 10px', fontWeight: 700, width: '18%' }}>Portion</th>
                  <th style={{ padding: '7px 10px', fontWeight: 700, width: '15%' }}>Protein Yield</th>
                  <th style={{ padding: '7px 10px', fontWeight: 700, width: '40%' }}>Nutritional Role & Metabolic Impact</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '6.5px 10px', fontWeight: 700, color: '#0f172a' }}>Boiled Eggs (Whole + Whites)</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>2 Whole + 2 Whites</td>
                  <td style={{ padding: '6.5px 10px', fontWeight: 800, color: '#0f172a' }}>18–20g</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>Complete amino acids · bioavailable leucine & choline</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9', background: '#fafafa' }}>
                  <td style={{ padding: '6.5px 10px', fontWeight: 700, color: '#0f172a' }}>Rui / Katla / Fish Fillet</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>150g cooked fillet</td>
                  <td style={{ padding: '6.5px 10px', fontWeight: 800, color: '#0f172a' }}>26–30g</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>Lean protein · heart-healthy omega-3 fatty acids</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '6.5px 10px', fontWeight: 700, color: '#0f172a' }}>Skinless Chicken Breast</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>150g grilled/curried</td>
                  <td style={{ padding: '6.5px 10px', fontWeight: 800, color: '#0f172a' }}>38–42g</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>High-density lean muscle tissue synthesis & satiety</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9', background: '#fafafa' }}>
                  <td style={{ padding: '6.5px 10px', fontWeight: 700, color: '#0f172a' }}>Thick Lentils / Moong / Masoor Dal</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>1 large bowl (200g)</td>
                  <td style={{ padding: '6.5px 10px', fontWeight: 800, color: '#0f172a' }}>14–16g</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>Plant protein · prebiotic microbiome gut fiber & minerals</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '6.5px 10px', fontWeight: 700, color: '#0f172a' }}>Plain Tok Doi (Greek Curd / Yogurt)</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>1 cup (150g)</td>
                  <td style={{ padding: '6.5px 10px', fontWeight: 800, color: '#0f172a' }}>10–14g</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>Gut microbiome probiotics · bioavailable calcium balance</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9', background: '#fafafa' }}>
                  <td style={{ padding: '6.5px 10px', fontWeight: 700, color: '#0f172a' }}>Boiled Chickpeas / Chana / Beans</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>1 cup cooked (160g)</td>
                  <td style={{ padding: '6.5px 10px', fontWeight: 800, color: '#0f172a' }}>12–14g</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>Low-GI complex carbohydrate energy & steady glucose</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '6.5px 10px', fontWeight: 700, color: '#0f172a' }}>Roasted Peanuts / Almonds / Walnuts</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>1 handful (30g)</td>
                  <td style={{ padding: '6.5px 10px', fontWeight: 800, color: '#0f172a' }}>7–8g</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>Healthy unsaturated fats · Vitamin E & antioxidant support</td>
                </tr>
                <tr>
                  <td style={{ padding: '6.5px 10px', fontWeight: 700, color: '#0f172a' }}>Fresh Paneer / Chhana</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>100g serving</td>
                  <td style={{ padding: '6.5px 10px', fontWeight: 800, color: '#0f172a' }}>18–20g</td>
                  <td style={{ padding: '6.5px 10px', color: '#475569' }}>Sustained-release nighttime casein protein for muscle repair</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Bottom 2 Guidance Boxes - Guaranteed Equal Height */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'stretch' }}>
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <span style={{ fontSize: '12px' }}>🍽</span>
                <span className="qbs-card-title" style={{ margin: 0 }}>THE 50 / 25 / 25 PLATE RULE</span>
              </div>
              <p style={{ fontSize: '9.5px', color: '#334155', margin: 0, lineHeight: 1.45 }}>
                <strong>Fill 1/2 of your plate</strong> with fibrous non-starchy vegetables/greens, <strong>1/4 with lean protein</strong>, and <strong>1/4 with low-GI complex carbs</strong> (brown rice, oats, sweet potatoes).
              </p>
            </div>

            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <span style={{ fontSize: '12px' }}>💧</span>
                <span className="qbs-card-title" style={{ margin: 0 }}>HYDRATION TARGET: {waterRange}</span>
              </div>
              <p style={{ fontSize: '9.5px', color: '#334155', margin: 0, lineHeight: 1.45 }}>
                Spread fluids evenly throughout the day and adjust for heat and physical exercise. Drink <strong>400–500ml upon waking</strong> to rehydrate cellular tissues and support metabolic alertness.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="qbs-footer">
          <div>Quick Body Scan™ · Personal Wellness & Action Blueprint</div>
          <div>Personal Wellness Guidance · Educational & Habit-Focused, Not Medical Advice</div>
          <div className="qbs-page-badge">Page 2 of 5</div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PAGE 3: 30-DAY MOVEMENT & RECOMPOSITION PROTOCOL */}
      {/* ========================================================================= */}
      <div id={`${idPrefix}-3`} className="qbs-page">
        <div>
          {/* Header */}
          <div className="qbs-header">
            <div className="qbs-header-left">
              <div className="qbs-logo-icon">Q</div>
              <div>
                <div className="qbs-header-title">QUICK BODY SCAN</div>
                <div className="qbs-header-subtitle">PERSONAL WELLNESS & 30-DAY ACTION BLUEPRINT</div>
              </div>
            </div>
            <div className="qbs-header-right">
              <div className="conf">CONFIDENTIAL & PERSONALIZED</div>
              <div className="user-meta">{userHeaderString}</div>
            </div>
          </div>

          {/* Page Title */}
          <div style={{ marginBottom: '12px' }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '23px',
              fontWeight: 700,
              color: '#0f172a',
              textTransform: 'uppercase',
              margin: '0 0 2px 0',
            }}>
              30-DAY MOVEMENT & RECOMPOSITION PROTOCOL
            </h1>
            <p style={{ fontSize: '10px', color: '#475569', margin: 0 }}>
              Tailored for: <strong>{activityProfile}</strong> · Primary Focus: <strong>{goalLabel}</strong>
            </p>
          </div>

          {/* Section 1: 4-Phase Progression (Heading Outside Container) */}
          <div style={{ marginTop: '12px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
              <span style={{ fontSize: '12px' }}>📅</span>
              <span className="qbs-card-title" style={{ margin: 0 }}>4-PHASE 30-DAY PERIODIZATION PROGRESSION</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', alignItems: 'stretch' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 10px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>PHASE 1 — DAYS 1–7</div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>Foundation & Motor Form</div>
                <div style={{ fontSize: '9px', color: '#475569', lineHeight: 1.3, marginTop: 'auto' }}>Master movement technique, establish baseline daily steps, and calibrate posture.</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 10px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>PHASE 2 — DAYS 8–14</div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>Volume & Muscle Cadence</div>
                <div style={{ fontSize: '9px', color: '#475569', lineHeight: 1.3, marginTop: 'auto' }}>Progressively increase repetitions, solidify mind-muscle tone, and hit daily protein goals.</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 10px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>PHASE 3 — DAYS 15–21</div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>Conditioning & Stamina</div>
                <div style={{ fontSize: '9px', color: '#475569', lineHeight: 1.3, marginTop: 'auto' }}>Enhance cardiovascular capacity, optimize rest intervals, and sustain peak daily energy.</div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 10px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>PHASE 4 — DAYS 22–30</div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>Consolidation & Milestone</div>
                <div style={{ fontSize: '9px', color: '#475569', lineHeight: 1.3, marginTop: 'auto' }}>Solidify automatic habit loops, evaluate 30-day gains, and prepare maintenance plan.</div>
              </div>
            </div>
          </div>

          {/* Section 2: Weekly Training Split (Heading Outside Container) */}
          <div style={{ marginTop: '12px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                WEEKLY TRAINING SPLIT (REPEATED ACROSS WEEKS 1–4)
              </span>
              <span style={{ fontSize: '9px', color: '#64748b', fontStyle: 'italic' }}>
                Progress load & reps according to the 4-Phase roadmap above
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {/* Day 1 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#1a2e26', color: '#ffffff', fontSize: '9px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>DAY 01</span>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>Day 1: Full-Body Bodyweight</span>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', marginLeft: '8px' }}>Foundation Movement</span>
                    <div style={{ fontSize: '9.5px', color: '#64748b', marginTop: '1px' }}>Chair Squats, Wall/Floor Push-ups, Doorframe Rows, Standing Calf Raises (3x12)</div>
                  </div>
                </div>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a' }}>⏱ 35 mins</span>
              </div>

              {/* Day 2 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#1a2e26', color: '#ffffff', fontSize: '9px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>DAY 02</span>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>Day 2: Low-Impact Cardio</span>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', marginLeft: '8px' }}>Cardiovascular Vitality</span>
                    <div style={{ fontSize: '9.5px', color: '#64748b', marginTop: '1px' }}>Brisk shadow boxing, High-knee marches, Step touches, Deep breathing recovery</div>
                  </div>
                </div>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a' }}>⏱ 35 mins</span>
              </div>

              {/* Day 3 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#1a2e26', color: '#ffffff', fontSize: '9px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>DAY 03</span>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>Day 3: Flexibility & Core</span>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', marginLeft: '8px' }}>Spine & Hip Mobility</span>
                    <div style={{ fontSize: '9.5px', color: '#64748b', marginTop: '1px' }}>Cat-cow stretches, Bird-dog core stability, Hamstring floor stretches</div>
                  </div>
                </div>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a' }}>⏱ 25 mins</span>
              </div>

              {/* Day 4 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#1a2e26', color: '#ffffff', fontSize: '9px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>DAY 04</span>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>Day 4: Dynamic Recomposition</span>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', marginLeft: '8px' }}>Metabolic Tone</span>
                    <div style={{ fontSize: '9.5px', color: '#64748b', marginTop: '1px' }}>Alternating reverse lunges, Band bicep curls, Band overhead press, Glute bridges</div>
                  </div>
                </div>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a' }}>⏱ 40 mins</span>
              </div>

              {/* Day 5 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#1a2e26', color: '#ffffff', fontSize: '9px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>DAY 05</span>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>Day 5: Extended Step Threshold</span>
                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', marginLeft: '8px' }}>Daily Energy Balance</span>
                    <div style={{ fontSize: '9.5px', color: '#64748b', marginTop: '1px' }}>Outdoor or treadmill 45-min continuous brisk walk aiming for 7,500+ steps</div>
                  </div>
                </div>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#0f172a' }}>⏱ 45 mins</span>
              </div>
            </div>
          </div>

          {/* Section 3: Postural Alignment & Desk-Worker Corrections (Heading Standardized OUTSIDE Container) */}
          <div style={{ marginTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
              <span style={{ fontSize: '11px' }}>⭕</span>
              <span className="qbs-card-title" style={{ margin: 0 }}>POSTURAL ALIGNMENT & DESK-WORKER CORRECTIONS</span>
            </div>
            <div className="qbs-card">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', fontSize: '9.5px', color: '#334155', lineHeight: 1.4 }}>
                <div>
                  <strong>1. Cervical Chin Tucks:</strong> 15 reps twice daily to counteract forward head posture and neck fatigue.
                </div>
                <div>
                  <strong>2. Glute Bridges & Deadbugs:</strong> 3 sets of 12 to reactivate glutes and stabilize core alignment.
                </div>
                <div>
                  <strong>3. Thoracic Openers:</strong> 60-second doorway stretch to open tight chest muscles and align shoulders.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="qbs-footer">
          <div>Quick Body Scan™ · Personal Wellness & Action Blueprint</div>
          <div>Personal Wellness Guidance · Educational & Habit-Focused, Not Medical Advice</div>
          <div className="qbs-page-badge">Page 3 of 5</div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PAGE 4: LIFESTYLE, SLEEP & PREVENTIVE HEALTH DISCUSSION */}
      {/* ========================================================================= */}
      <div id={`${idPrefix}-4`} className="qbs-page">
        <div>
          {/* Header */}
          <div className="qbs-header">
            <div className="qbs-header-left">
              <div className="qbs-logo-icon">Q</div>
              <div>
                <div className="qbs-header-title">QUICK BODY SCAN</div>
                <div className="qbs-header-subtitle">PERSONAL WELLNESS & 30-DAY ACTION BLUEPRINT</div>
              </div>
            </div>
            <div className="qbs-header-right">
              <div className="conf">CONFIDENTIAL & PERSONALIZED</div>
              <div className="user-meta">{userHeaderString}</div>
            </div>
          </div>

          {/* Page Title */}
          <div style={{ marginBottom: '14px' }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '23px',
              fontWeight: 700,
              color: '#0f172a',
              textTransform: 'uppercase',
              margin: '0 0 2px 0',
            }}>
              LIFESTYLE, SLEEP & PREVENTIVE HEALTH DISCUSSION
            </h1>
            <p style={{ fontSize: '10.5px', color: '#475569', margin: 0 }}>
              Circadian synchronization, stress resilience, and evidence-informed health benchmarks
            </p>
          </div>

          {/* 3 Lifestyle Pillars - Equal Height and Uniform Icon Normalization */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', alignItems: 'stretch', width: '100%', marginBottom: '14px' }}>
            {/* Pillar 1 */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <span style={{ fontSize: '15px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px' }}>☀️</span>
                <span className="qbs-card-title" style={{ margin: 0 }}>1. CIRCADIAN & SLEEP</span>
              </div>
              <div style={{ fontSize: '9.5px', color: '#334155', lineHeight: 1.45 }}>
                <div style={{ marginBottom: '5px' }}>
                  <strong>Morning Light:</strong> 10–15 mins outdoor sunlight upon waking to anchor natural circadian rhythms.
                </div>
                <div style={{ marginBottom: '5px' }}>
                  <strong>Cool Room:</strong> Maintain 18–20°C bedroom temperature for deep restorative sleep phases.
                </div>
                <div>
                  <strong>Screen Curfew:</strong> Dim artificial blue light 60 mins before bed for natural melatonin onset.
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <span style={{ fontSize: '15px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px' }}>🤍</span>
                <span className="qbs-card-title" style={{ margin: 0 }}>2. STRESS RESILIENCE</span>
              </div>
              <div style={{ fontSize: '9.5px', color: '#334155', lineHeight: 1.45 }}>
                <div style={{ marginBottom: '5px' }}>
                  <strong>Movement Breaks:</strong> Take 2-minute walking pauses during long desk-sitting stretches.
                </div>
                <div style={{ marginBottom: '5px' }}>
                  <strong>Breathing Reset:</strong> Slow nasal inhales with long exhales help downregulate tension.
                </div>
                <div>
                  <strong>Restorative Pauses:</strong> Consistent daily unwind routines support metabolic balance.
                </div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <span style={{ fontSize: '15px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px' }}>🛡️</span>
                <span className="qbs-card-title" style={{ margin: 0 }}>3. CELLULAR HEALTH</span>
              </div>
              <div style={{ fontSize: '9.5px', color: '#334155', lineHeight: 1.45 }}>
                <div style={{ marginBottom: '5px' }}>
                  <strong>Hydration Balance:</strong> Consistent fluid intake throughout the day maintains metabolic clarity.
                </div>
                <div style={{ marginBottom: '5px' }}>
                  <strong>Dietary Variety:</strong> Prioritize colorful vegetables, whole fruits, and quality micronutrients.
                </div>
                <div>
                  <strong>Nutrient Density:</strong> Unprocessed whole foods nourish cellular tissue and support recovery.
                </div>
              </div>
            </div>
          </div>

          {/* Preventive Health Discussion & Reference Standards */}
          <div style={{ marginBottom: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                PREVENTIVE HEALTH DISCUSSION & REFERENCE STANDARDS
              </span>
              <span style={{ fontSize: '9px', color: '#64748b', fontStyle: 'italic' }}>
                *Common wellness reference benchmarks to discuss with your physician
              </span>
            </div>

            <div className="qbs-card" style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <span>📈</span>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>
                  Key Preventive Health Benchmarks & Discussion Topics
                </span>
              </div>
              <p style={{ fontSize: '9.5px', color: '#475569', margin: 0, lineHeight: 1.4 }}>
                No laboratory measurements were logged for this scan. You can discuss standard health panels with your physician during routine wellness visits to evaluate your personal metabolic baseline.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', alignItems: 'stretch' }}>
              <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <div style={{ fontSize: '9px', color: '#64748b', fontWeight: 700 }}>Fasting Blood Glucose</div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>75–95 mg/dL</div>
                <div style={{ fontSize: '8.5px', color: '#64748b' }}>Common wellness reference · Insulin sensitivity</div>
              </div>

              <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <div style={{ fontSize: '9px', color: '#64748b', fontWeight: 700 }}>Resting Heart Rate (RHR)</div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>50–65 bpm</div>
                <div style={{ fontSize: '8.5px', color: '#64748b' }}>Common wellness reference · Cardiovascular fitness</div>
              </div>

              <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <div style={{ fontSize: '9px', color: '#64748b', fontWeight: 700 }}>Blood Pressure Target</div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '2px 0' }}>&lt; 120 / 80 mmHg</div>
                <div style={{ fontSize: '8.5px', color: '#64748b' }}>Common wellness reference · Vascular health</div>
              </div>
            </div>
          </div>

          {/* Evidence-Aware Long-Term Wellness Principles - Fixed Hanging Indent */}
          <div className="qbs-card">
            <div className="qbs-card-title">EVIDENCE-AWARE LONG-TERM WELLNESS PRINCIPLES</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', fontSize: '9.5px', color: '#334155', lineHeight: 1.45 }}>
              <div className="qbs-hanging-bullet">
                <span className="qbs-bullet-dot">•</span>
                <div>
                  <strong>Consistency Over Extremism:</strong> Sustained 80% habit adherence over 12 months creates lasting wellness transformation far exceeding short-term strict diets.
                </div>
              </div>
              <div className="qbs-hanging-bullet">
                <span className="qbs-bullet-dot">•</span>
                <div>
                  <strong>Muscle as a Metabolic Foundation:</strong> Preserving active lean skeletal muscle tissue supports daily mobility, strength, and longevity against aging.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="qbs-footer">
          <div>Quick Body Scan™ · Personal Wellness & Action Blueprint</div>
          <div>Personal Wellness Guidance · Educational & Habit-Focused, Not Medical Advice</div>
          <div className="qbs-page-badge">Page 4 of 5</div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PAGE 5: 30-DAY ACTION TRACKER & WELLNESS BLUEPRINT */}
      {/* ========================================================================= */}
      <div id={`${idPrefix}-5`} className="qbs-page">
        <div>
          {/* Header */}
          <div className="qbs-header">
            <div className="qbs-header-left">
              <div className="qbs-logo-icon">Q</div>
              <div>
                <div className="qbs-header-title">QUICK BODY SCAN</div>
                <div className="qbs-header-subtitle">PERSONAL WELLNESS & 30-DAY ACTION BLUEPRINT</div>
              </div>
            </div>
            <div className="qbs-header-right">
              <div className="conf">CONFIDENTIAL & PERSONALIZED</div>
              <div className="user-meta">{userHeaderString}</div>
            </div>
          </div>

          {/* Page Title */}
          <div style={{ marginBottom: '12px' }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '23px',
              fontWeight: 700,
              color: '#0f172a',
              textTransform: 'uppercase',
              margin: '0 0 2px 0',
            }}>
              30-DAY ACTION TRACKER & WELLNESS BLUEPRINT
            </h1>
            <p style={{ fontSize: '10.5px', color: '#475569', margin: 0 }}>
              Daily accountability matrix, mindful practices, and annual preventive maintenance
            </p>
          </div>

          {/* Printable 30-Day Daily Accountability & Habit Tracker */}
          <div className="qbs-card" style={{ marginBottom: '14px', padding: '10px 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
              <span className="qbs-card-title" style={{ margin: 0 }}>
                PRINTABLE 30-DAY DAILY ACCOUNTABILITY & HABIT TRACKER
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px' }}>
                  Days 1–30
                </span>
                <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '8.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px' }}>
                  Weekly Checkpoints: Days 7, 14, 21, 28
                </span>
              </div>
            </div>
            <p style={{ fontSize: '9px', color: '#64748b', margin: '0 0 8px 0' }}>
              Print this page and tick (✓) each day as you complete your personalized wellness commitments.
            </p>

            {/* Habit Grid Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '8px' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', width: '25%', padding: '4px 6px', color: '#0f172a', fontWeight: 800, fontSize: '8.5px' }}>
                      CORE DAILY COMMITMENT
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
                          {d}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {/* Row 1: Hydration */}
                  <tr style={{ borderTop: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '5px 6px' }}>
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '9px' }}>Target Hydration</div>
                      <div style={{ fontSize: '7.5px', color: '#64748b' }}>Target: {waterRange} fluids daily</div>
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
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '9px' }}>Daily Protein Target</div>
                      <div style={{ fontSize: '7.5px', color: '#64748b' }}>Hit ~{avgProtein}g whole-food protein</div>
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
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '9px' }}>Movement / Steps</div>
                      <div style={{ fontSize: '7.5px', color: '#64748b' }}>Workout routine or 8,000+ steps</div>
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
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '9px' }}>Mindful Nutrition</div>
                      <div style={{ fontSize: '7.5px', color: '#64748b' }}>Screen-free meals, chew well, 80% fullness</div>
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
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '9px' }}>Circadian Rest</div>
                      <div style={{ fontSize: '7.5px', color: '#64748b' }}>{sleepRange}, consistent sleep schedule</div>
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
                  <span className="qbs-card-title" style={{ margin: 0 }}>5-MINUTE DAILY RESET (BOX BREATHING)</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '6px' }}>
                  <div style={{ background: '#f1f5f9', borderRadius: '4px', padding: '4px', textAlign: 'center', fontWeight: 700, fontSize: '9.5px', color: '#0f172a' }}>
                    4s Inhale
                  </div>
                  <div style={{ background: '#f1f5f9', borderRadius: '4px', padding: '4px', textAlign: 'center', fontWeight: 700, fontSize: '9.5px', color: '#0f172a' }}>
                    4s Hold
                  </div>
                  <div style={{ background: '#f1f5f9', borderRadius: '4px', padding: '4px', textAlign: 'center', fontWeight: 700, fontSize: '9.5px', color: '#0f172a' }}>
                    4s Exhale
                  </div>
                  <div style={{ background: '#f1f5f9', borderRadius: '4px', padding: '4px', textAlign: 'center', fontWeight: 700, fontSize: '9.5px', color: '#0f172a' }}>
                    4s Hold
                  </div>
                </div>
              </div>
              <p style={{ fontSize: '9px', color: '#475569', margin: 0, lineHeight: 1.35 }}>
                Practice 5 minutes in the morning or before main meals to calm sympathetic tone, enhance focus, and support digestion.
              </p>
            </div>

            {/* Preventive Screening */}
            <div className="qbs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <span>📈</span>
                  <span className="qbs-card-title" style={{ margin: 0 }}>ANNUAL PREVENTIVE SCREENING</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 8px', fontSize: '9px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
                  <span>✓ Complete Blood Count (CBC)</span>
                  <span>✓ Fasting Lipid Profile</span>
                  <span>✓ HbA1c</span>
                  <span>✓ Vitamin D3</span>
                  <span>✓ Resting Blood Pressure</span>
                </div>
              </div>
              <p style={{ fontSize: '9px', color: '#475569', margin: 0, lineHeight: 1.35 }}>
                Discuss appropriate screening with a qualified healthcare professional based on your age, family history, and individual health baseline.
              </p>
            </div>
          </div>

          {/* Important Educational & Wellness Disclaimer */}
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '6px', padding: '10px 12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
              <span>📄</span>
              <span style={{ fontSize: '9.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#166534' }}>
                IMPORTANT EDUCATIONAL & WELLNESS DISCLAIMER
              </span>
            </div>
            <p style={{ fontSize: '8.5px', color: '#334155', margin: 0, lineHeight: 1.4 }}>
              This report is generated for informational, educational, and lifestyle self-optimization purposes only. It is not intended as medical advice, clinical diagnosis, or individualized prescription. Always consult with a qualified physician or certified healthcare provider before undertaking significant changes in caloric intake, dietary regimens, or intense physical exercise programs.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="qbs-footer">
          <div>Quick Body Scan™ · Personal Wellness & Action Blueprint</div>
          <div>Personal Wellness Guidance · Educational & Habit-Focused, Not Medical Advice</div>
          <div className="qbs-page-badge">Page 5 of 5</div>
        </div>
      </div>
    </div>
  );
};
