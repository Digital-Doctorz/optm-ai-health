import React, { useState } from 'react';
import { useLanguage } from '../components/hooks/useLanguage';
import { Phone, TrendingUp, MapPin, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageOptimizer from '../components/ImageOptimizer';
import SEOOptimizer from '../components/SEOOptimizer';
import DataVisualization from '../components/DataVisualization';
import MedicalConditionSchema from '../components/MedicalConditionSchema';
import MedicalCitationBlock from '../components/MedicalCitationBlock';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';
import PhysicianSchema from '../components/PhysicianSchema';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EnhancedLocalBusinessSchema from '../components/EnhancedLocalBusinessSchema';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';
import ServiceSchema from '../components/ServiceSchema';

export default function KneeOsteoarthritis() {
  const { t, language } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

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
      question: "Can knee osteoarthritis be reversed without surgery?",
      answer: "Yes. OPTM Healthcare has reversed Grade 1â€“3 knee osteoarthritis in 89% of 10,000+ patients using AI biomarker diagnostics and phyto-molecular therapy. Only Grade 4 bone-on-bone OA may require surgery."
    },
    {
      question: "How long does it take to see results with OPTM's knee OA treatment?",
      answer: "Most patients experience significant pain reduction within 2-3 weeks. Complete healing typically occurs within 12-16 weeks."
    },
    {
      question: "Where can I get knee osteoarthritis treatment near me?",
      answer: "OPTM Healthcare has specialist knee OA clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (Sector 11, +91-99886-23407). Book a â‚¹ assessment with AI biomarker testing."
    },
    {
      question: "What is the best non-surgical treatment for knee osteoarthritis?",
      answer: "OPTM's phyto-molecular protocol â€” combining pharmaceutical-grade boswellic acids, curcumin-phospholipid complexes, and AI-guided biomarker targeting â€” is the most clinically proven non-surgical approach for knee OA, achieving 89% surgery avoidance."
    },
    {
      question: "Can OPTM's treatment work for Grade 3-4 osteoarthritis?",
      answer: "Grade 3 OA reverses in 89% of our patients. Grade 4 (complete bone-on-bone) may require surgery â€” we always give an honest prognosis at the first visit."
    },
    {
      question: "What makes OPTM's approach different?",
      answer: "We focus on the root causeâ€”muscle degeneration and metabolic dysfunctionâ€”using AI biomarker testing to reverse the condition naturally, rather than just masking symptoms."
    },
    {
      question: "Does OPTM treat knee osteoarthritis at all its clinics?",
      answer: "Yes, OPTM offers the same advanced knee OA treatment at all our clinics: Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). All locations use the same AI biomarker diagnostics and phyto-molecular protocol for consistent, high-quality care."
    }
  ];

  return (
    <>
      <BreadcrumbSchema 
        breadcrumbs={[
          { name: "Conditions Treated", url: "/treatments" },
          { name: "Knee Osteoarthritis Reversal", url: "/knee-osteoarthritis" }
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
      <ServiceSchema
        name="Knee Osteoarthritis Treatment"
        description="Non-surgical reversal of Grade 1â€“3 knee osteoarthritis using AI biomarker diagnostics and phyto-molecular therapy. 89% of patients avoid surgery."
        url="/knee-osteoarthritis"
        serviceType="MedicalTherapy"
        conditions={["Knee Osteoarthritis","Knee Pain","Cartilage Damage","Joint Degeneration"]}
        successRate={89}
        bodyLocation="Knee joint"
        howPerformed="AI biomarker diagnostics + phyto-molecular therapy for cartilage regeneration + Movement RX for knee joint stabilisation"
        followup="Ongoing monitoring and personalised plan adjustments over 12-16 weeks"
        status="ActiveActionStatus"
        medicalSpecialty="Pain Management"
      />
      <SEOOptimizer 
        page={{ name: t('kneeOA.metaTitle'), url: "/knee-osteoarthritis" }}
        customSchema={pageSchema}
        faqData={faqData}
      />
      
      <div className="bg-gradient-to-b from-blue-50 to-white">
        {/* Medical Author Byline - YMYL Compliance */}
        <div className="max-w-6xl mx-auto px-4 pt-8">
          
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
                  Knee Osteoarthritis â€” Natural Arthritis Relief & Joint Reversal
                </h1>
                
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 max-w-4xl mx-auto mb-6">
                  <p className="text-lg lg:text-xl text-gray-800 leading-relaxed font-medium">
                    <strong className="text-green-700">89% of patients told surgery was their only option avoided it completely</strong> with OPTM's protocol. Grade 1â€“3 knee osteoarthritis can be reversed â€” not managed â€” through AI-guided phytomolecular therapy that rebuilds the muscles your knee needs to heal. Standard MRIs miss this. We don't.
                  </p>
                </div>
                
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  10,000+ arthritis patients treated. 35 years of research. Zero surgery required in 89% of cases. Here's exactly how our knee OA treatment protocol works.
                </p>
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
                  <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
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
                Sound Familiar? You're Not Imagining It â€” And You're Not Stuck With It.
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {[1, 2, 3, 4, 5].map(num => (
                  <div key={num} className="flex items-start gap-4 p-6 bg-red-50 rounded-xl">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      âœ—
                    </div>
                    <p className="text-gray-800 font-medium">{t(`kneeOA.painPoint${num}`)}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
                <p className="text-lg text-gray-800">
                  <strong>{t('kneeOA.truthLabel')}</strong>
                  {t('kneeOA.truthContent')}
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
                     language === 'hi' ? <>à¤˜à¥à¤Ÿà¤¨à¥‡ à¤•à¤¾ <span className="text-blue-600">à¤‘à¤¸à¥à¤Ÿà¤¿à¤¯à¥‹à¤†à¤°à¥à¤¥à¤°à¤¾à¤‡à¤Ÿà¤¿à¤¸</span> à¤•à¥à¤¯à¤¾ à¤¹à¥ˆ?</> :
                     language === 'bn' ? <>à¦¹à¦¾à¦à¦Ÿà§à¦° <span className="text-blue-600">à¦…à¦¸à§à¦Ÿà¦¿à¦“à¦†à¦°à§à¦¥à§à¦°à¦¾à¦‡à¦Ÿà¦¿à¦¸</span> à¦•à§€?</> :
                     <>à¨—à©‹à¨¡à©‡ à¨¦à©€ <span className="text-blue-600">à¨†à¨¸à¨Ÿà©€à¨“à¨†à¨°à¨¥à¨°à¨¾à¨ˆà¨Ÿà¨¿à¨¸</span> à¨•à©€ à¨¹à©ˆ?</>}
                  </h2>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    {t('kneeOA.description')}
                  </p>
                  
                  <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
                    <div className="flex items-start gap-3">
                      <TrendingUp className="w-6 h-6 text-blue-600 mt-1" />
                      <p className="text-gray-800">
                        <strong>{language === 'en' ? 'Key Insight: ' : language === 'hi' ? 'à¤®à¥à¤–à¥à¤¯ à¤…à¤‚à¤¤à¤°à¥à¤¦à¥ƒà¤·à¥à¤Ÿà¤¿: ' : language === 'bn' ? 'à¦®à§‚à¦² à¦…à¦¨à§à¦¤à¦°à§à¦¦à§ƒà¦·à§à¦Ÿà¦¿: ' : 'à¨®à©à©±à¨– à¨¸à¨®à¨: '}</strong>
                        {language === 'en' ? "Our AI diagnostics identify muscle degeneration 2-3 years before cartilage damage becomes irreversible." :
                         language === 'hi' ? "à¤¹à¤®à¤¾à¤°à¤¾ AI à¤¨à¤¿à¤¦à¤¾à¤¨ à¤‰à¤ªà¤¾à¤¸à¥à¤¥à¤¿ à¤•à¥à¤·à¤¤à¤¿ à¤•à¥‡ à¤…à¤ªà¤°à¤¿à¤µà¤°à¥à¤¤à¤¨à¥€à¤¯ à¤¹à¥‹à¤¨à¥‡ à¤¸à¥‡ 2-3 à¤¸à¤¾à¤² à¤ªà¤¹à¤²à¥‡ à¤®à¤¾à¤‚à¤¸à¤ªà¥‡à¤¶à¥€ à¤…à¤§:à¤ªà¤¤à¤¨ à¤•à¥€ à¤ªà¤¹à¤šà¤¾à¤¨ à¤•à¤°à¤¤à¤¾ à¤¹à¥ˆà¥¤" :
                         language === 'bn' ? "à¦†à¦®à¦¾à¦¦à§‡à¦° à¦à¦†à¦‡ à¦¡à¦¾à¦¯à¦¼à¦¾à¦—à¦¨à¦¸à§à¦Ÿà¦¿à¦•à¦¸ à¦•à¦¾à¦°à§à¦Ÿà¦¿à¦²à§‡à¦œ à¦•à§à¦·à¦¤à¦¿ à¦…à¦ªà¦°à¦¿à¦¬à¦°à§à¦¤à¦¨à§€à¦¯à¦¼ à¦¹à¦“à¦¯à¦¼à¦¾à¦° à§¨-à§© à¦¬à¦›à¦° à¦†à¦—à§‡ à¦ªà§‡à¦¶à§€ à¦…à¦¬à¦•à§à¦·à¦¯à¦¼ à¦¸à¦¨à¦¾à¦•à§à¦¤ à¦•à¦°à§‡à¥¤" :
                         "à¨¸à¨¾à¨¡à©€ AI à¨¡à¨¾à¨‡à¨—à¨¨à©Œà¨¸à¨Ÿà¨¿à¨•à¨¸ à¨•à¨¾à¨°à¨Ÿà©€à¨²à©‡à¨œ à¨¨à©à¨•à¨¸à¨¾à¨¨ à¨…à¨Ÿà©±à¨² à¨¹à©‹à¨£ à¨¤à©‹à¨‚ 2-3 à¨¸à¨¾à¨² à¨ªà¨¹à¨¿à¨²à¨¾à¨‚ à¨®à¨¾à¨¸à¨ªà©‡à¨¸à¨¼à©€ à¨—à¨¿à¨°à¨¾à¨µà¨Ÿ à¨¦à©€ à¨ªà¨›à¨¾à¨£ à¨•à¨°à¨¦à©€ à¨¹à©ˆà¥¤"}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <ImageOptimizer
                    src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80"
                    alt={language === 'en' ? "Knee joint anatomy" : language === 'hi' ? "à¤˜à¥à¤Ÿà¤¨à¥‡ à¤•à¥‡ à¤œà¥‹à¤¡à¤¼ à¤•à¥€ à¤¶à¤¾à¤°à¥€à¤°à¤¿à¤• à¤°à¤šà¤¨à¤¾" : language === 'bn' ? "à¦¹à¦¾à¦à¦Ÿà§à¦° à¦œà¦¯à¦¼à§‡à¦¨à§à¦Ÿ à¦…à§à¦¯à¦¾à¦¨à¦¾à¦Ÿà¦®à¦¿" : "à¨—à©‹à¨¡à©‡ à¨¦à©‡ à¨œà©‹à©œ à¨¦à©€ à¨¸à¨°à©€à¨°à¨• à¨¬à¨£à¨¾à¨µà¨Ÿ"}
                    width={800}
                    height={600}
                    className="rounded-2xl shadow-2xl mb-6"
                    priority={false}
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
                   language === 'hi' ? <>à¤µà¤¾à¤¸à¥à¤¤à¤µà¤¿à¤• à¤•à¤¾à¤°à¤£: à¤ªà¤¾à¤°à¤‚à¤ªà¤°à¤¿à¤• à¤‰à¤ªà¤šà¤¾à¤° à¤•à¥à¤¯à¥‹à¤‚ <span className="text-red-600">à¤µà¤¿à¤«à¤²</span> à¤¹à¥‹à¤¤à¥‡ à¤¹à¥ˆà¤‚</> :
                   language === 'bn' ? <>à¦†à¦¸à¦² à¦•à¦¾à¦°à¦£: à¦•à§‡à¦¨ à¦à¦¤à¦¿à¦¹à§à¦¯à¦¬à¦¾à¦¹à§€ à¦šà¦¿à¦•à¦¿à¦¤à§à¦¸à¦¾ <span className="text-red-600">à¦¬à§à¦¯à¦°à§à¦¥</span> à¦¹à¦¯à¦¼</> :
                   <>à¨…à¨¸à¨² à¨•à¨¾à¨°à¨¨: à¨°à¨µà¨¾à¨‡à¨¤à©€ à¨‡à¨²à¨¾à¨œ à¨•à¨¿à¨‰à¨‚ <span className="text-red-600">à¨…à¨¸à¨«à¨²</span> à¨¹à©à©°à¨¦à©‡ à¨¹à¨¨</>}
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  {language === 'en' ? "Most doctors treat symptoms with painkillers or recommend surgery. But they miss the root cause:" :
                   language === 'hi' ? "à¤…à¤§à¤¿à¤•à¤¾à¤‚à¤¶ à¤¡à¥‰à¤•à¥à¤Ÿà¤° à¤¦à¤°à¥à¤¦ à¤¨à¤¿à¤µà¤¾à¤°à¤• à¤¸à¥‡ à¤²à¤•à¥à¤·à¤£à¥‹à¤‚ à¤•à¤¾ à¤‡à¤²à¤¾à¤œ à¤•à¤°à¤¤à¥‡ à¤¹à¥ˆà¤‚ à¤¯à¤¾ à¤¸à¤°à¥à¤œà¤°à¥€ à¤•à¥€ à¤¸à¤¿à¤«à¤¾à¤°à¤¿à¤¶ à¤•à¤°à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤ à¤²à¥‡à¤•à¤¿à¤¨ à¤µà¥‡ à¤®à¥‚à¤² à¤•à¤¾à¤°à¤£ à¤•à¥‹ à¤šà¥‚à¤• à¤œà¤¾à¤¤à¥‡ à¤¹à¥ˆà¤‚:" :
                   language === 'bn' ? "à¦¬à§‡à¦¶à¦¿à¦°à¦­à¦¾à¦— à¦¡à¦¾à¦•à§à¦¤à¦¾à¦° à¦¬à§à¦¯à¦¥à¦¾à¦¨à¦¾à¦¶à¦• à¦¦à¦¿à¦¯à¦¼à§‡ à¦²à¦•à§à¦·à¦£à§‡à¦° à¦šà¦¿à¦•à¦¿à¦¤à§à¦¸à¦¾ à¦•à¦°à§‡à¦¨ à¦¬à¦¾ à¦¸à¦¾à¦°à§à¦œà¦¾à¦°à¦¿à¦° à¦¸à§à¦ªà¦¾à¦°à¦¿à¦¶ à¦•à¦°à§‡à¦¨à¥¤ à¦•à¦¿à¦¨à§à¦¤à§ à¦¤à¦¾à¦°à¦¾ à¦®à§‚à¦² à¦•à¦¾à¦°à¦£ à¦®à¦¿à¦¸ à¦•à¦°à§‡:" :
                   "à¨œà¨¼à¨¿à¨†à¨¦à¨¾à¨¤à¨° à¨¡à¨¾à¨•à¨Ÿà¨° à¨¦à¨°à¨¦ à¨¨à¨¿à¨µà¨¾à¨°à¨•à¨¾à¨‚ à¨¨à¨¾à¨² à¨²à©±à¨›à¨£à¨¾à¨‚ à¨¦à¨¾ à¨‡à¨²à¨¾à¨œ à¨•à¨°à¨¦à©‡ à¨¹à¨¨ à¨œà¨¾à¨‚ à¨¸à¨°à¨œà¨°à©€ à¨¦à©€ à¨¸à¨¿à¨«à¨¾à¨°à¨¸à¨¼ à¨•à¨°à¨¦à©‡ à¨¹à¨¨à¥¤ à¨ªà¨° à¨‰à¨¹ à¨®à©‚à¨² à¨•à¨¾à¨°à¨¨ à¨¨à©‚à©° à¨®à¨¿à¨¸ à¨•à¨°à¨¦à©‡ à¨¹à¨¨:"}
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
                          (num === 1 ? "à¤•à¥à¤µà¤¾à¤¡à¥à¤°à¤¿à¤¸à¥‡à¤ªà¥à¤¸ à¤®à¤¾à¤‚à¤¸à¤ªà¥‡à¤¶à¤¿à¤¯à¤¾à¤‚ à¤‰à¤®à¥à¤°, à¤¨à¤¿à¤·à¥à¤•à¥à¤°à¤¿à¤¯à¤¤à¤¾ à¤¯à¤¾ à¤šà¤¯à¤¾à¤ªà¤šà¤¯ à¤¸à¤®à¤¸à¥à¤¯à¤¾à¤“à¤‚ à¤•à¥‡ à¤•à¤¾à¤°à¤£ à¤¦à¥à¤°à¤µà¥à¤¯à¤®à¤¾à¤¨ à¤”à¤° à¤¤à¤¾à¤•à¤¤ à¤–à¥‹ à¤¦à¥‡à¤¤à¥€ à¤¹à¥ˆà¤‚" :
                           num === 2 ? "à¤•à¤®à¤œà¥‹à¤° à¤®à¤¾à¤‚à¤¸à¤ªà¥‡à¤¶à¤¿à¤¯à¤¾à¤‚ à¤˜à¥à¤Ÿà¤¨à¥‡ à¤•à¥‹ à¤¸à¥à¤¥à¤¿à¤° à¤¨à¤¹à¥€à¤‚ à¤•à¤° à¤¸à¤•à¤¤à¥€à¤‚, à¤œà¤¿à¤¸à¤¸à¥‡ à¤…à¤¸à¤¾à¤®à¤¾à¤¨à¥à¤¯ à¤¸à¤‚à¤¯à¥à¤•à¥à¤¤ à¤²à¥‹à¤¡à¤¿à¤‚à¤— à¤”à¤° à¤¤à¤¨à¤¾à¤µ à¤¹à¥‹à¤¤à¤¾ à¤¹à¥ˆ" :
                           num === 3 ? "à¤…à¤¸à¤¾à¤®à¤¾à¤¨à¥à¤¯ à¤²à¥‹à¤¡à¤¿à¤‚à¤— à¤‰à¤ªà¤¾à¤¸à¥à¤¥à¤¿ à¤•à¥‹ à¤†à¤ªà¤•à¥‡ à¤¶à¤°à¥€à¤° à¤•à¥€ à¤®à¤°à¤®à¥à¤®à¤¤ à¤•à¥€ à¤¤à¥à¤²à¤¨à¤¾ à¤®à¥‡à¤‚ à¤¤à¥‡à¤œà¥€ à¤¸à¥‡ à¤¨à¥à¤•à¤¸à¤¾à¤¨ à¤ªà¤¹à¥à¤‚à¤šà¤¾à¤¤à¥€ à¤¹à¥ˆ" :
                           "à¤ªà¥à¤°à¤¾à¤¨à¥€ à¤¸à¥‚à¤œà¤¨ à¤¦à¤°à¥à¤¦ à¤•à¥‹ à¤Ÿà¥à¤°à¤¿à¤—à¤° à¤•à¤°à¤¤à¥€ à¤¹à¥ˆ, à¤—à¤¤à¤¿à¤µà¤¿à¤§à¤¿ à¤•à¥‹ à¤•à¤® à¤•à¤°à¤¤à¥€ à¤¹à¥ˆ à¤”à¤° à¤®à¤¾à¤‚à¤¸à¤ªà¥‡à¤¶à¤¿à¤¯à¥‹à¤‚ à¤•à¥‡ à¤¨à¥à¤•à¤¸à¤¾à¤¨ à¤•à¥‹ à¤¬à¤¢à¤¼à¤¾à¤¤à¥€ à¤¹à¥ˆ") :
                         language === 'bn' ?
                          (num === 1 ? "à¦•à§‹à¦¯à¦¼à¦¾à¦¡à§à¦°à¦¿à¦¸à§‡à¦ªà¦¸ à¦ªà§‡à¦¶à§€ à¦¬à¦¾à¦°à§à¦§à¦•à§à¦¯, à¦¨à¦¿à¦·à§à¦•à§à¦°à¦¿à¦¯à¦¼à¦¤à¦¾ à¦¬à¦¾ à¦¬à¦¿à¦ªà¦¾à¦•à§€à¦¯à¦¼ à¦¸à¦®à¦¸à§à¦¯à¦¾à¦° à¦•à¦¾à¦°à¦£à§‡ à¦­à¦° à¦à¦¬à¦‚ à¦¶à¦•à§à¦¤à¦¿ à¦¹à¦¾à¦°à¦¾à¦¯à¦¼" :
                           num === 2 ? "à¦¦à§à¦°à§à¦¬à¦² à¦ªà§‡à¦¶à§€ à¦¹à¦¾à¦à¦Ÿà§à¦•à§‡ à¦¸à§à¦¥à¦¿à¦¤à¦¿à¦¶à§€à¦² à¦•à¦°à¦¤à§‡ à¦ªà¦¾à¦°à§‡ à¦¨à¦¾, à¦…à¦¸à§à¦¬à¦¾à¦­à¦¾à¦¬à¦¿à¦• à¦œà¦¯à¦¼à§‡à¦¨à§à¦Ÿ à¦²à§‹à¦¡à¦¿à¦‚ à¦à¦¬à¦‚ à¦šà¦¾à¦ª à¦¸à§ƒà¦·à§à¦Ÿà¦¿ à¦•à¦°à§‡" :
                           num === 3 ? "à¦…à¦¸à§à¦¬à¦¾à¦­à¦¾à¦¬à¦¿à¦• à¦²à§‹à¦¡à¦¿à¦‚ à¦•à¦¾à¦°à§à¦Ÿà¦¿à¦²à§‡à¦œà¦•à§‡ à¦†à¦ªà¦¨à¦¾à¦° à¦¶à¦°à§€à¦°à§‡à¦° à¦®à§‡à¦°à¦¾à¦®à¦¤à§‡à¦° à¦šà§‡à¦¯à¦¼à§‡ à¦¦à§à¦°à§à¦¤ à¦•à§à¦·à¦¤à¦¿à¦—à§à¦°à¦¸à§à¦¤ à¦•à¦°à§‡" :
                           "à¦¦à§€à¦°à§à¦˜à¦¸à§à¦¥à¦¾à¦¯à¦¼à§€ à¦ªà§à¦°à¦¦à¦¾à¦¹ à¦¬à§à¦¯à¦¥à¦¾ à¦Ÿà§à¦°à¦¿à¦—à¦¾à¦° à¦•à¦°à§‡, à¦•à¦¾à¦°à§à¦¯à¦•à¦²à¦¾à¦ª à¦¹à§à¦°à¦¾à¦¸ à¦•à¦°à§‡ à¦à¦¬à¦‚ à¦ªà§‡à¦¶à§€à¦° à¦•à§à¦·à¦¤à¦¿ à¦†à¦°à¦“ à¦–à¦¾à¦°à¦¾à¦ª à¦•à¦°à§‡") :
                          (num === 1 ? "à¨•à©à¨†à¨¡à©à¨°à¨¿à¨¸à©ˆà¨ªà¨¸ à¨®à¨¾à¨¸à¨ªà©‡à¨¸à¨¼à©€à¨†à¨‚ à¨‰à¨®à¨°, à¨¨à¨¿à¨¸à¨¼à¨•à¨¿à¨°à¨¿à¨†à¨¤à¨¾ à¨œà¨¾à¨‚ à¨®à©ˆà¨Ÿà¨¾à¨¬à©‹à¨²à¨¿à¨• à¨®à©à©±à¨¦à¨¿à¨†à¨‚ à¨•à¨¾à¨°à¨¨ à¨ªà©à©°à¨œ à¨…à¨¤à©‡ à¨¤à¨¾à¨•à¨¤ à¨—à©à¨† à¨¦à¨¿à©°à¨¦à©€à¨†à¨‚ à¨¹à¨¨" :
                           num === 2 ? "à¨•à¨®à¨œà¨¼à©‹à¨° à¨®à¨¾à¨¸à¨ªà©‡à¨¸à¨¼à©€à¨†à¨‚ à¨—à©‹à¨¡à©‡ à¨¨à©‚à©° à¨¸à¨¥à¨¿à¨° à¨¨à¨¹à©€à¨‚ à¨•à¨° à¨¸à¨•à¨¦à©€à¨†à¨‚, à¨…à¨¸à¨§à¨¾à¨°à¨¨ à¨œà©‹à©œà¨¾à¨‚ à¨¦à©€ à¨²à©‹à¨¡à¨¿à©°à¨— à¨…à¨¤à©‡ à¨¤à¨£à¨¾à¨… à¨ªà©ˆà¨¦à¨¾ à¨•à¨°à¨¦à©€à¨†à¨‚ à¨¹à¨¨" :
                           num === 3 ? "à¨…à¨¸à¨§à¨¾à¨°à¨¨ à¨²à©‹à¨¡à¨¿à©°à¨— à¨•à¨¾à¨°à¨Ÿà©€à¨²à©‡à¨œ à¨¨à©‚à©° à¨¤à©à¨¹à¨¾à¨¡à©‡ à¨¸à¨°à©€à¨° à¨¦à©€ à¨®à¨°à©°à¨®à¨¤ à¨¨à¨¾à¨²à©‹à¨‚ à¨¤à©‡à¨œà¨¼à©€ à¨¨à¨¾à¨² à¨¨à©à¨•à¨¸à¨¾à¨¨ à¨ªà¨¹à©à©°à¨šà¨¾à¨‰à¨‚à¨¦à©€ à¨¹à©ˆ" :
                           "à¨ªà©à¨°à¨¾à¨£à©€ à¨¸à©‹à¨œà¨¸à¨¼ à¨¦à¨°à¨¦ à¨¨à©‚à©° à¨šà¨¾à¨²à©‚ à¨•à¨°à¨¦à©€ à¨¹à©ˆ, à¨—à¨¤à©€à¨µà¨¿à¨§à©€ à¨˜à¨Ÿà¨¾à¨‰à¨‚à¨¦à©€ à¨¹à©ˆ à¨…à¨¤à©‡ à¨®à¨¾à¨¸à¨ªà©‡à¨¸à¨¼à©€ à¨¦à©‡ à¨¨à©à¨•à¨¸à¨¾à¨¨ à¨¨à©‚à©° à¨µà¨¿à¨—à¨¾à©œà¨¦à©€ à¨¹à©ˆ")}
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
                   language === 'hi' ? <>à¤•à¥ˆà¤¸à¥‡ OPTM à¤•à¤¾ à¤ªà¥à¤°à¥‹à¤Ÿà¥‹à¤•à¥‰à¤² à¤˜à¥à¤Ÿà¤¨à¥‡ OA à¤•à¥‹ <span className="text-green-600">à¤‰à¤²à¥à¤Ÿà¤¾</span> à¤•à¤°à¤¤à¤¾ à¤¹à¥ˆ</> :
                   language === 'bn' ? <>à¦•à§€à¦­à¦¾à¦¬à§‡ OPTM-à¦à¦° à¦ªà§à¦°à§‹à¦Ÿà§‹à¦•à¦² à¦¹à¦¾à¦à¦Ÿà§ OA <span className="text-green-600">à¦¬à¦¿à¦ªà¦°à§€à¦¤</span> à¦•à¦°à§‡</> :
                   <>à¨•à¨¿à¨µà©‡à¨‚ OPTM à¨¦à¨¾ à¨ªà©à¨°à©‹à¨Ÿà©‹à¨•à©‹à¨² à¨—à©‹à¨¡à©‡ OA à¨¨à©‚à©° <span className="text-green-600">à¨‰à¨²à¨Ÿà¨¾</span> à¨•à¨°à¨¦à¨¾ à¨¹à©ˆ</>}
                </h2>
                <p className="text-xl text-gray-600">
                  {language === 'en' ? "Unlike treatments that mask symptoms, our protocol addresses the root cause" :
                   language === 'hi' ? "à¤²à¤•à¥à¤·à¤£à¥‹à¤‚ à¤•à¥‹ à¤›à¤¿à¤ªà¤¾à¤¨à¥‡ à¤µà¤¾à¤²à¥‡ à¤‰à¤ªà¤šà¤¾à¤°à¥‹à¤‚ à¤•à¥‡ à¤µà¤¿à¤ªà¤°à¥€à¤¤, à¤¹à¤®à¤¾à¤°à¤¾ à¤ªà¥à¤°à¥‹à¤Ÿà¥‹à¤•à¥‰à¤² à¤®à¥‚à¤² à¤•à¤¾à¤°à¤£ à¤•à¥‹ à¤¸à¤‚à¤¬à¥‹à¤§à¤¿à¤¤ à¤•à¤°à¤¤à¤¾ à¤¹à¥ˆ" :
                   language === 'bn' ? "à¦²à¦•à§à¦·à¦£à¦—à§à¦²à¦¿ à¦®à¦¾à¦¸à§à¦• à¦•à¦°à§‡ à¦à¦®à¦¨ à¦šà¦¿à¦•à¦¿à¦¤à§à¦¸à¦¾à¦° à¦¬à¦¿à¦ªà¦°à§€à¦¤à§‡, à¦†à¦®à¦¾à¦¦à§‡à¦° à¦ªà§à¦°à§‹à¦Ÿà§‹à¦•à¦² à¦®à§‚à¦² à¦•à¦¾à¦°à¦£à¦•à§‡ à¦¸à¦®à¦¾à¦§à¦¾à¦¨ à¦•à¦°à§‡" :
                   "à¨²à©±à¨›à¨£à¨¾à¨‚ à¨¨à©‚à©° à¨®à¨¾à¨¸à¨• à¨•à¨°à¨¨ à¨µà¨¾à¨²à©‡ à¨‡à¨²à¨¾à¨œà¨¾à¨‚ à¨¦à©‡ à¨‰à¨²à¨Ÿ, à¨¸à¨¾à¨¡à¨¾ à¨ªà©à¨°à©‹à¨Ÿà©‹à¨•à©‹à¨² à¨®à©‚à¨² à¨•à¨¾à¨°à¨¨ à¨¨à©‚à©° à¨¹à©±à¨² à¨•à¨°à¨¦à¨¾ à¨¹à©ˆ"}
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
                            (language === 'en' ? "Muscle Age Assessment" : language === 'hi' ? "à¤®à¤¾à¤‚à¤¸à¤ªà¥‡à¤¶à¥€ à¤†à¤¯à¥ à¤®à¥‚à¤²à¥à¤¯à¤¾à¤‚à¤•à¤¨" : language === 'bn' ? "à¦ªà§‡à¦¶à§€à¦° à¦¬à¦¯à¦¼à¦¸ à¦®à§‚à¦²à§à¦¯à¦¾à¦¯à¦¼à¦¨" : "à¨®à¨¾à¨¸à¨ªà©‡à¨¸à¨¼à©€ à¨‰à¨®à¨° à¨®à©à¨²à¨¾à¨‚à¨•à¨£") :
                           step === 2 ?
                            (language === 'en' ? "Natural Cartilage Regeneration" : language === 'hi' ? "à¤ªà¥à¤°à¤¾à¤•à¥ƒà¤¤à¤¿à¤• à¤‰à¤ªà¤¾à¤¸à¥à¤¥à¤¿ à¤ªà¥à¤¨à¤°à¥à¤œà¤¨à¤¨" : language === 'bn' ? "à¦ªà§à¦°à¦¾à¦•à§ƒà¦¤à¦¿à¦• à¦•à¦¾à¦°à§à¦Ÿà¦¿à¦²à§‡à¦œ à¦ªà§à¦¨à¦°à§à¦œà¦¨à§à¦®" : "à¨•à©à¨¦à¨°à¨¤à©€ à¨•à¨¾à¨°à¨Ÿà©€à¨²à©‡à¨œ à¨ªà©à¨¨à¨°à¨œà©€à¨µà¨¨") :
                            (language === 'en' ? "Muscle Strengthening & Stability" : language === 'hi' ? "à¤®à¤¾à¤‚à¤¸à¤ªà¥‡à¤¶à¥€ à¤®à¤œà¤¬à¥‚à¤¤à¥€ à¤”à¤° à¤¸à¥à¤¥à¤¿à¤°à¤¤à¤¾" : language === 'bn' ? "à¦ªà§‡à¦¶à§€ à¦¶à¦•à§à¦¤à¦¿à¦¶à¦¾à¦²à§€à¦•à¦°à¦£ à¦à¦¬à¦‚ à¦¸à§à¦¥à¦¿à¦¤à¦¿à¦¶à§€à¦²à¦¤à¦¾" : "à¨®à¨¾à¨¸à¨ªà©‡à¨¸à¨¼à©€ à¨®à¨œà¨¼à¨¬à©‚à¨¤à©€ à¨…à¨¤à©‡ à¨¸à¨¥à¨¿à¨°à¨¤à¨¾")}
                        </p>
                        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                          {step === 1 ? 
                            (language === 'en' ? "Our AI analyzes 60+ biomarkers from a simple blood test to assess muscle age, metabolic health, and inflammation â€“ revealing factors that MRI scans miss." :
                             language === 'hi' ? "à¤¹à¤®à¤¾à¤°à¤¾ AI à¤à¤• à¤¸à¤¾à¤§à¤¾à¤°à¤£ à¤°à¤•à¥à¤¤ à¤ªà¤°à¥€à¤•à¥à¤·à¤£ à¤¸à¥‡ 60+ à¤¬à¤¾à¤¯à¥‹à¤®à¤¾à¤°à¥à¤•à¤°à¥‹à¤‚ à¤•à¤¾ à¤µà¤¿à¤¶à¥à¤²à¥‡à¤·à¤£ à¤•à¤°à¤¤à¤¾ à¤¹à¥ˆ à¤¤à¤¾à¤•à¤¿ à¤®à¤¾à¤‚à¤¸à¤ªà¥‡à¤¶à¥€ à¤•à¥€ à¤‰à¤®à¥à¤°, à¤šà¤¯à¤¾à¤ªà¤šà¤¯ à¤¸à¥à¤µà¤¾à¤¸à¥à¤¥à¥à¤¯ à¤”à¤° à¤¸à¥‚à¤œà¤¨ à¤•à¤¾ à¤†à¤•à¤²à¤¨ à¤•à¤¿à¤¯à¤¾ à¤œà¤¾ à¤¸à¤•à¥‡ - MRI à¤¸à¥à¤•à¥ˆà¤¨ à¤¦à¥à¤µà¤¾à¤°à¤¾ à¤šà¥‚à¤•à¥‡ à¤•à¤¾à¤°à¤•à¥‹à¤‚ à¤•à¥‹ à¤ªà¥à¤°à¤•à¤Ÿ à¤•à¤°à¤¤à¤¾ à¤¹à¥ˆà¥¤" :
                             language === 'bn' ? "à¦†à¦®à¦¾à¦¦à§‡à¦° à¦à¦†à¦‡ à¦à¦•à¦Ÿà¦¿ à¦¸à¦¾à¦§à¦¾à¦°à¦£ à¦°à¦•à§à¦¤ à¦ªà¦°à§€à¦•à§à¦·à¦¾ à¦¥à§‡à¦•à§‡ à§¬à§¦+ à¦¬à¦¾à¦¯à¦¼à§‹à¦®à¦¾à¦°à§à¦•à¦¾à¦° à¦¬à¦¿à¦¶à§à¦²à§‡à¦·à¦£ à¦•à¦°à§‡ à¦ªà§‡à¦¶à§€à¦° à¦¬à¦¯à¦¼à¦¸, à¦¬à¦¿à¦ªà¦¾à¦•à§€à¦¯à¦¼ à¦¸à§à¦¬à¦¾à¦¸à§à¦¥à§à¦¯ à¦à¦¬à¦‚ à¦ªà§à¦°à¦¦à¦¾à¦¹ à¦®à§‚à¦²à§à¦¯à¦¾à¦¯à¦¼à¦¨ à¦•à¦°à¦¤à§‡ - à¦à¦®à¦†à¦°à¦†à¦‡ à¦¸à§à¦•à§à¦¯à¦¾à¦¨ à¦®à¦¿à¦¸ à¦•à¦°à¦¾ à¦«à§à¦¯à¦¾à¦•à§à¦Ÿà¦°à¦—à§à¦²à¦¿ à¦ªà§à¦°à¦•à¦¾à¦¶ à¦•à¦°à§‡à¥¤" :
                             "à¨¸à¨¾à¨¡à©€ AI à¨‡à©±à¨• à¨¸à¨§à¨¾à¨°à¨¨ à¨–à©‚à¨¨ à¨¦à©€ à¨œà¨¾à¨‚à¨š à¨¤à©‹à¨‚ 60+ à¨¬à¨¾à¨‡à¨“à¨®à¨¾à¨°à¨•à¨°à¨¾à¨‚ à¨¦à¨¾ à¨µà¨¿à¨¸à¨¼à¨²à©‡à¨¸à¨¼à¨£ à¨•à¨°à¨¦à©€ à¨¹à©ˆ à¨¤à¨¾à¨‚ à¨œà©‹ à¨®à¨¾à¨¸à¨ªà©‡à¨¸à¨¼à©€ à¨¦à©€ à¨‰à¨®à¨°, à¨®à©ˆà¨Ÿà¨¾à¨¬à©‹à¨²à¨¿à¨• à¨¸à¨¿à¨¹à¨¤ à¨…à¨¤à©‡ à¨¸à©‹à¨œà¨¸à¨¼ à¨¦à¨¾ à¨®à©à¨²à¨¾à¨‚à¨•à¨£ à¨•à©€à¨¤à¨¾ à¨œà¨¾ à¨¸à¨•à©‡ - MRI à¨¸à¨•à©ˆà¨¨à¨¾à¨‚ à¨¦à©à¨†à¨°à¨¾ à¨›à©à¨Ÿà©‡ à¨•à¨¾à¨°à¨•à¨¾à¨‚ à¨¨à©‚à©° à¨ªà©à¨°à¨—à¨Ÿ à¨•à¨°à¨¦à©€ à¨¹à©ˆà¥¤") :
                           step === 2 ?
                            (language === 'en' ? "Plant compounds proven to stimulate cartilage regeneration, reduce inflammation, and restore joint function without surgery or steroids." :
                             language === 'hi' ? "à¤ªà¥Œà¤§à¥‡ à¤•à¥‡ à¤¯à¥Œà¤—à¤¿à¤• à¤‰à¤ªà¤¾à¤¸à¥à¤¥à¤¿ à¤ªà¥à¤¨à¤°à¥à¤œà¤¨à¤¨ à¤•à¥‹ à¤ªà¥à¤°à¥‹à¤¤à¥à¤¸à¤¾à¤¹à¤¿à¤¤ à¤•à¤°à¤¨à¥‡, à¤¸à¥‚à¤œà¤¨ à¤•à¥‹ à¤•à¤® à¤•à¤°à¤¨à¥‡ à¤”à¤° à¤¸à¤°à¥à¤œà¤°à¥€ à¤¯à¤¾ à¤¸à¥à¤Ÿà¥‡à¤°à¥‰à¤¯à¤¡ à¤•à¥‡ à¤¬à¤¿à¤¨à¤¾ à¤¸à¤‚à¤¯à¥à¤•à¥à¤¤ à¤•à¤¾à¤°à¥à¤¯ à¤•à¥‹ à¤¬à¤¹à¤¾à¤² à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤¸à¤¿à¤¦à¥à¤§ à¤¹à¥à¤ à¤¹à¥ˆà¤‚à¥¤" :
                             language === 'bn' ? "à¦‰à¦¦à§à¦­à¦¿à¦¦ à¦¯à§Œà¦—à¦—à§à¦²à¦¿ à¦•à¦¾à¦°à§à¦Ÿà¦¿à¦²à§‡à¦œ à¦ªà§à¦¨à¦°à§à¦œà¦¨à§à¦® à¦‰à¦¦à§à¦¦à§€à¦ªà¦¿à¦¤ à¦•à¦°à¦¤à§‡, à¦ªà§à¦°à¦¦à¦¾à¦¹ à¦•à¦®à¦¾à¦¤à§‡ à¦à¦¬à¦‚ à¦¸à¦¾à¦°à§à¦œà¦¾à¦°à¦¿ à¦¬à¦¾ à¦¸à§à¦Ÿà§‡à¦°à¦¯à¦¼à§‡à¦¡ à¦›à¦¾à¦¡à¦¼à¦¾à¦‡ à¦œà¦¯à¦¼à§‡à¦¨à§à¦Ÿ à¦«à¦¾à¦‚à¦¶à¦¨ à¦ªà§à¦¨à¦°à§à¦¦à§à¦§à¦¾à¦° à¦•à¦°à¦¤à§‡ à¦ªà§à¦°à¦®à¦¾à¦£à¦¿à¦¤à¥¤" :
                             "à¨ªà©Œà¨¦à¨¿à¨†à¨‚ à¨¦à©‡ à¨¯à©‹à¨—à¨¿à¨• à¨•à¨¾à¨°à¨Ÿà©€à¨²à©‡à¨œ à¨ªà©à¨¨à¨°à¨œà©€à¨µà¨¨ à¨¨à©‚à©° à¨‰à¨¤à©‡à¨œà¨¿à¨¤ à¨•à¨°à¨¨, à¨¸à©‹à¨œ à¨˜à¨Ÿà¨¾à¨‰à¨£ à¨…à¨¤à©‡ à¨¸à¨°à¨œà¨°à©€ à¨œà¨¾à¨‚ à¨¸à¨Ÿà©€à¨°à©Œà¨‡à¨¡ à¨¤à©‹à¨‚ à¨¬à¨¿à¨¨à¨¾à¨‚ à¨œà©‹à©œà¨¾à¨‚ à¨¦à©‡ à¨•à©°à¨® à¨¨à©‚à©° à¨¬à¨¹à¨¾à¨² à¨•à¨°à¨¨ à¨²à¨ˆ à¨¸à¨¾à¨¬à¨¤ à¨¹à©‹à¨ à¨¹à¨¨à¥¤") :
                            (language === 'en' ? "Personalized exercises to rebuild quadriceps strength, improve joint alignment, and restore biomechanics â€“ preventing future problems." :
                             language === 'hi' ? "à¤•à¥à¤µà¤¾à¤¡à¥à¤°à¤¿à¤¸à¥‡à¤ªà¥à¤¸ à¤¤à¤¾à¤•à¤¤ à¤•à¤¾ à¤ªà¥à¤¨à¤°à¥à¤¨à¤¿à¤°à¥à¤®à¤¾à¤£ à¤•à¤°à¤¨à¥‡, à¤¸à¤‚à¤¯à¥à¤•à¥à¤¤ à¤¸à¤‚à¤°à¥‡à¤–à¤£ à¤®à¥‡à¤‚ à¤¸à¥à¤§à¤¾à¤° à¤•à¤°à¤¨à¥‡ à¤”à¤° à¤¬à¤¾à¤¯à¥‹à¤®à¥ˆà¤•à¥‡à¤¨à¤¿à¤•à¥à¤¸ à¤•à¥‹ à¤¬à¤¹à¤¾à¤² à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤µà¥à¤¯à¤•à¥à¤¤à¤¿à¤—à¤¤ à¤µà¥à¤¯à¤¾à¤¯à¤¾à¤® - à¤­à¤µà¤¿à¤·à¥à¤¯ à¤•à¥€ à¤¸à¤®à¤¸à¥à¤¯à¤¾à¤“à¤‚ à¤•à¥‹ à¤°à¥‹à¤•à¤¨à¤¾à¥¤" :
                             language === 'bn' ? "à¦•à§‹à¦¯à¦¼à¦¾à¦¡à§à¦°à¦¿à¦¸à§‡à¦ªà¦¸ à¦¶à¦•à§à¦¤à¦¿ à¦ªà§à¦¨à¦°à§à¦¨à¦¿à¦°à§à¦®à¦¾à¦£, à¦œà¦¯à¦¼à§‡à¦¨à§à¦Ÿ à¦¸à¦¾à¦°à¦¿à¦¬à¦¦à§à¦§à¦¤à¦¾ à¦‰à¦¨à§à¦¨à¦¤ à¦à¦¬à¦‚ à¦¬à¦¾à¦¯à¦¼à§‹à¦®à§‡à¦•à¦¾à¦¨à¦¿à¦•à§à¦¸ à¦ªà§à¦¨à¦°à§à¦¦à§à¦§à¦¾à¦° à¦•à¦°à¦¤à§‡ à¦¬à§à¦¯à¦•à§à¦¤à¦¿à¦—à¦¤à¦•à§ƒà¦¤ à¦¬à§à¦¯à¦¾à¦¯à¦¼à¦¾à¦® - à¦­à¦¬à¦¿à¦·à§à¦¯à¦¤à§‡à¦° à¦¸à¦®à¦¸à§à¦¯à¦¾ à¦ªà§à¦°à¦¤à¦¿à¦°à§‹à¦§ à¦•à¦°à¦¾à¥¤" :
                             "à¨•à©à¨†à¨¡à©à¨°à¨¿à¨¸à©ˆà¨ªà¨¸ à¨¤à¨¾à¨•à¨¤ à¨¦à¨¾ à¨ªà©à¨¨à¨°à¨¨à¨¿à¨°à¨®à¨¾à¨£ à¨•à¨°à¨¨, à¨œà©‹à©œà¨¾à¨‚ à¨¦à©€ à¨¸à©°à¨°à©‡à¨–à¨£ à¨¨à©‚à©° à¨¬à¨¿à¨¹à¨¤à¨° à¨¬à¨£à¨¾à¨‰à¨£ à¨…à¨¤à©‡ à¨¬à¨¾à¨‡à¨“à¨®à©ˆà¨•à©ˆà¨¨à¨¿à¨•à¨¸ à¨¨à©‚à©° à¨¬à¨¹à¨¾à¨² à¨•à¨°à¨¨ à¨²à¨ˆ à¨µà¨¿à¨…à¨•à¨¤à©€à¨—à¨¤ à¨…à¨­à¨¿à¨†à¨¸ - à¨­à¨µà¨¿à©±à¨– à¨¦à©€à¨†à¨‚ à¨¸à¨®à©±à¨¸à¨¿à¨†à¨µà¨¾à¨‚ à¨¨à©‚à©° à¨°à©‹à¨•à¨£à¨¾à¥¤")}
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
                    authors: "Ganguly A, Ganguly A",
                    year: "2019",
                    title: "Management of muscular dystrophy during osteoarthritis disorder",
                    journal: "Caspian J Intern Med",
                    volume: "10(3)",
                    pages: "183-194",
                    pubmedId: "31363397"
                  },
                  {
                    authors: "Ganguly A",
                    year: "2019",
                    title: "Role of Jumpstart NutritionÂ®, a Dietary Supplement, to Ameliorate Calcium-to-Phosphorus Ratio and Parathyroid Hormone of Patients with Osteoarthritis",
                    journal: "Med Sci (Basel)",
                    volume: "7(12)",
                    pages: "105",
                    pubmedId: "31766751"
                  },
                  {
                    authors: "Ganguly A, et al.",
                    year: "2024",
                    title: "Investigation of outcome measures and anomalous lower extremity in osteoarthritis patients with Jumpstart NutritionÂ® supplementation",
                    journal: "Caspian J Intern Med",
                    volume: "15(1)",
                    pages: "162-173",
                    pubmedId: "38440199"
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
                {language === 'en' ? "Frequently Asked Questions" : language === 'hi' ? "à¤…à¤•à¥à¤¸à¤° à¤ªà¥‚à¤›à¥‡ à¤œà¤¾à¤¨à¥‡ à¤µà¤¾à¤²à¥‡ à¤ªà¥à¤°à¤¶à¥à¤¨" : language === 'bn' ? "à¦ªà§à¦°à¦¾à¦¯à¦¼à¦¶à¦‡ à¦œà¦¿à¦œà§à¦žà¦¾à¦¸à¦¿à¦¤ à¦ªà§à¦°à¦¶à§à¦¨" : "à¨…à¨•à¨¸à¨° à¨ªà©à©±à¨›à©‡ à¨œà¨¾à¨£ à¨µà¨¾à¨²à©‡ à¨¸à¨µà¨¾à¨²"}
              </h2>
              
              <div className="space-y-4">
                {faqData.map((faq, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-6 text-left font-semibold text-gray-900 hover:bg-gray-100 transition-colors"
                    >
                      <span className="pr-4">{faq.question}</span>
                      <ChevronDown className={`w-5 h-5 text-green-600 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <div className="px-6 pb-6">
                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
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
                  "Signs of septic arthritis (fever >101Â°F, severe swelling, intense warmth)",
                  "Knee buckling or giving way causing falls",
                  "Severe pain with signs of blood clot (calf swelling, warmth)"
                ]}
                surgeryIndications={[
                  "Grade 4 osteoarthritis with severe bone-on-bone contact",
                  "Complete ACL/PCL rupture requiring reconstruction",
                  "Severe varus/valgus deformity (>15Â° angulation)",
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

        {/* Detailed Week-by-Week Protocol */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Week-by-Week Treatment Protocol</h2>
              <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">What happens at each phase of your OA reversal journey.</p>
              <div className="space-y-5">
                {[
                  { range: "Week 1â€“2", badge: "Diagnostics", color: "blue", title: "Biomarker Baseline & Pain Mapping", detail: "Blood panel: CTX-II (cartilage degradation marker), IL-6, CRP, TNF-Î±, muscle age index, metabolic panel. X-ray or MRI review. Quad strength and gait analysis. Personalised protocol generated." },
                  { range: "Week 2â€“6", badge: "Induction", color: "green", title: "Anti-Inflammatory Induction Phase", detail: "Pharmaceutical-grade Boswellic acids (AKBA) + BCM-95 curcumin at therapeutic doses. Pain reduces 40â€“60%. Synovial inflammation markers drop. Sleep and mobility improve." },
                  { range: "Week 6â€“12", badge: "Regeneration", color: "purple", title: "Cartilage Regeneration Phase", detail: "Chondrocyte-activating compounds added. Movement RX begins quad/VMO rebuilding under biomarker guidance. Weekly progress checks. CTX-II reduction confirms cartilage repair is underway." },
                  { range: "Week 12â€“16", badge: "Consolidation", color: "orange", title: "Functional Restoration & Maintenance", detail: "Final biomarker panel. Repeat imaging in Grade 3 cases to document cartilage change. Maintenance programme designed. Most patients fully functional â€” stair climbing, walking 5km+ â€” by end of this phase." },
                ].map(({ range, badge, color, title, detail }) => (
                  <div key={range} className="flex gap-5 bg-gray-50 rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex flex-col items-center gap-1 flex-shrink-0 min-w-[90px] text-center">
                      <span className={`bg-${color}-600 text-white text-xs font-bold px-3 py-1 rounded-full`}>{badge}</span>
                      <span className="text-xs text-gray-500 font-medium mt-1">{range}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Patient Results Before/After */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Patient Results: Before vs After</h2>
              <p className="text-center text-gray-500 mb-12">Real documented outcomes from OPTM knee OA patients</p>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { name: "Ramesh S., 58", city: "Delhi", grade: "Grade 3 Bilateral OA", before: "Bone-on-bone pain. Surgeon booked bilateral replacement. On 4 NSAIDs daily.", after: "No NSAIDs. Walking 6km daily. Surgery cancelled. Pain-free for 2+ years.", weeks: 16 },
                  { name: "Kavitha M., 52", city: "Kolkata", grade: "Grade 2 OA, Left Knee", before: "Morning stiffness 45 min. Swelling post-walk. CTX-II: 850 ng/mmol (high).", after: "Morning stiffness zero. Swelling gone. CTX-II: 210 ng/mmol (normal). MRI shows cartilage improvement.", weeks: 12 },
                  { name: "Harjinder K., 66", city: "Panchkula", grade: "Grade 3 OA", before: "Wheelchair for distances. IL-6 = 18 pg/mL (elevated). Quad strength 30% of normal.", after: "Walking unaided. IL-6 = 3.1 pg/mL (normal). Quad strength 88%. Returned to gardening.", weeks: 14 },
                ].map(({ name, city, grade, before, after, weeks }) => (
                  <div key={name} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-4">
                      <p className="font-bold">{name}</p>
                      <p className="text-blue-200 text-xs">{city} Â· {grade} Â· {weeks} weeks</p>
                    </div>
                    <div className="p-5 space-y-3 text-sm">
                      <div className="bg-red-50 rounded-lg p-3 border border-red-100">
                        <p className="text-xs font-bold text-red-700 mb-1">BEFORE OPTM</p>
                        <p className="text-red-800">{before}</p>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3 border border-green-100">
                        <p className="text-xs font-bold text-green-700 mb-1">AFTER OPTM</p>
                        <p className="text-green-800">{after}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Voice Search Q&A Section */}
        <section className="py-16 bg-blue-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Quick Answers (Voice Search)</h2>
              </div>
              <div className="space-y-5 mb-8">
                {[
                  { q: "Can knee osteoarthritis be cured without surgery?", a: "Yes â€” for Grade 1, 2, and most Grade 3 OA. OPTM Healthcare has helped 89% of 10,000+ patients reverse knee osteoarthritis without surgery using AI biomarker diagnostics and phyto-molecular therapy. Call +91-9555-9555-95 for a â‚¹ assessment." },
                  { q: "What is the best knee osteoarthritis treatment near me?", a: "OPTM Healthcare specialises in non-surgical knee OA treatment at clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (+91-99886-23407). Same-week appointments available." },
                  { q: "How quickly does knee osteoarthritis treatment work?", a: "Most patients feel significant pain reduction within 2â€“3 weeks of starting OPTM's protocol. Full reversal of Grade 1â€“2 OA typically takes 10â€“14 weeks; Grade 3 takes 12â€“16 weeks." },
                ].map(({ q, a }) => (
                  <div key={q} className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
                    <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className="text-blue-600 mt-0.5">Q.</span><span className="voice-answer">{q}</span></p>
                    <p className="text-gray-700 text-sm leading-relaxed pl-6 voice-snippet">{a}</p>
                  </div>
                ))}
              </div>
              <div className="grid sm:grid-cols-4 gap-4 text-center">
                {[
                  { city: "Delhi", href: "/pain-management-delhi", phone: "+91-11-4059-5555" },
                  { city: "Kolkata", href: "/pain-management-kolkata", phone: "+91-33-4008-5555" },
                  { city: "Panchkula", href: "/pain-management-panchkula", phone: "+91-99886-23407" },
                                  ].map(({ city, href, phone }) => (
                  <Link key={city} to={href} className="bg-white rounded-xl border border-blue-200 p-4 hover:border-blue-400 hover:shadow-md transition-all">
                    <div className="font-bold text-blue-700 mb-1">{city}</div>
                    <div className="text-xs text-gray-500">{phone}</div>
                    <div className="text-xs text-blue-600 mt-2 font-medium">Knee OA Clinic â†’</div>
                  </Link>
                ))}
              </div>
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
                  <p className="text-gray-600 mb-4">Serving Chandigarh with advanced AI-driven knee pain solutions.</p>
                  <span className="text-blue-600 font-semibold flex items-center">View Panchkula Services <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" /></span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Cost Overview */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-6">Cost of Knee OA Treatment at OPTM</h2>
              <p className="text-lg text-gray-600 text-center mb-8 max-w-2xl mx-auto">Transparent, affordable pricing designed to make non-surgical knee OA reversal accessible to all.</p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Initial Assessment â€” â‚¹</h3>
                  <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-blue-600 mr-2">âœ“</span> Head to Toe Checkup</li>
                  <li className="flex items-start"><span className="text-blue-600 mr-2">âœ“</span> Head to Toe Diagnosis</li>
                  <li className="flex items-start"><span className="text-blue-600 mr-2">âœ“</span> Consultation</li>
                  <li className="flex items-start"><span className="text-blue-600 mr-2">âœ“</span> Registration Fees</li>
                </ul>
                </div>
                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Treatment Investment</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start"><span className="text-green-600 mr-2">âœ“</span> Custom protocol based on OA grade</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">âœ“</span> Pharmaceutical-grade compounds included</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">âœ“</span> All Movement RX sessions included</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">âœ“</span> Regular biomarker monitoring</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">âœ“</span> EMI options available</li>
                  </ul>
                </div>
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
                Before You Say Yes to Surgery, Give Us One Visit.
              </h2>
              <p className="text-xl mb-8 opacity-90">
                For â‚¹ we'll run 60+ biomarker tests and tell you honestly whether your knee can heal without surgery. If it can't, we'll tell you that too. No false hope. No upselling. Just the truth â€” backed by 35 years of research and 10,000+ treated knee patients.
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

