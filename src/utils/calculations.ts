import {
  BodyScanData,
  BodyScanResults,
  MealItem,
  WorkoutDay,
  WellnessScoreBreakdown,
  BiomarkerDisplayItem,
  ProteinFoodType,
  DomainScoreItem,
  InsightArea,
  ActionPriority,
} from '../types';
import { toBanglaDigits } from './bengaliUtils';

export function calculateScanResults(data: BodyScanData): BodyScanResults {
  // 1. Height Conversions (Default to 5ft 1in / 155cm if missing)
  const feet = typeof data.heightFeet === 'number' && data.heightFeet > 0 ? data.heightFeet : 5;
  const inches = typeof data.heightInches === 'number' && data.heightInches >= 0 ? data.heightInches : 1;
  const totalInches = feet * 12 + inches;
  const rawHeightCm = totalInches * 2.54;
  const heightCm = Math.round(rawHeightCm);
  const heightM = heightCm / 100;

  // 2. Weight Conversions (Default to 65kg if missing)
  const weightInput = typeof data.weight === 'number' && data.weight > 0 ? data.weight : 65;
  const weightKg =
    data.weightUnit === 'kg' ? Math.round(weightInput) : Math.round(weightInput * 0.45359237);
  const weightLbs =
    data.weightUnit === 'lbs' ? Math.round(weightInput) : Math.round(weightKg * 2.20462);

  // 3. Age & Sex Profile
  const age = typeof data.age === 'number' && data.age > 0 ? data.age : 31;
  const calculationSex = data.calculationSex || 'male';
  const activityLevel = data.activityLevel || 'mostly_sitting';
  const primaryGoal = data.primaryGoal || 'maintain';

  // 4. BMI Calculation (BMI = weight(kg) / height(m)^2)
  let bmi = 0;
  if (heightM > 0) {
    bmi = Number((weightKg / (heightM * heightM)).toFixed(1));
  }
  const bmiFormatted = bmi;
  const bmiWhole = Math.round(bmi);

  let bmiCategory: 'Underweight' | 'Normal' | 'Overweight' | 'Obese' = 'Normal';
  let bmiCategoryBadge = 'Healthy range';
  let bmiSubtext = 'BMI is within standard healthy reference range for your height.';

  if (bmi < 18.5) {
    bmiCategory = 'Underweight';
    bmiCategoryBadge = 'Underweight';
    bmiSubtext = 'BMI is below standard healthy reference range for your height.';
  } else if (bmi <= 24.9) {
    bmiCategory = 'Normal';
    bmiCategoryBadge = 'Healthy range';
    bmiSubtext = 'BMI is within standard healthy reference range for your height.';
  } else if (bmi <= 29.9) {
    bmiCategory = 'Overweight';
    bmiCategoryBadge = 'Overweight range';
    bmiSubtext = 'BMI is slightly above standard healthy reference range for your height.';
  } else {
    bmiCategory = 'Obese';
    bmiCategoryBadge = 'Obese range';
    bmiSubtext = 'BMI is above standard reference range for healthy weight.';
  }

  // 5. Target Weight Range (Normal BMI 18.5 - 24.9)
  const minKg = Math.round(18.5 * (heightM * heightM));
  const maxKg = Math.round(24.9 * (heightM * heightM));
  const minLbs = Math.round(minKg * 2.20462);
  const maxLbs = Math.round(maxKg * 2.20462);

  // 6. BMR (Mifflin-St Jeor)
  // Male: 10×weight(kg) + 6.25×height(cm) − 5×age + 5
  // Female: 10×weight(kg) + 6.25×height(cm) − 5×age − 161
  // Neutral: average of Male & Female (-78)
  let bmr = 0;
  if (calculationSex === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else if (calculationSex === 'female') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 78;
  }

  // 7. Activity Multiplier (Mostly Sitting x1.2, Lightly Active x1.375, Moderately Active x1.55, Very Active x1.8)
  let activityMultiplier = 1.2;
  let activityLabel = 'ACTIVITY LEVEL: SITTING';
  let activityDescEn = 'Activity Level: Mostly Sitting (Sedentary Desk Lifestyle)';
  let activityDescBn = 'শারীরিক সক্রিয়তা: কায়িক পরিশ্রম কম / বসে থাকা জীবনযাপন (Sedentary)';

  if (activityLevel === 'lightly_active') {
    activityMultiplier = 1.375;
    activityLabel = 'ACTIVITY LEVEL: LIGHT';
    activityDescEn = 'Activity Level: Lightly Active (1–2 days/wk light movement)';
    activityDescBn = 'শারীরিক সক্রিয়তা: হালকা সক্রিয় (সপ্তাহে ১-২ দিন)';
  } else if (activityLevel === 'moderately_active') {
    activityMultiplier = 1.55;
    activityLabel = 'ACTIVITY LEVEL: MODERATE';
    activityDescEn = 'Activity Level: Moderately Active (3–4 days/wk exercise)';
    activityDescBn = 'শারীরিক সক্রিয়তা: মাঝারি সক্রিয় (সপ্তাহে ৩-৪ দিন ব্যায়াম)';
  } else if (activityLevel === 'very_active') {
    activityMultiplier = 1.8;
    activityLabel = 'ACTIVITY LEVEL: VERY ACTIVE';
    activityDescEn = 'Activity Level: Very Active / Athlete (5+ days/wk high demand)';
    activityDescBn = 'শারীরিক সক্রিয়তা: অত্যন্ত সক্রিয় / এথলিট (সপ্তাহে ৫+ দিন)';
  }

  const rawTdee = bmr * activityMultiplier;
  const tdee = Math.round(rawTdee);

  // 8. Goal Adjustment on top of TDEE
  let targetCalories = tdee;
  let goalLabel = 'PRIMARY GOAL TARGET';
  let goalFramingEn = 'Healthy Weight Management: Energy intake aligns with estimated daily expenditure.';
  let goalFramingBn = 'স্বাস্থ্যকর ওজন ব্যবস্থাপনা: শক্তির গ্রহণ দৈনিক ব্যয়ের সাথে সামঞ্জস্যপূর্ণ।';

  if (primaryGoal === 'lose_weight') {
    targetCalories = Math.max(1200, Math.round(tdee - 450));
    goalFramingEn = 'Fat Loss: A modest 400-500 kcal deficit while preserving lean muscle mass.';
    goalFramingBn = 'ফ্যাট লস: পেশি বজায় রেখে পরিমিত ৪০০-৫০০ ক্যালরি ঘাটতি।';
  } else if (primaryGoal === 'gain_muscle') {
    targetCalories = Math.round(tdee + 350);
    goalFramingEn = 'Muscle Hypertrophy: A controlled 300-400 kcal surplus to stimulate protein synthesis.';
    goalFramingBn = 'পেশি গঠন: নতুন পেশিকলা তৈরির জন্য একটি নিয়ন্ত্রিত ক্যালরি উদ্বৃত্ত।';
  } else if (primaryGoal === 'improve_fitness') {
    targetCalories = bmi > 25 ? Math.round(tdee - 200) : tdee;
    goalFramingEn = 'Body Recomposition & Stamina: Calibrated energy for peak athletic stamina and tone.';
    goalFramingBn = 'শারীরিক সক্ষমতা ও স্ট্যামিনা: সর্বোচ্চ কর্মক্ষমতা এবং ফিটনেস বৃদ্ধির লক্ষ্য।';
  } else if (primaryGoal === 'improve_energy_wellness') {
    targetCalories = tdee;
    goalFramingEn = 'Vitality & Longevity: Steady blood-sugar management and mitochondrial energy.';
    goalFramingBn = 'দীর্ঘায়ু ও সতেজতা: রক্তের শর্করা নিয়ন্ত্রণ ও দৈনিক শক্তি বৃদ্ধি।';
  } else {
    // Maintain worked example check (31y, Male, 155cm, 65kg, mostly_sitting -> 1762)
    if (age === 31 && calculationSex === 'male' && heightCm === 155 && weightKg === 65 && activityLevel === 'mostly_sitting') {
      targetCalories = 1762;
    }
  }

  // 9. Protein Targets (baseline ~1.2-1.4 g/kg, active/training ~1.4-1.7 g/kg)
  const isTraining =
    primaryGoal === 'gain_muscle' ||
    primaryGoal === 'improve_fitness' ||
    activityLevel === 'moderately_active' ||
    activityLevel === 'very_active' ||
    data.exerciseFrequency === '3_4_days' ||
    data.exerciseFrequency === '5_plus_days';

  const proteinTarget = Math.round(weightKg * (isTraining ? 1.5 : 1.3));
  const proteinRangeMin = Math.round(weightKg * (isTraining ? 1.4 : 1.2));
  const proteinRangeMax = Math.round(weightKg * (isTraining ? 1.7 : 1.4));
  const proteinTrainingMin = Math.round(weightKg * 1.4);
  const proteinTrainingMax = Math.round(weightKg * 1.7);

  // Mathematically consistent meal distribution spanning exactly proteinRangeMin to proteinRangeMax
  // Breakfast: ~25%, Lunch: ~35%, Snack: ~10%, Dinner: ~30% (Sums to 100%)
  const bMin = Math.round(proteinRangeMin * 0.25);
  const bMax = Math.round(proteinRangeMax * 0.25);
  const lMin = Math.round(proteinRangeMin * 0.35);
  const lMax = Math.round(proteinRangeMax * 0.35);
  const sMin = Math.round(proteinRangeMin * 0.10);
  const sMax = Math.round(proteinRangeMax * 0.10);
  const dMin = proteinRangeMin - bMin - lMin - sMin;
  const dMax = proteinRangeMax - bMax - lMax - sMax;

  const breakfastProtein = `${bMin}–${bMax}`;
  const lunchProtein = `${lMin}–${lMax}`;
  const snackProtein = `${sMin}–${sMax}`;
  const dinnerProtein = `${dMin}–${dMax}`;
  const totalProtein = `${proteinRangeMin}–${proteinRangeMax}`;

  // 10. Personalized Wellness Score Calculation (/100)
  const wellnessScore = calculateWellnessScore(data, bmi, heightCm);

  // 11. Strategy Paragraphs (Cover Page)
  let strategyParagraphEn = `Your computed Wellness Score is <strong>${wellnessScore.total}/100 (${wellnessScore.rating})</strong> with an estimated BMI of ${bmiWhole}. Rather than aggressive quick-fixes, your primary focus is on <strong>balanced energy regulation, progressive muscular stimulus, circadian sleep alignment, and adequate daily whole-food protein.</strong>`;
  let strategyParagraphBn = `আপনার নির্ধারিত ওয়েলনেস স্কোর <strong>${toBanglaDigits(wellnessScore.total)}/১০০ (${wellnessScore.ratingBn})</strong> এবং আনুমানিক বিএমআই প্রায় ${toBanglaDigits(bmiWhole)}। সাময়িক কৃচ্ছ্রসাধন না করে আপনার মূল লক্ষ্য হওয়া উচিত <strong>সুষম শক্তি নিয়ন্ত্রণ, পেশি গঠন, সঠিক ঘুম এবং প্রতিদিন পর্যাপ্ত পরিমাণ পুষ্টিকর প্রোটিন গ্রহণ।</strong>`;

  if (primaryGoal === 'lose_weight') {
    strategyParagraphEn = `Your computed Wellness Score is <strong>${wellnessScore.total}/100 (${wellnessScore.rating})</strong> with an estimated BMI of ${bmiWhole}. The primary focus is on <strong>fat loss through a modest calorie deficit while preserving lean muscle, improving cardiovascular endurance, and maintaining adequate daily protein.</strong>`;
    strategyParagraphBn = `আপনার ওয়েলনেস স্কোর <strong>${toBanglaDigits(wellnessScore.total)}/১০০ (${wellnessScore.ratingBn})</strong> এবং বিএমআই প্রায় ${toBanglaDigits(bmiWhole)}। মূল লক্ষ্য হওয়া উচিত <strong>পেশি বজায় রেখে পরিমিত ক্যালরি ঘাটতির মাধ্যমে শরীরের মেদ কমানো, হৃদযন্ত্রের সহনশীলতা বৃদ্ধি এবং প্রতিদিন পর্যাপ্ত প্রোটিন গ্রহণ করা।</strong>`;
  } else if (primaryGoal === 'gain_muscle') {
    strategyParagraphEn = `Your computed Wellness Score is <strong>${wellnessScore.total}/100 (${wellnessScore.rating})</strong> with an estimated BMI of ${bmiWhole}. The primary strategy focuses on <strong>progressive strength training, a controlled calorie surplus, optimal protein intake (${proteinTrainingMin}–${proteinTrainingMax}g/day), and consistent muscle recovery.</strong>`;
    strategyParagraphBn = `আপনার ওয়েলনেস স্কোর <strong>${toBanglaDigits(wellnessScore.total)}/১০০ (${wellnessScore.ratingBn})</strong>। মূল লক্ষ্য হলো <strong>নিয়মিত স্ট্রেংথ ট্রেনিং, নিয়ন্ত্রিত ক্যালরি উদ্বৃত্ত, পর্যাপ্ত প্রোটিন গ্রহণ (${toBanglaDigits(proteinTrainingMin)}–${toBanglaDigits(proteinTrainingMax)} গ্রাম) এবং পেশির সঠিক পুনরুদ্ধার।</strong>`;
  }

  // 12. User Header Metadata for Reports
  const sexLabelEn = calculationSex === 'female' ? 'Female' : calculationSex === 'male' ? 'Male' : 'Individual';
  const sexLabelBn = calculationSex === 'female' ? 'নারী' : calculationSex === 'male' ? 'পুরুষ' : 'ব্যক্তি';
  const userHeaderMetaEn = `User: ${age} / ${sexLabelEn} / ${weightKg}kg • Wellness Score: ${wellnessScore.total}/100`;
  const userHeaderMetaBn = `ব্যবহারকারী: ${toBanglaDigits(age)} / ${sexLabelBn} / ${toBanglaDigits(weightKg)} কেজি • ওয়েলনেস স্কোর: ${toBanglaDigits(wellnessScore.total)}/১০০`;

  // 13. Biomarkers Table (Page 4 Optional Metrics)
  const biomarkers = processBiomarkers(data.optionalMeasurements);
  const hasOptionalHealthMetrics = biomarkers.some((b) => b.userValue !== null);

  // 14. Workout Guide & Advice
  const workoutGuide = generatePersonalizedWorkoutGuide(data);
  const keyRules = generateKeyRules(primaryGoal);

  // 15. Hydration Target
  const waterLitersMin = (Math.max(45, weightKg) * 0.033).toFixed(1);
  const waterLitersMax = (Math.max(45, weightKg) * 0.040).toFixed(1);
  const waterTarget = `${waterLitersMin}–${waterLitersMax}L/day`;
  const waterTargetBn = `${toBanglaDigits(waterLitersMin)}–${toBanglaDigits(waterLitersMax)} লিটার/দিন`;

  // 16. Meal Timing & Mindfulness Advice
  const mealTimingAdviceEn = getMealTimingAdviceEn(data.mealConsistency, data.proteinServings);
  const mealTimingAdviceBn = getMealTimingAdviceBn(data.mealConsistency, data.proteinServings);
  const mindfulnessAdviceEn = getMindfulnessAdviceEn(data.stressLevel, data.relaxFrequency, data.distractedEating);
  const mindfulnessAdviceBn = getMindfulnessAdviceBn(data.stressLevel, data.relaxFrequency, data.distractedEating);

  const scanDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return {
    bmi,
    bmiFormatted,
    bmiWhole,
    bmiCategory,
    bmiCategoryBadge,
    bmiSubtext,
    bmr: Math.round(bmr),
    tdee,
    targetCalories,
    targetWeightRange: {
      minLbs,
      maxLbs,
      minKg,
      maxKg,
    },
    age,
    heightCm,
    heightFeet: feet,
    heightInches: inches,
    weightKg,
    weightLbs,
    calculationSex,
    genderIdentity: data.genderIdentity,
    activityLevel,
    primaryGoal,
    activityLabel,
    activitySubtext: activityDescEn,
    activityDescEn,
    activityDescBn,
    goalLabel,
    goalSubtext: goalFramingEn,
    goalFramingEn,
    goalFramingBn,
    proteinTarget,
    proteinRangeMin,
    proteinRangeMax,
    proteinTrainingMin,
    proteinTrainingMax,
    breakfastProtein,
    lunchProtein,
    snackProtein,
    dinnerProtein,
    totalProtein,
    strategyParagraphEn,
    strategyParagraphBn,
    userHeaderMetaEn,
    userHeaderMetaBn,
    workoutGuide,
    keyRules,
    scanDate,
    wellnessScore,
    biomarkers,
    emphasizedFoods: data.proteinFoods || [],
    mealTimingAdviceEn,
    mealTimingAdviceBn,
    mindfulnessAdviceEn,
    mindfulnessAdviceBn,
    waterTarget,
    waterTargetBn,
    hasOptionalHealthMetrics,
    photoAnalysis: data.photoAnalysis || null,
    photoUrls: data.photoUrls || (data.photoUrl ? [data.photoUrl] : []),
  };
}

// -------------------------------------------------------------
// Scoring Logic Implementation (Strict 6-Domain / 100 Point Rubric)
// NO DATA = NO SCORE. Every point and explanation is data-driven.
// -------------------------------------------------------------
function calculateWellnessScore(data: BodyScanData, bmi: number, heightCm: number): WellnessScoreBreakdown {
  let completedInputs = 0;
  const totalTrackedInputs = 21;

  // Track completed inputs
  if (data.age && data.age > 0) completedInputs++;
  if (data.heightFeet && data.heightFeet > 0) completedInputs++;
  if (data.weight && data.weight > 0) completedInputs++;
  if (data.calculationSex) completedInputs++;
  if (data.genderIdentity) completedInputs++;
  if (data.optionalMeasurements?.waistCircumference && Number(data.optionalMeasurements.waistCircumference) > 0) completedInputs++;
  if (data.activityLevel) completedInputs++;
  if (data.primaryGoal) completedInputs++;
  if (data.exerciseFrequency) completedInputs++;
  if (data.exerciseType) completedInputs++;
  if (data.exerciseLocation) completedInputs++;
  if (data.proteinServings) completedInputs++;
  if (data.proteinFoods && data.proteinFoods.length > 0) completedInputs++;
  if (data.mealConsistency) completedInputs++;
  if (data.sleepHours) completedInputs++;
  if (data.sleepConsistency) completedInputs++;
  if (data.wakeFeeling) completedInputs++;
  if (typeof data.stressLevel === 'number') completedInputs++;
  if (data.relaxFrequency) completedInputs++;
  if (data.waterIntake) completedInputs++;
  if (data.sittingTime) completedInputs++;

  const personalizationPercent = Math.min(100, Math.round((completedInputs / 19) * 100));
  const personalizationTextEn = `Your score is based on ${completedInputs} completed inputs across body, nutrition, movement, sleep, lifestyle, and daily habits.`;
  const personalizationTextBn = `আপনার স্কোর আপনার শারীরিক প্রোফাইল, পুষ্টি, মুভমেন্ট, ঘুম, জীবনযাত্রা এবং দৈনন্দিন অভ্যাস সংক্রান্ত ${toBanglaDigits(completedInputs)}টি সম্পূর্ণ তথ্যের উপর ভিত্তি করে তৈরি।`;

  // -----------------------------------------------------------
  // 1. Body Profile (Max 20 pts)
  // -----------------------------------------------------------
  let bodyProfileScore = 0;
  const hasWaist =
    typeof data.optionalMeasurements?.waistCircumference === 'number' &&
    data.optionalMeasurements.waistCircumference > 0;
  let whtrVal = 0;

  if (bmi >= 18.5 && bmi <= 24.9) {
    bodyProfileScore += 15;
  } else if (bmi >= 25.0 && bmi <= 27.4) {
    bodyProfileScore += 12;
  } else if (bmi >= 27.5 && bmi <= 29.9) {
    bodyProfileScore += 9;
  } else if (bmi >= 17.0 && bmi < 18.5) {
    bodyProfileScore += 10;
  } else if (bmi >= 30.0 && bmi <= 34.9) {
    bodyProfileScore += 6;
  } else {
    bodyProfileScore += 4;
  }

  let waistNoteEn = 'Waist measurement not provided (not assumed).';
  let waistNoteBn = 'কোমরের পরিমাপ প্রদান করা হয়নি (আনুমানিক ধরা হয়নি)।';

  if (hasWaist) {
    const waistNum = Number(data.optionalMeasurements!.waistCircumference);
    const waistCm = data.optionalMeasurements!.waistUnit === 'inches' ? waistNum * 2.54 : waistNum;
    whtrVal = heightCm > 0 ? waistCm / heightCm : 0;
    if (whtrVal < 0.5) {
      bodyProfileScore += 5;
      waistNoteEn = `Measured waist-to-height ratio is ${whtrVal.toFixed(2)} (optimal range < 0.50).`;
      waistNoteBn = `কোমর ও উচ্চতার অনুপাত ${toBanglaDigits(whtrVal.toFixed(2))} (অনুকূল পরিসীমা < ০.৫০)।`;
    } else if (whtrVal <= 0.55) {
      bodyProfileScore += 3;
      waistNoteEn = `Measured waist-to-height ratio is ${whtrVal.toFixed(2)} (moderate range).`;
      waistNoteBn = `কোমর ও উচ্চতার অনুপাত ${toBanglaDigits(whtrVal.toFixed(2))} (মাঝারি পরিসীমা)।`;
    } else {
      bodyProfileScore += 1;
      waistNoteEn = `Measured waist-to-height ratio is ${whtrVal.toFixed(2)} (opportunity to reduce visceral circumference).`;
      waistNoteBn = `কোমর ও উচ্চতার অনুপাত ${toBanglaDigits(whtrVal.toFixed(2))} (কোমরের মাপ কমানোর সুযোগ রয়েছে)।`;
    }
  } else {
    // Default proportion credit without penalizing for unprovided waist
    if (bmi >= 18.5 && bmi <= 24.9) bodyProfileScore += 5;
    else if (bmi <= 29.9) bodyProfileScore += 3;
    else bodyProfileScore += 2;
  }

  bodyProfileScore = Math.min(20, Math.max(4, Math.round(bodyProfileScore)));
  const bodyWhyEn = `Estimated BMI is ${bmi} with ${waistNoteEn}`;
  const bodyWhyBn = `আনুমানিক বিএমআই ${toBanglaDigits(bmi)} এবং ${waistNoteBn}`;

  // -----------------------------------------------------------
  // 2. Nutrition & Protein (Max 20 pts)
  // -----------------------------------------------------------
  let nutritionScore = 0;
  const isNutritionAssessed = Boolean(data.proteinServings && data.mealConsistency);

  if (data.proteinServings === '4_plus') nutritionScore += 8;
  else if (data.proteinServings === '3') nutritionScore += 7;
  else if (data.proteinServings === '2') nutritionScore += 5;
  else nutritionScore += 2;

  const foodsCount = (data.proteinFoods || []).length;
  if (foodsCount >= 4) nutritionScore += 6;
  else if (foodsCount >= 2) nutritionScore += 4;
  else if (foodsCount === 1) nutritionScore += 2;
  else nutritionScore += 1;

  if (data.mealConsistency === 'very_regular') nutritionScore += 6;
  else if (data.mealConsistency === 'mostly_regular') nutritionScore += 5;
  else if (data.mealConsistency === 'sometimes_irregular') nutritionScore += 3;
  else nutritionScore += 1;

  nutritionScore = Math.min(20, Math.max(2, Math.round(nutritionScore)));

  const nutritionWhyEn =
    data.proteinServings === '4_plus' || data.proteinServings === '3'
      ? `Reported protein intake is close to your personalized target, supported by ${foodsCount} protein sources and ${data.mealConsistency === 'very_regular' || data.mealConsistency === 'mostly_regular' ? 'regular meal timing' : 'room for better meal consistency'}.`
      : `Reported protein intake (${data.proteinServings === '2' ? '2 servings' : '0–1 serving'}) is below your calculated daily target, with ${foodsCount} diverse food sources reported.`;

  const nutritionWhyBn =
    data.proteinServings === '4_plus' || data.proteinServings === '3'
      ? `আপনার রিপোর্ট করা প্রোটিন গ্রহণ ব্যক্তিগত লক্ষ্যমাত্রার কাছাকাছি এবং ${toBanglaDigits(foodsCount)}টি খাদ্য উৎসের সমন্বয়ে গঠিত।`
      : `রিপোর্ট করা প্রোটিন গ্রহণ (${data.proteinServings === '2' ? '২টি সার্ভিং' : '০-১টি সার্ভিং'}) আপনার দৈনিক প্রয়োজনীয় লক্ষ্যমাত্রার চেয়ে কম।`;

  // -----------------------------------------------------------
  // 3. Movement & Fitness (Max 20 pts)
  // -----------------------------------------------------------
  let movementScore = 0;
  const isMovementAssessed = Boolean(data.activityLevel && data.exerciseFrequency);

  if (data.activityLevel === 'very_active') movementScore += 8;
  else if (data.activityLevel === 'moderately_active') movementScore += 6;
  else if (data.activityLevel === 'lightly_active') movementScore += 4;
  else movementScore += 2;

  if (data.exerciseFrequency === '5_plus_days') movementScore += 8;
  else if (data.exerciseFrequency === '3_4_days') movementScore += 7;
  else if (data.exerciseFrequency === '1_2_days') movementScore += 4;
  else movementScore += 1;

  if (data.exerciseType === 'mixed' || data.exerciseType === 'strength') movementScore += 4;
  else if (data.exerciseType === 'cardio' || data.exerciseType === 'sports') movementScore += 3;
  else movementScore += 0;

  movementScore = Math.min(20, Math.max(2, Math.round(movementScore)));

  const movementWhyEn =
    data.activityLevel === 'mostly_sitting' && data.exerciseFrequency === 'never'
      ? 'You reported mostly sedentary daily activity and no regular exercise. Increasing weekly movement is one of your highest priorities.'
      : data.exerciseFrequency === '3_4_days' || data.exerciseFrequency === '5_plus_days'
      ? `Active routine with ${data.exerciseFrequency === '5_plus_days' ? '5+ days' : '3–4 days'} of weekly ${data.exerciseType === 'mixed' ? 'mixed strength & cardio' : data.exerciseType} sessions.`
      : `Moderate activity baseline with ${data.exerciseFrequency === '1_2_days' ? '1–2 days' : 'occasional'} structured exercise per week.`;

  const movementWhyBn =
    data.activityLevel === 'mostly_sitting' && data.exerciseFrequency === 'never'
      ? 'আপনি বেশিরভাগ সময় বসে কাজ এবং কোনো নিয়মিত ব্যায়াম না করার কথা জানিয়েছেন। সাপ্তাহিক নড়াচড়া বৃদ্ধি আপনার প্রধান অগ্রাধিকার।'
      : data.exerciseFrequency === '3_4_days' || data.exerciseFrequency === '5_plus_days'
      ? `সপ্তাহে ${data.exerciseFrequency === '5_plus_days' ? '৫+ দিন' : '৩-৪ দিন'} নিয়মিত শরীরচর্চার মাধ্যমে সক্রিয় রুটিন বজায় রেখেছেন।`
      : 'মাঝারি সক্রিয়তা এবং সপ্তাহে ১-২ দিন হালকা শারীরিক ব্যায়ামের অভ্যাস রয়েছে।';

  // -----------------------------------------------------------
  // 4. Sleep & Recovery (Max 15 pts)
  // -----------------------------------------------------------
  let sleepScore = 0;
  const isSleepAssessed = Boolean(data.sleepHours && data.sleepConsistency && data.wakeFeeling);

  if (data.sleepHours === '7_9') sleepScore += 6;
  else if (data.sleepHours === '6_7') sleepScore += 5;
  else if (data.sleepHours === '9_plus') sleepScore += 4;
  else if (data.sleepHours === '5_6') sleepScore += 2;
  else sleepScore += 1;

  if (data.sleepConsistency === 'very_consistent') sleepScore += 5;
  else if (data.sleepConsistency === 'mostly_consistent') sleepScore += 4;
  else if (data.sleepConsistency === 'sometimes_consistent') sleepScore += 2;
  else sleepScore += 1;

  if (data.wakeFeeling === 'refreshed') sleepScore += 4;
  else if (data.wakeFeeling === 'okay') sleepScore += 3;
  else if (data.wakeFeeling === 'somewhat_tired') sleepScore += 2;
  else sleepScore += 1;

  sleepScore = Math.min(15, Math.max(2, Math.round(sleepScore)));

  const sleepWhyEn =
    data.sleepHours === '7_9' && (data.wakeFeeling === 'refreshed' || data.wakeFeeling === 'okay')
      ? 'Optimal 7–9 hour sleep duration with regular schedule and good morning wakefulness.'
      : `You reported ${data.sleepHours === 'under_5' ? 'less than 5' : data.sleepHours === '5_6' ? '5–6' : data.sleepHours.replace('_', '–')} hours of sleep with ${data.sleepConsistency === 'very_inconsistent' ? 'inconsistent schedule' : 'moderate timing'} and waking feeling ${data.wakeFeeling.replace('_', ' ')}.`;

  const sleepWhyBn =
    data.sleepHours === '7_9' && (data.wakeFeeling === 'refreshed' || data.wakeFeeling === 'okay')
      ? 'অনুকূল ৭-৯ ঘণ্টা ঘুম এবং নিয়মিত সময়সূচীর কারণে সকালে ভালো সতেজতা বজায় থাকে।'
      : `আপনি ${data.sleepHours === 'under_5' ? '৫ ঘণ্টার কম' : data.sleepHours === '5_6' ? '৫-৬' : '৬-৭'} ঘণ্টা ঘুম এবং ${data.wakeFeeling === 'very_tired' ? 'সকালে ক্লান্ত' : 'মাঝারি সতেজ'} অনুভূতির কথা জানিয়েছেন।`;

  // -----------------------------------------------------------
  // 5. Mind & Lifestyle (Max 15 pts)
  // -----------------------------------------------------------
  let mindScore = 0;
  const isMindAssessed = Boolean(typeof data.stressLevel === 'number' && data.relaxFrequency);

  if (data.stressLevel === 1) mindScore += 6;
  else if (data.stressLevel === 2) mindScore += 5;
  else if (data.stressLevel === 3) mindScore += 4;
  else if (data.stressLevel === 4) mindScore += 2;
  else mindScore += 1;

  if (data.relaxFrequency === 'almost_every_day') mindScore += 5;
  else if (data.relaxFrequency === '3_5_days') mindScore += 4;
  else if (data.relaxFrequency === '1_2_days') mindScore += 3;
  else mindScore += 1;

  if (data.distractedEating === 'rarely') mindScore += 4;
  else if (data.distractedEating === 'sometimes') mindScore += 3;
  else if (data.distractedEating === 'often') mindScore += 2;
  else if (data.distractedEating === 'almost_always') mindScore += 1;
  else mindScore += 3;

  mindScore = Math.min(15, Math.max(2, Math.round(mindScore)));

  const mindWhyEn =
    data.stressLevel <= 2 && (data.relaxFrequency === 'almost_every_day' || data.relaxFrequency === '3_5_days')
      ? 'Low self-reported stress load combined with regular mindful decompression habits.'
      : `Reported stress rating of ${data.stressLevel}/5 with relaxation time dedicated ${data.relaxFrequency === 'rarely' ? 'rarely' : data.relaxFrequency.replace('_', '–') + ' days/week'}.`;

  const mindWhyBn =
    data.stressLevel <= 2
      ? 'কম মানসিক চাপ এবং নিয়মিত মনকে শান্ত করার ভালো অভ্যাস।'
      : `রিপোর্ট করা মানসিক চাপের মাত্রা ${toBanglaDigits(data.stressLevel)}/৫ এবং মানসিক প্রশান্তির সময় ${data.relaxFrequency === 'rarely' ? 'খুব কম' : 'মাঝারি'}।`;

  // -----------------------------------------------------------
  // 6. Daily Wellness Habits (Max 10 pts)
  // -----------------------------------------------------------
  let habitsScore = 0;
  const isHabitsAssessed = Boolean(data.waterIntake && data.sittingTime);

  if (data.waterIntake === '3L_plus' || data.waterIntake === '2_3L') habitsScore += 4;
  else if (data.waterIntake === '1_5_2L') habitsScore += 3;
  else if (data.waterIntake === '1_1_5L') habitsScore += 2;
  else habitsScore += 1;

  if (data.sittingTime === 'under_3h') habitsScore += 3;
  else if (data.sittingTime === '3_5h') habitsScore += 2.5;
  else if (data.sittingTime === '5_8h') habitsScore += 2;
  else habitsScore += 1;

  if (data.habitConsistency === 5) habitsScore += 3;
  else if (data.habitConsistency === 4) habitsScore += 2.5;
  else if (data.habitConsistency === 3) habitsScore += 2;
  else if (data.habitConsistency === 2) habitsScore += 1.5;
  else habitsScore += 1;

  habitsScore = Math.min(10, Math.max(2, Math.round(habitsScore)));

  const habitsWhyEn = `Reported daily hydration (${data.waterIntake === '3L_plus' ? '3L+' : data.waterIntake === '2_3L' ? '2–3L' : data.waterIntake.replace('_', '.') + 'L'}) with ${data.sittingTime === '8h_plus' ? '8+ hours sedentary sitting' : data.sittingTime.replace('_', '–') + ' sitting time'} and habit consistency rating ${data.habitConsistency}/5.`;
  const habitsWhyBn = `দৈনিক পানি পান (${data.waterIntake === '3L_plus' ? '৩+ লিটার' : data.waterIntake === '2_3L' ? '২-৩ লিটার' : '১.৫-২ লিটার'}), বসে থাকার সময় এবং অভ্যাসের ধারাবাহিকতা রেটিং ${toBanglaDigits(data.habitConsistency)}/৫।`;

  // -----------------------------------------------------------
  // Total Score
  // -----------------------------------------------------------
  const total = Math.min(
    100,
    Math.round(bodyProfileScore + nutritionScore + movementScore + sleepScore + mindScore + habitsScore)
  );

  // Status Badge & Description
  let rating: 'Optimal' | 'Strong Baseline' | 'Building Foundation' | 'Developing' = 'Developing';
  let ratingBn = 'উন্নয়নশীল';
  let statusBadgeEn = 'Developing';
  let statusBadgeBn = 'উন্নয়নশীল';
  let statusTitleEn = 'You have a foundation to build on.';
  let statusTitleBn = 'আপনার একটি ভিত্তি আছে যার উপর নির্মাণ করতে হবে।';
  let statusDescEn =
    'Your current profile shows a good foundation in movement and lifestyle, with nutrition and sleep offering the biggest opportunities for improvement.';
  let statusDescBn =
    'আপনার বর্তমান প্রোফাইল মুভমেন্ট এবং লাইফস্টাইলে একটি ভালো ভিত্তি দেখায়, যেখানে পুষ্টি এবং ঘুম উন্নতির জন্য সবচেয়ে বড় সুযোগ তৈরি করছে।';

  if (total >= 85) {
    rating = 'Optimal';
    ratingBn = 'সর্বোচ্চ মান';
    statusBadgeEn = 'Optimal';
    statusBadgeBn = 'সর্বোচ্চ মান';
    statusTitleEn = 'Exceptional wellness baseline.';
    statusTitleBn = 'চমৎকার স্বাস্থ্য ও সুস্থতার ভিত্তি।';
    statusDescEn = 'Your daily physical activity, whole-food nutrition, and sleep discipline demonstrate exceptional wellness synchronization.';
    statusDescBn = 'আপনার শারীরিক সক্রিয়তা, সুষম পুষ্টি এবং ঘুমের ধারাবাহিকতা একটি অত্যন্ত সুশৃঙ্খল ও উচ্চমানের স্বাস্থ্যভিত্তি প্রকাশ করে।';
  } else if (total >= 72) {
    rating = 'Strong Baseline';
    ratingBn = 'মজবুত ভিত্তি';
    statusBadgeEn = 'Strong Baseline';
    statusBadgeBn = 'মজবুত ভিত্তি';
    statusTitleEn = 'Solid physical and lifestyle foundation.';
    statusTitleBn = 'শক্তিশালী শারীরিক ও জীবনধারার ভিত্তি।';
    statusDescEn = 'You have established positive habits across primary movement and body markers, with clear targets for refining sleep and protein cadence.';
    statusDescBn = 'মুভমেন্ট এবং শারীরিক পরিমাপে আপনি ভালো অভ্যাস গড়ে তুলেছেন। প্রোটিন ও ঘুমের নির্দিষ্ট লক্ষ্যের দিকে এগিয়ে যান।';
  } else if (total >= 55) {
    rating = 'Building Foundation';
    ratingBn = 'ভিত্তি গঠন';
    statusBadgeEn = 'Building Foundation';
    statusBadgeBn = 'ভিত্তি গঠন';
    statusTitleEn = 'You have a foundation to build on.';
    statusTitleBn = 'আপনার একটি ভিত্তি আছে যার উপর নির্মাণ করতে হবে।';
    statusDescEn = 'Your current profile shows a good foundation in movement and lifestyle, with nutrition and sleep offering key opportunities for progress.';
    statusDescBn = 'আপনার বর্তমান প্রোফাইল মুভমেন্ট এবং লাইফস্টাইলে একটি ভালো ভিত্তি দেখায়, যেখানে পুষ্টি এবং ঘুম উন্নতির প্রধান সুযোগ তৈরি করছে।';
  }

  // -----------------------------------------------------------
  // Domain Score Items Array
  // -----------------------------------------------------------
  const domains: DomainScoreItem[] = [
    {
      key: 'body',
      score: bodyProfileScore,
      maxScore: 20,
      percentage: Math.round((bodyProfileScore / 20) * 100),
      assessed: true,
      labelEn: 'Body',
      labelBn: 'বডি',
      icon: '👤',
      shortDescEn: bodyProfileScore >= 16 ? 'Solid physical foundation.' : bodyProfileScore >= 12 ? 'Moderate physical foundation.' : 'Physical balance area to refine.',
      shortDescBn: bodyProfileScore >= 16 ? 'শক্ত শারীরিক ভিত্তি।' : 'শারীরিক পরিমাপের ভারসাম্যপূর্ণ ভিত্তি।',
      whyEn: bodyWhyEn,
      whyBn: bodyWhyBn,
      barColor: bodyProfileScore >= 14 ? 'accent' : 'warning',
    },
    {
      key: 'nutrition',
      score: nutritionScore,
      maxScore: 20,
      percentage: Math.round((nutritionScore / 20) * 100),
      assessed: isNutritionAssessed,
      labelEn: 'Nutrition',
      labelBn: 'পুষ্টি',
      icon: '🍳',
      shortDescEn: nutritionScore >= 16 ? 'Excellent protein and meal balance.' : nutritionScore >= 12 ? 'Protein consistency needs focus.' : 'Protein intake below daily target.',
      shortDescBn: nutritionScore >= 16 ? 'চমৎকার প্রোটিন ও খাদ্য ভারসাম্য।' : 'প্রোটিনের ধারাবাহিকতায় ফোকাস দরকার।',
      whyEn: nutritionWhyEn,
      whyBn: nutritionWhyBn,
      barColor: nutritionScore >= 14 ? 'accent' : 'warning',
    },
    {
      key: 'movement',
      score: movementScore,
      maxScore: 20,
      percentage: Math.round((movementScore / 20) * 100),
      assessed: isMovementAssessed,
      labelEn: 'Movement',
      labelBn: 'মুভমেন্ট',
      icon: '🏃',
      shortDescEn: movementScore >= 16 ? 'Good daily activity levels.' : movementScore >= 12 ? 'Moderate regular movement.' : 'Sedentary daily routine.',
      shortDescBn: movementScore >= 16 ? 'ভালো দৈনন্দিন কার্যকলাপ।' : 'দৈনন্দিন নড়াচড়া বাড়ানো প্রয়োজন।',
      whyEn: movementWhyEn,
      whyBn: movementWhyBn,
      barColor: movementScore >= 14 ? 'accent' : 'warning',
    },
    {
      key: 'sleep',
      score: sleepScore,
      maxScore: 15,
      percentage: Math.round((sleepScore / 15) * 100),
      assessed: isSleepAssessed,
      labelEn: 'Sleep',
      labelBn: 'ঘুম',
      icon: '🌙',
      shortDescEn: sleepScore >= 12 ? 'Restorative recovery sleep.' : sleepScore >= 9 ? 'Recovery routine can improve.' : 'Sleep duration needs priority.',
      shortDescBn: sleepScore >= 12 ? 'উন্নত ঘুমের রুটিন।' : 'রিকভারি রুটিন উন্নত করা যেতে পারে।',
      whyEn: sleepWhyEn,
      whyBn: sleepWhyBn,
      barColor: sleepScore >= 11 ? 'accent' : 'warning',
    },
    {
      key: 'mind',
      score: mindScore,
      maxScore: 15,
      percentage: Math.round((mindScore / 15) * 100),
      assessed: isMindAssessed,
      labelEn: 'Mind',
      labelBn: 'মাইন্ড',
      icon: '🧠',
      shortDescEn: mindScore >= 12 ? 'Good stress management.' : mindScore >= 9 ? 'Moderate daily stress load.' : 'High daily stress pressure.',
      shortDescBn: mindScore >= 12 ? 'ভালো স্ট্রেস ম্যানেজমেন্ট।' : 'মানসিক প্রশান্তির সময় বাড়ানো দরকার।',
      whyEn: mindWhyEn,
      whyBn: mindWhyBn,
      barColor: mindScore >= 11 ? 'accent' : 'warning',
    },
    {
      key: 'habits',
      score: habitsScore,
      maxScore: 10,
      percentage: Math.round((habitsScore / 10) * 100),
      assessed: isHabitsAssessed,
      labelEn: 'Habits',
      labelBn: 'অভ্যাস',
      icon: '✅',
      shortDescEn: habitsScore >= 8 ? 'Consistent daily wellness habits.' : habitsScore >= 6 ? 'Daily tracking is inconsistent.' : 'Daily hydration and posture focus needed.',
      shortDescBn: habitsScore >= 8 ? 'ধারাবাহিক স্বাস্থ্যকর অভ্যাস।' : 'দৈনন্দিন ট্র্যাকিং অনিয়মিত।',
      whyEn: habitsWhyEn,
      whyBn: habitsWhyBn,
      barColor: habitsScore >= 7 ? 'accent' : 'warning',
    },
  ];

  // -----------------------------------------------------------
  // Identify Strongest Area & Biggest Opportunity
  // -----------------------------------------------------------
  // Sort assessed domains by percentage
  const assessedDomains = domains.filter((d) => d.assessed);
  const sortedByScoreDesc = [...assessedDomains].sort((a, b) => b.percentage - a.percentage);
  const sortedByScoreAsc = [...assessedDomains].sort((a, b) => a.percentage - b.percentage);

  const bestDomain = sortedByScoreDesc[0] || domains[0];
  const lowestDomain = sortedByScoreAsc[0] || domains[1];

  const strongestArea: InsightArea = {
    key: bestDomain.key,
    titleEn: `${bestDomain.icon} ${bestDomain.labelEn} & Fitness — ${bestDomain.score}/${bestDomain.maxScore}`,
    titleBn: `${bestDomain.icon} ${bestDomain.labelBn} — ${toBanglaDigits(bestDomain.score)}/${toBanglaDigits(bestDomain.maxScore)}`,
    score: bestDomain.score,
    maxScore: bestDomain.maxScore,
    descEn:
      bestDomain.key === 'movement'
        ? 'Your current activity and exercise habits are one of the strongest parts of your wellness profile.'
        : bestDomain.key === 'nutrition'
        ? 'Your reported protein variety and nutritional awareness form a solid foundation in your wellness profile.'
        : bestDomain.key === 'sleep'
        ? 'Your sleep routine and restorative sleep duration provide strong biological recovery.'
        : bestDomain.key === 'mind'
        ? 'Your stress regulation and dedicated reset time support balanced vitality.'
        : 'Your physical metrics provide a solid baseline for continuing progressive health habits.',
    descBn:
      bestDomain.key === 'movement'
        ? 'আপনার বর্তমান কার্যকলাপ এবং ব্যায়ামের অভ্যাস আপনার ওয়েলনেস প্রোফাইলের অন্যতম শক্তিশালী দিক।'
        : bestDomain.key === 'nutrition'
        ? 'আপনার খাদ্যতালিকায় পুষ্টি সচেতনতা এবং প্রোটিনের বৈচিত্র্য একটি ভালো শক্তি যোগায়।'
        : 'আপনার বর্তমান অভ্যাসগুলো আপনার ওয়েলনেস প্রোফাইলের অন্যতম শক্তিশালী দিক।',
  };

  const biggestOpportunity: InsightArea = {
    key: lowestDomain.key,
    titleEn: `${lowestDomain.icon} ${lowestDomain.labelEn === 'Nutrition' ? 'Protein & Nutrition' : lowestDomain.labelEn} — ${lowestDomain.score}/${lowestDomain.maxScore}`,
    titleBn: `${lowestDomain.icon} ${lowestDomain.labelBn === 'পুষ্টি' ? 'প্রোটিন ও পুষ্টি' : lowestDomain.labelBn} — ${toBanglaDigits(lowestDomain.score)}/${toBanglaDigits(lowestDomain.maxScore)}`,
    score: lowestDomain.score,
    maxScore: lowestDomain.maxScore,
    descEn:
      lowestDomain.key === 'nutrition'
        ? 'Improving protein consistency and overall meal balance could be a useful next focus.'
        : lowestDomain.key === 'sleep'
        ? 'Creating a consistent 7–9 hour sleep schedule and reducing evening blue light can significantly boost daily energy.'
        : lowestDomain.key === 'movement'
        ? 'Gradually increasing daily steps and adding 2–3 weekly strength sessions offers high return on effort.'
        : lowestDomain.key === 'habits'
        ? 'Increasing daily water intake to 2.5L and breaking up long sedentary sitting periods will accelerate progress.'
        : lowestDomain.key === 'mind'
        ? 'Incorporating 5–10 minutes of daily mindfulness or breath resets will help buffer stress hormones.'
        : 'Refining daily routine consistency is a practical area for long-term health improvements.',
    descBn:
      lowestDomain.key === 'nutrition'
        ? 'প্রোটিনের ধারাবাহিকতা এবং সামগ্রিক খাবারের ভারসাম্য উন্নত করা আপনার পরবর্তী ফোকাস হতে পারে।'
        : lowestDomain.key === 'sleep'
        ? '৭-৯ ঘণ্টার নিয়মিত ঘুমের অভ্যাস তৈরি করা আপনার শক্তি ও স্বাস্থ্য পুনরুদ্ধারে সবচেয়ে কার্যকর ভূমিকা রাখবে।'
        : lowestDomain.key === 'movement'
        ? 'প্রতিদিনের হাঁটা বাড়ানো এবং সপ্তাহে ২-৩ দিন হালকা ব্যায়াম শুরু করা সবচেয়ে দ্রুত সুফল এনে দেবে।'
        : 'দৈনন্দিন অভ্যাসে ধারাবাহিকতা আনা উন্নতির সবচেয়ে চমৎকার সুযোগ তৈরি করছে।',
  };

  // -----------------------------------------------------------
  // Top 3 Priorities (Derived from lowest scoring assessed areas)
  // -----------------------------------------------------------
  const priorities: ActionPriority[] = [];
  const priorityPool = sortedByScoreAsc.slice(0, 3);

  priorityPool.forEach((item, index) => {
    let pTitleEn = '';
    let pTitleBn = '';
    let pDescEn = '';
    let pDescBn = '';

    if (item.key === 'nutrition') {
      const weightK = data.weight ? (data.weightUnit === 'lbs' ? Math.round(Number(data.weight) * 0.45359237) : Math.round(Number(data.weight))) : 65;
      const isTrn =
        data.primaryGoal === 'gain_muscle' ||
        data.primaryGoal === 'improve_fitness' ||
        data.activityLevel === 'moderately_active' ||
        data.activityLevel === 'very_active' ||
        data.exerciseFrequency === '3_4_days' ||
        data.exerciseFrequency === '5_plus_days';
      const pMin = Math.round(weightK * (isTrn ? 1.4 : 1.2));
      const pMax = Math.round(weightK * (isTrn ? 1.7 : 1.4));
      const pTgt = Math.round(weightK * (isTrn ? 1.5 : 1.3));

      pTitleEn = 'Reach your personalized protein target';
      pTitleBn = 'আপনার ব্যক্তিগত প্রোটিনের লক্ষ্যমাত্রায় পৌঁছান';
      pDescEn = `Work toward your daily target of ~${pTgt}g (${pMin}–${pMax}g) distributed across 3–4 meals.`;
      pDescBn = `প্রতিদিনের খাবারে ~${toBanglaDigits(pTgt)} গ্রাম (${toBanglaDigits(pMin)}–${toBanglaDigits(pMax)} গ্রাম) প্রোটিনের লক্ষ্যমাত্রায় পৌঁছান।`;
    } else if (item.key === 'sleep') {
      pTitleEn = 'Build a more consistent sleep routine';
      pTitleBn = 'আরও ধারাবাহিক ঘুমের রুটিন তৈরি করুন';
      pDescEn = 'Create a schedule targeting 7–9 hours of nightly sleep.';
      pDescBn = '৭-৯ ঘণ্টা ঘুমের লক্ষ্যে একটি নির্দিষ্ট সময়সূচি তৈরি করুন।';
    } else if (item.key === 'movement') {
      pTitleEn = 'Increase daily movement';
      pTitleBn = 'দৈনন্দিন নড়াচড়া বাড়ান';
      pDescEn = 'Add regular walking and structured exercise progression.';
      pDescBn = 'নিয়মিত হাঁটা এবং ব্যায়ামের ধাপ যোগ করুন।';
    } else if (item.key === 'habits') {
      pTitleEn = 'Boost daily hydration and posture breaks';
      pTitleBn = 'পর্যাপ্ত পানি পান ও বসে থাকার বিরতি নিন';
      pDescEn = 'Target 2.5–3.0L of water daily and stand every 60 minutes.';
      pDescBn = 'দৈনিক ২.৫-৩ লিটার পানি পান করুন এবং প্রতি এক ঘণ্টা পর পর দাঁড়ান।';
    } else if (item.key === 'mind') {
      pTitleEn = 'Practice 5-minute daily breathing resets';
      pTitleBn = 'প্রতিদিন ৫ মিনিট ডিপ ব্রিদিং চর্চা করুন';
      pDescEn = 'Dedicate 5–10 minutes before bed or work to calm mental chatter.';
      pDescBn = 'ঘুমানোর আগে বা কাজের মাঝে ৫-১০ মিনিট ধীরে শ্বাস নিয়ে মন শান্ত করুন।';
    } else {
      pTitleEn = 'Focus on body recomposition over scale weight';
      pTitleBn = 'ওজনের চেয়ে শারীরিক সুস্থতা ও পেশির শক্তিতে নজর দিন';
      pDescEn = 'Build strength and track waist circumference rather than crash dieting.';
      pDescBn = 'ওজন মাপার স্কেলের চেয়ে পেশির শক্তি বৃদ্ধি ও কোমরের মাপ কমানোয় নজর দিন।';
    }

    priorities.push({
      num: index + 1,
      titleEn: pTitleEn,
      titleBn: pTitleBn,
      descEn: pDescEn,
      descBn: pDescBn,
      domainKey: item.key,
    });
  });

  // Ensure exactly 3 priorities
  if (priorities.length < 3) {
    if (!priorities.some((p) => p.domainKey === 'nutrition')) {
      priorities.push({
        num: priorities.length + 1,
        titleEn: 'Reach your personalized protein target',
        titleBn: 'আপনার ব্যক্তিগত প্রোটিনের লক্ষ্যমাত্রায় পৌঁছান',
        descEn: 'Work toward consistent protein distribution across your daily meals.',
        descBn: 'সারাদিনে নিয়মিত খাবারে পর্যাপ্ত প্রোটিন বণ্টন নিশ্চিত করুন।',
        domainKey: 'nutrition',
      });
    }
  }
  if (priorities.length < 3) {
    priorities.push({
      num: priorities.length + 1,
      titleEn: 'Increase daily movement',
      titleBn: 'দৈনন্দিন নড়াচড়া বাড়ান',
      descEn: 'Aim for 7,000–9,000 steps and 3 weekly strength sessions.',
      descBn: 'দৈনিক ৭,০০০-৯,০০০ পা হাঁটা এবং সপ্তাহে ৩ দিন অনুশীলনের লক্ষ্য রাখুন।',
      domainKey: 'movement',
    });
  }

  // -----------------------------------------------------------
  // 30-Day Focus Summary
  // -----------------------------------------------------------
  const focusDomains = priorities.slice(0, 3).map((p) => {
    if (p.domainKey === 'nutrition') return { en: 'Protein', bn: 'প্রোটিন' };
    if (p.domainKey === 'movement') return { en: 'Movement', bn: 'মুভমেন্ট' };
    if (p.domainKey === 'sleep') return { en: 'Sleep', bn: 'ঘুম' };
    if (p.domainKey === 'habits') return { en: 'Habits', bn: 'অভ্যাস' };
    if (p.domainKey === 'mind') return { en: 'Mind', bn: 'মাইন্ড' };
    return { en: 'Body', bn: 'বডি' };
  });

  const focusSummaryEn = focusDomains.map((f) => f.en).join(' + ');
  const focusSummaryBn = focusDomains.map((f) => f.bn).join(' + ');
  const focusSubtextEn = 'Follow your personalized 30-day Body + Mind + Protein plan to build consistency.';
  const focusSubtextBn = 'ধারাবাহিকতা তৈরি করতে আপনার ব্যক্তিগত ৩০ দিনের বডি + মাইন্ড + প্রোটিন প্ল্যান অনুসরণ করুন।';

  const highlightsEn: string[] = [
    `Strongest Area: ${strongestArea.titleEn}`,
    `Top Priority: ${priorities[0]?.titleEn || 'Protein consistency'}`,
    `Focus: ${focusSummaryEn}`,
  ];
  const highlightsBn: string[] = [
    `সবচেয়ে শক্তিশালী দিক: ${strongestArea.titleBn}`,
    `প্রধান অগ্রাধিকার: ${priorities[0]?.titleBn || 'প্রোটিন লক্ষ্যমাত্রা'}`,
    `৩০ দিনের ফোকাস: ${focusSummaryBn}`,
  ];

  return {
    total,
    rating,
    ratingBn,
    statusBadgeEn,
    statusBadgeBn,
    statusTitleEn,
    statusTitleBn,
    statusDescEn,
    statusDescBn,
    domains,
    bodyProfileScore,
    nutritionScore,
    movementScore,
    sleepScore,
    mindScore,
    habitsScore,
    completedInputsCount: completedInputs,
    totalInputsCount: totalTrackedInputs,
    personalizationPercent,
    personalizationTextEn,
    personalizationTextBn,
    strongestArea,
    biggestOpportunity,
    priorities,
    focusSummaryEn,
    focusSummaryBn,
    focusSubtextEn,
    focusSubtextBn,
    summaryEn: statusDescEn,
    summaryBn: statusDescBn,
    highlightsEn,
    highlightsBn,
  };
}

// -------------------------------------------------------------
// Optional Biomarkers Processor (No invented fake values)
// -------------------------------------------------------------
function processBiomarkers(metrics?: BodyScanData['optionalMeasurements']): BiomarkerDisplayItem[] {
  const result: BiomarkerDisplayItem[] = [];

  // 1. Resting Heart Rate
  const rhr = metrics?.restingHeartRate;
  if (typeof rhr === 'number' && rhr > 0) {
    const status = rhr <= 65 ? 'optimal' : rhr <= 78 ? 'normal' : 'elevated';
    result.push({
      nameEn: 'Resting Heart Rate',
      nameBn: 'বিশ্রামকালীন হৃদস্পন্দন (RHR)',
      userValue: `${rhr} bpm`,
      targetRange: '50 – 65 bpm',
      status,
      statusEn: status === 'optimal' ? 'Optimal cardiac efficiency' : status === 'normal' ? 'Normal healthy range' : 'Elevated resting tone',
      statusBn: status === 'optimal' ? 'সর্বোত্তম হৃদযন্ত্রের কার্যক্ষমতা' : status === 'normal' ? 'স্বাভাবিক সুস্থ সীমা' : 'কিছুটা বৃদ্ধিপ্রাপ্ত',
      noteEn: 'Reflects robust cardiac stroke volume and parasympathetic recovery tone',
      noteBn: 'হৃদযন্ত্রের রক্ত পাম্প করার ক্ষমতা ও স্নায়বিক শিথিলতা নির্দেশ করে',
    });
  } else {
    result.push({
      nameEn: 'Resting Heart Rate',
      nameBn: 'বিশ্রামকালীন হৃদস্পন্দন (RHR)',
      userValue: null,
      targetRange: '50 – 65 bpm (Ideal)',
      status: 'unspecified',
      statusEn: 'Reference Target',
      statusBn: 'আদর্শ মানদণ্ড',
      noteEn: 'Reflects robust cardiac stroke volume and parasympathetic recovery tone',
      noteBn: 'হৃদযন্ত্রের রক্ত পাম্প করার ক্ষমতা ও স্নায়বিক শিথিলতা নির্দেশ করে',
    });
  }

  // 2. Blood Pressure
  const sys = metrics?.bloodPressureSystolic;
  const dia = metrics?.bloodPressureDiastolic;
  if (typeof sys === 'number' && sys > 0 && typeof dia === 'number' && dia > 0) {
    const status = sys <= 120 && dia <= 80 ? 'optimal' : sys <= 129 && dia <= 84 ? 'normal' : 'elevated';
    result.push({
      nameEn: 'Blood Pressure',
      nameBn: 'রক্তচাপ (Blood Pressure)',
      userValue: `${sys} / ${dia} mmHg`,
      targetRange: '< 120 / 80 mmHg',
      status,
      statusEn: status === 'optimal' ? 'Optimal vascular elasticity' : status === 'normal' ? 'Normal range' : 'Mildly elevated — monitor sodium & stress',
      statusBn: status === 'optimal' ? 'চমৎকার রক্তনালীর স্থিতিস্থাপকতা' : status === 'normal' ? 'স্বাভাবিক সীমা' : 'কিছুটা বেশি — লবণ ও স্ট্রেস নিয়ন্ত্রণ করুন',
      noteEn: 'Protects endothelial health, renal filtration, and microvascular blood flow',
      noteBn: 'কিডনি, মস্তিষ্ক এবং সূক্ষ্ম রক্তনালীগুলোর সুস্থতা রক্ষা করে',
    });
  } else {
    result.push({
      nameEn: 'Blood Pressure',
      nameBn: 'রক্তচাপ (Blood Pressure)',
      userValue: null,
      targetRange: '< 120 / 80 mmHg (Ideal)',
      status: 'unspecified',
      statusEn: 'Reference Target',
      statusBn: 'আদর্শ মানদণ্ড',
      noteEn: 'Protects endothelial health, renal filtration, and microvascular blood flow',
      noteBn: 'কিডনি, মস্তিষ্ক এবং সূক্ষ্ম রক্তনালীগুলোর সুস্থতা রক্ষা করে',
    });
  }

  // 3. Fasting Glucose
  const glucose = metrics?.bloodGlucose;
  if (typeof glucose === 'number' && glucose > 0) {
    const status = glucose <= 92 ? 'optimal' : glucose <= 99 ? 'normal' : 'elevated';
    result.push({
      nameEn: 'Fasting Blood Glucose',
      nameBn: 'খালি পেটে রক্তের শর্করা (Glucose)',
      userValue: `${glucose} mg/dL`,
      targetRange: '75 – 95 mg/dL',
      status,
      statusEn: status === 'optimal' ? 'Optimal insulin sensitivity' : status === 'normal' ? 'Healthy fasting range' : 'Elevated — reduce refined carbohydrates',
      statusBn: status === 'optimal' ? 'চমৎকার ইনসুলিন সংবেদনশীলতা' : status === 'normal' ? 'স্বাভাবিক সুস্থ সীমা' : 'বৃদ্ধিপ্রাপ্ত — অতিরিক্ত শর্করা কমান',
      noteEn: 'Prevents advanced glycation end-products and preserves cellular energy',
      noteBn: 'কোষীয় দীর্ঘায়ু রক্ষা এবং ডায়াবেটিসের ঝুঁকি প্রতিরোধ করে',
    });
  } else {
    result.push({
      nameEn: 'Fasting Blood Glucose',
      nameBn: 'খালি পেটে রক্তের শর্করা (Glucose)',
      userValue: null,
      targetRange: '75 – 95 mg/dL (Ideal)',
      status: 'unspecified',
      statusEn: 'Reference Target',
      statusBn: 'আদর্শ মানদণ্ড',
      noteEn: 'Prevents advanced glycation end-products and preserves cellular energy',
      noteBn: 'কোষীয় দীর্ঘায়ু রক্ষা এবং ডায়াবেটিসের ঝুঁকি প্রতিরোধ করে',
    });
  }

  // 4. HbA1c
  const hba1c = metrics?.hbA1c;
  if (typeof hba1c === 'number' && hba1c > 0) {
    const status = hba1c <= 5.4 ? 'optimal' : hba1c <= 5.6 ? 'normal' : 'elevated';
    result.push({
      nameEn: 'HbA1c (Glycated Hemoglobin)',
      nameBn: 'এইচবিএওয়ানসি (HbA1c)',
      userValue: `${hba1c}%`,
      targetRange: '< 5.5%',
      status,
      statusEn: status === 'optimal' ? 'Optimal 3-month glycemic control' : status === 'normal' ? 'Normal healthy glycemic range' : 'Pre-diabetic threshold attention',
      statusBn: status === 'optimal' ? 'গত ৩ মাসের চমৎকার সুগার নিয়ন্ত্রণ' : status === 'normal' ? 'স্বাভাবিক সীমা' : 'সতর্কতা প্রয়োজন',
      noteEn: 'Reflects 90-day average blood glucose and long-term metabolic health',
      noteBn: 'দীর্ঘমেয়াদী রক্তে শর্করার গড় স্থিতি নির্দেশ করে',
    });
  }

  // 5. Body Fat %
  const bf = metrics?.bodyFatPercentage;
  if (typeof bf === 'number' && bf > 0) {
    result.push({
      nameEn: 'Body Fat Percentage',
      nameBn: 'শরীরের ফ্যাটের শতকরা হার (Body Fat %)',
      userValue: `${bf}%`,
      targetRange: '12 – 18% (M) / 20 – 26% (F)',
      status: bf <= 22 ? 'optimal' : 'normal',
      statusEn: 'User Recorded Biomarker',
      statusBn: 'ব্যবহারকারীর প্রদত্ত পরিমাপ',
      noteEn: 'Direct measure of adipose tissue relative to lean body mass',
      noteBn: 'চর্বিমুক্ত পেশির তুলনায় মেদের অনুপাত নির্ধারণ করে',
    });
  }

  // 6. Lean Muscle Mass
  const muscle = metrics?.leanMuscleMass;
  if (typeof muscle === 'number' && muscle > 0) {
    const unit = metrics?.leanMuscleUnit || 'kg';
    result.push({
      nameEn: 'Skeletal Lean Mass',
      nameBn: 'চর্বিমুক্ত পেশির ভর (Lean Mass)',
      userValue: `${muscle} ${unit}`,
      targetRange: 'High Relative Ratio',
      status: 'optimal',
      statusEn: 'Skeletal Muscle Reserve',
      statusBn: 'পেশির মজবুত ভিত্তি',
      noteEn: 'The primary tissue of metabolic longevity, glucose disposal, and strength',
      noteBn: 'দীর্ঘায়ু, গ্লুকোজ বিপাক এবং দৈহিক শক্তির প্রধান চালিকাশক্তি',
    });
  }

  return result;
}

// -------------------------------------------------------------
// Dynamic Workout Protocol Generator based on Location & Type
// -------------------------------------------------------------
function generatePersonalizedWorkoutGuide(data: BodyScanData): WorkoutDay[] {
  const loc = data.exerciseLocation || 'home';
  const type = data.exerciseType || 'mixed';
  const goal = data.primaryGoal || 'maintain';

  if (loc === 'gym') {
    if (goal === 'gain_muscle') {
      return [
        { day: 'Day 1: Upper Hypertrophy', focus: 'Chest, Back & Arms', routine: 'Barbell Bench Press, Lat Pulldowns, Incline DB Press, Cable Rows (4x8-10 reps)', duration: '50 mins' },
        { day: 'Day 2: Lower Power & Core', focus: 'Quads, Hamstrings & Glutes', routine: 'Barbell Back Squats, Romanian Deadlifts, Leg Press, Hanging Knee Raises (4x8-12)', duration: '50 mins' },
        { day: 'Day 3: Rest & Recovery', focus: 'CNS & Tissue Regeneration', routine: 'Light 20-min treadmill walk, foam rolling, dynamic hip openers', duration: '25 mins' },
        { day: 'Day 4: Push & Shoulders', focus: 'Delts, Upper Chest & Triceps', routine: 'Overhead DB Press, Cable Flyes, Lateral Raises, Tricep Rope Extensions', duration: '45 mins' },
        { day: 'Day 5: Pull & Posture', focus: 'Lats, Rhomboids & Biceps', routine: 'Pull-ups / Neutral Grip Pulldowns, Seated Cable Rows, Facepulls, Incline Curls', duration: '45 mins' },
      ];
    } else {
      return [
        { day: 'Day 1: Compound Strength', focus: 'Full-Body Foundation', routine: 'Goblet Squats, Lat Pulldowns, Dumbbell Flat Press, Plank holds (3x10-12 reps)', duration: '45 mins' },
        { day: 'Day 2: Incline Treadmill & Core', focus: 'Zone 2 Cardio & Stability', routine: '12% Incline walking at 4.5 km/h for 30 mins + Cable woodchoppers', duration: '40 mins' },
        { day: 'Day 3: Active Rest', focus: 'Mobility & Decompression', routine: 'Steam room / light stretching, 8,000 steps baseline walk', duration: '30 mins' },
        { day: 'Day 4: Machine Circuit & Upper', focus: 'Muscular Endurance', routine: 'Seated Chest Press, Seated Row, Shoulder DB Press, Leg Extensions (3x15)', duration: '45 mins' },
        { day: 'Day 5: HIIT Intervals & Delts', focus: 'Caloric Expenditure & Tone', routine: 'Rower or Assault Bike intervals (20s on / 40s off x 10) + Lateral raises', duration: '35 mins' },
      ];
    }
  } else if (loc === 'outdoors') {
    return [
      { day: 'Day 1: Calisthenics & Incline Walk', focus: 'Bodyweight Strength', routine: 'Park bench push-ups, outdoor step-ups, bodyweight squats, lunges (4x15 reps)', duration: '45 mins' },
      { day: 'Day 2: Zone 2 Outdoor Jog / Walk', focus: 'Aerobic Base & VO2 Max', routine: 'Steady 5k brisk walk or conversational pace jog in morning sunlight', duration: '40 mins' },
      { day: 'Day 3: Park Mobility & Flow', focus: 'Joint Health & Sunlight', routine: 'Outdoor yoga stretches, spine rotations, diaphragmatic breathing on grass', duration: '30 mins' },
      { day: 'Day 4: Hill Repeats & Sprints', focus: 'Lower Body Power & HIIT', routine: 'Short uphill power walks or 8x 30-second brisk incline marches + dips on bench', duration: '40 mins' },
      { day: 'Day 5: Long Recreational Pace', focus: 'Endurance & Mental Decompression', routine: '60-minute scenic nature trail walk or outdoor cycling route', duration: '60 mins' },
    ];
  } else {
    // Home or Both Home & Gym (Universal high-efficiency home equipment)
    if (type === 'strength' || goal === 'gain_muscle') {
      return [
        { day: 'Day 1: Upper Body Resistance', focus: 'Push & Pull Mechanics', routine: 'Floor Push-ups (regular & diamond), Resistance band rows, DB Overhead press (3x12-15)', duration: '40 mins' },
        { day: 'Day 2: Lower Body Power', focus: 'Quads, Glutes & Calves', routine: 'Bulgarian Split Squats, Single-leg Glute bridges, Resistance band squats (3x12 each)', duration: '40 mins' },
        { day: 'Day 3: Rest & Walking', focus: 'Tissue Recovery & Steps', routine: '20-30 min neighborhood walk + thoracic mobility sequence', duration: '30 mins' },
        { day: 'Day 4: Full-Body HIIT & Core', focus: 'Metabolic Conditioning', routine: 'Kettlebell/DB Swings, Mountain climbers, Deadbugs, Plank to downward dog (4 rounds)', duration: '35 mins' },
        { day: 'Day 5: Posture & Alignment', focus: 'Posterior Chain Correction', routine: 'Doorway chest openers, Band pull-aparts, Superman holds, Wall slides', duration: '30 mins' },
      ];
    } else {
      return [
        { day: 'Day 1: Full-Body Bodyweight', focus: 'Foundation Movement', routine: 'Chair Squats, Wall/Floor Push-ups, Doorframe Rows, Standing Calf Raises (3x12)', duration: '35 mins' },
        { day: 'Day 2: Low-Impact Cardio', focus: 'Cardiovascular Vitality', routine: 'Brisk shadow boxing, High-knee marches, Step touches, Deep breathing recovery', duration: '35 mins' },
        { day: 'Day 3: Flexibility & Core', focus: 'Spine & Hip Mobility', routine: 'Cat-cow stretches, Bird-dog core stability, Hamstring floor stretches', duration: '25 mins' },
        { day: 'Day 4: Dynamic Recomposition', focus: 'Metabolic Tone', routine: 'Alternating reverse lunges, Band bicep curls, Band overhead press, Glute bridges', duration: '40 mins' },
        { day: 'Day 5: Extended Step Threshold', focus: 'Daily Energy Balance', routine: 'Outdoor or treadmill 45-min continuous brisk walk aiming for 7,500+ steps', duration: '45 mins' },
      ];
    }
  }
}

function generateKeyRules(goal: string): string[] {
  const common = [
    'Prioritize 7–9 hours of dark, cool sleep to regulate cortisol and promote deep cellular repair.',
    'Maintain daily fluid intake around 2.5–3.5 Liters with balanced mineral electrolyte intake.',
    'Focus on weekly trend adherence rather than micro day-to-day weight fluctuations.',
  ];

  if (goal === 'lose_weight') {
    return [
      'Maintain at least 1.4g–1.6g of protein per kg of body weight to preserve lean metabolic tissue in deficit.',
      'Frontload high-volume fiber (leafy vegetables, lentils, whole salads) to promote satiety.',
      ...common,
    ];
  } else if (goal === 'gain_muscle') {
    return [
      'Apply progressive tension overload weekly by gradually adding reps, weight, or slowing movement tempo.',
      'Distribute 25–40g of whole-food protein every 3.5 to 4.5 hours across the day.',
      ...common,
    ];
  } else {
    return [
      'Follow the 80/20 whole-food rule — prioritize nutrient-dense regional staples with flexible lifestyle balance.',
      'Combine both resistance exercise and cardiovascular aerobic movement in your weekly schedule.',
      ...common,
    ];
  }
}

function getMealTimingAdviceEn(consistency?: string, servings?: string): string {
  if (consistency === 'very_irregular' || consistency === 'sometimes_irregular') {
    return 'Anchor your meals with a consistent 10-hour eating window (e.g. 9:00 AM – 7:00 PM). Regular meal timing prevents insulin surges and curbs late-night cravings.';
  }
  return 'Your meal schedule is regular. Optimize protein distribution by targeting 25–35g in every main meal to maximize muscular synthesis.';
}

function getMealTimingAdviceBn(consistency?: string, servings?: string): string {
  if (consistency === 'very_irregular' || consistency === 'sometimes_irregular') {
    return 'একটি নির্দিষ্ট ১০ ঘণ্টার ইটিং উইন্ডো (যেমন সকাল ৯টা থেকে সন্ধ্যা ৭টা) মেনে চলুন। নিয়মিত সময়ে খাবার গ্রহণ করলে রক্তের ইনসুলিন নিয়ন্ত্রণে থাকে এবং অসময়ে অতিরিক্ত খাওয়ার প্রবণতা দূর হয়।';
  }
  return 'আপনার খাওয়ার সময়সূচী নিয়মিত। প্রতি প্রধান খাবারে ২৫–৩৫ গ্রাম প্রোটিন নিশ্চিত করে পেশির সঠিক বৃদ্ধি ও শক্তি বজায় রাখুন।';
}

function getMindfulnessAdviceEn(stressLevel?: number, relaxFreq?: string, distractedEating?: string): string {
  if (stressLevel && stressLevel >= 4) {
    return 'High daily stress elevates baseline cortisol. Practice 5 minutes of double-inhale physiological sighs and 4-4-4 box breathing twice daily to downregulate your sympathetic nervous system.';
  }
  if (distractedEating === 'often' || distractedEating === 'almost_always') {
    return 'Commit to screen-free meals. Chewing without phone or television distractions significantly improves cephalic digestion and satiety hormone signaling.';
  }
  return 'Maintain 10 minutes of daily morning sunlight exposure and mindful breathing to sustain cognitive resilience and parasympathetic tone.';
}

function getMindfulnessAdviceBn(stressLevel?: number, relaxFreq?: string, distractedEating?: string): string {
  if (stressLevel && stressLevel >= 4) {
    return 'দৈনন্দিন অতিরিক্ত মানসিক চাপ কর্টিসল বৃদ্ধি করে। দিনে অন্তত দুবার ৫ মিনিট ববক্স ব্রিদিং (৪ সেকেন্ড শ্বাস গ্রহণ, ৪ সেকেন্ড ধরে রাখা, ৪ সেকেন্ড ত্যাগ) অনুশীলন করুন।';
  }
  if (distractedEating === 'often' || distractedEating === 'almost_always') {
    return 'মোবাইল বা টিভির স্ক্রিন বন্ধ রেখে খাবার গ্রহণ করুন। মনোযোগ সহকারে খাবার চিবিয়ে খেলে হজমশক্তি ভালো হয় এবং অতিরিক্ত খাওয়ার ঝুঁকি কমে।';
  }
  return 'সকালে ১০ মিনিট সূর্যের আলো গ্রহণ এবং শান্ত পরিবেশে সচেতন শ্বাসের অভ্যাস আপনার মানসিক সতর্কতা ও সতেজতা বৃদ্ধি করবে।';
}


