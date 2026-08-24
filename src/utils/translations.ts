export type Language = 'en' | 'bn';

export const translations = {
  en: {
    // Header
    brandName: 'Quick Body Scan',
    brandSubtitle: 'PERSONAL BODY SUMMARY & WELLNESS SCORE',
    privacyBadge: '100% Private',
    newScan: 'New Scan',

    // Hero Section Copy Deck
    heroHeadline: 'Know Your Numbers. Not Your Judgment.',
    heroSubheadline: 'A private, 60-second wellness snapshot — your BMI and daily energy needs, calculated instantly on your own phone. No sign-up, no storage, no scoring your worth.',
    
    // Trust Row
    trustPrivateTitle: '100% Private',
    trustPrivateDesc: 'Nothing you upload leaves your device unless you choose to share it.',
    trustEvidenceTitle: 'Evidence-Based',
    trustEvidenceDesc: 'Built on standard clinical formulas used in wellness research (BMI, Mifflin-St Jeor energy estimation).',
    trustJudgmentTitle: 'Judgment-Free',
    trustJudgmentDesc: 'This is information, not a verdict. You decide what it means for you.',

    // Why This Matters Section
    whyMattersTitle: "Understanding Your Body Shouldn't Feel Like a Test",
    whyMattersBody: "Most people avoid tracking their health because it feels clinical, exposing, or judgmental. Quick Body Scan was built to remove that friction — a few basic numbers, calculated privately, explained in plain language. No comparisons to anyone else. No pressure to hit a number. Just a clear, honest snapshot you can use however's useful to you — or ignore entirely.",

    // Form Header
    formTitle: 'Comprehensive Intake & Wellness Scan',
    formSubtitle: 'Step-by-step assessment of your biometrics, nutrition, movement, recovery, and daily habits.',
    stepOf: 'Step',
    of: 'of',
    nextStep: 'Continue →',
    previousStep: '← Back',
    finishScan: 'GENERATE MY SNAPSHOT →',
    altCtaText: 'SEE MY NUMBERS →',

    // Section Micro-copy (form steps)
    genderMicrocopy: "Used only to calculate your estimate accurately — pick whichever fits, or skip with 'Prefer not to say.'",
    bodyMetricsMicrocopy: 'Just the basics. Switch units anytime.',
    activityMicrocopy: 'Be honest, not aspirational — this shapes your estimate, not a judgment of your habits.',
    goalMicrocopy: 'This just adjusts the target number. Any goal here is a valid one.',

    // Steps Titles
    step1Title: 'Your Body',
    step1Desc: 'Body measurements, photo, and metabolic baseline.',
    step2Title: 'Lifestyle & Movement',
    step2Desc: 'Activity level, wellness goal, and exercise habits.',
    step3Title: 'Your Nutrition',
    step3Desc: 'Protein intake, food sources, and meal consistency.',
    step4Title: 'Recovery & Health',
    step4Desc: 'Sleep, stress, hydration, daily habits, and health markers.',

    // Step 1: Body
    photoCardTitle: '01. FULL-BODY PHOTOS (OPTIONAL, 1–4 PHOTOS)',
    inMemoryOnly: 'AI ANALYSIS ONLY · NO DISK STORAGE',
    clickOrDrag: 'Click or drag & drop 1–4 photos',
    fileSupport: 'Front, side, back, or angled poses (JPG, PNG, WEBP — up to 4)',
    useSampleSilhouette: 'Or use sample pose silhouette',
    addMorePhotos: '+ Add photo (up to 4)',
    maxPhotosReached: 'Maximum 4 photos added',
    photoCount: 'photo(s) added',
    privacyConsent: 'My photo(s) are sent securely to our AI provider (Google Gemini) for one-time analysis and are not stored on our servers or shared for any other purpose.',
    privacyModalTitle: 'Data Privacy & AI Joint Analysis Guarantee',
    privacyModalBody: 'Your privacy is strictly protected. Uploaded photos are compressed in browser memory, transmitted over encrypted TLS directly to Google Gemini for a one-time multi-angle joint posture and wellness evaluation, and are never saved to our database or stored on disk. Images are discarded immediately upon analysis completion.',
    detailsLink: 'Details',
    ageLabel: 'AGE',
    yearsUnit: 'Years',
    heightLabel: 'HEIGHT',
    ftInUnit: 'ft / in',
    weightLabel: 'WEIGHT',
    kgUnit: 'kg',
    lbsUnit: 'lbs',
    ft: 'FT',
    in: 'IN',
    yrs: 'YRS',
    waistLabel: 'WAIST CIRCUMFERENCE (OPTIONAL)',
    waistHint: 'Measured at navel level with relaxed abdomen',
    inchesUnit: 'in',
    cmUnit: 'cm',

    // Sex / Gender
    calculationSexTitle: 'SEX FOR BODY CALCULATIONS',
    calculationSexDesc: "Used only to calculate your estimate accurately — pick whichever fits, or skip with 'Prefer not to say.'",
    sexMale: 'Male',
    sexFemale: 'Female',
    sexNeutral: 'Prefer not to say (Neutral)',
    genderIdentityTitle: 'GENDER IDENTITY (OPTIONAL)',
    genderMale: 'Male',
    genderFemale: 'Female',
    genderNonBinary: 'Non-Binary',
    genderPreferNot: 'Prefer not to say',

    // Step 2: Lifestyle
    activityTitle: 'DAILY ACTIVITY LEVEL',
    mostlySittingTitle: 'Mostly Sitting',
    mostlySittingSub: 'Desk work, sedentary daily routine',
    lightlyActiveTitle: 'Lightly Active',
    lightlyActiveSub: 'Light walking, standing parts of the day',
    moderatelyActiveTitle: 'Moderately Active',
    moderatelyActiveSub: 'Active job or moderate regular movement',
    veryActiveTitle: 'Very Active',
    veryActiveSub: 'Heavy physical labor or daily intense demand',

    goalTitle: 'PRIMARY WELLNESS GOAL',
    goalLoseWeight: 'Lose Weight & Fat',
    goalMaintain: 'Maintain Weight & Recompose',
    goalGainMuscle: 'Build Muscle & Strength',
    goalImproveFitness: 'Boost Cardiovascular Fitness & Tone',
    goalImproveEnergy: 'Improve Energy & Daily Longevity',

    // Step 3: Movement
    exerciseFreqTitle: 'HOW OFTEN DO YOU EXERCISE?',
    freqNever: 'Never / Rare',
    freq1_2: '1–2 days / week',
    freq3_4: '3–4 days / week',
    freq5Plus: '5+ days / week',

    exerciseTypeTitle: 'WHAT TYPE OF EXERCISE DO YOU DO?',
    typeCardio: 'Walking / Cardio / Jogging',
    typeStrength: 'Strength & Resistance Training',
    typeSports: 'Sports & Athletic Recreation',
    typeMixed: 'Mixed (Cardio + Strength)',
    typeNone: 'None currently',

    exerciseLocTitle: 'WHERE DO YOU PREFER TO EXERCISE?',
    locHome: 'At Home',
    locGym: 'At the Gym',
    locOutdoors: 'Outdoors (Parks, Tracks)',
    locBoth: 'Both Home & Gym',

    // Step 4: Nutrition
    proteinServingsTitle: 'PROTEIN-RICH SERVINGS PER DAY',
    proteinServingsDesc: '1 serving ≈ 1 palm-sized meat/fish, 2-3 eggs, 1 cup lentils/curd, or 1 scoop protein',
    servings0_1: '0–1 serving (~low)',
    servings2: '2 servings (~moderate)',
    servings3: '3 servings (~solid)',
    servings4Plus: '4+ servings (~optimal)',

    proteinFoodsTitle: 'PROTEIN FOODS YOU NORMALLY EAT (SELECT ALL THAT APPLY)',
    foodEggs: 'Eggs',
    foodFish: 'Fish (Rui, Katla, Tilapia, Salmon)',
    foodChicken: 'Chicken Breast / Poultry',
    foodBeef: 'Beef / Lean Red Meat',
    foodDairy: 'Milk / Tok Doi / Curd / Paneer',
    foodDal: 'Dal / Lentils / Chickpeas / Chana',
    foodSoy: 'Soybeans / Tofu / Edamame',
    foodOther: 'Other plant / whole proteins',

    mealConsistencyTitle: 'HOW CONSISTENT ARE YOUR MEAL TIMES?',
    mealVeryIrreg: 'Very Irregular (Frequent skipped meals & late nights)',
    mealSomeIrreg: 'Sometimes Irregular',
    mealMostlyReg: 'Mostly Regular (Consistent time windows)',
    mealVeryReg: 'Very Regular (Structured daily meal cadence)',

    // Step 5: Sleep & Mind
    sleepHoursTitle: 'USUAL SLEEP HOURS PER NIGHT',
    sleepUnder5: 'Less than 5 hours',
    sleep5_6: '5–6 hours',
    sleep6_7: '6–7 hours',
    sleep7_9: '7–9 hours (Recommended)',
    sleep9Plus: '9+ hours',

    sleepConsistencyTitle: 'SLEEP SCHEDULE CONSISTENCY',
    sleepInconsistent: 'Very Inconsistent (Variable bedtime & wake)',
    sleepSomeConsist: 'Sometimes Consistent',
    sleepMostlyConsist: 'Mostly Consistent',
    sleepVeryConsist: 'Very Consistent (Fixed sleep schedule)',

    wakeFeelingTitle: 'HOW DO YOU FEEL AFTER WAKING?',
    wakeVeryTired: 'Very Tired & Groggy',
    wakeSomeTired: 'Somewhat Tired',
    wakeOkay: 'Okay / Normal',
    wakeRefreshed: 'Refreshed & Energized',

    stressLevelTitle: 'CURRENT PERCEIVED STRESS LEVEL (1 to 5)',
    stressLow: '1 (Very Low / Relaxed)',
    stressModerate: '3 (Moderate Daily Stress)',
    stressHigh: '5 (Very High / Chronic Stress)',

    relaxFreqTitle: 'HOW OFTEN DO YOU DEDICATE TIME TO RELAX / RESET?',
    relaxRarely: 'Rarely',
    relax1_2: '1–2 days / week',
    relax3_5: '3–5 days / week',
    relaxDaily: 'Almost Every Day',

    distractedEatingTitle: 'HOW OFTEN DO YOU EAT DISTRACTED BY PHONE OR TV? (OPTIONAL)',
    distractedRarely: 'Rarely (Mindful eating)',
    distractedSometimes: 'Sometimes',
    distractedOften: 'Often',
    distractedAlways: 'Almost always',

    // Step 6: Habits & Optional Health
    waterIntakeTitle: 'AVERAGE DAILY WATER INTAKE',
    waterUnder1: '< 1.0 Liter',
    water1_15: '1.0 – 1.5 Liters',
    water15_2: '1.5 – 2.0 Liters',
    water2_3: '2.0 – 3.0 Liters',
    water3Plus: '3.0+ Liters (Optimal)',

    sittingTimeTitle: 'DAILY TIME SPENT SITTING',
    sittingUnder3: '< 3 hours',
    sitting3_5: '3 – 5 hours',
    sitting5_8: '5 – 8 hours',
    sitting8Plus: '8+ hours (High sedentary)',

    habitConsistencyTitle: 'SELF-RATED HABIT DISCIPLINE & CONSISTENCY (1 to 5)',
    habitLow: '1 (Struggling with consistency)',
    habitHigh: '5 (Highly disciplined)',

    // Optional Measurements
    optionalHealthTitle: 'OPTIONAL HEALTH MEASUREMENTS',
    optionalHealthNotice: "Don't have these clinical measurements? No problem — you can continue without them. Only provided values will appear in your report.",
    rhrLabel: 'Resting Heart Rate',
    rhrUnit: 'bpm',
    bpLabel: 'Blood Pressure',
    bpSystolic: 'Systolic',
    bpDiastolic: 'Diastolic',
    bpUnit: 'mmHg',
    glucoseLabel: 'Fasting Blood Glucose',
    glucoseUnit: 'mg/dL',
    hba1cLabel: 'HbA1c',
    hba1cUnit: '%',
    bodyFatLabel: 'Body Fat',
    bodyFatUnit: '%',
    muscleLabel: 'Lean Muscle Mass',

    // Results Screen
    resultsHeadline: "Here's Your Snapshot",
    resultsSubheadline: "A few numbers, explained simply — yours to use however's helpful.",
    wellnessScoreTitle: 'YOUR PERSONALIZED WELLNESS SCORE',
    wellnessScoreOutOf: '/ 100',
    wellnessScoreSub: 'Your score is built from the body, nutrition, movement, sleep, lifestyle, and daily-habit information you provide.',
    wellnessScoreDisclaimer: 'This is a wellness education tool, not a medical diagnosis.',
    wellnessScoreWhyHeader: 'Why did I receive this score?',
    wellnessScorePrioritiesHeader: 'Top 3 Action Priorities',
    wellnessScoreStrongestHeader: 'Strongest Area',
    wellnessScoreOpportunityHeader: 'Biggest Opportunity',
    wellnessScoreFocusHeader: '30-Day Focus',
    notAssessed: 'Not Assessed',
    scoreBodyCat: 'Body Profile',
    scoreNutritionCat: 'Nutrition & Protein',
    scoreMovementCat: 'Movement & Fitness',
    scoreSleepCat: 'Sleep & Recovery',
    scoreMindCat: 'Mind & Lifestyle',
    scoreHabitsCat: 'Daily Habits',

    uploadedPhotoHeader: 'UPLOADED BODY PHOTO',
    deletePhoto: 'Delete Photo',
    inMemoryBadge: 'In-Memory Only',

    // BMI Card
    bmiLabel: 'BMI',
    bmiNormalRange: 'Normal weight range',
    bmiUnderweight: 'Underweight range',
    bmiOverweight: 'Overweight range',
    bmiObese: 'Obese range',
    bmiSubtextNormal: 'BMI is within standard healthy reference range for your height.',
    bmiSubtextUnderweight: 'BMI is below standard healthy reference range for your height.',
    bmiSubtextOverweight: 'BMI is slightly above standard healthy reference range for your height.',
    bmiSubtextObese: 'BMI is above standard reference range for healthy weight.',

    // Activity Result Card
    activityCardHeader: 'ACTIVITY & DEMAND',
    goalCardHeader: 'PRIMARY GOAL CALIBRATION',

    // PDF Card
    pdfGuideTitle: '5-Page Personalized Wellness PDF Guide',
    pdfGuideSubtitle: 'Instant client-side download featuring customized nutrition, 30-day movement split, biomarker references, and mindfulness roadmap.',
    includePhotoCheckbox: 'Include session photo on PDF cover',
    downloadPdfEnBtn: '⬇ DOWNLOAD ENGLISH PDF (5 PAGES)',
    downloadPdfBnBtn: '⬇ DOWNLOAD BANGLA PDF (৫ পৃষ্ঠা)',

    // Disclaimer Notice
    noticeLabel: 'Notice:',
    noticeText: 'This scan provides simple wellness metrics (BMI & estimated energy needs). It is not a medical diagnostic or clinical body fat composition scanner.',
    medicalFootnote: 'If you have concerns about your weight, eating, or body image, a doctor or registered dietitian can offer guidance this tool isn’t designed to provide.',

    // Footer Action
    startNewScan: 'START A NEW SCAN',

    // Validation Errors
    errorConsent: 'Please accept the local browser privacy agreement to proceed.',
    errorAge: 'Please enter a valid age (1-120).',
    errorHeight: 'Please enter a valid height.',
    errorWeight: 'Please enter a valid weight.',
    errorCalculationSex: 'Please choose an option for metabolic calculation.',
  },

  bn: {
    // Header
    brandName: 'কুইক বডি স্ক্যান',
    brandSubtitle: 'ব্যক্তিগত শরীর বিশ্লেষণ ও ওয়েলনেস স্কোর',
    privacyBadge: '১০০% গোপনীয়',
    newScan: 'নতুন স্ক্যান',

    // Hero Section Copy Deck
    heroHeadline: 'আপনার শরীর, আপনার তথ্য — কোনো বিচার ছাড়াই স্বচ্ছতা।',
    heroSubheadline: 'সম্পূর্ণ ব্যক্তিগত ও দ্রুত ওয়েলনেস স্ন্যাপশট — আপনার বিএমআই ও দৈনিক শক্তির চাহিদা হিসাব করুন সরাসরি আপনার ডিভাইসে। কোনো সাইন-আপ নেই, তথ্য সংরক্ষণ নেই, কোনো ব্যক্তিগত বিচার নেই।',

    // Trust Row
    trustPrivateTitle: '১০০% গোপনীয়',
    trustPrivateDesc: 'আপনার ডিভাইস থেকে কোনো তথ্য বা ছবি বাইরে যায় না।',
    trustEvidenceTitle: 'প্রমাণভিত্তিক বিজ্ঞান',
    trustEvidenceDesc: 'সুপ্রতিষ্ঠিত ক্লিনিক্যাল ফর্মুলা (BMI ও Mifflin-St Jeor) দ্বারা নির্ভুল হিসাব।',
    trustJudgmentTitle: 'বিচারমুক্ত ও তথ্যভিত্তিক',
    trustJudgmentDesc: 'এটি কেবল তথ্য, কোনো চূড়ান্ত রায় নয়। এর তাৎপর্য নির্ধারণ করবেন আপনি নিজেই।',

    // Why This Matters Section
    whyMattersTitle: 'নিজের শরীরকে জানা কোনো পরীক্ষার মতো ভীতিজনক হওয়া উচিত নয়',
    whyMattersBody: 'অনেকেই স্বাস্থ্য পরিমাপ করতে অস্বস্তি বোধ করেন কারণ এটি অতিরিক্ত ক্লিনিক্যাল বা বিচারমূলক মনে হতে পারে। কুইক বডি স্ক্যান সেই অস্বস্তি দূর করার জন্যই তৈরি — কয়েকটি সাধারণ সংখ্যা, সম্পূর্ণ গোপনীয়ভাবে হিসাব করা, সহজ ও সাবলীল ভাষায় ব্যাখ্যা করা। কারও সাথে কোনো তুলনা নেই, কোনো নির্দিষ্ট সংখ্যা পাওয়ার চাপ নেই। শুধু একটি স্বচ্ছ ও সৎ স্ন্যাপশট, যা আপনি আপনার সুবিধামতো কাজে লাগাতে পারেন — অথবা পুরোপুরি এড়িয়ে যেতে পারেন।',

    // Form Header
    formTitle: 'বিস্তারিত স্বাস্থ্য মূল্যায়ন ও ওয়েলনেস স্ক্যান',
    formSubtitle: 'আপনার শারীরিক পরিমাপ, পুষ্টি, ব্যায়াম, ঘুম, মানসিক চাপ এবং জীবনধারার সুনির্দিষ্ট বিশ্লেষণ।',
    stepOf: 'ধাপ',
    of: 'এর মধ্যে',
    nextStep: 'পরবর্তী ধাপ →',
    previousStep: '← পূর্ববর্তী',
    finishScan: 'আমার স্ন্যাপশট দেখুন →',
    altCtaText: 'আমার পরিমাপ দেখুন →',

    // Section Micro-copy (form steps)
    genderMicrocopy: 'শুধুমাত্র সঠিক হিসাব গণনার জন্য ব্যবহৃত হয় — আপনার সুবিধাজনক অপশন বেছে নিন বা এড়িয়ে যান।',
    bodyMetricsMicrocopy: 'শুধু প্রাথমিক পরিমাপগুলো। যেকোনো সময় ইউনিট পরিবর্তন করতে পারবেন।',
    activityMicrocopy: 'বাস্তবধর্মী তথ্য দিন — এটি কেবল আপনার শক্তির আনুমানিক চাহিদা নির্ধারণ করে, অভ্যাসের বিচার নয়।',
    goalMicrocopy: 'এটি কেবল লক্ষ্যভিত্তিক ক্যালরি সংখ্যা সমন্বয় করে। এখানে যেকোনো লক্ষ্যই আপনার জন্য সম্পূর্ণ ইতিবাচক ও সঠিক।',

    // Steps Titles
    step1Title: 'আপনার শারীরিক পরিমাপ',
    step1Desc: 'উচ্চতা, ওজন, বয়স, ছবি এবং ফর্মুলা নির্ধারণ।',
    step2Title: 'জীবনধারা ও মুভমেন্ট',
    step2Desc: 'দৈনন্দিন কায়িক পরিশ্রম, মূল লক্ষ্য ও শরীরচর্চা।',
    step3Title: 'আপনার পুষ্টি ও আহার',
    step3Desc: 'দৈনিক প্রোটিন, খাদ্যের উৎস ও আহারের সময়সূচী।',
    step4Title: 'রিকভারি ও সুস্বাস্থ্য',
    step4Desc: 'ঘুমের মান, মানসিক প্রশান্তি, পানি পান ও স্বাস্থ্য অভ্যাস।',

    // Step 1: Body
    photoCardTitle: '০১. পূর্ণাঙ্গ বডি ছবি (ঐচ্ছিক, ১–৪টি ছবি)',
    inMemoryOnly: 'এআই বিশ্লেষণ · কোনো ডিস্ক সংরক্ষণ নেই',
    clickOrDrag: '১–৪টি ছবি নির্বাচন বা ড্র্যাগ অ্যান্ড ড্রপ করুন',
    fileSupport: 'সামনে, পাশ বা পেছনের দাঁড়িয়ে থাকা ছবি (JPG, PNG, WEBP — সর্বোচ্চ ৪টি)',
    useSampleSilhouette: 'অথবা নমুনা সিলুয়েট ব্যবহার করুন',
    addMorePhotos: '+ আরও ছবি যোগ করুন (সর্বোচ্চ ৪টি)',
    maxPhotosReached: 'সর্বোচ্চ ৪টি ছবি যুক্ত করা হয়েছে',
    photoCount: 'টি ছবি যুক্ত হয়েছে',
    privacyConsent: 'আমার ছবি(গুলো) এককালীন বিশ্লেষণের জন্য আমাদের এআই প্রদানকারী (Google Gemini)-এর কাছে নিরাপদে পাঠানো হয় এবং আমাদের সার্ভারে সংরক্ষণ বা অন্য কোনো উদ্দেশ্যে ভাগ করা হয় না।',
    privacyModalTitle: 'ডেটা গোপনীয়তা ও এআই বিশ্লেষণ নিশ্চয়তা',
    privacyModalBody: 'আপনার গোপনীয়তা সম্পূর্ণ সুরক্ষিত। আপলোড করা ছবি ব্রাউজারে কম্প্রেস করা হয়, এককালীন শারীরিক গঠন ও ভঙ্গি সামঞ্জস্য পর্যবেক্ষণের জন্য এনক্রিপ্টেড TLS-এর মাধ্যমে সরাসরি Google Gemini-তে পাঠানো হয় এবং কখনোই আমাদের ডেটাবেজ বা সার্ভার ডিস্কে সংরক্ষণ করা হয় না। সেশন শেষ হলে মেমোরি থেকে মুছে যায়।',
    detailsLink: 'বিস্তারিত',
    ageLabel: 'বয়স',
    yearsUnit: 'বছর',
    heightLabel: 'উচ্চতা',
    ftInUnit: 'ফুট / ইঞ্চি',
    weightLabel: 'ওজন',
    kgUnit: 'কেজি',
    lbsUnit: 'পাউন্ড',
    ft: 'ফুট',
    in: 'ইঞ্চি',
    yrs: 'বছর',
    waistLabel: 'কোমরের পরিমাপ (ঐচ্ছিক)',
    waistHint: 'নাভি বরাবর স্বাভাবিক পেটে মেপে দেখুন',
    inchesUnit: 'ইঞ্চি',
    cmUnit: 'সেমি',

    // Sex / Gender
    calculationSexTitle: 'হিসাবের জন্য শারীরিক লিঙ্গ (BMR/TDEE)',
    calculationSexDesc: 'শুধুমাত্র সঠিক হিসাব গণনার জন্য ব্যবহৃত হয় — আপনার সুবিধাজনক অপশন বেছে নিন বা এড়িয়ে যান।',
    sexMale: 'পুরুষ (Male)',
    sexFemale: 'নারী (Female)',
    sexNeutral: 'বলতে ইচ্ছুক নই (Neutral)',
    genderIdentityTitle: 'লিঙ্গ পরিচয় (ঐচ্ছিক)',
    genderMale: 'পুরুষ',
    genderFemale: 'নারী',
    genderNonBinary: 'নন-বাইনারি',
    genderPreferNot: 'বলতে ইচ্ছুক নই',

    // Step 2: Lifestyle
    activityTitle: 'দৈনন্দিন শারীরিক সক্রিয়তা',
    mostlySittingTitle: 'বেশিরভাগ সময় বসে থাকা',
    mostlySittingSub: 'ডেস্ক জব, দৈহিক পরিশ্রম কম (Sedentary)',
    lightlyActiveTitle: 'হালকা সক্রিয়',
    lightlyActiveSub: 'হালকা হাঁটাচলা বা দিনে কিছু সময় দাঁড়িয়ে থাকা',
    moderatelyActiveTitle: 'মাঝারি সক্রিয়',
    moderatelyActiveSub: 'সপ্তাহে ৩-৪ দিন নিয়মিত ব্যায়াম বা সচল কাজ',
    veryActiveTitle: 'অত্যন্ত সক্রিয় / এথলিট',
    veryActiveSub: 'ভারী শারীরিক পরিশ্রম বা সপ্তাহে ৫+ দিন কঠোর ব্যায়াম',

    goalTitle: 'প্রধান স্বাস্থ্য লক্ষ্য',
    goalLoseWeight: 'ওজন ও মেদ কমানো (Fat Loss)',
    goalMaintain: 'ওজন বজায় রাখা ও রিকম্পোজিশন',
    goalGainMuscle: 'পেশি গঠন ও শক্তি বৃদ্ধি (Muscle Gain)',
    goalImproveFitness: 'শারীরিক সক্ষমতা ও স্ট্যামিনা বৃদ্ধি',
    goalImproveEnergy: 'দৈনিক সতেজতা ও দীর্ঘায়ু (Vitality)',

    // Step 3: Movement
    exerciseFreqTitle: 'আপনি সপ্তাহে কত দিন ব্যায়াম করেন?',
    freqNever: 'কখনোই না / খুব কম',
    freq1_2: 'সপ্তাহে ১–২ দিন',
    freq3_4: 'সপ্তাহে ৩–৪ দিন',
    freq5Plus: 'সপ্তাহে ৫+ দিন',

    exerciseTypeTitle: 'আপনি কোন ধরনের ব্যায়াম পছন্দ করেন?',
    typeCardio: 'হাঁটা / জগিং / কার্ডিও',
    typeStrength: 'স্ট্রেংথ ও রেজিস্ট্যান্স ট্রেনিং (ডাম্বেল/ব্যান্ড)',
    typeSports: 'খেলাধুলা ও শরীরচর্চা',
    typeMixed: 'সমন্বিত (কার্ডিও + স্ট্রেংথ)',
    typeNone: 'বর্তমানে কোনোটিই নয়',

    exerciseLocTitle: 'কোথায় ব্যায়াম করতে স্বাচ্ছন্দ্য বোধ করেন?',
    locHome: 'বাসায় (Home)',
    locGym: 'জিমে (Gym)',
    locOutdoors: 'খোলা মাঠে / পার্কে (Outdoors)',
    locBoth: 'বাসায় ও জিম উভয় স্থানে',

    // Step 4: Nutrition
    proteinServingsTitle: 'প্রতিদিন প্রোটিন সমৃদ্ধ খাবার গ্রহণের পরিমাণ',
    proteinServingsDesc: '১ সার্ভিং ≈ ১ হাতের তালু পরিমাণ মাছ/মাংস, ২টি ডিম, বা ১ বাটি ডাল/টক দই',
    servings0_1: '০–১ সার্ভিং (কম)',
    servings2: '২ সার্ভিং (মাঝারি)',
    servings3: '৩ সার্ভিং (ভালো)',
    servings4Plus: '৪+ সার্ভিং (আদর্শ)',

    proteinFoodsTitle: 'যেসব প্রোটিন জাতীয় খাবার আপনি নিয়মিত খান (সবগুলো বেছে নিন)',
    foodEggs: 'ডিম (Eggs)',
    foodFish: 'মাছ (রুই, কাতলা, তেলাপিয়া, পাঙ্গাস, ইলিশ)',
    foodChicken: 'মুরগির মাংস (Chicken)',
    foodBeef: 'গরুর মাংস / মাটন (Beef/Mutton)',
    foodDairy: 'দুধ / টক দই / পনির (Dairy/Curd)',
    foodDal: 'ডাল / ছোলা / বুট / মটর (Dal/Legumes)',
    foodSoy: 'সয়াবিন / তোফু (Soy/Tofu)',
    foodOther: 'অন্যান্য উদ্ভিজ্জ বা প্রাকৃতিক প্রোটিন',

    mealConsistencyTitle: 'আপনার খাওয়ার সময়সূচী কতটা নিয়মিত?',
    mealVeryIrreg: 'অত্যন্ত অনিয়মিত (প্রায়ই বেলা করে খাওয়া বা দেরি)',
    mealSomeIrreg: 'মাঝে মাঝে অনিয়মিত',
    mealMostlyReg: 'বেশিরভাগ সময় নিয়মিত',
    mealVeryReg: 'খুবই নিয়মিত ও সুনির্দিষ্ট সময়সূচী',

    // Step 5: Sleep & Mind
    sleepHoursTitle: 'প্রতি রাতে সাধারণত কত ঘণ্টা ঘুমান?',
    sleepUnder5: '৫ ঘণ্টার কম',
    sleep5_6: '৫–৬ ঘণ্টা',
    sleep6_7: '৬–৭ ঘণ্টা',
    sleep7_9: '৭–৯ ঘণ্টা (আদর্শ ও স্বাস্থ্যকর)',
    sleep9Plus: '৯ ঘণ্টার বেশি',

    sleepConsistencyTitle: 'ঘুমের সময়সূচীর ধারাবাহিকতা',
    sleepInconsistent: 'খুব অনিয়মিত (রোজ ভিন্ন ভিন্ন সময়ে ঘুমানো)',
    sleepSomeConsist: 'মাঝে মাঝে নিয়মিত',
    sleepMostlyConsist: 'বেশিরভাগ দিন নিয়মিত',
    sleepVeryConsist: 'খুবই নিয়মিত (নির্দিষ্ট সময়ে ঘুম ও জাগরণ)',

    wakeFeelingTitle: 'সকালে ঘুম থেকে ওঠার পর কেমন অনুভব করেন?',
    wakeVeryTired: 'খুব ক্লান্ত ও ঝিমুনি ভাব',
    wakeSomeTired: 'কিছুটা ক্লান্ত',
    wakeOkay: 'মোটামুটি স্বাভাবিক',
    wakeRefreshed: 'সম্পূর্ণ সতেজ ও প্রাণবন্ত',

    stressLevelTitle: 'দৈনন্দিন মানসিক চাপের মাত্রা (১ থেকে ৫)',
    stressLow: '১ (খুব কম / শান্ত)',
    stressModerate: '৩ (মাঝারি দৈনন্দিন চাপ)',
    stressHigh: '৫ (অতিরিক্ত মানসিক চাপ)',

    relaxFreqTitle: 'মানসিক প্রশান্তির জন্য কত দিন সময় দিতে পারেন?',
    relaxRarely: 'খুব কমই',
    relax1_2: 'সপ্তাহে ১–২ দিন',
    relax3_5: 'সপ্তাহে ৩–৫ দিন',
    relaxDaily: 'প্রায় প্রতিদিনই',

    distractedEatingTitle: 'খাওয়ার সময় মোবাইল বা টিভি দেখার অভ্যাস কেমন? (ঐচ্ছিক)',
    distractedRarely: 'কখনোই না / মনোযোগ দিয়ে খাওয়া',
    distractedSometimes: 'মাঝে মাঝে',
    distractedOften: 'প্রায়ই',
    distractedAlways: 'সব সময়ই',

    // Step 6: Habits & Optional Health
    waterIntakeTitle: 'দৈনিক গড়ে কতটুকু পানি পান করেন?',
    waterUnder1: '১ লিটারের কম',
    water1_15: '১.০ – ১.৫ লিটার',
    water15_2: '১.৫ – ২.০ লিটার',
    water2_3: '২.০ – ৩.০ লিটার',
    water3Plus: '৩.০+ লিটার (আদর্শ)',

    sittingTimeTitle: 'দিনে গড়ে কত সময় বসে কাটান?',
    sittingUnder3: '৩ ঘণ্টার কম',
    sitting3_5: '৩ – ৫ ঘণ্টা',
    sitting5_8: '৫ – ৮ ঘণ্টা',
    sitting8Plus: '৮ ঘণ্টার বেশি (অত্যধিক বসে থাকা)',

    habitConsistencyTitle: 'নিজের অভ্যাসের নিয়ম ও নিয়মানুবর্তিতা রেটিং (১ থেকে ৫)',
    habitLow: '১ (নিয়ম মানতে কষ্ট হয়)',
    habitHigh: '৫ (অত্যন্ত সুশৃঙ্খল)',

    // Optional Measurements
    optionalHealthTitle: 'ঐচ্ছিক স্বাস্থ্য পরিমাপ ও ল্যাব রিপোর্ট',
    optionalHealthNotice: 'এই পরিমাপগুলো আপনার কাছে না থাকলেও কোনো সমস্যা নেই — আপনি এটি এড়িয়ে সরাসরি এগিয়ে যেতে পারেন। কেবল প্রদানকৃত মানগুলোই রিপোর্টে দেখানো হবে।',
    rhrLabel: 'বিশ্রামকালীন হৃদস্পন্দন (RHR)',
    rhrUnit: 'bpm',
    bpLabel: 'রক্তচাপ (Blood Pressure)',
    bpSystolic: 'সিস্টোলিক (উপরের)',
    bpDiastolic: 'ডায়াস্টোলিক (নিচের)',
    bpUnit: 'mmHg',
    glucoseLabel: 'খালি পেটে রক্তের শর্করা (Glucose)',
    glucoseUnit: 'mg/dL',
    hba1cLabel: 'এইচবিএওয়ানসি (HbA1c)',
    hba1cUnit: '%',
    bodyFatLabel: 'শরীরের ফ্যাটের শতকরা হার (Body Fat)',
    bodyFatUnit: '%',
    muscleLabel: 'চর্বিমুক্ত পেশির ভর (Lean Mass)',

    // Results Screen
    resultsHeadline: 'আপনার ওয়েলনেস স্ন্যাপশট',
    resultsSubheadline: 'সহজ ভাষায় উপস্থাপিত কিছু মূল পরিমাপ — যা আপনার ব্যক্তিগত স্বাস্থ্য সচেতনতায় সহায়ক।',
    wellnessScoreTitle: 'আপনার ব্যক্তিগত ওয়েলনেস স্কোর (YOUR PERSONALIZED WELLNESS SCORE)',
    wellnessScoreOutOf: '/ ১০০',
    wellnessScoreSub: 'আপনার স্কোরটি আপনার শারীরিক প্রোফাইল, পুষ্টি, মুভমেন্ট, ঘুম, জীবনযাত্রা এবং দৈনন্দিন অভ্যাস সংক্রান্ত তথ্যের উপর ভিত্তি করে তৈরি।',
    wellnessScoreDisclaimer: 'এটি একটি শিক্ষামূলক ওয়েলনেস টুল, কোনো চিকিৎসা বা রোগ নির্ণয় নয়।',
    wellnessScoreWhyHeader: 'আমি কেন এই স্কোরটি পেলাম?',
    wellnessScorePrioritiesHeader: 'শীর্ষ ৩টি করণীয় অগ্রাধিকার',
    wellnessScoreStrongestHeader: 'সবচেয়ে শক্তিশালী দিক',
    wellnessScoreOpportunityHeader: 'উন্নতির সবচেয়ে বড় সুযোগ',
    wellnessScoreFocusHeader: '৩০ দিনের মূল ফোকাস',
    notAssessed: 'মূল্যায়ন করা হয়নি',
    scoreBodyCat: 'শারীরিক প্রোফাইল',
    scoreNutritionCat: 'পুষ্টি ও প্রোটিন',
    scoreMovementCat: 'মুভমেন্ট ও ফিটনেস',
    scoreSleepCat: 'ঘুম ও রিকভারি',
    scoreMindCat: 'মাইন্ড ও জীবনযাত্রা',
    scoreHabitsCat: 'দৈনন্দিন অভ্যাস',

    uploadedPhotoHeader: 'আপলোড করা বডি ছবি',
    deletePhoto: 'ছবি মুছে ফেলুন',
    inMemoryBadge: 'মেমোরিতে সীমাবদ্ধ',

    // BMI Card
    bmiLabel: 'বিএমআই (BMI)',
    bmiNormalRange: 'স্বাভাবিক ওজনসীমা',
    bmiUnderweight: 'স্বাভাবিকের চেয়ে কম ওজন',
    bmiOverweight: 'অতিরিক্ত ওজনসীমা',
    bmiObese: 'স্থূলতা সীমা',
    bmiSubtextNormal: 'বিএমআই আপনার উচ্চতা অনুযায়ী আদর্শ ও সুস্থ সীমার মধ্যে রয়েছে।',
    bmiSubtextUnderweight: 'বিএমআই আপনার উচ্চতা অনুযায়ী আদর্শ সীমার নিচে রয়েছে।',
    bmiSubtextOverweight: 'বিএমআই আপনার উচ্চতা অনুযায়ী আদর্শ সীমার কিছুটা উপরে রয়েছে।',
    bmiSubtextObese: 'বিএমআই আদর্শ সীমার বেশ উপরে রয়েছে।',

    // Activity Result Card
    activityCardHeader: 'শারীরিক সক্রিয়তা ও চাহিদা',
    goalCardHeader: 'লক্ষ্যভিত্তিক শক্তি সমন্বয়',

    // PDF Card
    pdfGuideTitle: '৫ পৃষ্ঠার ব্যক্তিগত ওয়েলনেস পিডিএফ গাইড',
    pdfGuideSubtitle: 'ক্যালিব্রেটেড পুষ্টি, ৩০ দিনের অনুশীলনের রুটিন, বায়োমার্কার বিশ্লেষণ এবং মানসিক স্বাস্থ্য নির্দেশিকা সহ তাৎক্ষণিক ডাউনলোড।',
    includePhotoCheckbox: 'পিডিএফ কভারে ছবি অন্তর্ভুক্ত করুন',
    downloadPdfEnBtn: '⬇ ইংরেজি পিডিএফ ডাউনলোড করুন (৫ পৃষ্ঠা)',
    downloadPdfBnBtn: '⬇ বাংলা পিডিএফ ডাউনলোড করুন (৫ পৃষ্ঠা)',

    // Disclaimer Notice
    noticeLabel: 'বিজ্ঞপ্তি:',
    noticeText: 'এই স্ক্যানটি কেবল প্রাথমিক ওয়েলনেস পরিমাপ (বিএমআই ও আনুমানিক শক্তির চাহিদা) প্রদান করে। এটি কোনো মেডিকেল ডায়াগনস্টিক বা ক্লিনিক্যাল স্ক্যানার নয়।',
    medicalFootnote: 'আপনার ওজন, খাদ্যাভ্যাস বা শারীরিক গঠন নিয়ে উদ্বেগ থাকলে, একজন চিকিৎসক বা রেজিস্টার্ড ডায়েটিশিয়ান আপনাকে সঠিক নির্দেশনা দিতে পারেন যা এই টুলের আওতাভুক্ত নয়।',

    // Footer Action
    startNewScan: 'নতুন স্ক্যান শুরু করুন',

    // Validation Errors
    errorConsent: 'অনুগ্রহ করে এগিয়ে যেতে স্থানীয় গোপনীয়তা চুক্তিতে টিক দিন।',
    errorAge: 'অনুগ্রহ করে সঠিক বয়স লিখুন (১-১২০)।',
    errorHeight: 'অনুগ্রহ করে সঠিক উচ্চতা লিখুন।',
    errorWeight: 'অনুগ্রহ করে সঠিক ওজন লিখুন।',
    errorCalculationSex: 'বিপাকীয় গণনার জন্য শারীরিক লিঙ্গ নির্বাচন করুন।',
  },
};


