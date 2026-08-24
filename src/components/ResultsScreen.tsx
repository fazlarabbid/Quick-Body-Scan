import React, { useState } from 'react';
import {
  Shield,
  Trash2,
  Lock,
  CheckCircle2,
  Armchair,
  Activity,
  Zap,
  Target,
  FileText,
  Download,
  AlertTriangle,
  RotateCcw,
  RefreshCw,
  Check,
  Sparkles,
  Award,
  Image as ImageIcon,
} from 'lucide-react';
import { BodyScanData, BodyScanResults } from '../types';
import { Language, translations } from '../utils/translations';
import { toBanglaDigits } from '../utils/bengaliUtils';
import { generatePdfGuide, generateJpgGuide } from '../utils/pdfGenerator';
import { PdfExportContainer } from './PdfExportContainer';
import { PdfReportEnglish } from './pdf/PdfReportEnglish';
import { PdfReportBengali } from './pdf/PdfReportBengali';
import { motion } from 'motion/react';

interface ResultsScreenProps {
  language: Language;
  data: BodyScanData;
  results: BodyScanResults;
  onDeletePhoto: () => void;
  onNewScan: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  language,
  data,
  results,
  onDeletePhoto,
  onNewScan,
}) => {
  const t = translations[language];
  const isBn = language === 'bn';

  const [includePhotoInPdf] = useState<boolean>(true);
  const [isGeneratingEn, setIsGeneratingEn] = useState<boolean>(false);
  const [isGeneratingBn, setIsGeneratingBn] = useState<boolean>(false);
  const [isGeneratingJpgEn, setIsGeneratingJpgEn] = useState<boolean>(false);
  const [isGeneratingJpgBn, setIsGeneratingJpgBn] = useState<boolean>(false);
  const [downloadedEn, setDownloadedEn] = useState<boolean>(false);
  const [downloadedBn, setDownloadedBn] = useState<boolean>(false);
  const [downloadedJpgEn, setDownloadedJpgEn] = useState<boolean>(false);
  const [downloadedJpgBn, setDownloadedJpgBn] = useState<boolean>(false);
  const [, setDownloadError] = useState<string | null>(null);

  const handleDownloadEn = async () => {
    try {
      setDownloadError(null);
      setIsGeneratingEn(true);
      await generatePdfGuide('en');
      setDownloadedEn(true);
      setTimeout(() => setDownloadedEn(false), 4000);
    } catch (err) {
      console.error('Failed to generate English PDF report:', err);
      setDownloadError('Could not generate English PDF. Please try again or download the JPG version.');
      setTimeout(() => setDownloadError(null), 6000);
    } finally {
      setIsGeneratingEn(false);
    }
  };

  const handleDownloadBn = async () => {
    try {
      setDownloadError(null);
      setIsGeneratingBn(true);
      await generatePdfGuide('bn');
      setDownloadedBn(true);
      setTimeout(() => setDownloadedBn(false), 4000);
    } catch (err) {
      console.error('Failed to generate Bengali PDF report:', err);
      setDownloadError('বাংলা পিডিএফ তৈরিতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন অথবা জেপিজি ডাউনলোড করুন।');
      setTimeout(() => setDownloadError(null), 6000);
    } finally {
      setIsGeneratingBn(false);
    }
  };

  const handleDownloadJpgEn = async () => {
    try {
      setDownloadError(null);
      setIsGeneratingJpgEn(true);
      await generateJpgGuide('en');
      setDownloadedJpgEn(true);
      setTimeout(() => setDownloadedJpgEn(false), 4000);
    } catch (err) {
      console.error('Failed to generate English JPG report:', err);
      setDownloadError('Could not generate English JPG images. Please try again.');
      setTimeout(() => setDownloadError(null), 6000);
    } finally {
      setIsGeneratingJpgEn(false);
    }
  };

  const handleDownloadJpgBn = async () => {
    try {
      setDownloadError(null);
      setIsGeneratingJpgBn(true);
      await generateJpgGuide('bn');
      setDownloadedJpgBn(true);
      setTimeout(() => setDownloadedJpgBn(false), 4000);
    } catch (err) {
      console.error('Failed to generate Bengali JPG report:', err);
      setDownloadError('বাংলা জেপিজি তৈরিতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
      setTimeout(() => setDownloadError(null), 6000);
    } finally {
      setIsGeneratingJpgBn(false);
    }
  };

  // Activity Icon
  let ActivityIcon = Armchair;
  if (data.activityLevel === 'moderately_active') ActivityIcon = Activity;
  if (data.activityLevel === 'very_active') ActivityIcon = Zap;
  if (data.activityLevel === 'lightly_active') ActivityIcon = Activity;

  // Bilingual badge and descriptions
  const displayBmi = isBn ? toBanglaDigits(results.bmiFormatted) : results.bmiFormatted;
  const displayCalories = isBn ? toBanglaDigits(results.targetCalories) : results.targetCalories;

  let bmiCategoryText = isBn ? 'স্বাভাবিক ওজনসীমা' : 'Healthy range';
  const bmiSubtext = results.bmiSubtext;
  if (results.bmi < 18.5) {
    bmiCategoryText = isBn ? 'স্বাভাবিকের চেয়ে কম ওজন' : 'Underweight';
  } else if (results.bmi > 29.9) {
    bmiCategoryText = isBn ? 'স্থূলতা সীমা' : 'Obese range';
  } else if (results.bmi > 24.9) {
    bmiCategoryText = isBn ? 'অতিরিক্ত ওজনসীমা' : 'Overweight range';
  }

  const activityTitleShort =
    data.activityLevel === 'very_active'
      ? (isBn ? 'অত্যন্ত সক্রিয়' : 'VERY ACTIVE')
      : data.activityLevel === 'moderately_active'
      ? (isBn ? 'মাঝারি সক্রিয়' : 'MODERATELY ACTIVE')
      : data.activityLevel === 'lightly_active'
      ? (isBn ? 'হালকা সক্রিয়' : 'LIGHTLY ACTIVE')
      : (isBn ? 'কায়িক পরিশ্রম কম' : 'SEDENTARY');

  const activityDesc = isBn ? results.activityDescBn : results.activityDescEn;
  const goalDesc = isBn ? results.goalFramingBn : results.goalFramingEn;

  const ws = results.wellnessScore;
  const totalScoreFormatted = isBn ? toBanglaDigits(ws.total) : ws.total;

  const [activeTab, setActiveTab] = useState<'dashboard' | 'report'>('dashboard');
  const [previewPage, setPreviewPage] = useState<number>(1);
  const [previewLang, setPreviewLang] = useState<'en' | 'bn'>(language);

  return (
    <div className="w-full py-8 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        {/* Hidden container for PDF rendering */}
        <PdfExportContainer
          data={data}
          results={results}
          includePhoto={includePhotoInPdf}
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-[900px] w-full space-y-6"
        >
        {/* VIEW MODE SELECTOR (DASHBOARD vs 5-PAGE REPORT PREVIEW) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-2 rounded-[16px] border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)]">
          <div className="flex items-center gap-1.5 bg-[#FAF8F3] p-1 rounded-[12px] border border-[#EAE6DC] w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-[8px] text-[12px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-white text-[#22231F] shadow-xs border border-[#EAE6DC]'
                  : 'text-[#686963] hover:text-[#22231F]'
              }`}
            >
              {isBn ? 'স্ন্যাপশট ড্যাশবোর্ড' : 'Interactive Dashboard'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('report')}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-[8px] text-[12px] font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'report'
                  ? 'bg-[#2F3B24] text-[#EFF4ED] shadow-xs'
                  : 'text-[#686963] hover:text-[#22231F]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{isBn ? '৫-পৃষ্ঠা প্রিমিয়াম রিপোর্ট ভিউ' : '5-Page Luxury Report'}</span>
            </button>
          </div>
        </div>

        {activeTab === 'report' ? (
          /* ========================================================================= */
          /* 5-PAGE REPORT PREVIEW TAB */
          /* ========================================================================= */
          <div className="space-y-4">
            {/* Control Bar for Report */}
            <div className="bg-[#2F3B24] text-white p-4 rounded-[16px] flex flex-wrap items-center justify-between gap-3 shadow-xs border border-[#B9CBB0]/20">
              <div className="flex items-center gap-2">
                <span className="text-[12px] text-[#B9CBB0] font-medium">
                  {isBn ? 'ভাষা:' : 'Language:'}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewLang('en')}
                  className={`px-3 py-1 rounded-[8px] text-[12px] font-semibold cursor-pointer transition-colors ${
                    previewLang === 'en'
                      ? 'bg-[#B9CBB0] text-[#2F3B24]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewLang('bn')}
                  className={`px-3 py-1 rounded-[8px] text-[12px] font-semibold cursor-pointer transition-colors ${
                    previewLang === 'bn'
                      ? 'bg-[#B9CBB0] text-[#2F3B24]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  বাংলা
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Page Selector Tabs */}
                <div className="flex items-center gap-1.5 bg-black/20 p-1 rounded-[10px] border border-white/10">
                  {[1, 2, 3, 4, 5].map((pg) => (
                    <button
                      key={pg}
                      type="button"
                      onClick={() => {
                        setPreviewPage(pg);
                        const target = document.getElementById(`preview-page-${previewLang}-${pg}`);
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className={`px-3 py-1 rounded-[6px] text-[12px] font-semibold cursor-pointer transition-all ${
                        previewPage === pg
                          ? 'bg-[#B9CBB0] text-[#2F3B24] shadow-xs'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {isBn ? `পৃষ্ঠা ${toBanglaDigits(pg)}` : `Page ${pg}`}
                    </button>
                  ))}
                </div>

                {/* PDF Download Button */}
                <button
                  type="button"
                  onClick={previewLang === 'en' ? handleDownloadEn : handleDownloadBn}
                  disabled={isGeneratingEn || isGeneratingBn || isGeneratingJpgEn || isGeneratingJpgBn}
                  className="px-3.5 py-1.5 bg-[#B9CBB0] hover:bg-[#C9D8C2] text-[#2F3B24] rounded-[10px] text-[12px] font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50 active:scale-95"
                >
                  {(previewLang === 'en' ? isGeneratingEn : isGeneratingBn) ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>{previewLang === 'en' ? 'Generating...' : 'তৈরি হচ্ছে...'}</span>
                    </>
                  ) : (previewLang === 'en' ? downloadedEn : downloadedBn) ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{previewLang === 'en' ? 'Downloaded!' : 'ডাউনলোড সম্পন্ন!'}</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>{previewLang === 'en' ? 'Download PDF' : 'ডাউনলোড PDF'}</span>
                    </>
                  )}
                </button>

                {/* JPG Download Button */}
                <button
                  type="button"
                  onClick={previewLang === 'en' ? handleDownloadJpgEn : handleDownloadJpgBn}
                  disabled={isGeneratingEn || isGeneratingBn || isGeneratingJpgEn || isGeneratingJpgBn}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-[10px] text-[12px] font-medium transition-all flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50 active:scale-95"
                >
                  {(previewLang === 'en' ? isGeneratingJpgEn : isGeneratingJpgBn) ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>{previewLang === 'en' ? 'JPGs...' : 'জেপিজি...'}</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-3.5 h-3.5 text-white/80" />
                      <span>{previewLang === 'en' ? 'JPG' : 'জেপিজি'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Scrollable Report Canvas Container */}
            <div className="bg-[#FAF8F3] p-3 sm:p-6 rounded-[20px] overflow-x-auto shadow-inner flex justify-center border border-[#EAE6DC]">
              <div className="scale-[0.82] sm:scale-100 origin-top shadow-[0_4px_16px_rgba(34,35,31,0.08)] rounded-sm overflow-hidden bg-white">
                {previewLang === 'en' ? (
                  <PdfReportEnglish data={data} results={results} idPrefix="preview-page-en" />
                ) : (
                  <PdfReportBengali data={data} results={results} idPrefix="preview-page-bn" />
                )}
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================================= */
          /* DASHBOARD VIEW */
          /* ========================================================================= */
          <>
            {/* SNAPSHOT RESULTS HEADER */}
            <div className="text-center space-y-1.5 pb-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF4ED] border border-[#D8E4D5] text-[11px] font-semibold text-[#2F3B24] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isBn ? 'ব্যক্তিগত স্ন্যাপশট' : 'Private Wellness Snapshot'}</span>
              </div>
              <h2 className="font-serif-brand italic font-semibold text-2xl sm:text-3xl text-[#22231F] tracking-tight">
                {t.resultsHeadline}
              </h2>
              <p className="text-[13px] sm:text-[14px] text-[#686963] max-w-xl mx-auto">
                {t.resultsSubheadline}
              </p>
            </div>

            {/* PHOTO SECTION & JOINT AI WELLNESS EVALUATION (if photos exist) */}
            {(() => {
              const allPhotos = data.photoUrls && data.photoUrls.length > 0
                ? data.photoUrls
                : data.photoUrl
                ? [data.photoUrl]
                : [];
              const analysis = results.photoAnalysis || data.photoAnalysis;

              if (allPhotos.length === 0) return null;

              return (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                        <Shield className="w-3.5 h-3.5 text-[#2F3B24]" />
                        <span>
                          {allPhotos.length > 1
                            ? `${allPhotos.length} ${isBn ? 'টি ভিউ ক্যাপচার' : 'View Captures'}`
                            : t.uploadedPhotoHeader}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={onDeletePhoto}
                        className="flex items-center gap-1 text-[12px] font-semibold text-[#C25745] hover:text-[#963E2E] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.deletePhoto}</span>
                      </button>
                    </div>

                    {/* Photo Grid Panel */}
                    <div className="relative w-full bg-[#22231F] rounded-[16px] p-4 sm:p-6 overflow-hidden border border-[#EAE6DC] flex flex-col items-center justify-center min-h-[220px]">
                      <div className={`w-full grid gap-3 ${
                        allPhotos.length === 1
                          ? 'grid-cols-1 max-w-sm'
                          : allPhotos.length === 2
                          ? 'grid-cols-2 max-w-md'
                          : 'grid-cols-2 sm:grid-cols-4'
                      }`}>
                        {allPhotos.map((url, idx) => (
                          <div
                            key={idx}
                            className="relative bg-black/40 rounded-[12px] overflow-hidden border border-white/10 flex items-center justify-center"
                          >
                            <img
                              src={url}
                              alt={`Uploaded View ${idx + 1}`}
                              className="max-h-64 sm:max-h-72 w-full object-contain rounded-[12px]"
                            />
                            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-[6px] bg-black/80 backdrop-blur-xs text-[10px] font-semibold text-white uppercase tracking-wider border border-white/10">
                              #{idx + 1}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-xs text-[11px] font-medium text-white flex items-center gap-1.5 border border-white/10">
                        <Lock className="w-3.5 h-3.5 text-[#B9CBB0]" />
                        <span>{t.inMemoryBadge}</span>
                      </div>
                    </div>
                  </div>

                  {/* Joint Gemini Posture & Body Composition Insight Panel */}
                  {analysis && analysis.hasAnalysis && (
                    <div className="bg-white rounded-[16px] p-6 sm:p-7 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE6DC] pb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-[8px] bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-[#2F3B24]" />
                          </div>
                          <div>
                            <h3 className="text-[14px] font-semibold text-[#22231F]">
                              {isBn
                                ? `এআই ভঙ্গি ও শারীরিক কাঠামো মূল্যায়ন (${toBanglaDigits(analysis.photosAnalyzedCount)}টি ছবি)`
                                : `AI Posture & Structural Wellness Analysis (${analysis.photosAnalyzedCount} View${analysis.photosAnalyzedCount > 1 ? 's' : ''})`}
                            </h3>
                            <p className="text-[12px] text-[#686963]">
                              {isBn ? 'Google Gemini দ্বারা এককালীন নিরপেক্ষ বিশ্লেষণ' : 'One-time neutral evaluation powered by Google Gemini'}
                            </p>
                          </div>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F3] text-[10px] font-semibold text-[#686963] border border-[#EAE6DC]">
                          Non-Diagnostic
                        </span>
                      </div>

                      {/* Inconsistency Warning if present */}
                      {((isBn && analysis.inconsistentWarningBn) || (!isBn && analysis.inconsistentWarningEn)) && (
                        <div className="p-3 bg-[#FCF6EC] border border-[#F3E0C1] rounded-[12px] text-[12px] text-[#8C5D17] flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-[#B47A22] shrink-0 mt-0.5" />
                          <span>{isBn ? analysis.inconsistentWarningBn : analysis.inconsistentWarningEn}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Posture Assessment */}
                        <div className="bg-[#FAF8F3] p-4 rounded-[12px] border border-[#EAE6DC] space-y-1.5">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2F3B24]">
                            {isBn ? 'শারীরিক ভঙ্গি ও সমরেখা' : 'Postural Alignment Baseline'}
                          </div>
                          <p className="text-[12px] text-[#686963] leading-relaxed">
                            {isBn ? analysis.postureAssessmentBn : analysis.postureAssessmentEn}
                          </p>
                        </div>

                        {/* Composition Impression */}
                        <div className="bg-[#FAF8F3] p-4 rounded-[12px] border border-[#EAE6DC] space-y-1.5">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2F3B24]">
                            {isBn ? 'শারীরিক কাঠামোর সামগ্রিক পর্যবেক্ষণ' : 'Structural Composition Baseline'}
                          </div>
                          <p className="text-[12px] text-[#686963] leading-relaxed">
                            {isBn ? analysis.bodyCompositionImpressionBn : analysis.bodyCompositionImpressionEn}
                          </p>
                        </div>
                      </div>

                      {/* Functional Movement & Postural Habits */}
                      {((isBn && analysis.movementObservationsBn.length > 0) || (!isBn && analysis.movementObservationsEn.length > 0)) && (
                        <div className="bg-[#EFF4ED] p-4 rounded-[12px] border border-[#D8E4D5] space-y-2">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2F3B24]">
                            {isBn ? 'ভঙ্গি ও সচলতা উন্নয়নের উপযোগী অভ্যাস' : 'Recommended Movement & Postural Habits'}
                          </div>
                          <ul className="space-y-1.5 text-[12px] text-[#22231F]">
                            {(isBn ? analysis.movementObservationsBn : analysis.movementObservationsEn).map((obs, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#2F3B24] mt-1.5 shrink-0" />
                                <span>{obs}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* 🌟 PERSONALIZED WELLNESS SCORE HERO CARD */}
            <div className="bg-white rounded-[16px] p-6 sm:p-8 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-6">
              {/* Header Block */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAE6DC] pb-5">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF4ED] border border-[#D8E4D5] text-[11px] font-semibold text-[#2F3B24] uppercase tracking-wider">
                      <Award className="w-3.5 h-3.5" />
                      <span>{isBn ? 'ব্যক্তিগত ওয়েলনেস স্কোর' : 'Personalized Wellness Score'}</span>
                    </div>
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF8F3] border border-[#EAE6DC] text-[11px] font-medium text-[#686963]">
                      <Sparkles className="w-3 h-3 text-[#2F3B24]" />
                      <span>{isBn ? `${toBanglaDigits(ws.personalizationPercent)}% সম্পূর্ণ` : `${ws.personalizationPercent}% Complete`}</span>
                    </div>
                  </div>
                  <h2 className="font-serif-brand italic font-semibold text-2xl sm:text-3xl text-[#22231F] tracking-tight">
                    {t.wellnessScoreTitle}
                  </h2>
                  <p className="text-[13px] sm:text-[14px] text-[#686963] leading-relaxed max-w-xl">
                    {t.wellnessScoreSub}
                  </p>
                  <p className="text-[11px] font-medium text-[#686963]/70 italic pt-0.5">
                    {t.wellnessScoreDisclaimer}
                  </p>
                </div>

                {/* Main Score Bubble */}
                <div className="flex items-center gap-3.5 self-start sm:self-center bg-[#FAF8F3] border border-[#EAE6DC] rounded-[16px] px-6 py-4 shrink-0">
                  <div className="text-center">
                    <div className="text-3xl sm:text-4xl font-serif-brand italic font-semibold text-[#2F3B24] tracking-tight leading-none">
                      {totalScoreFormatted}
                      <span className="text-base sm:text-lg font-sans font-normal text-[#686963] ml-1">/ 100</span>
                    </div>
                    <div className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-[#EFF4ED] text-[10px] font-semibold uppercase tracking-wider text-[#2F3B24] border border-[#D8E4D5]">
                      {isBn ? ws.statusBadgeBn : ws.statusBadgeEn}
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Headline Summary */}
              <div className="bg-[#FAF8F3] rounded-[12px] p-4 sm:p-5 border border-[#EAE6DC] space-y-1.5">
                <h3 className="text-[14px] sm:text-[15px] font-semibold text-[#22231F]">
                  {isBn ? ws.statusTitleBn : ws.statusTitleEn}
                </h3>
                <p className="text-[13px] text-[#686963] leading-relaxed">
                  {isBn ? ws.statusDescBn : ws.statusDescEn}
                </p>
              </div>

              {/* 6 Assessed Categories Detailed Grid */}
              <div className="space-y-3">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#686963] px-1">
                  {isBn ? '৬টি স্বাস্থ্য ডোমেন বিশ্লেষণ (NO DATA = NO SCORE)' : '6 Assessed Health Domains (Data-Driven Rubric)'}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {ws.domains.map((dom) => {
                    const isAssessed = dom.assessed;
                    const scoreDisplay = isBn ? toBanglaDigits(dom.score) : dom.score;
                    const maxDisplay = isBn ? toBanglaDigits(dom.maxScore) : dom.maxScore;
                    const label = isBn ? dom.labelBn : dom.labelEn;
                    const shortDesc = isBn ? dom.shortDescBn : dom.shortDescEn;
                    const whyText = isBn ? dom.whyBn : dom.whyEn;

                    return (
                      <div
                        key={dom.key}
                        className="bg-[#FAF8F3] p-4 rounded-[12px] border border-[#EAE6DC] space-y-2.5 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between text-[13px] font-semibold text-[#22231F] mb-1.5">
                            <span className="flex items-center gap-1.5">
                              <span className="text-sm">{dom.icon}</span>
                              <span>{label}</span>
                            </span>
                            <span className="text-[#2F3B24] font-semibold text-[13px]">
                              {isAssessed ? `${scoreDisplay}/${maxDisplay}` : (isBn ? 'মূল্যায়ন করা হয়নি' : 'NOT ASSESSED')}
                            </span>
                          </div>

                          {/* Progress Bar */}
                          <div className="w-full bg-white border border-[#EAE6DC] rounded-full h-2 overflow-hidden mb-2">
                            <div
                              className="bg-[#2F3B24] h-full rounded-full transition-all duration-500"
                              style={{ width: `${isAssessed ? dom.percentage : 0}%` }}
                            />
                          </div>

                          <p className="text-[12px] font-semibold text-[#2F3B24] mb-1">
                            {shortDesc}
                          </p>
                        </div>

                        {/* "Why did I receive this score?" block */}
                        <div className="pt-2 border-t border-[#EAE6DC] text-[11px] text-[#686963] leading-relaxed">
                          <strong className="font-semibold text-[#2F3B24] block mb-0.5">
                            {t.wellnessScoreWhyHeader}
                          </strong>
                          <span>{whyText}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Insights: Strongest Area & Biggest Opportunity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
                {/* Strongest Area */}
                <div className="bg-[#EFF4ED] p-4 sm:p-5 rounded-[12px] border border-[#D8E4D5] space-y-1.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2F3B24]">
                    {t.wellnessScoreStrongestHeader}
                  </div>
                  <h4 className="text-[14px] font-semibold text-[#22231F]">
                    {isBn ? ws.strongestArea.titleBn : ws.strongestArea.titleEn}
                  </h4>
                  <p className="text-[12px] text-[#686963] leading-relaxed">
                    {isBn ? ws.strongestArea.descBn : ws.strongestArea.descEn}
                  </p>
                </div>

                {/* Biggest Opportunity */}
                <div className="bg-[#FCF6EC] p-4 sm:p-5 rounded-[12px] border border-[#F3E0C1] space-y-1.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#B47A22]">
                    {t.wellnessScoreOpportunityHeader}
                  </div>
                  <h4 className="text-[14px] font-semibold text-[#22231F]">
                    {isBn ? ws.biggestOpportunity.titleBn : ws.biggestOpportunity.titleEn}
                  </h4>
                  <p className="text-[12px] text-[#686963] leading-relaxed">
                    {isBn ? ws.biggestOpportunity.descBn : ws.biggestOpportunity.descEn}
                  </p>
                </div>
              </div>

              {/* Top 3 Action Priorities */}
              <div className="bg-[#FAF8F3] p-5 rounded-[12px] border border-[#EAE6DC] space-y-3">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                  {t.wellnessScorePrioritiesHeader}
                </div>
                <div className="space-y-2.5">
                  {ws.priorities.map((p) => (
                    <div key={p.num} className="flex items-start gap-3 bg-white p-3.5 rounded-[10px] border border-[#EAE6DC]">
                      <div className="w-6 h-6 rounded-full bg-[#2F3B24] text-white flex items-center justify-center text-[11px] font-semibold shrink-0 mt-0.5">
                        {isBn ? toBanglaDigits(p.num) : p.num}
                      </div>
                      <div className="space-y-0.5">
                        <h5 className="text-[13px] font-semibold text-[#22231F]">
                          {isBn ? p.titleBn : p.titleEn}
                        </h5>
                        <p className="text-[12px] text-[#686963] leading-relaxed">
                          {isBn ? p.descBn : p.descEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 30-Day Focus Banner */}
              <div className="bg-[#EFF4ED] rounded-[12px] p-4 sm:p-5 border border-[#D8E4D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#686963]">
                    {t.wellnessScoreFocusHeader}
                  </div>
                  <div className="text-base sm:text-lg font-serif-brand italic font-semibold text-[#22231F]">
                    {isBn ? ws.focusSummaryBn : ws.focusSummaryEn}
                  </div>
                  <p className="text-[12px] text-[#686963] mt-0.5">
                    {isBn ? ws.focusSubtextBn : ws.focusSubtextEn}
                  </p>
                </div>
                <div className="shrink-0">
                  <span className="inline-block px-3 py-1 rounded-full bg-white text-[11px] font-semibold text-[#2F3B24] border border-[#D8E4D5] shadow-2xs">
                    {isBn ? '৩০ দিনের লক্ষ্যমাত্রা' : '30-Day Milestone'}
                  </span>
                </div>
              </div>
            </div>

            {/* 3 CORE METRIC RESULT CARDS */}
            <div className="space-y-4">
              {/* CARD 1: BMI CARD */}
              <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center shrink-0 border border-[#D8E4D5] mt-0.5">
                  <CheckCircle2 className="w-5 h-5 text-[#2F3B24] stroke-[1.75]" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-2xl sm:text-3xl font-serif-brand italic font-semibold text-[#22231F] tracking-tight">
                      {displayBmi}
                    </span>
                    <span className="text-[13px] font-semibold text-[#686963] uppercase">
                      {t.bmiLabel}
                    </span>
                    <span className="text-[11px] font-semibold px-3 py-0.5 rounded-full bg-[#EFF4ED] text-[#2F3B24] border border-[#D8E4D5]">
                      {bmiCategoryText}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#686963] leading-relaxed pt-0.5">
                    {bmiSubtext}
                  </p>
                </div>
              </div>

              {/* CARD 2: ACTIVITY LEVEL CARD */}
              <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center shrink-0 border border-[#D8E4D5] mt-0.5">
                  <ActivityIcon className="w-5 h-5 text-[#2F3B24] stroke-[1.75]" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#22231F]">
                    {t.activityCardHeader} ({activityTitleShort})
                  </div>
                  <p className="text-[13px] text-[#686963] leading-relaxed">
                    {activityDesc}
                  </p>
                </div>
              </div>

              {/* CARD 3: PRIMARY GOAL TARGET CARD */}
              <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#EFF4ED] text-[#2F3B24] flex items-center justify-center shrink-0 border border-[#D8E4D5] mt-0.5">
                  <Target className="w-5 h-5 text-[#2F3B24] stroke-[1.75]" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#22231F]">
                      {t.goalCardHeader}
                    </span>
                    <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#EFF4ED] text-[#2F3B24] border border-[#D8E4D5]">
                      ~{displayCalories} kcal/day
                    </span>
                  </div>
                  <p className="text-[13px] text-[#686963] leading-relaxed pt-0.5">
                    {goalDesc}
                  </p>
                </div>
              </div>

              {/* CARD 4: DISCLAIMER NOTICE BOX */}
              <div className="bg-[#FAF8F3] rounded-[16px] p-5 border border-[#EAE6DC] space-y-2.5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#2F3B24] shrink-0 mt-0.5 stroke-[1.75]" />
                  <p className="text-[12px] text-[#22231F] leading-relaxed">
                    <strong className="font-semibold">{t.noticeLabel}</strong> {t.noticeText}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#EAE6DC] text-[11px] text-[#686963] leading-relaxed pl-8">
                  {t.medicalFootnote}
                </div>
              </div>
            </div>

            {/* FOOTER ACTION: START NEW SCAN */}
            <div className="pt-2">
              <button
                onClick={onNewScan}
                className="w-full h-12 bg-white hover:bg-[#FAF8F3] text-[#22231F] border border-[#EAE6DC] rounded-[16px] font-semibold text-[13px] sm:text-[14px] shadow-xs transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-[#2F3B24]" />
                <span>{t.startNewScan}</span>
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  </div>
);
};
