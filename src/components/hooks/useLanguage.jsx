import React, { createContext, useState, useContext, useMemo, useEffect } from 'react';
import { translations } from '@/components/lib/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  // Get initial language from localStorage or default to 'en'
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedLang = localStorage.getItem('optm_language');
      // Validate saved language is one of supported languages
      if (savedLang && ['en', 'hi', 'bn', 'pa'].includes(savedLang)) {
        return savedLang;
      }
    }
    return 'en';
  });

  // Save language preference to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('optm_language', language);
      // Set HTML lang attribute for better SEO and accessibility
      document.documentElement.lang = language;
    }
  }, [language]);

  const t = useMemo(() => {
    const translate = (keys) => {
      const keyParts = keys.split('.');
      let result = translations;
      
      for (const part of keyParts) {
        if (result[part]) {
          result = result[part];
        } else {
          console.warn(`Translation key not found: ${keys}`);
          return keys; // Return key if not found
        }
      }
      
      // Return the translation for the current language or fallback to English
      if (typeof result === 'object' && result[language]) {
        return result[language];
      } else if (typeof result === 'object' && result['en']) {
        console.warn(`Translation missing for language '${language}' at key '${keys}', falling back to English`);
        return result['en'];
      }
      
      return keys;
    };
    return translate;
  }, [language]);

  const value = {
    language,
    setLanguage,
    t,
    availableLanguages: [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
      { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
      { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' }
    ]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};