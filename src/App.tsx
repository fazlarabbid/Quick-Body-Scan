import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroScreen } from './components/HeroScreen';
import { FormScreen } from './components/FormScreen';
import { PaymentSection } from './components/PaymentSection';
import { ResultsScreen } from './components/ResultsScreen';
import { InteractionsApiSection } from './components/admin/InteractionsApiSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { BodyScanData, BodyScanResults } from './types';
import { Language } from './utils/translations';
import { calculateScanResults } from './utils/calculations';
import { analyzeBodyPhotos } from './utils/geminiBodyAnalysis';

const defaultFormData: BodyScanData = {
  photoUrl: null,
  consentAccepted: true,
  age: 31,
  heightFeet: 5,
  heightInches: 8,
  weight: 68,
  weightUnit: 'kg',
  calculationSex: 'male',
  activityLevel: 'mostly_sitting',
  primaryGoal: 'lose_weight',
  exerciseFrequency: '1_2_days',
  exerciseType: 'mixed',
  exerciseLocation: 'home',
  proteinServings: '2',
  proteinFoods: ['eggs', 'chicken', 'dal'],
  mealConsistency: 'mostly_regular',
  sleepHours: '6_7',
  sleepConsistency: 'sometimes_consistent',
  wakeFeeling: 'okay',
  stressLevel: 3,
  relaxFrequency: '1_2_days',
  waterIntake: '1_5_2L',
  sittingTime: '5_8h',
  habitConsistency: 4,
  optionalMeasurements: {
    waistCircumference: '',
    waistUnit: 'inches',
    restingHeartRate: '',
    bloodPressureSystolic: '',
    bloodPressureDiastolic: '',
    bloodGlucose: '',
    hbA1c: '',
    bodyFatPercentage: '',
    leanMuscleMass: '',
    leanMuscleUnit: 'kg',
  },
};

type ScreenType = 'hero' | 'form' | 'payment' | 'results' | 'admin';

// Check if current URL matches admin or specific sub-routes
function detectScreenFromUrl(): ScreenType {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();

  if (
    path.startsWith('/admin-login') ||
    path.startsWith('/admin-portal') ||
    hash === '#admin' ||
    hash === '#/admin' ||
    hash === '#/admin-login' ||
    hash === '#/admin-portal'
  ) {
    return 'admin';
  }
  if (
    hash === '#assessment' ||
    hash === '#/assessment' ||
    hash === '#step1' ||
    hash === '#/step1' ||
    hash === '#form' ||
    hash === '#/form'
  ) {
    return 'form';
  }
  if (hash === '#payment' || hash === '#/payment') {
    return 'payment';
  }
  if (hash === '#results' || hash === '#/results') {
    return 'results';
  }
  return 'hero';
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [screen, setScreen] = useState<ScreenType>(() => detectScreenFromUrl());
  const [formData, setFormData] = useState<BodyScanData | null>(null);
  const [scanResults, setScanResults] = useState<BodyScanResults | null>(null);

  // Synchronize route changes (popstate & hashchange for genuine browser back/forward buttons)
  useEffect(() => {
    const handleLocationChange = () => {
      const detected = detectScreenFromUrl();
      setScreen(detected);
    };

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // Synchronize document language for font rendering
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  // Programmatic navigation with URL/history updates
  const navigateTo = useCallback((targetScreen: ScreenType, push = true) => {
    setScreen(targetScreen);

    if (push) {
      let hash = '';
      if (targetScreen === 'hero') hash = '#hero';
      else if (targetScreen === 'form') hash = '#assessment';
      else if (targetScreen === 'payment') hash = '#payment';
      else if (targetScreen === 'results') hash = '#results';
      else if (targetScreen === 'admin') hash = '#admin';

      if (window.location.hash !== hash) {
        window.history.pushState({ screen: targetScreen }, '', hash || window.location.pathname);
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartAssessment = () => {
    navigateTo('form', true);
  };

  const handleBackToHero = () => {
    navigateTo('hero', true);
  };

  const handleFormSubmit = (data: BodyScanData) => {
    setFormData(data);
    const results = calculateScanResults(data);
    setScanResults(results);
    navigateTo('payment', true);

    // Trigger joint Gemini photo analysis in background if photos provided
    const photos =
      data.photoUrls && data.photoUrls.length > 0
        ? data.photoUrls
        : data.photoUrl
        ? [data.photoUrl]
        : [];
    if (photos.length > 0) {
      analyzeBodyPhotos({
        photos,
        age: typeof data.age === 'number' ? data.age : undefined,
        calculationSex: data.calculationSex,
        heightFeet: typeof data.heightFeet === 'number' ? data.heightFeet : undefined,
        heightInches: typeof data.heightInches === 'number' ? data.heightInches : undefined,
        weight: typeof data.weight === 'number' ? data.weight : undefined,
        weightUnit: data.weightUnit,
        activityLevel: data.activityLevel,
        primaryGoal: data.primaryGoal,
        language,
      })
        .then((analysis) => {
          if (analysis) {
            setFormData((prev) => (prev ? { ...prev, photoAnalysis: analysis } : null));
            setScanResults((prev) => {
              if (!prev) return null;
              return { ...prev, photoAnalysis: analysis };
            });
          }
        })
        .catch((err) => {
          console.warn('Background body photo analysis fallback:', err);
        });
    }
  };

  const handlePaymentSuccess = () => {
    navigateTo('results', true);
  };

  const handleReset = () => {
    setFormData(null);
    setScanResults(null);
    navigateTo('hero', true);
  };

  const handleDeletePhoto = () => {
    if (!formData) return;
    const updatedData = { ...formData, photoUrl: null, photoUrls: [], photoAnalysis: null };
    setFormData(updatedData);
    setScanResults(calculateScanResults(updatedData));
  };

  const handleBackFromAdmin = () => {
    if (window.location.hash) {
      window.location.hash = '';
    }
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    }
    navigateTo('hero', true);
  };

  // If in dedicated admin route, render the Admin Interactions API view
  if (screen === 'admin') {
    return <InteractionsApiSection onBackToApp={handleBackFromAdmin} />;
  }

  return (
    <div
      lang={language}
      className={`min-h-screen bg-[#FAF8F3] text-[#22231F] antialiased ${
        language === 'bn' ? 'font-bangla' : 'font-sans'
      }`}
    >
      <Header
        language={language}
        onToggleLanguage={(lang) => setLanguage(lang)}
        onReset={handleReset}
      />

      <main>
        <ErrorBoundary>
          {screen === 'hero' && (
            <HeroScreen
              language={language}
              onStartAssessment={handleStartAssessment}
            />
          )}

          {screen === 'form' && (
            <FormScreen
              language={language}
              initialData={formData}
              onSubmit={handleFormSubmit}
              onBackToHero={handleBackToHero}
            />
          )}

          {screen === 'payment' && (
            <PaymentSection
              language={language}
              onPaymentSuccess={handlePaymentSuccess}
            />
          )}

          {screen === 'results' && (
            <ResultsScreen
              language={language}
              data={formData || defaultFormData}
              results={scanResults || calculateScanResults(formData || defaultFormData)}
              onDeletePhoto={handleDeletePhoto}
              onNewScan={handleReset}
            />
          )}
        </ErrorBoundary>
      </main>
    </div>
  );
}

