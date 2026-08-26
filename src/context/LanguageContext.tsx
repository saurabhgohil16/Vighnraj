'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations } from '@/locales/translations';

type Locale = 'en' | 'gu' | 'hi';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (path: string) => string;
  formatNumber: (num: number | string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const savedLocale = localStorage.getItem('vighnraj-locale') as Locale;
    if (savedLocale && ['en', 'gu', 'hi'].includes(savedLocale)) {
      setLocaleState(savedLocale);
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('vighnraj-locale', newLocale);
  };

  const t = (path: string): string => {
    const keys = path.split('.');
    let current: any = translations[locale];
    
    for (const key of keys) {
      if (current[key] === undefined) {
        console.warn(`Translation key missing: ${path} for locale ${locale}`);
        return path;
      }
      current = current[key];
    }
    
    return current;
  };

  const formatNumber = (num: number | string): string => {
    const numStr = String(num);
    if (locale === 'gu') {
      const gujDigits = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];
      return numStr.replace(/\d/g, d => gujDigits[parseInt(d, 10)]);
    }
    if (locale === 'hi') {
      const hinDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
      return numStr.replace(/\d/g, d => hinDigits[parseInt(d, 10)]);
    }
    return numStr; // en
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, formatNumber }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
