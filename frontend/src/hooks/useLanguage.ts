import { useState } from 'react';
import i18n from '../i18n/i18n';

export type Language = 'en' | 'fr';

const languages = ['en', 'fr'] as const;

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(i18n.language as Language);

  const setLanguage = (language: Language) => {
    i18n.changeLanguage(language);
    setCurrentLanguage(language);
  };

  return {
    currentLanguage,
    setLanguage,
    languages,
  };
}; 