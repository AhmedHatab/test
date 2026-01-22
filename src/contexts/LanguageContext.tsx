'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { languages, fallbackLng, type Language } from '../i18n/settings';

interface LanguageContextType {
  language: Language;
  toggleLanguage: (lng: Language) => void;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
  initialLanguage?: Language;
}

export const LanguageProvider = ({ children, initialLanguage }: LanguageProviderProps) => {
  const [language, setLanguage] = useState<Language>(
    () => initialLanguage || fallbackLng
  );

  // Set document direction based on language
  useEffect(() => {
    const isRTLLang = language === 'ar';
    document.documentElement.dir = isRTLLang ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('rtl', isRTLLang);
  }, [language]);

  const toggleLanguage = (lng: Language) => {
    if (languages.includes(lng)) {
      setLanguage(lng);
      // Update URL to reflect new language
      const url = new URL(window.location.href);
      url.pathname = url.pathname.replace(/^\/(en|ar)/, `/${lng}`);
      window.history.pushState({}, '', url);
    }
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};