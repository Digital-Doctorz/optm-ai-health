import React from 'react';
import { useLanguage } from '../components/hooks/useLanguage';

export default function LanguageTest() {
  const { t, language, setLanguage, availableLanguages } = useLanguage();

  const testKeys = [
    'common.loading',
    'hero.slide1.headline',
    'bookingButton.text',
    'nav.conditions',
    'footer.tagline',
    'testimonials.successStoriesBadge',
    'whyChooseUs.badge',
    'scientificRevolution.badge',
    'leadership.trustedByLeadersBadge',
    'appointmentModal.title',
    'patientStories.title',
    'aboutUs.badge'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Language Translation Test</h1>
        
        {/* Language Selector */}
        <div className="bg-white rounded-lg p-6 mb-8 shadow-md">
          <h2 className="text-xl font-semibold mb-4">Current Language: {language}</h2>
          <div className="flex gap-4">
            {availableLanguages.map(lang => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  language === lang.code
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {lang.nativeName}
              </button>
            ))}
          </div>
        </div>

        {/* Translation Tests */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-semibold mb-4">Translation Test Results</h2>
          <div className="space-y-4">
            {testKeys.map(key => (
              <div key={key} className="border-b pb-4">
                <div className="text-sm text-gray-500 mb-1">{key}</div>
                <div className="text-lg font-medium">{t(key)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Script Detection */}
        <div className="bg-white rounded-lg p-6 shadow-md mt-8">
          <h2 className="text-xl font-semibold mb-4">Script Detection</h2>
          <div className="space-y-2">
            <p><strong>Test Text:</strong> {t('hero.slide1.headline')}</p>
            {language === 'hi' && <p className="text-green-600">âœ“ Should contain Devanagari (Hindi) script</p>}
            {language === 'bn' && <p className="text-green-600">âœ“ Should contain Bengali script</p>}
            {language === 'pa' && <p className="text-green-600">âœ“ Should contain Gurmukhi (Punjabi) script</p>}
            {language === 'en' && <p className="text-green-600">âœ“ Should contain Latin (English) script</p>}
          </div>
        </div>

        {/* Persistence Test */}
        <div className="bg-white rounded-lg p-6 shadow-md mt-8">
          <h2 className="text-xl font-semibold mb-4">Persistence Test</h2>
          <p className="text-gray-600">
            Selected language is stored in localStorage: 
            <span className="font-mono bg-gray-100 px-2 py-1 ml-2 rounded">
              {typeof window !== 'undefined' ? localStorage.getItem('optm_language') : 'N/A'}
            </span>
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Refresh the page or navigate to other pages - the language should remain the same.
          </p>
        </div>
      </div>
    </div>
  );
}

