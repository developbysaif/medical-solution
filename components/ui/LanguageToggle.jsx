'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Languages } from 'lucide-react';

export const LanguageToggle = ({ variant = 'outline', size = 'md' }) => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className={`inline-flex items-center gap-1.5 rounded-lg font-semibold transition-all border whitespace-nowrap ${
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs sm:text-xs'
      } ${
        variant === 'dark'
          ? 'bg-slate-800 text-white border-slate-700 hover:bg-slate-700'
          : variant === 'light'
          ? 'bg-white/90 text-teal-900 border-teal-200 hover:bg-white shadow-sm'
          : 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100 hover:border-teal-300'
      }`}
      title="Switch Language / زبان تبدیل کریں"
    >
      <Languages size={14} className="text-teal-600 flex-shrink-0" />
      <span className="font-medium tracking-tight">
        {language === 'en' ? 'اردو' : 'English'}
      </span>
    </button>
  );
};
