'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, } from '@/lib/i18n/translations';









const LanguageContext = createContext(undefined);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('en');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('lhw_mch_language') ;
      if (stored === 'en' || stored === 'ur') {
        setLanguageState(stored);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
      document.documentElement.lang = language === 'ur' ? 'ur' : 'en';
      if (language === 'ur') {
        document.body.classList.add('font-urdu');
      } else {
        document.body.classList.remove('font-urdu');
      }
    }
  }, [language]);

  const setLanguage = (lang) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('lhw_mch_language', lang);
    } catch (e2) {
      // ignore
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ur' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || translations.en[key] || String(key);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        isUrdu: language === 'ur',
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
