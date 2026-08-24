import React from 'react';
import { Scan } from 'lucide-react';
import { Language, translations } from '../utils/translations';

interface HeaderProps {
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onToggleLanguage,
  onReset,
}) => {
  const t = translations[language];

  return (
    <header className="w-full bg-[#FAF8F3]/95 backdrop-blur-md sticky top-0 z-40 border-b border-[#EAE6DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-2">
        {/* Left: Brand Lockup */}
        <button
          onClick={onReset}
          className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[12px] bg-[#2F3B24] text-white flex items-center justify-center shrink-0 group-hover:bg-[#242E1C] transition-colors">
            <Scan className="w-5 h-5 stroke-[1.75]" />
          </div>
          <div>
            <h1 className="font-serif-brand text-[20px] sm:text-[24px] font-semibold text-[#22231F] leading-none tracking-tight">
              {t.brandName}
            </h1>
            <p className="text-[12px] font-semibold tracking-wider text-[#686963] uppercase mt-1">
              {t.brandSubtitle}
            </p>
          </div>
        </button>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher (বাংলা / EN) */}
          <div className="bg-[#FAF8F3] p-1 rounded-full flex items-center border border-[#EAE6DC]">
            <button
              onClick={() => onToggleLanguage('bn')}
              className={`px-3 py-1 text-[12px] font-semibold rounded-full transition-all cursor-pointer ${
                language === 'bn'
                  ? 'bg-[#2F3B24] text-white shadow-xs'
                  : 'text-[#686963] hover:text-[#22231F]'
              }`}
            >
              বাংলা
            </button>
            <button
              onClick={() => onToggleLanguage('en')}
              className={`px-3 py-1 text-[12px] font-semibold rounded-full transition-all cursor-pointer ${
                language === 'en'
                  ? 'bg-[#2F3B24] text-white shadow-xs'
                  : 'text-[#686963] hover:text-[#22231F]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
