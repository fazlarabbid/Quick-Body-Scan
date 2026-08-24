export type CalculationSex = 'male' | 'female' | 'prefer_not_to_calculate';

export type GenderIdentity = 'male' | 'female' | 'non_binary' | 'prefer_not_to_say';

export type DailyActivity = 'mostly_sitting' | 'lightly_active' | 'moderately_active' | 'very_active';

export type PrimaryGoal =
  | 'lose_weight'
  | 'maintain'
  | 'gain_muscle'
  | 'improve_fitness'
  | 'improve_energy_wellness';

export type WeightUnit = 'lbs' | 'kg';
export type WaistUnit = 'inches' | 'cm';

export type ExerciseFrequency = 'never' | '1_2_days' | '3_4_days' | '5_plus_days';
export type ExerciseType = 'cardio' | 'strength' | 'sports' | 'mixed' | 'none';
export type ExerciseLocation = 'home' | 'gym' | 'outdoors' | 'both_home_gym';

export type ProteinServings = '0_1' | '2' | '3' | '4_plus';
export type ProteinFoodType =
  | 'eggs'
  | 'fish'
  | 'chicken'
  | 'beef'
  | 'dairy'
  | 'dal'
  | 'soy'
  | 'other';
export type MealConsistency =
  | 'very_irregular'
  | 'sometimes_irregular'
  | 'mostly_regular'
  | 'very_regular';

export type SleepHours = 'under_5' | '5_6' | '6_7' | '7_9' | '9_plus';
export type SleepConsistency =
  | 'very_inconsistent'
  | 'sometimes_consistent'
  | 'mostly_consistent'
  | 'very_consistent';
export type WakeFeeling = 'very_tired' | 'somewhat_tired' | 'okay' | 'refreshed';

export type RelaxFrequency = 'rarely' | '1_2_days' | '3_5_days' | 'almost_every_day';
export type DistractedEating = 'rarely' | 'sometimes' | 'often' | 'almost_always';

export type WaterIntake = 'under_1L' | '1_1_5L' | '1_5_2L' | '2_3L' | '3L_plus';
export type SittingTime = 'under_3h' | '3_5h' | '5_8h' | '8h_plus';

export interface PhotoAnalysisResult {
  hasAnalysis: boolean;
  photosAnalyzedCount: number;
  postureAssessmentEn?: string;
  postureAssessmentBn?: string;
  bodyCompositionImpressionEn?: string;
  bodyCompositionImpressionBn?: string;
  movementObservationsEn?: string[];
  movementObservationsBn?: string[];
  inconsistentWarningEn?: string | null;
  inconsistentWarningBn?: string | null;
  wellnessSummaryEn?: string;
  wellnessSummaryBn?: string;
  analyzedAt?: string;
}

export interface OptionalMeasurements {
  waistCircumference: number | '';
  waistUnit: WaistUnit;
  restingHeartRate: number | '';
  bloodPressureSystolic: number | '';
  bloodPressureDiastolic: number | '';
  bloodGlucose: number | '';
  hbA1c: number | '';
  bodyFatPercentage: number | '';
  leanMuscleMass: number | '';
  leanMuscleUnit: 'kg' | 'lbs';
}

export interface BodyScanData {
  // Step 1: Your Body
  photoUrl: string | null;
  photoUrls?: string[];
  photoAnalysis?: PhotoAnalysisResult | null;
  consentAccepted: boolean;
  age: number | '';
  heightFeet: number | '';
  heightInches: number | '';
  weight: number | '';
  weightUnit: WeightUnit;
  calculationSex: CalculationSex;
  genderIdentity?: GenderIdentity;

  // Step 2: Your Lifestyle
  activityLevel: DailyActivity;
  primaryGoal: PrimaryGoal;

  // Step 3: Your Movement
  exerciseFrequency: ExerciseFrequency;
  exerciseType: ExerciseType;
  exerciseLocation: ExerciseLocation;

  // Step 4: Your Nutrition
  proteinServings: ProteinServings;
  proteinFoods: ProteinFoodType[];
  mealConsistency: MealConsistency;

  // Step 5: Your Recovery & Mind
  sleepHours: SleepHours;
  sleepConsistency: SleepConsistency;
  wakeFeeling: WakeFeeling;
  stressLevel: number; // 1 to 5
  relaxFrequency: RelaxFrequency;
  distractedEating?: DistractedEating;

  // Step 6: Daily Habits & Optional Measurements
  waterIntake: WaterIntake;
  sittingTime: SittingTime;
  habitConsistency: number; // 1 to 5
  optionalMeasurements: OptionalMeasurements;
}

export interface DomainScoreItem {
  key: 'body' | 'nutrition' | 'movement' | 'sleep' | 'mind' | 'habits';
  score: number;
  maxScore: number;
  percentage: number;
  assessed: boolean;
  labelEn: string;
  labelBn: string;
  icon: string;
  shortDescEn: string;
  shortDescBn: string;
  whyEn: string;
  whyBn: string;
  barColor: 'accent' | 'warning' | 'normal';
}

export interface InsightArea {
  key: string;
  titleEn: string;
  titleBn: string;
  score: number;
  maxScore: number;
  descEn: string;
  descBn: string;
}

export interface ActionPriority {
  num: number;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  domainKey: string;
}

export interface WellnessScoreBreakdown {
  total: number; // 0 - 100
  rating: 'Optimal' | 'Strong Baseline' | 'Building Foundation' | 'Developing';
  ratingBn: string;
  statusBadgeEn: string;
  statusBadgeBn: string;
  statusTitleEn: string;
  statusTitleBn: string;
  statusDescEn: string;
  statusDescBn: string;

  domains: DomainScoreItem[];

  bodyProfileScore: number; // /20
  nutritionScore: number; // /20
  movementScore: number; // /20
  sleepScore: number; // /15
  mindScore: number; // /15
  habitsScore: number; // /10

  completedInputsCount: number;
  totalInputsCount: number;
  personalizationPercent: number;
  personalizationTextEn: string;
  personalizationTextBn: string;

  strongestArea: InsightArea;
  biggestOpportunity: InsightArea;
  priorities: ActionPriority[];

  focusSummaryEn: string;
  focusSummaryBn: string;
  focusSubtextEn: string;
  focusSubtextBn: string;

  summaryEn: string;
  summaryBn: string;
  highlightsEn: string[];
  highlightsBn: string[];
}

export interface MealItem {
  meal: string;
  time: string;
  item: string;
  portion: string;
  calories: number;
  macros: {
    protein: string;
    carbs: string;
    fats: string;
  };
}

export interface WorkoutDay {
  day: string;
  focus: string;
  routine: string;
  duration: string;
}

export interface BiomarkerDisplayItem {
  nameEn: string;
  nameBn: string;
  userValue: string | null;
  targetRange: string;
  status: 'optimal' | 'normal' | 'elevated' | 'unspecified';
  statusEn: string;
  statusBn: string;
  noteEn: string;
  noteBn: string;
}

export interface BodyScanResults {
  bmi: number;
  bmiFormatted: number;
  bmiWhole: number;
  bmiCategory: 'Underweight' | 'Normal' | 'Overweight' | 'Obese';
  bmiCategoryBadge: string;
  bmiSubtext: string;
  bmr: number;
  tdee: number;
  targetCalories: number;
  targetWeightRange: {
    minLbs: number;
    maxLbs: number;
    minKg: number;
    maxKg: number;
  };
  age: number;
  heightCm: number;
  heightFeet: number;
  heightInches: number;
  weightKg: number;
  weightLbs: number;
  calculationSex: CalculationSex;
  genderIdentity?: GenderIdentity;
  activityLevel: DailyActivity;
  primaryGoal: PrimaryGoal;
  activityLabel: string;
  activitySubtext: string;
  activityDescEn: string;
  activityDescBn: string;
  goalLabel: string;
  goalSubtext: string;
  goalFramingEn: string;
  goalFramingBn: string;
  proteinTarget: number;
  proteinRangeMin: number;
  proteinRangeMax: number;
  proteinTrainingMin: number;
  proteinTrainingMax: number;
  breakfastProtein: string;
  lunchProtein: string;
  snackProtein: string;
  dinnerProtein: string;
  totalProtein: string;
  strategyParagraphEn: string;
  strategyParagraphBn: string;
  userHeaderMetaEn: string;
  userHeaderMetaBn: string;
  workoutGuide: WorkoutDay[];
  keyRules: string[];
  scanDate: string;
  wellnessScore: WellnessScoreBreakdown;
  biomarkers: BiomarkerDisplayItem[];
  emphasizedFoods: ProteinFoodType[];
  mealTimingAdviceEn: string;
  mealTimingAdviceBn: string;
  mindfulnessAdviceEn: string;
  mindfulnessAdviceBn: string;
  waterTarget: string;
  waterTargetBn: string;
  hasOptionalHealthMetrics: boolean;
  photoAnalysis?: PhotoAnalysisResult | null;
  photoUrls?: string[];
}

export type ApiProvider = 'gemini' | 'openai' | 'custom';

export interface ApiConfig {
  id: string;
  name: string;
  provider: ApiProvider;
  masked_key: string;
  endpoint_url?: string;
  enabled: boolean;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
}

export type AuditAction =
  | 'CREATE_CONFIG'
  | 'UPDATE_CONFIG'
  | 'ROTATE_KEY'
  | 'DELETE_CONFIG'
  | 'TOGGLE_CONFIG'
  | 'TEST_CONNECTION'
  | 'LOGIN_SUCCESS'
  | 'LOGIN_FAILED'
  | 'LOGOUT'
  | 'UNAUTHORIZED_ACCESS_ATTEMPT';


export interface AuditLog {
  id: string;
  admin_id: string;
  admin_name: string;
  action: AuditAction;
  target_id?: string;
  target_name?: string;
  details: string;
  ip_address?: string;
  timestamp: string;
}

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  role: 'admin';
}

