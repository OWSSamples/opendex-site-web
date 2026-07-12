"use client";

import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import es from '@/messages/es.json';
import en from '@/messages/en.json';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => any;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = { es, en };

function getNestedTranslation(keys: string[], translations: any): string {
    return keys.reduce((obj, key) => (obj && obj[key] !== 'undefined') ? obj[key] : keys.join('.'), translations);
}


export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');

  useEffect(() => {
    const storedLanguage = localStorage.getItem('language') as Language;
    if (storedLanguage && ['es', 'en'].includes(storedLanguage)) {
      setLanguage(storedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };
  
  const t = useCallback((key: string) => {
    const keys = key.split('.');
    return getNestedTranslation(keys, translations[language]);
  }, [language]);


  const value = useMemo(() => ({
    language,
    setLanguage: handleSetLanguage,
    t,
  }), [language, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
