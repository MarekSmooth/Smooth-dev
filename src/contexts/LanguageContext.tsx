import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { translate, type Language } from '../i18n/translations';

export type { Language };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const STORAGE_KEY = 'language';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Always start in Czech: that's what the prerendered HTML contains, so the first client
  // render must match it for hydration. A saved English preference is applied right after.
  const [language, setLanguageState] = useState<Language>('cs');

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'en') setLanguageState('en');
    } catch {
      // Storage blocked (private mode etc.) — stay on the default.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore — the choice just won't persist.
    }
  }, []);

  const t = useCallback((key: string) => translate(language, key), [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
