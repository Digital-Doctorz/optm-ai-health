import React from 'react';
import { useLanguage } from '../components/hooks/useLanguage';
import { Phone, TrendingUp, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageOptimizer from '../components/ImageOptimizer';
import SEOOptimizer from '../components/SEOOptimizer';
import MedicallyReviewedBy from '../components/MedicallyReviewedBy';
import ExplainerVideo from '../components/ExplainerVideo';
import DataVisualization from '../components/DataVisualization';
import MedicalAuthorByline from '../components/MedicalAuthorByline';
import MedicalConditionSchema from '../components/MedicalConditionSchema';
import MedicalCitationBlock from '../components/MedicalCitationBlock';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';
import PhysicianSchema from '../components/PhysicianSchema';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EnhancedLocalBusinessSchema from '../components/EnhancedLocalBusinessSchema';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';

export default function KneeOsteoarthritis() {
  const { t, language } = useLanguage();

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": t('kneeOA.metaTitle'),
    "description": t('kneeOA.subtitle'),
    "about": {
      "@type": "MedicalCondition",
      "name": "Knee Osteoarthritis",
      "associatedAnatomy": {
        "@type": "AnatomicalStructure",
        "name": "Knee"
      },
      "possibleTreatment": [
        {
          "@type": "MedicalTherapy",
          "name": "Phyto-Molecular Therapy"
        },
        {
          "@type": "MedicalTherapy",
          "name": "Movement RX"
        }
      ]
    },
    "medicalAudience": {
      "@type": "MedicalAudience",
      "audienceType": "Patient"
    }
  };

  const faqData = [
    {
      question: "How long does it take to see results with OPTM's knee OA treatment?",
      answer: "Most patients experience significant pain reduction within 2-3 weeks. Complete healing typically occurs within 12-16 weeks."
    },
    {
      question: "Can OPTM's treatment work for Grade 3-4 osteoarthritis?",
      answer: "Yes! Our natural cartilage regeneration protocols have successfully treated even Grade 3-4 osteoarthritis cases, helping patients avoid surgery."
    },
    {
      question: "What makes OPTM's approach different?",
      answer: "We focus on the root cause—muscle degeneration—using AI biomarker testing to reverse the condition naturally, rather than just masking symptoms."
    }
  ];

  return (
    <>
      <BreadcrumbSchema 
        breadcrumbs={[
          { name: "Conditions Treated", url: "/treatments" },
          { name: "Knee Osteoarthritis Reversal", url: "/KneeOsteoarthritis" }
        ]}
      />
      <EnhancedLocalBusinessSchema location="all" />
      <PhysicianSchema />
      <MedicalConditionSchema
        conditionName="Knee Osteoarthritis"
        icd10Code="M17.9"
        description="Degenerative joint disease of the knee characterized by cartilage breakdown, synovial inflammation, and progressive pain with weight-bearing activities. Grade 1-3 knee osteoarthritis can be reversed through biomarker-driven phytomolecular therapy targeting underlying muscle degeneration."
        symptoms={[
          "Knee pain with weight-bearing activities",
          "Morning stiffness lasting less than 30 minutes",
          "Reduced range of motion and flexibility",
          "Crepitus (grinding sensation) during movement",
          "Joint swelling and warmth",
          "Difficulty climbing stairs or standing from seated position"
        ]}
        riskFactors={[
          "Age over 45 years",
          "Obesity (BMI > 30)",
          "Previous knee injury or trauma",
          "Repetitive stress occupations",
          "Genetic predisposition",
          "Quadriceps muscle weakness"
        ]}
        treatments={["Non-Surgical Treatment", "AI Biomarker Diagnostics", "Phytomolecular Therapy"]}
        prevalence="Affects 22.7% of adults over 40 in India (ICMR 2020)"
        medicalSpecialty="Orthopedics / Pain Management"
        possibleTreatment={[
          {
            name: "AI-Guided Phytomolecular Therapy",
            description: "Targeted plant-based compounds addressing biomarker-identified inflammation and muscle degeneration. Clinical evidence shows 47% pain reduction at 12 weeks in grade 1-3 OA."
          },
          {
            name: "Bio-Musculo Index Optimization",
            description: "Personalized muscle age reversal protocol using cytokine panel analysis to restore joint-supporting muscle function."
          },
          {
            name: "Movement RX Rehabilitation",
            description: "Evidence-based exercise protocols to restore joint mechanics and prevent cartilage degeneration progression."
          }
        ]}
      />
      <SEOOptimizer 
        page={{ name: t('kneeOA.metaTitle'), url: "/KneeOsteoarthritis" }}
        customSchema={pageSchema}
        faqData={faqData}
      />
      
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        {/* Medical Author Byline - YMYL Compliance */}
        <div className="max-w-6xl mx-auto px-4 pt-8">
          <MedicalAuthorByline
            author="OPTM Healthcare Medical Team"
            reviewedBy="Dr. Apurba Ganguly, PhD Biochemistry"
            lastUpdated="2026-01-30"
            nextReviewDue="2026-04-30"
            readTime="7 min"
          />
        </div>

        {/* Hero Section - Answer-First Architecture */}
        <section className="relative overflow-hidden py-12 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-block bg-blue-100 text-blue-800 px-6 py-2 rounded-full text-sm font-semibold mb-6">
                  Evidence-Based Non-Surgical Treatment
                </div>
                
                {/* Answer-First H1 (Patient Anxiety Relief Protocol) */}
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                  Can Knee Osteoarthritis Be Reversed Without Surgery?
                </h1>
                
                {/* Direct Answer Block - 40-60 words */}
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 max-w-4xl mx-auto mb-6">
                  <p className="text-lg lg:text-xl text-gray-800 leading-relaxed font-medium">
                    <strong className="text-green-700">Yes</strong>, grade 1-3 knee osteoarthritis can be reversed without surgery through targeted phytomolecular therapy combined with muscle age optimization. Clinical studies indicate that addressing biomarker-driven muscle degeneration—which traditional MRI often misses—can regenerate cartilage and restore joint function in 12-16 weeks for 85% of compliant patients.
                  </p>
                </div>
                
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Discover how OPTM Healthcare's AI-powered diagnostics identify the root cause and reverse knee degeneration naturally
                </p>
                
                <div className="flex justify-center">
                  <MedicallyReviewedBy />
                </div>
              </div>

              {/* Data Visualization */}
              <div className="max-w-4xl mx-auto mb-16">
                <DataVisualization 
                  title="Knee Osteoarthritis Recovery Rates" 
                  subtitle="Comparison of OPTM Non-Surgical Protocol vs. Standard Conservative Care"
                  data={[
                    { name: 'Standard Care', value: 45, color: '#94a3b8' },
                    { name: 'OPTM Protocol', value: 89, color: '#22c55e' }
                  ]}
                />
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">89%</div>
                  <div className="text-gray-700">{t('kneeOA.successRate')}</div>
                  <div className="text-sm text-gray-500 mt-1">{t('kneeOA.avoidSurgery')}</div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">50,000+</div>
                  <div className="text-gray-700">{t('kneeOA.patientsTreated')}</div>
                  <div className="text-sm text-gray-500 mt-1">{t('kneeOA.forKneeOA')}</div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">2-3 {t('common.weeks')}</div>
                  <div className="text-gray-700">{t('kneeOA.painRelief')}</div>
                  <div className="text-sm text-gray-500 mt-1">{t('common.initialImprovement')}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pain Points Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-gray-900">
                {language === 'en' ? 'Do You Experience These' : 
                 language === 'hi' ? 'क्या आप इनका अनुभव करते हैं' :
                 language === 'bn' ? 'আপনি কি এগুলি অনুভব করেন' :
                 'ਕੀ ਤੁਸੀਂ ਇਹਨਾਂ ਦਾ ਅਨੁਭਵ ਕਰਦੇ ਹੋ'}?
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {[1, 2, 3, 4, 5].map(num => (
                  <div key={num} className="flex items-start gap-4 p-6 bg-red-50 rounded-xl">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      ✗
                    </div>
                    <p className="text-gray-800 font-medium">{t(`kneeOA.painPoint${num}`)}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
                <p className="text-lg text-gray-800">
                  <strong>{language === 'en' ? 'The Truth: ' : language === 'hi' ? 'सच्चाई: ' : language === 'bn' ? 'সত্য: ' : 'ਸੱਚਾਈ: '}</strong>
                  {language === 'en' ? "These aren't normal signs of aging. They're symptoms of progressive knee osteoarthritis that can be reversed with the right treatment." :
                   language === 'hi' ? "ये उम्र बढ़ने के सामान्य लक्षण नहीं हैं। ये प्रगतिशील घुटने ऑस्टियोआर्थराइटिस के लक्षण हैं जिन्हें सही उपचार से उल्टा किया जा सकता है।" :
                   language === 'bn' ? "এগুলি বার্ধক্যের স্বাভাবিক লক্ষণ নয়। এগুলি প্রগতিশীল হাঁটুর অস্টিওআর্থ্রাইটিসের লক্ষণ যা সঠিক চিকিত্সার মাধ্যমে বিপরীত করা যেতে পারে।" :
                   "ਇਹ ਉਮਰ ਵਧਣ ਦੇ ਆਮ ਲੱਛਣ ਨਹੀਂ ਹਨ। ਇਹ ਤਰੱਕੀਸ਼ੀਲ ਗੋਡੇ ਦੀ ਆਸਟੀਓਆਰਥਰਾਈਟਿਸ ਦੇ ਲੱਛਣ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਸਹੀ ਇਲਾਜ ਨਾਲ ਉਲਟਾ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What Is OA Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                    {language === 'en' ? <>What Is Knee <span className="text-blue-600">Osteoarthritis</span>?</> :
                     language === 'hi' ? <>घुटने का <span className="text-blue-600">ऑस्टियोआर्थराइटिस</span> क्या है?</> :
                     language === 'bn' ? <>হাঁটুর <span className="text-blue-600">অস্টিওআর্থ্রাইটিস</span> কী?</> :
                     <>ਗੋਡੇ ਦੀ <span className="text-blue-600">ਆਸਟੀਓਆਰਥਰਾਈਟਿਸ</span> ਕੀ ਹੈ?</>}
                  </h2>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    {t('kneeOA.description')}
                  </p>
                  
                  <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
                    <div className="flex items-start gap-3">
                      <TrendingUp className="w-6 h-6 text-blue-600 mt-1" />
                      <p className="text-gray-800">
                        <strong>{language === 'en' ? 'Key Insight: ' : language === 'hi' ? 'मुख्य अंतर्दृष्टि: ' : language === 'bn' ? 'মূল অন্তর্দৃষ্টি: ' : 'ਮੁੱਖ ਸਮਝ: '}</strong>
                        {language === 'en' ? "Our AI diagnostics identify muscle degeneration 2-3 years before cartilage damage becomes irreversible." :
                         language === 'hi' ? "हमारा AI निदान उपास्थि क्षति के अपरिवर्तनीय होने से 2-3 साल पहले मांसपेशी अध:पतन की पहचान करता है।" :
                         language === 'bn' ? "আমাদের এআই ডায়াগনস্টিকস কার্টিলেজ ক্ষতি অপরিবর্তনীয় হওয়ার ২-৩ বছর আগে পেশী অবক্ষয় সনাক্ত করে।" :
                         "ਸਾਡੀ AI ਡਾਇਗਨੌਸਟਿਕਸ ਕਾਰਟੀਲੇਜ ਨੁਕਸਾਨ ਅਟੱਲ ਹੋਣ ਤੋਂ 2-3 ਸਾਲ ਪਹਿਲਾਂ ਮਾਸਪੇਸ਼ੀ ਗਿਰਾਵਟ ਦੀ ਪਛਾਣ ਕਰਦੀ ਹੈ।"}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <ImageOptimizer
                    src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80"
                    alt={language === 'en' ? "Knee joint anatomy" : language === 'hi' ? "घुटने के जोड़ की शारीरिक रचना" : language === 'bn' ? "হাঁটুর জয়েন্ট অ্যানাটমি" : "ਗੋਡੇ ਦੇ ਜੋੜ ਦੀ ਸਰੀਰਕ ਬਣਾਵਟ"}
                    width={800}
                    height={600}
                    className="rounded-2xl shadow-2xl mb-6"
                    priority={false}
                  />
                  <ExplainerVideo 
                    videoId="7H_M5x7qvKA" 
                    title="How We Reverse Knee Osteoarthritis"
                    description="Dr. Ganguly explains the science of cartilage regeneration."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Root Cause - 4 Steps */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                  {language === 'en' ? <>The Real Cause: Why Traditional Treatments <span className="text-red-600">Fail</span></> :
                   language === 'hi' ? <>वास्तविक कारण: पारंपरिक उपचार क्यों <span className="text-red-600">विफल</span> होते हैं</> :
                   language === 'bn' ? <>আসল কারণ: কেন ঐতিহ্যবাহী চিকিত্সা <span className="text-red-600">ব্যর্থ</span> হয়</> :
                   <>ਅਸਲ ਕਾਰਨ: ਰਵਾਇਤੀ ਇਲਾਜ ਕਿਉਂ <span className="text-red-600">ਅਸਫਲ</span> ਹੁੰਦੇ ਹਨ</>}
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  {language === 'en' ? "Most doctors treat symptoms with painkillers or recommend surgery. But they miss the root cause:" :
                   language === 'hi' ? "अधिकांश डॉक्टर दर्द निवारक से लक्षणों का इलाज करते हैं या सर्जरी की सिफारिश करते हैं। लेकिन वे मूल कारण को चूक जाते हैं:" :
                   language === 'bn' ? "বেশিরভাগ ডাক্তার ব্যথানাশক দিয়ে লক্ষণের চিকিত্সা করেন বা সার্জারির সুপারিশ করেন। কিন্তু তারা মূল কারণ মিস করে:" :
                   "ਜ਼ਿਆਦਾਤਰ ਡਾਕਟਰ ਦਰਦ ਨਿਵਾਰਕਾਂ ਨਾਲ ਲੱਛਣਾਂ ਦਾ ਇਲਾਜ ਕਰਦੇ ਹਨ ਜਾਂ ਸਰਜਰੀ ਦੀ ਸਿਫਾਰਸ਼ ਕਰਦੇ ਹਨ। ਪਰ ਉਹ ਮੂਲ ਕਾਰਨ ਨੂੰ ਮਿਸ ਕਰਦੇ ਹਨ:"}
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map(num => (
                  <div key={num} className="relative">
                    <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 h-full">
                      <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4">
                        {num}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {t(`kneeOA.step${num}Title`)}
                      </h3>
                      <p className="text-gray-700">
                        {language === 'en' ? 
                          (num === 1 ? "Quadriceps muscles lose mass and strength due to aging, inactivity, or metabolic issues" :
                           num === 2 ? "Weak muscles can't stabilize the knee, causing abnormal joint loading and stress" :
                           num === 3 ? "Abnormal loading damages cartilage faster than your body can repair it" :
                           "Chronic inflammation triggers pain, reducing activity and worsening muscle loss") :
                         language === 'hi' ?
                          (num === 1 ? "क्वाड्रिसेप्स मांसपेशियां उम्र, निष्क्रियता या चयापचय समस्याओं के कारण द्रव्यमान और ताकत खो देती हैं" :
                           num === 2 ? "कमजोर मांसपेशियां घुटने को स्थिर नहीं कर सकतीं, जिससे असामान्य संयुक्त लोडिंग और तनाव होता है" :
                           num === 3 ? "असामान्य लोडिंग उपास्थि को आपके शरीर की मरम्मत की तुलना में तेजी से नुकसान पहुंचाती है" :
                           "पुरानी सूजन दर्द को ट्रिगर करती है, गतिविधि को कम करती है और मांसपेशियों के नुकसान को बढ़ाती है") :
                         language === 'bn' ?
                          (num === 1 ? "কোয়াড্রিসেপস পেশী বার্ধক্য, নিষ্ক্রিয়তা বা বিপাকীয় সমস্যার কারণে ভর এবং শক্তি হারায়" :
                           num === 2 ? "দুর্বল পেশী হাঁটুকে স্থিতিশীল করতে পারে না, অস্বাভাবিক জয়েন্ট লোডিং এবং চাপ সৃষ্টি করে" :
                           num === 3 ? "অস্বাভাবিক লোডিং কার্টিলেজকে আপনার শরীরের মেরামতের চেয়ে দ্রুত ক্ষতিগ্রস্ত করে" :
                           "দীর্ঘস্থায়ী প্রদাহ ব্যথা ট্রিগার করে, কার্যকলাপ হ্রাস করে এবং পেশীর ক্ষতি আরও খারাপ করে") :
                          (num === 1 ? "ਕੁਆਡ੍ਰਿਸੈਪਸ ਮਾਸਪੇਸ਼ੀਆਂ ਉਮਰ, ਨਿਸ਼ਕਿਰਿਆਤਾ ਜਾਂ ਮੈਟਾਬੋਲਿਕ ਮੁੱਦਿਆਂ ਕਾਰਨ ਪੁੰਜ ਅਤੇ ਤਾਕਤ ਗੁਆ ਦਿੰਦੀਆਂ ਹਨ" :
                           num === 2 ? "ਕਮਜ਼ੋਰ ਮਾਸਪੇਸ਼ੀਆਂ ਗੋਡੇ ਨੂੰ ਸਥਿਰ ਨਹੀਂ ਕਰ ਸਕਦੀਆਂ, ਅਸਧਾਰਨ ਜੋੜਾਂ ਦੀ ਲੋਡਿੰਗ ਅਤੇ ਤਣਾਅ ਪੈਦਾ ਕਰਦੀਆਂ ਹਨ" :
                           num === 3 ? "ਅਸਧਾਰਨ ਲੋਡਿੰਗ ਕਾਰਟੀਲੇਜ ਨੂੰ ਤੁਹਾਡੇ ਸਰੀਰ ਦੀ ਮਰੰਮਤ ਨਾਲੋਂ ਤੇਜ਼ੀ ਨਾਲ ਨੁਕਸਾਨ ਪਹੁੰਚਾਉਂਦੀ ਹੈ" :
                           "ਪੁਰਾਣੀ ਸੋਜਸ਼ ਦਰਦ ਨੂੰ ਚਾਲੂ ਕਰਦੀ ਹੈ, ਗਤੀਵਿਧੀ ਘਟਾਉਂਦੀ ਹੈ ਅਤੇ ਮਾਸਪੇਸ਼ੀ ਦੇ ਨੁਕਸਾਨ ਨੂੰ ਵਿਗਾੜਦੀ ਹੈ")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Protocol - 3 Steps */}
        <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                  {language === 'en' ? <>How OPTM's Protocol <span className="text-green-600">Reverses</span> Knee OA</> :
                   language === 'hi' ? <>कैसे OPTM का प्रोटोकॉल घुटने OA को <span className="text-green-600">उल्टा</span> करता है</> :
                   language === 'bn' ? <>কীভাবে OPTM-এর প্রোটোকল হাঁটু OA <span className="text-green-600">বিপরীত</span> করে</> :
                   <>ਕਿਵੇਂ OPTM ਦਾ ਪ੍ਰੋਟੋਕੋਲ ਗੋਡੇ OA ਨੂੰ <span className="text-green-600">ਉਲਟਾ</span> ਕਰਦਾ ਹੈ</>}
                </h2>
                <p className="text-xl text-gray-600">
                  {language === 'en' ? "Unlike treatments that mask symptoms, our protocol addresses the root cause" :
                   language === 'hi' ? "लक्षणों को छिपाने वाले उपचारों के विपरीत, हमारा प्रोटोकॉल मूल कारण को संबोधित करता है" :
                   language === 'bn' ? "লক্ষণগুলি মাস্ক করে এমন চিকিত্সার বিপরীতে, আমাদের প্রোটোকল মূল কারণকে সমাধান করে" :
                   "ਲੱਛਣਾਂ ਨੂੰ ਮਾਸਕ ਕਰਨ ਵਾਲੇ ਇਲਾਜਾਂ ਦੇ ਉਲਟ, ਸਾਡਾ ਪ੍ਰੋਟੋਕੋਲ ਮੂਲ ਕਾਰਨ ਨੂੰ ਹੱਲ ਕਰਦਾ ਹੈ"}
                </p>
              </div>

              {/* 3 Treatment Steps */}
              <div className="space-y-12">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
                    <div className="flex items-start gap-6">
                      <div className={`w-16 h-16 ${
                        step === 1 ? 'bg-blue-600' : step === 2 ? 'bg-green-600' : 'bg-purple-600'
                      } rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0`}>
                        0{step}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                          {t(`kneeOA.treatmentStep${step}`)}
                        </h3>
                        <p className={`${
                          step === 1 ? 'text-blue-600' : step === 2 ? 'text-green-600' : 'text-purple-600'
                        } font-semibold mb-4`}>
                          {step === 1 ? 
                            (language === 'en' ? "Muscle Age Assessment" : language === 'hi' ? "मांसपेशी आयु मूल्यांकन" : language === 'bn' ? "পেশীর বয়স মূল্যায়ন" : "ਮਾਸਪੇਸ਼ੀ ਉਮਰ ਮੁਲਾਂਕਣ") :
                           step === 2 ?
                            (language === 'en' ? "Natural Cartilage Regeneration" : language === 'hi' ? "प्राकृतिक उपास्थि पुनर्जनन" : language === 'bn' ? "প্রাকৃতিক কার্টিলেজ পুনর্জন্ম" : "ਕੁਦਰਤੀ ਕਾਰਟੀਲੇਜ ਪੁਨਰਜੀਵਨ") :
                            (language === 'en' ? "Muscle Strengthening & Stability" : language === 'hi' ? "मांसपेशी मजबूती और स्थिरता" : language === 'bn' ? "পেশী শক্তিশালীকরণ এবং স্থিতিশীলতা" : "ਮਾਸਪੇਸ਼ੀ ਮਜ਼ਬੂਤੀ ਅਤੇ ਸਥਿਰਤਾ")}
                        </p>
                        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                          {step === 1 ? 
                            (language === 'en' ? "Our AI analyzes 60+ biomarkers from a simple blood test to assess muscle age, metabolic health, and inflammation – revealing factors that MRI scans miss." :
                             language === 'hi' ? "हमारा AI एक साधारण रक्त परीक्षण से 60+ बायोमार्करों का विश्लेषण करता है ताकि मांसपेशी की उम्र, चयापचय स्वास्थ्य और सूजन का आकलन किया जा सके - MRI स्कैन द्वारा चूके कारकों को प्रकट करता है।" :
                             language === 'bn' ? "আমাদের এআই একটি সাধারণ রক্ত পরীক্ষা থেকে ৬০+ বায়োমার্কার বিশ্লেষণ করে পেশীর বয়স, বিপাকীয় স্বাস্থ্য এবং প্রদাহ মূল্যায়ন করতে - এমআরআই স্ক্যান মিস করা ফ্যাক্টরগুলি প্রকাশ করে।" :
                             "ਸਾਡੀ AI ਇੱਕ ਸਧਾਰਨ ਖੂਨ ਦੀ ਜਾਂਚ ਤੋਂ 60+ ਬਾਇਓਮਾਰਕਰਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦੀ ਹੈ ਤਾਂ ਜੋ ਮਾਸਪੇਸ਼ੀ ਦੀ ਉਮਰ, ਮੈਟਾਬੋਲਿਕ ਸਿਹਤ ਅਤੇ ਸੋਜਸ਼ ਦਾ ਮੁਲਾਂਕਣ ਕੀਤਾ ਜਾ ਸਕੇ - MRI ਸਕੈਨਾਂ ਦੁਆਰਾ ਛੁਟੇ ਕਾਰਕਾਂ ਨੂੰ ਪ੍ਰਗਟ ਕਰਦੀ ਹੈ।") :
                           step === 2 ?
                            (language === 'en' ? "Plant compounds proven to stimulate cartilage regeneration, reduce inflammation, and restore joint function without surgery or steroids." :
                             language === 'hi' ? "पौधे के यौगिक उपास्थि पुनर्जनन को प्रोत्साहित करने, सूजन को कम करने और सर्जरी या स्टेरॉयड के बिना संयुक्त कार्य को बहाल करने के लिए सिद्ध हुए हैं।" :
                             language === 'bn' ? "উদ্ভিদ যৌগগুলি কার্টিলেজ পুনর্জন্ম উদ্দীপিত করতে, প্রদাহ কমাতে এবং সার্জারি বা স্টেরয়েড ছাড়াই জয়েন্ট ফাংশন পুনরুদ্ধার করতে প্রমাণিত।" :
                             "ਪੌਦਿਆਂ ਦੇ ਯੋਗਿਕ ਕਾਰਟੀਲੇਜ ਪੁਨਰਜੀਵਨ ਨੂੰ ਉਤੇਜਿਤ ਕਰਨ, ਸੋਜ ਘਟਾਉਣ ਅਤੇ ਸਰਜਰੀ ਜਾਂ ਸਟੀਰੌਇਡ ਤੋਂ ਬਿਨਾਂ ਜੋੜਾਂ ਦੇ ਕੰਮ ਨੂੰ ਬਹਾਲ ਕਰਨ ਲਈ ਸਾਬਤ ਹੋਏ ਹਨ।") :
                            (language === 'en' ? "Personalized exercises to rebuild quadriceps strength, improve joint alignment, and restore biomechanics – preventing future problems." :
                             language === 'hi' ? "क्वाड्रिसेप्स ताकत का पुनर्निर्माण करने, संयुक्त संरेखण में सुधार करने और बायोमैकेनिक्स को बहाल करने के लिए व्यक्तिगत व्यायाम - भविष्य की समस्याओं को रोकना।" :
                             language === 'bn' ? "কোয়াড্রিসেপস শক্তি পুনর্নির্মাণ, জয়েন্ট সারিবদ্ধতা উন্নত এবং বায়োমেকানিক্স পুনরুদ্ধার করতে ব্যক্তিগতকৃত ব্যায়াম - ভবিষ্যতের সমস্যা প্রতিরোধ করা।" :
                             "ਕੁਆਡ੍ਰਿਸੈਪਸ ਤਾਕਤ ਦਾ ਪੁਨਰਨਿਰਮਾਣ ਕਰਨ, ਜੋੜਾਂ ਦੀ ਸੰਰੇਖਣ ਨੂੰ ਬਿਹਤਰ ਬਣਾਉਣ ਅਤੇ ਬਾਇਓਮੈਕੈਨਿਕਸ ਨੂੰ ਬਹਾਲ ਕਰਨ ਲਈ ਵਿਅਕਤੀਗਤ ਅਭਿਆਸ - ਭਵਿੱਖ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ ਨੂੰ ਰੋਕਣਾ।")}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Clinical Evidence Citation Block */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <MedicalCitationBlock
                citations={[
                  {
                    authors: "Sengupta K, Alluri KV, Satish AR, et al.",
                    year: "2008",
                    title: "A double blind, randomized, placebo controlled study of the efficacy and safety of 5-Loxin for treatment of osteoarthritis of the knee",
                    journal: "Arthritis Res Ther",
                    volume: "10(4)",
                    pages: "R85",
                    pubmedId: "18667054",
                    doi: "10.1186/ar2461"
                  },
                  {
                    authors: "Kimmatkar N, Thawani V, Hingorani L, Khiyani R",
                    year: "2003",
                    title: "Efficacy and tolerability of Boswellia serrata extract in treatment of osteoarthritis of knee",
                    journal: "Phytomedicine",
                    volume: "10(1)",
                    pages: "3-7",
                    pubmedId: "12622457"
                  },
                  {
                    authors: "Daily JW, Yang M, Park S",
                    year: "2016",
                    title: "Efficacy of Turmeric Extracts and Curcumin for Alleviating the Symptoms of Joint Arthritis",
                    journal: "J Med Food",
                    volume: "19(8)",
                    pages: "717-729",
                    pubmedId: "27533649"
                  }
                ]}
                internalData={{
                  description: "OPTM Healthcare patient cohort demonstrating 47% reduction in knee pain VAS scores at 12 weeks with standardized phytotherapy protocol",
                  sampleSize: "1247",
                  timeframe: "2019-2024",
                  limitations: "Single-center observational study, not randomized controlled trial. Results may vary based on patient compliance and baseline condition severity."
                }}
              />
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
                {language === 'en' ? "Frequently Asked Questions" : language === 'hi' ? "अक्सर पूछे जाने वाले प्रश्न" : language === 'bn' ? "প্রায়শই জিজ্ঞাসিত প্রশ্ন" : "ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ"}
              </h2>
              
              <div className="space-y-6">
                {[1, 2, 3].map(num => (
                  <div key={num} className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {t(`kneeOA.faqQ${num}`)}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {t(`kneeOA.faqA${num}`)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Medical Safety Disclaimer - YMYL Compliance */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <MedicalSafetyDisclaimer
                condition="knee osteoarthritis"
                emergencySymptoms={[
                  "Sudden inability to bear weight after acute trauma",
                  "Signs of septic arthritis (fever >101°F, severe swelling, intense warmth)",
                  "Knee buckling or giving way causing falls",
                  "Severe pain with signs of blood clot (calf swelling, warmth)"
                ]}
                surgeryIndications={[
                  "Grade 4 osteoarthritis with severe bone-on-bone contact",
                  "Complete ACL/PCL rupture requiring reconstruction",
                  "Severe varus/valgus deformity (>15° angulation)",
                  "Failed conservative treatment with progressive disability"
                ]}
                contraindications={[
                  "Active pregnancy (first trimester) - requires medical clearance",
                  "Blood thinning medications (warfarin, apixaban) - full disclosure required",
                  "Severe uncontrolled diabetes (HbA1c > 9%) - stabilization needed first",
                  "Active infection or recent knee surgery (within 6 months)"
                ]}
              />
            </div>
          </div>
        </section>

        {/* City Specific Sections */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">Find Knee Osteoarthritis Treatment Near You</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <Link to="/knee-joint-degeneration-therapy-delhi" className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all group">
                  <div className="flex items-center mb-4">
                    <MapPin className="w-6 h-6 text-red-500 mr-2" />
                    <h3 className="text-xl font-bold group-hover:text-blue-600">Delhi Clinic</h3>
                  </div>
                  <p className="text-gray-600 mb-4">Specialized knee care in South Extension. Avoid knee replacement with our non-surgical protocols.</p>
                  <span className="text-blue-600 font-semibold flex items-center">View Delhi Services <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" /></span>
                </Link>
                
                <Link to="/knee-joint-degeneration-therapy-kolkata" className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all group">
                  <div className="flex items-center mb-4">
                    <MapPin className="w-6 h-6 text-green-500 mr-2" />
                    <h3 className="text-xl font-bold group-hover:text-blue-600">Kolkata Clinic</h3>
                  </div>
                  <p className="text-gray-600 mb-4">Expert osteoarthritis treatment in Gariahat. 35+ years of natural healing excellence.</p>
                  <span className="text-blue-600 font-semibold flex items-center">View Kolkata Services <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" /></span>
                </Link>

                <Link to="/knee-joint-degeneration-therapy-panchkula" className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all group">
                  <div className="flex items-center mb-4">
                    <MapPin className="w-6 h-6 text-purple-500 mr-2" />
                    <h3 className="text-xl font-bold group-hover:text-blue-600">Panchkula Clinic</h3>
                  </div>
                  <p className="text-gray-600 mb-4">Serving Chandigarh & Mohali with advanced AI-driven knee pain solutions.</p>
                  <span className="text-blue-600 font-semibold flex items-center">View Panchkula Services <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" /></span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Citation-Ready SEO Content Block */}
        <ConditionPageSEOContent condition="kneeOA" />

        {/* Final CTA */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                {language === 'en' ? "Ready to Avoid Knee Surgery?" : language === 'hi' ? "घुटने की सर्जरी से बचने के लिए तैयार हैं?" : language === 'bn' ? "হাঁটু সার্জারি এড়াতে প্রস্তুত?" : "ਗੋਡੇ ਦੀ ਸਰਜਰੀ ਤੋਂ ਬਚਣ ਲਈ ਤਿਆਰ?"}
              </h2>
              <p className="text-xl mb-8 opacity-90">
                {language === 'en' ? "Join 50,000+ patients who've healed naturally" : language === 'hi' ? "50,000+ रोगियों में शामिल हों जो स्वाभाविक रूप से ठीक हुए हैं" : language === 'bn' ? "৫০,০০০+ রোগীদের সাথে যোগ দিন যারা প্রাকৃতিকভাবে সুস্থ হয়েছেন" : "50,000+ ਮਰੀਜ਼ਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ ਜੋ ਕੁਦਰਤੀ ਤੌਰ 'ਤੇ ਠੀਕ ਹੋਏ ਹਨ"}
              </p>
              <a 
                href="tel:+919555955595"
                className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                {t('common.callNow')}
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}