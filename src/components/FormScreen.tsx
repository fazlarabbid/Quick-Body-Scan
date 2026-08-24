import React, { useState, useRef } from 'react';
import {
  Upload,
  Camera,
  X,
  Shield,
  AlertCircle,
  Armchair,
  Activity,
  Zap,
  Dumbbell,
  Heart,
  Scale,
  Check,
  Compass,
  Utensils,
  SunMedium,
  CheckCircle2,
  Lock,
  Flame,
  ChevronRight,
  ChevronLeft,
  Plus,
} from 'lucide-react';
import { compressScreenshot } from '../utils/imageCompressor';
import {
  BodyScanData,
  CalculationSex,
  GenderIdentity,
  DailyActivity,
  PrimaryGoal,
  WeightUnit,
  WaistUnit,
  ExerciseFrequency,
  ExerciseType,
  ExerciseLocation,
  ProteinServings,
  ProteinFoodType,
  MealConsistency,
  SleepHours,
  SleepConsistency,
  WakeFeeling,
  RelaxFrequency,
  DistractedEating,
  WaterIntake,
  SittingTime,
} from '../types';
import { Language, translations } from '../utils/translations';
import { SAMPLE_SILHOUETTE_DATA_URL } from '../utils/sampleSilhouette';
import { motion, AnimatePresence } from 'motion/react';

interface FormScreenProps {
  language: Language;
  initialData?: BodyScanData | null;
  onSubmit: (data: BodyScanData) => void;
  onBackToHero?: () => void;
  initialStep?: number;
}

export const FormScreen: React.FC<FormScreenProps> = ({
  language,
  initialData,
  onSubmit,
  onBackToHero,
  initialStep = 1,
}) => {
  const t = translations[language];
  const isBn = language === 'bn';

  const [currentStep, setCurrentStep] = useState<number>(initialStep);

  // STEP 1: Body Dimensions & Photos (1–4 Photos)
  const [photos, setPhotos] = useState<string[]>(() => {
    if (initialData?.photoUrls && initialData.photoUrls.length > 0) {
      return initialData.photoUrls.slice(0, 4);
    }
    if (initialData?.photoUrl) {
      return [initialData.photoUrl];
    }
    return [];
  });
  const [isProcessingPhotos, setIsProcessingPhotos] = useState<boolean>(false);
  const [consentAccepted, setConsentAccepted] = useState<boolean>(
    initialData ? initialData.consentAccepted : true
  );
  const [calculationSex, setCalculationSex] = useState<CalculationSex>(
    initialData?.calculationSex || 'male'
  );
  const [genderIdentity, setGenderIdentity] = useState<GenderIdentity | undefined>(
    initialData?.genderIdentity || 'male'
  );
  const [age, setAge] = useState<number | ''>(initialData?.age ?? 30);
  const [heightFeet, setHeightFeet] = useState<number | ''>(initialData?.heightFeet ?? 5);
  const [heightInches, setHeightInches] = useState<number | ''>(initialData?.heightInches ?? 8);
  const [weight, setWeight] = useState<number | ''>(initialData?.weight ?? 68);
  const [weightUnit, setWeightUnit] = useState<WeightUnit>(initialData?.weightUnit || 'kg');
  const [waistCircumference, setWaistCircumference] = useState<number | ''>(
    initialData?.optionalMeasurements?.waistCircumference ?? ''
  );
  const [waistUnit, setWaistUnit] = useState<WaistUnit>(initialData?.optionalMeasurements?.waistUnit || 'inches');

  // STEP 2: Lifestyle Demand & Objective
  const [activityLevel, setActivityLevel] = useState<DailyActivity>(
    initialData?.activityLevel || 'moderately_active'
  );
  const [primaryGoal, setPrimaryGoal] = useState<PrimaryGoal>(
    initialData?.primaryGoal || 'maintain'
  );

  // STEP 3: Movement & Exercise
  const [exerciseFrequency, setExerciseFrequency] = useState<ExerciseFrequency>(
    initialData?.exerciseFrequency || '3_4_days'
  );
  const [exerciseType, setExerciseType] = useState<ExerciseType>(
    initialData?.exerciseType || 'mixed'
  );
  const [exerciseLocation, setExerciseLocation] = useState<ExerciseLocation>(
    initialData?.exerciseLocation || 'both_home_gym'
  );

  // STEP 4: Nutrition & Protein
  const [proteinServings, setProteinServings] = useState<ProteinServings>(
    initialData?.proteinServings || '2'
  );
  const [proteinFoods, setProteinFoods] = useState<ProteinFoodType[]>(
    initialData?.proteinFoods || ['eggs', 'fish', 'chicken', 'dal']
  );
  const [mealConsistency, setMealConsistency] = useState<MealConsistency>(
    initialData?.mealConsistency || 'mostly_regular'
  );

  // STEP 5: Recovery & Mind
  const [sleepHours, setSleepHours] = useState<SleepHours>(
    initialData?.sleepHours || '7_9'
  );
  const [sleepConsistency, setSleepConsistency] = useState<SleepConsistency>(
    initialData?.sleepConsistency || 'mostly_consistent'
  );
  const [wakeFeeling, setWakeFeeling] = useState<WakeFeeling>(
    initialData?.wakeFeeling || 'refreshed'
  );
  const [stressLevel, setStressLevel] = useState<number>(
    initialData?.stressLevel || 3
  );
  const [relaxFrequency, setRelaxFrequency] = useState<RelaxFrequency>(
    initialData?.relaxFrequency || '3_5_days'
  );
  const [distractedEating, setDistractedEating] = useState<DistractedEating>(
    initialData?.distractedEating || 'sometimes'
  );

  // STEP 6: Habits & Optional Health Metrics
  const [waterIntake, setWaterIntake] = useState<WaterIntake>(
    initialData?.waterIntake || '2_3L'
  );
  const [sittingTime, setSittingTime] = useState<SittingTime>(
    initialData?.sittingTime || '5_8h'
  );
  const [habitConsistency, setHabitConsistency] = useState<number>(5);

  // Optional Health measurements
  const [rhr, setRhr] = useState<number | ''>(initialData?.optionalMeasurements?.restingHeartRate ?? '');
  const [bpSys, setBpSys] = useState<number | ''>(initialData?.optionalMeasurements?.bloodPressureSystolic ?? '');
  const [bpDia, setBpDia] = useState<number | ''>(initialData?.optionalMeasurements?.bloodPressureDiastolic ?? '');
  const [glucose, setGlucose] = useState<number | ''>(initialData?.optionalMeasurements?.bloodGlucose ?? '');
  const [hba1c, setHba1c] = useState<number | ''>(initialData?.optionalMeasurements?.hbA1c ?? '');
  const [bodyFat, setBodyFat] = useState<number | ''>(initialData?.optionalMeasurements?.bodyFatPercentage ?? '');
  const [muscleMass, setMuscleMass] = useState<number | ''>(initialData?.optionalMeasurements?.leanMuscleMass ?? '');

  const [validationError, setValidationError] = useState<string | null>(null);
  const [showPrivacyDetails, setShowPrivacyDetails] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotosUpload = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    // Filter valid image types
    const validFiles = files.filter((f) => f.type.startsWith('image/'));
    if (validFiles.length === 0) {
      setValidationError('Please upload valid image file(s) (JPG, PNG, WEBP).');
      return;
    }

    const availableSlots = 4 - photos.length;
    if (availableSlots <= 0) {
      setValidationError('You have already added the maximum of 4 photos.');
      return;
    }

    const filesToProcess = validFiles.slice(0, availableSlots);
    setIsProcessingPhotos(true);
    setValidationError(null);

    try {
      const compressedResults = await Promise.all(
        filesToProcess.map((f) => compressScreenshot(f, 1024, 0.8))
      );
      const newUrls = compressedResults.map((r) => r.dataUrl);
      setPhotos((prev) => [...prev, ...newUrls].slice(0, 4));
    } catch (err: any) {
      console.warn('Error processing photo uploads:', err);
      // Fallback: load directly via FileReader if canvas compression fails
      const directResults = await Promise.all(
        filesToProcess.map(
          (f) =>
            new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onload = (e) => resolve(e.target?.result as string);
              reader.readAsDataURL(f);
            })
        )
      );
      setPhotos((prev) => [...prev, ...directResults].slice(0, 4));
    } finally {
      setIsProcessingPhotos(false);
    }
  };

  const handleRemovePhoto = (indexToRemove: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== indexToRemove));
    setValidationError(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handlePhotosUpload(e.dataTransfer.files);
    }
  };

  const handleUseSampleSilhouette = () => {
    setPhotos([SAMPLE_SILHOUETTE_DATA_URL]);
    setValidationError(null);
  };

  const handleWeightUnitToggle = (newUnit: WeightUnit) => {
    if (newUnit === weightUnit) return;
    if (typeof weight === 'number' && weight > 0) {
      if (newUnit === 'lbs') {
        setWeight(Math.round(weight * 2.20462));
      } else {
        setWeight(Math.round(weight * 0.45359237));
      }
    }
    setWeightUnit(newUnit);
  };

  const toggleProteinFood = (id: ProteinFoodType) => {
    if (proteinFoods.includes(id)) {
      setProteinFoods(proteinFoods.filter((item) => item !== id));
    } else {
      setProteinFoods([...proteinFoods, id]);
    }
  };

  const validateStep = (step: number): boolean => {
    if (step === 1) {
      if (!consentAccepted) {
        setValidationError(t.errorConsent);
        return false;
      }
      if (age === '' || Number(age) <= 0 || Number(age) > 120) {
        setValidationError(t.errorAge);
        return false;
      }
      if (
        heightFeet === '' ||
        Number(heightFeet) < 2 ||
        Number(heightFeet) > 8 ||
        heightInches === '' ||
        Number(heightInches) < 0 ||
        Number(heightInches) >= 12
      ) {
        setValidationError(t.errorHeight);
        return false;
      }
      if (weight === '' || Number(weight) < 20 || Number(weight) > 900) {
        setValidationError(t.errorWeight);
        return false;
      }
    }
    setValidationError(null);
    return true;
  };

  const scrollToStepCard = () => {
    requestAnimationFrame(() => {
      const el = document.getElementById('assessment-step-card');
      if (el) {
        const yOffset = -85; // accounts for the sticky header
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    });
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep((prev) => prev + 1);
        scrollToStepCard();
      } else {
        handleFinalSubmit();
      }
    }
  };

  const handlePrev = () => {
    setValidationError(null);
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      scrollToStepCard();
    } else if (onBackToHero) {
      onBackToHero();
    }
  };

  const handleFinalSubmit = () => {
    if (!validateStep(1)) {
      setCurrentStep(1);
      return;
    }

    const payload: BodyScanData = {
      photoUrl: photos.length > 0 ? photos[0] : null,
      photoUrls: photos,
      consentAccepted,
      calculationSex,
      genderIdentity,
      age: Number(age),
      heightFeet: Number(heightFeet),
      heightInches: Number(heightInches),
      weight: Number(weight),
      weightUnit,

      activityLevel,
      primaryGoal,

      exerciseFrequency,
      exerciseType,
      exerciseLocation,

      proteinServings,
      proteinFoods,
      mealConsistency,

      sleepHours,
      sleepConsistency,
      wakeFeeling,
      stressLevel,
      relaxFrequency,
      distractedEating,

      waterIntake,
      sittingTime,
      habitConsistency,

      optionalMeasurements: {
        waistCircumference: waistCircumference !== '' ? Number(waistCircumference) : '',
        waistUnit,
        restingHeartRate: rhr !== '' ? Number(rhr) : '',
        bloodPressureSystolic: bpSys !== '' ? Number(bpSys) : '',
        bloodPressureDiastolic: bpDia !== '' ? Number(bpDia) : '',
        bloodGlucose: glucose !== '' ? Number(glucose) : '',
        hbA1c: hba1c !== '' ? Number(hba1c) : '',
        bodyFatPercentage: bodyFat !== '' ? Number(bodyFat) : '',
        leanMuscleMass: muscleMass !== '' ? Number(muscleMass) : '',
        leanMuscleUnit: 'kg',
      },
    };

    onSubmit(payload);
  };

  const stepsList = [
    { num: 1, title: t.step1Title, desc: t.step1Desc, icon: Scale },
    { num: 2, title: t.step2Title, desc: t.step2Desc, icon: Activity },
    { num: 3, title: t.step3Title, desc: t.step3Desc, icon: Utensils },
    { num: 4, title: t.step4Title, desc: t.step4Desc, icon: Heart },
  ];

  return (
    <div className="w-full py-6 sm:py-10 bg-[#FAF8F3]" id="assessment-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-[880px] w-full space-y-6"
        >
        {/* STEP PROGRESS BAR */}
        <div id="assessment-step-card" className="bg-white rounded-[16px] p-4 sm:p-5 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)]">
          <div className="flex items-center justify-between text-[13px] font-semibold text-[#22231F] mb-3">
            <span className="text-[#2F3B24] uppercase tracking-wider flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#2F3B24] text-white flex items-center justify-center text-[10px] font-semibold">
                {currentStep}
              </span>
              <span>{t.stepOf} {currentStep} {t.of} 4: {stepsList[currentStep - 1].title}</span>
            </span>
            <span className="text-[#686963] font-medium">
              {Math.round((currentStep / 4) * 100)}% {isBn ? 'সম্পন্ন' : 'Completed'}
            </span>
          </div>

          {/* Progress track */}
          <div className="w-full bg-[#FAF8F3] border border-[#EAE6DC] rounded-full h-2 overflow-hidden">
            <div
              className="bg-[#2F3B24] h-full transition-all duration-300 rounded-full"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>

          {/* Step Pill Indicators */}
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2 mt-3 pt-2 border-t border-[#EAE6DC]">
            {stepsList.map((st) => {
              const isPast = currentStep > st.num;
              const isCurrent = currentStep === st.num;
              return (
                <button
                  key={st.num}
                  type="button"
                  onClick={() => {
                    if (isPast) {
                      setCurrentStep(st.num);
                    }
                  }}
                  disabled={!isPast && !isCurrent}
                  className={`flex flex-col items-center p-2 rounded-[12px] transition-all text-center ${
                    isCurrent
                      ? 'bg-[#EFF4ED] text-[#2F3B24] font-semibold border border-[#D8E4D5]'
                      : isPast
                      ? 'text-[#2F3B24] hover:bg-[#FAF8F3] cursor-pointer font-medium'
                      : 'text-[#686963] opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    {isPast ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3D5A32]" />
                    ) : (
                      <span className="text-[11px] font-semibold">{st.num}</span>
                    )}
                  </div>
                  <span className="text-[11px] leading-tight truncate w-full hidden sm:block mt-0.5">
                    {st.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Validation Error Banner */}
        {validationError && (
          <div className="p-3.5 bg-[#FDF2F0] border border-[#F7D6D0] rounded-[16px] flex items-center gap-2.5 text-[13px] text-[#963E2E] font-medium">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#C25745]" />
            <span>{validationError}</span>
          </div>
        )}

        {/* STEP CONTENT CONTAINER */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {/* ----------------- STEP 1: YOUR BODY ----------------- */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                {/* PHOTO UPLOAD (1–4 PHOTOS) */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
                  <div className="flex items-center justify-between border-b border-[#EAE6DC] pb-3">
                    <div className="flex items-center gap-2">
                      <Camera className="w-4 h-4 text-[#686963] stroke-[1.75]" />
                      <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                        {t.photoCardTitle}
                      </span>
                    </div>
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963] flex items-center gap-1">
                      <Lock className="w-3 h-3 text-[#686963]" />
                      {t.inMemoryOnly}
                    </span>
                  </div>

                  {/* Hidden file input for single or multiple selection */}
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        handlePhotosUpload(e.target.files);
                      }
                      e.target.value = '';
                    }}
                    accept="image/*"
                    multiple
                    className="hidden"
                  />

                  {photos.length > 0 ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {photos.map((url, idx) => (
                          <div
                            key={idx}
                            className="relative h-44 rounded-[12px] bg-[#22231F] overflow-hidden border border-[#EAE6DC] group flex items-center justify-center"
                          >
                            <img
                              src={url}
                              alt={`Body View ${idx + 1}`}
                              className="w-full h-full object-cover object-center"
                            />
                            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-[6px] bg-[#22231F]/80 backdrop-blur-xs text-[10px] font-semibold text-white uppercase tracking-wider">
                              #{idx + 1}
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemovePhoto(idx)}
                              className="absolute top-2 right-2 p-1.5 rounded-full bg-[#22231F]/80 hover:bg-[#C25745] text-white transition-colors cursor-pointer"
                              title="Remove this photo"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-[6px] bg-[#22231F]/70 backdrop-blur-xs text-[9px] text-[#B9CBB0] font-medium flex items-center gap-1">
                              <Lock className="w-2.5 h-2.5" />
                              <span>In-Memory</span>
                            </div>
                          </div>
                        ))}

                        {/* Add More Photos Tile (if fewer than 4) */}
                        {photos.length < 4 && (
                          <button
                            type="button"
                            disabled={isProcessingPhotos}
                            onClick={() => fileInputRef.current?.click()}
                            className="h-44 rounded-[12px] border-2 border-dashed border-[#EAE6DC] hover:border-[#2F3B24] bg-[#FAF8F3] hover:bg-[#F5F1E7]/70 flex flex-col items-center justify-center p-3 text-center transition-all cursor-pointer group disabled:opacity-50"
                          >
                            <div className="w-9 h-9 rounded-full bg-[#EFF4ED] group-hover:bg-[#2F3B24] text-[#2F3B24] group-hover:text-white flex items-center justify-center mb-1.5 transition-colors">
                              <Plus className="w-4 h-4" />
                            </div>
                            <span className="text-[13px] font-semibold text-[#22231F]">
                              {t.addMorePhotos}
                            </span>
                            <span className="text-[11px] text-[#686963] mt-0.5">
                              {photos.length}/4 {t.photoCount || 'photos'}
                            </span>
                          </button>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-[12px] text-[#686963] pt-1">
                        <span>
                          {photos.length} of 4 photos added (front, side, back, or standing angles)
                        </span>
                        <button
                          type="button"
                          onClick={() => setPhotos([])}
                          className="text-[#C25745] hover:text-[#963E2E] font-medium underline text-[12px] cursor-pointer"
                        >
                          Clear all photos
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full border-2 border-dashed border-[#EAE6DC] hover:border-[#2F3B24] bg-[#FAF8F3] hover:bg-[#F5F1E7]/50 rounded-[16px] p-6 text-center cursor-pointer transition-all space-y-3 group"
                    >
                      <div className="w-11 h-11 rounded-full bg-[#EFF4ED] group-hover:bg-[#2F3B24] text-[#2F3B24] group-hover:text-white flex items-center justify-center mx-auto transition-colors">
                        <Upload className="w-5 h-5 stroke-[1.75]" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-[14px] font-semibold text-[#22231F]">{t.clickOrDrag}</p>
                        <p className="text-[12px] text-[#686963]">{t.fileSupport}</p>
                      </div>
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUseSampleSilhouette();
                          }}
                          className="py-1.5 px-4 rounded-[12px] bg-white hover:bg-[#FAF8F3] text-[#2F3B24] font-semibold text-[12px] border border-[#EAE6DC] transition-colors cursor-pointer"
                        >
                          {t.useSampleSilhouette}
                        </button>
                      </div>
                    </div>
                  )}

                  {isProcessingPhotos && (
                    <div className="flex items-center justify-center gap-2 p-2 bg-[#FAF8F3] rounded-[12px] text-[12px] text-[#686963] animate-pulse">
                      <span>Compressing & preparing photos...</span>
                    </div>
                  )}

                  {/* Privacy Consent */}
                  <div className="pt-1 border-t border-[#EAE6DC]">
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        id="privacyConsent"
                        checked={consentAccepted}
                        onChange={(e) => setConsentAccepted(e.target.checked)}
                        className="mt-1 w-4 h-4 rounded text-[#2F3B24] focus:ring-[#2F3B24] border-[#EAE6DC] cursor-pointer"
                      />
                      <label htmlFor="privacyConsent" className="text-[13px] text-[#22231F] leading-relaxed cursor-pointer">
                        {t.privacyConsent}{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setShowPrivacyDetails(!showPrivacyDetails);
                          }}
                          className="underline font-semibold text-[#2F3B24] hover:text-[#242E1C] inline-flex items-center gap-0.5"
                        >
                          {t.detailsLink}
                        </button>
                      </label>
                    </div>

                    {showPrivacyDetails && (
                      <div className="mt-2.5 p-3.5 bg-[#FAF8F3] border border-[#EAE6DC] rounded-[12px] text-[12px] text-[#686963] space-y-1">
                        <p className="font-semibold text-[#22231F] flex items-center gap-1.5">
                          <Shield className="w-3.5 h-3.5 text-[#2F3B24]" /> {t.privacyModalTitle || 'Data Privacy & AI Joint Analysis Guarantee'}
                        </p>
                        <p className="leading-relaxed">
                          {t.privacyModalBody || 'Your privacy is strictly protected. Uploaded photos are compressed in browser memory, transmitted over encrypted TLS directly to Google Gemini for a one-time multi-angle joint posture and wellness evaluation, and are never saved to our database or stored on disk. Images are discarded immediately upon analysis completion.'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* SEX FOR CALCULATION (BMR & TDEE) */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                      {t.calculationSexTitle}
                    </span>
                    <p className="text-[13px] text-[#686963] mt-0.5">
                      {t.calculationSexDesc}
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { value: 'male', label: t.sexMale },
                      { value: 'female', label: t.sexFemale },
                      { value: 'neutral', label: t.sexNeutral },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setCalculationSex(item.value as CalculationSex)}
                        className={`h-11 rounded-[12px] text-[13px] font-semibold transition-all border flex items-center justify-center cursor-pointer ${
                          calculationSex === item.value
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* BODY METRICS: AGE, HEIGHT, WEIGHT, WAIST */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                      {isBn ? 'শারীরিক উচ্চতা, ওজন ও বয়স' : 'CORE BIOMETRIC DIMENSIONS'}
                    </span>
                    <p className="text-[13px] text-[#686963] mt-0.5">
                      {t.bodyMetricsMicrocopy}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                    {/* AGE */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between h-7">
                        <label className="text-[12px] font-semibold text-[#22231F] uppercase">
                          {t.ageLabel}
                        </label>
                        <span className="text-[11px] text-[#686963] font-normal uppercase tracking-wider">{t.yearsUnit}</span>
                      </div>
                      <input
                        type="number"
                        min="1"
                        max="120"
                        value={age}
                        onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] focus:ring-1 focus:ring-[#2F3B24] bg-white text-[15px] font-semibold text-[#22231F]"
                        placeholder="30"
                      />
                    </div>

                    {/* HEIGHT (FT / IN) */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between h-7">
                        <label className="text-[12px] font-semibold text-[#22231F] uppercase">
                          {t.heightLabel}
                        </label>
                        <span className="text-[11px] text-[#686963] font-normal uppercase tracking-wider">{t.ftInUnit}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="relative">
                          <input
                            type="number"
                            min="2"
                            max="8"
                            value={heightFeet}
                            onChange={(e) => setHeightFeet(e.target.value === '' ? '' : Number(e.target.value))}
                            className="w-full h-11 pl-3 pr-8 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] focus:ring-1 focus:ring-[#2F3B24] bg-white text-[15px] font-semibold text-[#22231F]"
                            placeholder="5"
                          />
                          <span className="absolute right-3 top-3 text-[12px] font-semibold text-[#686963] pointer-events-none">
                            {t.ft}
                          </span>
                        </div>
                        <div className="relative">
                          <input
                            type="number"
                            min="0"
                            max="11"
                            value={heightInches}
                            onChange={(e) => setHeightInches(e.target.value === '' ? '' : Number(e.target.value))}
                            className="w-full h-11 pl-3 pr-8 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] focus:ring-1 focus:ring-[#2F3B24] bg-white text-[15px] font-semibold text-[#22231F]"
                            placeholder="8"
                          />
                          <span className="absolute right-3 top-3 text-[12px] font-semibold text-[#686963] pointer-events-none">
                            {t.in}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* WEIGHT */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between h-7">
                        <label className="text-[12px] font-semibold text-[#22231F] uppercase">
                          {t.weightLabel}
                        </label>
                        <div className="inline-flex rounded-[8px] border border-[#EAE6DC] bg-[#FAF8F3] p-0.5">
                          <button
                            type="button"
                            onClick={() => handleWeightUnitToggle('kg')}
                            className={`px-2 py-0.5 text-[10px] font-semibold rounded-[6px] transition-colors cursor-pointer ${
                              weightUnit === 'kg' ? 'bg-[#2F3B24] text-white' : 'text-[#686963]'
                            }`}
                          >
                            {t.kgUnit}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleWeightUnitToggle('lbs')}
                            className={`px-2 py-0.5 text-[10px] font-semibold rounded-[6px] transition-colors cursor-pointer ${
                              weightUnit === 'lbs' ? 'bg-[#2F3B24] text-white' : 'text-[#686963]'
                            }`}
                          >
                            {t.lbsUnit}
                          </button>
                        </div>
                      </div>
                      <input
                        type="number"
                        min="20"
                        max="900"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] focus:ring-1 focus:ring-[#2F3B24] bg-white text-[15px] font-semibold text-[#22231F]"
                        placeholder="68"
                      />
                    </div>
                  </div>

                  {/* OPTIONAL WAIST */}
                  <div className="pt-2 border-t border-[#EAE6DC]">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[12px] font-semibold text-[#22231F]">
                        {t.waistLabel}
                      </label>
                      <div className="inline-flex rounded-[8px] border border-[#EAE6DC] bg-[#FAF8F3] p-0.5">
                        <button
                          type="button"
                          onClick={() => setWaistUnit('inches')}
                          className={`px-2 py-0.5 text-[10px] font-semibold rounded-[6px] cursor-pointer ${
                            waistUnit === 'inches' ? 'bg-[#2F3B24] text-white' : 'text-[#686963]'
                          }`}
                        >
                          {t.inchesUnit}
                        </button>
                        <button
                          type="button"
                          onClick={() => setWaistUnit('cm')}
                          className={`px-2 py-0.5 text-[10px] font-semibold rounded-[6px] cursor-pointer ${
                            waistUnit === 'cm' ? 'bg-[#2F3B24] text-white' : 'text-[#686963]'
                          }`}
                        >
                          {t.cmUnit}
                        </button>
                      </div>
                    </div>
                    <input
                      type="number"
                      value={waistCircumference}
                      onChange={(e) => setWaistCircumference(e.target.value === '' ? '' : Number(e.target.value))}
                      className="w-full h-11 px-3.5 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] bg-white text-[14px] text-[#22231F]"
                      placeholder={isBn ? 'যেমন ৩২ ইঞ্চি (ঐচ্ছিক)' : 'e.g. 32 inches (Optional)'}
                    />
                    <p className="text-[11px] text-[#686963] mt-1">{t.waistHint}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ----------------- STEP 2: LIFESTYLE & GOAL ----------------- */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                {/* DAILY ACTIVITY DEMAND */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                      {t.activityTitle}
                    </span>
                    <p className="text-[13px] text-[#686963] mt-0.5">
                      {t.activityMicrocopy}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        value: 'mostly_sitting',
                        title: t.mostlySittingTitle,
                        sub: t.mostlySittingSub,
                        icon: Armchair,
                      },
                      {
                        value: 'lightly_active',
                        title: t.lightlyActiveTitle,
                        sub: t.lightlyActiveSub,
                        icon: Activity,
                      },
                      {
                        value: 'moderately_active',
                        title: t.moderatelyActiveTitle,
                        sub: t.moderatelyActiveSub,
                        icon: Zap,
                      },
                      {
                        value: 'very_active',
                        title: t.veryActiveTitle,
                        sub: t.veryActiveSub,
                        icon: Flame,
                      },
                    ].map((item) => {
                      const isSelected = activityLevel === item.value;
                      const IconComp = item.icon;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => setActivityLevel(item.value as DailyActivity)}
                          className={`p-4 rounded-[12px] border text-left transition-all flex items-start gap-3 cursor-pointer ${
                            isSelected
                              ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                              : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-[8px] flex items-center justify-center shrink-0 ${
                              isSelected ? 'bg-white/20 text-white' : 'bg-white text-[#2F3B24] border border-[#EAE6DC]'
                            }`}
                          >
                            <IconComp className="w-5 h-5 stroke-[1.75]" />
                          </div>
                          <div>
                            <div className="font-semibold text-[14px]">{item.title}</div>
                            <div className={`text-[12px] mt-0.5 ${isSelected ? 'text-white/80' : 'text-[#686963]'}`}>
                              {item.sub}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* PRIMARY WELLNESS GOAL */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                      {t.goalTitle}
                    </span>
                    <p className="text-[13px] text-[#686963] mt-0.5">
                      {t.goalMicrocopy}
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      {
                        value: 'lose_weight',
                        label: t.goalLoseWeight,
                        desc: isBn ? 'দৈনিক মাঝারি ক্যালরি ঘাটতি ও মেদ হ্রাস' : 'Moderate caloric deficit targeting body fat loss while protecting muscle.',
                        icon: Scale,
                      },
                      {
                        value: 'maintain',
                        label: t.goalMaintain,
                        desc: isBn ? 'ওজন বজায় রাখা ও শারীরিক সক্ষমতা বৃদ্ধি' : 'Energy balance matching daily expenditure for body recomposition.',
                        icon: Compass,
                      },
                      {
                        value: 'gain_muscle',
                        label: t.goalGainMuscle,
                        desc: isBn ? 'উচ্চ প্রোটিন ও স্ট্রেংথ ট্রেনিং দ্বারা পেশি গঠন' : 'High protein intake with progressive tension overload for muscle synthesis.',
                        icon: Dumbbell,
                      },
                      {
                        value: 'improve_fitness',
                        label: t.goalImproveFitness,
                        desc: isBn ? 'কার্ডিওভাসকুলার স্ট্যামিনা ও শারীরিক চঞ্চলতা' : 'Cardiovascular endurance, aerobic threshold, and full-body conditioning.',
                        icon: Zap,
                      },
                      {
                        value: 'improve_energy',
                        label: t.goalImproveEnergy,
                        desc: isBn ? 'দীর্ঘায়ু ও সারাদিন সতেজ থাকার সার্বিক অভ্যাস' : 'Metabolic vitality, restorative sleep, and sustained daily energy.',
                        icon: SunMedium,
                      },
                    ].map((item) => {
                      const isSelected = primaryGoal === item.value;
                      const IconComp = item.icon;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => setPrimaryGoal(item.value as PrimaryGoal)}
                          className={`w-full p-4 rounded-[12px] border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                            isSelected
                              ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                              : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 mt-0.5 ${
                              isSelected ? 'bg-white/20 text-white' : 'bg-white text-[#2F3B24] border border-[#EAE6DC]'
                            }`}
                          >
                            <IconComp className="w-4 h-4 stroke-[1.75]" />
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-[14px]">{item.label}</div>
                            <div className={`text-[12px] mt-0.5 ${isSelected ? 'text-white/80' : 'text-[#686963]'}`}>
                              {item.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. EXERCISE & MOVEMENT HABITS */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-6">
                  {/* EXERCISE FREQUENCY */}
                  <div className="space-y-3">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                      {t.exerciseFreqTitle}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { value: 'never_rare', label: t.freqNever },
                        { value: '1_2_days', label: t.freq1_2 },
                        { value: '3_4_days', label: t.freq3_4 },
                        { value: '5_plus_days', label: t.freq5Plus },
                      ].map((item) => (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => setExerciseFrequency(item.value as ExerciseFrequency)}
                          className={`h-12 px-2 rounded-[12px] text-[13px] font-semibold transition-all border flex items-center justify-center text-center cursor-pointer ${
                            exerciseFrequency === item.value
                              ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                              : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* EXERCISE TYPE */}
                  <div className="space-y-3 pt-3 border-t border-[#EAE6DC]">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                      {t.exerciseTypeTitle}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { value: 'cardio', label: t.typeCardio },
                        { value: 'strength', label: t.typeStrength },
                        { value: 'sports', label: t.typeSports },
                        { value: 'mixed', label: t.typeMixed },
                        { value: 'none', label: t.typeNone },
                      ].map((item) => (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => setExerciseType(item.value as ExerciseType)}
                          className={`p-3 rounded-[12px] border text-left text-[13px] font-semibold transition-all flex items-center justify-between cursor-pointer ${
                            exerciseType === item.value
                              ? 'bg-[#2F3B24] text-white border-[#2F3B24]'
                              : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                          }`}
                        >
                          <span>{item.label}</span>
                          {exerciseType === item.value && <Check className="w-4 h-4 text-white" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* EXERCISE LOCATION */}
                  <div className="space-y-3 pt-3 border-t border-[#EAE6DC]">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                      {t.exerciseLocTitle}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { value: 'home', label: t.locHome },
                        { value: 'gym', label: t.locGym },
                        { value: 'outdoors', label: t.locOutdoors },
                        { value: 'both', label: t.locBoth },
                      ].map((item) => (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => setExerciseLocation(item.value as ExerciseLocation)}
                          className={`h-11 rounded-[12px] text-[13px] font-semibold transition-all border flex items-center justify-center cursor-pointer ${
                            exerciseLocation === item.value
                              ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                              : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ----------------- STEP 3: YOUR NUTRITION ----------------- */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                {/* PROTEIN SERVINGS */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                      {t.proteinServingsTitle}
                    </span>
                    <p className="text-[13px] text-[#686963] mt-0.5">
                      {t.proteinServingsDesc}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { value: '0_1', label: t.servings0_1 },
                      { value: '2', label: t.servings2 },
                      { value: '3', label: t.servings3 },
                      { value: '4_plus', label: t.servings4Plus },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setProteinServings(item.value as ProteinServings)}
                        className={`h-12 px-2 rounded-[12px] text-[13px] font-semibold transition-all border flex items-center justify-center text-center cursor-pointer ${
                          proteinServings === item.value
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* PROTEIN FOODS MULTI-SELECT */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                    {t.proteinFoodsTitle}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      { id: 'eggs' as ProteinFoodType, label: t.foodEggs },
                      { id: 'fish' as ProteinFoodType, label: t.foodFish },
                      { id: 'chicken' as ProteinFoodType, label: t.foodChicken },
                      { id: 'beef' as ProteinFoodType, label: t.foodBeef },
                      { id: 'dairy' as ProteinFoodType, label: t.foodDairy },
                      { id: 'dal' as ProteinFoodType, label: t.foodDal },
                      { id: 'soy' as ProteinFoodType, label: t.foodSoy },
                      { id: 'other' as ProteinFoodType, label: t.foodOther },
                    ].map((food) => {
                      const isSelected = proteinFoods.includes(food.id);
                      return (
                        <button
                          key={food.id}
                          type="button"
                          onClick={() => toggleProteinFood(food.id)}
                          className={`p-3 rounded-[12px] border text-left text-[13px] font-semibold transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-[#2F3B24] text-white border-[#2F3B24]'
                              : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                          }`}
                        >
                          <span>{food.label}</span>
                          <div
                            className={`w-5 h-5 rounded-[6px] flex items-center justify-center border ${
                              isSelected
                                ? 'bg-white text-[#2F3B24] border-white'
                                : 'border-[#EAE6DC] bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* MEAL TIMING CONSISTENCY */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                    {t.mealConsistencyTitle}
                  </span>
                  <div className="space-y-2">
                    {[
                      { value: 'very_irregular', label: t.mealVeryIrreg },
                      { value: 'sometimes_irregular', label: t.mealSomeIrreg },
                      { value: 'mostly_regular', label: t.mealMostlyReg },
                      { value: 'very_regular', label: t.mealVeryReg },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setMealConsistency(item.value as MealConsistency)}
                        className={`w-full p-3.5 rounded-[12px] border text-left text-[13px] font-semibold transition-all flex items-center justify-between cursor-pointer ${
                          mealConsistency === item.value
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24]'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        <span>{item.label}</span>
                        {mealConsistency === item.value && <Check className="w-4 h-4 text-white" />}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ----------------- STEP 4: RECOVERY & HEALTH ----------------- */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                {/* SLEEP DURATION */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                    {t.sleepHoursTitle}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {[
                      { value: 'under_5_hours', label: t.sleepUnder5 },
                      { value: '5_6_hours', label: t.sleep5_6 },
                      { value: '6_7_hours', label: t.sleep6_7 },
                      { value: '7_9_hours', label: t.sleep7_9 },
                      { value: '9_plus_hours', label: t.sleep9Plus },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setSleepHours(item.value as SleepHours)}
                        className={`h-12 px-1.5 rounded-[12px] text-[13px] font-semibold transition-all border flex items-center justify-center text-center cursor-pointer ${
                          sleepHours === item.value
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* SLEEP SCHEDULE CONSISTENCY */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                    {t.sleepConsistencyTitle}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      { value: 'very_inconsistent', label: t.sleepInconsistent },
                      { value: 'sometimes_consistent', label: t.sleepSomeConsist },
                      { value: 'mostly_consistent', label: t.sleepMostlyConsist },
                      { value: 'very_consistent', label: t.sleepVeryConsist },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setSleepConsistency(item.value as SleepConsistency)}
                        className={`p-3 rounded-[12px] border text-left text-[13px] font-semibold transition-all flex items-center justify-between cursor-pointer ${
                          sleepConsistency === item.value
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24]'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        <span>{item.label}</span>
                        {sleepConsistency === item.value && <Check className="w-4 h-4 text-white" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* MORNING WAKING FEELING */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                    {t.wakeFeelingTitle}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { value: 'very_tired', label: t.wakeVeryTired },
                      { value: 'somewhat_tired', label: t.wakeSomeTired },
                      { value: 'okay', label: t.wakeOkay },
                      { value: 'refreshed', label: t.wakeRefreshed },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setWakeFeeling(item.value as WakeFeeling)}
                        className={`h-12 px-2 rounded-[12px] text-[13px] font-semibold transition-all border flex items-center justify-center text-center cursor-pointer ${
                          wakeFeeling === item.value
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* STRESS LEVEL (1 to 5) */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                      {t.stressLevelTitle}
                    </span>
                    <span className="text-[13px] font-semibold text-[#2F3B24]">
                      {stressLevel === 1 ? t.stressLow : stressLevel === 5 ? t.stressHigh : `${stressLevel} / 5`}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setStressLevel(lvl)}
                        className={`h-11 rounded-[12px] text-[13px] font-semibold transition-all border flex flex-col items-center justify-center cursor-pointer ${
                          stressLevel === lvl
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        <span>{lvl}</span>
                        <span className="text-[9px] font-normal opacity-80">
                          {lvl === 1 ? 'Low' : lvl === 3 ? 'Mid' : lvl === 5 ? 'High' : ''}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* RELAX FREQUENCY */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                    {t.relaxFreqTitle}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { value: 'rarely', label: t.relaxRarely },
                      { value: '1_2_days', label: t.relax1_2 },
                      { value: '3_5_days', label: t.relax3_5 },
                      { value: 'daily', label: t.relaxDaily },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setRelaxFrequency(item.value as RelaxFrequency)}
                        className={`h-11 rounded-[12px] text-[13px] font-semibold transition-all border flex items-center justify-center cursor-pointer ${
                          relaxFrequency === item.value
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* WATER INTAKE */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                    {t.waterIntakeTitle}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {[
                      { value: 'under_1_liter', label: t.waterUnder1 },
                      { value: '1_1.5_liters', label: t.water1_15 },
                      { value: '1.5_2_liters', label: t.water15_2 },
                      { value: '2_3_liters', label: t.water2_3 },
                      { value: '3_plus_liters', label: t.water3Plus },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setWaterIntake(item.value as WaterIntake)}
                        className={`h-12 px-1.5 rounded-[12px] text-[13px] font-semibold transition-all border flex items-center justify-center text-center cursor-pointer ${
                          waterIntake === item.value
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* SITTING TIME */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                    {t.sittingTimeTitle}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { value: 'under_3_hours', label: t.sittingUnder3 },
                      { value: '3_5_hours', label: t.sitting3_5 },
                      { value: '5_8_hours', label: t.sitting5_8 },
                      { value: '8_plus_hours', label: t.sitting8Plus },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setSittingTime(item.value as SittingTime)}
                        className={`h-11 rounded-[12px] text-[13px] font-semibold transition-all border flex items-center justify-center cursor-pointer ${
                          sittingTime === item.value
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* HABIT DISCIPLINE RATING (1 to 5) */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963]">
                      {t.habitConsistencyTitle}
                    </span>
                    <span className="text-[13px] font-semibold text-[#2F3B24]">
                      {habitConsistency} / 5
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setHabitConsistency(lvl)}
                        className={`h-11 rounded-[12px] text-[13px] font-semibold transition-all border flex flex-col items-center justify-center cursor-pointer ${
                          habitConsistency === lvl
                            ? 'bg-[#2F3B24] text-white border-[#2F3B24] shadow-xs'
                            : 'bg-[#FAF8F3] text-[#22231F] border-[#EAE6DC] hover:bg-[#F5F1E7]/70'
                        }`}
                      >
                        <span>{lvl}</span>
                        <span className="text-[9px] font-normal opacity-80">
                          {lvl === 1 ? 'Beginner' : lvl === 5 ? 'Mastery' : ''}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* OPTIONAL CLINICAL MEASUREMENTS */}
                <div className="bg-white rounded-[16px] p-6 border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[12px] font-semibold uppercase tracking-wider text-[#686963] flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 text-[#2F3B24] stroke-[1.75]" />
                        <span>{t.optionalHealthTitle}</span>
                      </span>
                      <p className="text-[13px] text-[#686963] mt-1 leading-relaxed">
                        {t.optionalHealthNotice}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EAE6DC]">
                    {/* RESTING HEART RATE */}
                    <div className="space-y-1">
                      <label className="text-[12px] font-semibold text-[#22231F] flex items-center justify-between">
                        <span>{t.rhrLabel}</span>
                        <span className="text-[11px] text-[#686963] font-normal">{t.rhrUnit}</span>
                      </label>
                      <input
                        type="number"
                        min="35"
                        max="220"
                        value={rhr}
                        onChange={(e) => setRhr(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] bg-white text-[14px] text-[#22231F]"
                        placeholder="e.g. 60"
                      />
                    </div>

                    {/* BLOOD PRESSURE (SYS / DIA) */}
                    <div className="space-y-1">
                      <label className="text-[12px] font-semibold text-[#22231F] flex items-center justify-between">
                        <span>{t.bpLabel}</span>
                        <span className="text-[11px] text-[#686963] font-normal">{t.bpUnit}</span>
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          min="70"
                          max="240"
                          value={bpSys}
                          onChange={(e) => setBpSys(e.target.value === '' ? '' : Number(e.target.value))}
                          className="w-full h-11 px-3 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] bg-white text-[14px] text-[#22231F]"
                          placeholder="Sys (118)"
                        />
                        <input
                          type="number"
                          min="40"
                          max="150"
                          value={bpDia}
                          onChange={(e) => setBpDia(e.target.value === '' ? '' : Number(e.target.value))}
                          className="w-full h-11 px-3 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] bg-white text-[14px] text-[#22231F]"
                          placeholder="Dia (78)"
                        />
                      </div>
                    </div>

                    {/* FASTING GLUCOSE */}
                    <div className="space-y-1">
                      <label className="text-[12px] font-semibold text-[#22231F] flex items-center justify-between">
                        <span>{t.glucoseLabel}</span>
                        <span className="text-[11px] text-[#686963] font-normal">{t.glucoseUnit}</span>
                      </label>
                      <input
                        type="number"
                        min="50"
                        max="400"
                        value={glucose}
                        onChange={(e) => setGlucose(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] bg-white text-[14px] text-[#22231F]"
                        placeholder="e.g. 92"
                      />
                    </div>

                    {/* HBA1C */}
                    <div className="space-y-1">
                      <label className="text-[12px] font-semibold text-[#22231F] flex items-center justify-between">
                        <span>{t.hba1cLabel}</span>
                        <span className="text-[11px] text-[#686963] font-normal">{t.hba1cUnit}</span>
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min="3.5"
                        max="16.0"
                        value={hba1c}
                        onChange={(e) => setHba1c(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] bg-white text-[14px] text-[#22231F]"
                        placeholder="e.g. 5.4"
                      />
                    </div>

                    {/* BODY FAT % */}
                    <div className="space-y-1">
                      <label className="text-[12px] font-semibold text-[#22231F] flex items-center justify-between">
                        <span>{t.bodyFatLabel}</span>
                        <span className="text-[11px] text-[#686963] font-normal">{t.bodyFatUnit}</span>
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min="3"
                        max="60"
                        value={bodyFat}
                        onChange={(e) => setBodyFat(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] bg-white text-[14px] text-[#22231F]"
                        placeholder="e.g. 18.5"
                      />
                    </div>

                    {/* LEAN MUSCLE MASS */}
                    <div className="space-y-1">
                      <label className="text-[12px] font-semibold text-[#22231F] flex items-center justify-between">
                        <span>{t.muscleLabel}</span>
                        <span className="text-[11px] text-[#686963] font-normal">{weightUnit}</span>
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min="10"
                        max="500"
                        value={muscleMass}
                        onChange={(e) => setMuscleMass(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#EAE6DC] focus:border-[#2F3B24] bg-white text-[14px] text-[#22231F]"
                        placeholder="e.g. 52.0"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* STEP CONTROLS (BACK & CONTINUE) */}
        <div className="flex items-center justify-between pt-2 gap-3">
          <button
            type="button"
            onClick={handlePrev}
            className="h-12 px-6 rounded-[16px] bg-white hover:bg-[#FAF8F3] text-[#22231F] border border-[#EAE6DC] font-semibold text-[13px] sm:text-[14px] transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_1px_2px_rgba(34,35,31,0.03)]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{currentStep === 1 ? (isBn ? '← হোম পেজ' : '← Back') : t.previousStep}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="h-12 px-8 rounded-[16px] bg-[#2F3B24] hover:bg-[#242E1C] active:bg-[#1C2416] text-white font-semibold text-[13px] sm:text-[14px] transition-all flex items-center gap-2 cursor-pointer shadow-[0_1px_3px_rgba(34,35,31,0.08)] active:scale-[0.99]"
          >
            <span>{currentStep === 4 ? t.finishScan : t.nextStep}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  </div>
);
};
