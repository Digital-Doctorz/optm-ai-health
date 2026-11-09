import React from 'react';
import { useLanguage } from '@/components/hooks/useLanguage';
import { User, Award, Calendar, Stethoscope } from 'lucide-react';

/**
 * MedicalAuthorByline - Displays medical reviewer credentials for E-E-A-T compliance
 * Used on all condition, treatment, and service pages to establish expertise and trustworthiness
 *
 * @param {Object} props
 * @param {string} props.condition - The medical condition being treated (for context)
 * @param {string} props.lastReviewed - ISO date string of last review (defaults to current date)
 * @param {boolean} props.showFull - Whether to show full credentials or compact version
 * @param {string} props.className - Additional CSS classes
 */
export default function MedicalAuthorByline({
  condition = 'musculoskeletal conditions',
  // Fixed default so prerendered HTML and client hydration always agree
  lastReviewed = '2025-01-15',
  showFull = true,
  className = ''
}) {
  const { language } = useLanguage();

  const formattedDate = new Date(lastReviewed).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const credentials = {
    name: 'Dr. Apurba Ganguly',
    degrees: ['PhD Biochemistry'],
    experience: '35+ years musculoskeletal research & clinical experience',
    awards: ['Rose of Paracelsus Award (2005)'],
    roles: [
      'Founder & Chief Medical Director, OPTM Healthcare',
      'PhD Biochemistry, University of Calcutta'
    ],
    specializations: [
      'Non-surgical pain management',
      'Phyto-molecular therapy',
      'AI biomarker diagnostics',
      'Regenerative medicine'
    ],
    publications: 'NIH/PubMed-indexed research publications',
    research: 'Pioneered AI biomarker-guided phyto-molecular protocols for osteoarthritis'
  };

  if (!showFull) {
    return (
      <div className={`flex items-center gap-3 text-sm text-gray-600 bg-gray-50 rounded-lg p-4 ${className}`}>
        <User className="w-5 h-5 text-green-600 flex-shrink-0" />
        <div>
          <p className="font-semibold text-gray-900">
            {language === 'hi' ? 'समीक्षक: ' : language === 'bn' ? 'সমীক্ষক: ' : language === 'pa' ? 'ਸਮੀਖਿਆਕਰਤਾ: ' : 'Reviewed by: '}
            <span className="text-green-700">Dr. Apurba Ganguly</span>
          </p>
          <p className="text-xs text-gray-500">
            {language === 'hi' ? 'अंतिम समीक्षा: ' : language === 'bn' ? 'শেষ সমীক্ষা: ' : language === 'pa' ? 'ਆਖਰੀ ਸਮੀਖਿਆ: ' : 'Last reviewed: '}
            {formattedDate}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-2xl p-6 md:p-8 ${className}`}>
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        {/* Doctor Avatar/Icon */}
        <div className="flex-shrink-0">
          <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl flex items-center justify-center shadow-lg">
            <Stethoscope className="w-10 h-10 md:w-12 md:h-12 text-white" />
          </div>
        </div>

        {/* Main Credentials */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <User className="w-5 h-5 text-green-600" />
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">{credentials.name}</h3>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-sm text-gray-600 mb-3">
            {credentials.degrees.map((degree, i) => (
              <span key={i} className="bg-green-50 text-green-700 px-2 py-1 rounded-full">
                {degree}
              </span>
            ))}
          </div>

          <p className="text-gray-600 mb-3">{credentials.experience}</p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-gray-500 mb-3">
            <span className="flex items-center gap-1">
              <Award className="w-4 h-4" />
              {credentials.awards.join(' • ')}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {language === 'hi' ? 'अंतिम समीक्षा: ' : language === 'bn' ? 'শেষ সমীক্ষা: ' : language === 'pa' ? 'ਆਖਰੀ ਸਮੀਖਿਆ: ' : 'Last reviewed: '}
              {formattedDate}
            </span>
          </div>
        </div>
      </div>

      {/* Detailed Credentials - Desktop */}
      <div className="hidden md:block mt-6 pt-6 border-t border-gray-100">
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <User className="w-4 h-4 text-green-600" />
              {language === 'hi' ? 'भूमिकाएं' : language === 'bn' ? 'ভূমিকা' : language === 'pa' ? 'ਭੂਮਿਕਾਵਾਂ' : 'Roles'}
            </h4>
            <ul className="space-y-1 text-gray-600">
              {credentials.roles.map((role, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  {role}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-green-600" />
              {language === 'hi' ? 'विशेषज्ञता' : language === 'bn' ? 'বিশেষত্ব' : language === 'pa' ? 'ਮਾਹਰਤਾ' : 'Specializations'}
            </h4>
            <ul className="space-y-1 text-gray-600">
              {credentials.specializations.map((spec, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-green-600" />
              {language === 'hi' ? 'प्रकाशन' : language === 'bn' ? 'প্রকাশনা' : language === 'pa' ? 'ਪ੍ਰਕਾਸ਼ਨ' : 'Publications'}
            </h4>
            <p className="text-gray-600">{credentials.publications}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-green-600" />
              {language === 'hi' ? 'अनुसंधान' : language === 'bn' ? 'গবেষণা' : language === 'pa' ? 'ਖੋਜ' : 'Research Focus'}
            </h4>
            <p className="text-gray-600">{credentials.research}</p>
          </div>
        </div>
      </div>

      {/* Mobile Accordion for Detailed Credentials */}
      <div className="md:hidden mt-4 space-y-4">
        <details className="group border border-gray-200 rounded-xl overflow-hidden">
          <summary className="flex items-center justify-between p-4 bg-gray-50 cursor-pointer list-none">
            <span className="font-medium text-gray-900 flex items-center gap-2">
              <User className="w-5 h-5 text-green-600" />
              {language === 'hi' ? 'पूर्ण प्रोफ़ाइल देखें' : language === 'bn' ? 'পূর্ণ প্রোফাইল দেখুন' : language === 'pa' ? 'ਪੂਰਾ ਪ੍ਰੋਫাইল ਵੇਖੋ' : 'View Full Profile'}
            </span>
            <span className="text-green-600">▼</span>
          </summary>
          <div className="p-4 space-y-4 text-sm">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">{language === 'hi' ? 'भूमिकाएं' : language === 'bn' ? 'ভূমিকা' : language === 'pa' ? 'ਭੂਮਿਕਾਵਾਂ' : 'Roles'}</h4>
              <ul className="space-y-1 text-gray-600">
                {credentials.roles.map((role, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">{language === 'hi' ? 'विशेषज्ञता' : language === 'bn' ? 'বিশেষত্ব' : language === 'pa' ? 'ਮਾਹਰਤਾ' : 'Specializations'}</h4>
              <ul className="space-y-1 text-gray-600">
                {credentials.specializations.map((spec, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">{language === 'hi' ? 'प्रकाशन' : language === 'bn' ? 'প্রকাশনা' : language === 'pa' ? 'ਪ੍ਰਕਾਸ਼ਨ' : 'Publications'}</h4>
                <p className="text-gray-600">{credentials.publications}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">{language === 'hi' ? 'अनुसंधान' : language === 'bn' ? 'গবেষণা' : language === 'pa' ? 'ਖੋਜ' : 'Research Focus'}</h4>
                <p className="text-gray-600">{credentials.research}</p>
              </div>
            </div>
          </div>
        </details>
      </div>

      {/* Condition Context Note */}
      <div className="mt-4 p-4 bg-green-50 rounded-xl border border-green-100">
        <p className="text-sm text-green-800 flex items-start gap-2">
          <User className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>
            {language === 'hi'
              ? `यह पृष्ठ ${condition} के लिए OPTM के नॉन-सर्जिकल प्रोटोकॉल का वर्णन करता है। व्यक्तिगत परिणाम भिन्न हो सकते हैं।`
              : language === 'bn'
              ? `এই পৃষ্ঠা ${condition}-এর জন্য OPTM-এর নন-সার্জিক্যাল প্রোটোকল বর্ণনা করে। ব্যক্তিগত ফলাফল ভিন্ন হতে পারে।`
              : language === 'pa'
              ? `ਇਹ ਪੰਨਾ ${condition} ਲਈ OPTM ਦੇ ਨਾਨ-ਸਰਜੀਕਲ ਪ੍ਰੋਟੋਕਾਲ ਦਾ ਵਰਨਨ ਕਰਦਾ ਹੈ। ਵੈ ਵਿਅਕਤੀਗਤ ਨਤੀਜੇ ਵੱਖ-ਵੱਖ ਹੋ ਸਕਦੇ ਹਨ।`
              : `This page describes OPTM's non-surgical protocol for ${condition}. Individual results may vary.`
            }
          </span>
        </p>
      </div>
    </div>
  );
}