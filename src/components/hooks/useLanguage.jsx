import React, { createContext, useState, useContext, useMemo, useEffect } from 'react';
import { translations } from '@/components/lib/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  // Get initial language from localStorage or default to 'en'
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedLang = window.localStorage.getItem('optm_language');
        // Validate saved language is one of supported languages
        if (savedLang && ['en', 'hi', 'bn', 'pa'].includes(savedLang)) {
          return savedLang;
        }
      } catch {
        // Storage unavailable (private mode / disabled cookies) - use the default.
      }
    }
    return 'en';
  });

  // Persist language preference whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('optm_language', language);
      } catch {
        // Preference simply will not persist; do not break rendering.
      }
      // Set HTML lang attribute for better SEO and accessibility
      document.documentElement.lang = language;
    }
  }, [language]);


  const t = useMemo(() => {
    const translate = (keys, params = {}) => {
      const keyParts = keys.split('.');
      let result = translations;
      
      for (const part of keyParts) {
        if (result && result[part] !== undefined) {
          result = result[part];
        } else {
          console.warn(`Translation key not found: ${keys}`);
          return keys; // Return key if not found
        }
      }
      
      const getTranslation = (val) => {
        if (val === null || val === undefined) return val;
        
        // If it's a direct translation object {en: '...', hi: '...'}
        if (typeof val === 'object' && !Array.isArray(val)) {
          // Check if this object is a translation leaf
          if (val[language] !== undefined || val['en'] !== undefined) {
             const str = val[language] !== undefined ? val[language] : val['en'];
             return getTranslation(str);
          }
          
          // If it's a nested structure (like an object of translations)
          const translatedObj = {};
          for (const [k, v] of Object.entries(val)) {
            translatedObj[k] = getTranslation(v);
          }
          return translatedObj;
        }
        
        // If it's an array (like stats or faqs)
        if (Array.isArray(val)) {
          return val.map(item => getTranslation(item));
        }
        
        // If it's a string, handle params
        if (typeof val === 'string' && params) {
          let str = val;
          Object.entries(params).forEach(([key, value]) => {
            str = str.replace(new RegExp(`{${key}}`, 'g'), value);
          });
          return str;
        }
        
        return val;
      };
      
      return getTranslation(result);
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