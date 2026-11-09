import React, { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, Brain, Activity, Snowflake, CheckCircle, ArrowRight } from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';
import { Link } from "react-router-dom";
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
export default function ServicesPage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

  const pageTitle = "Non-Surgical Pain Care Services | OPTM Healthcare";
  const metaDescription = "AI blood diagnosis, plant-based phytotherapy, Movement RX, and targeted cryotherapy. Most people use more than one. Typical active treatment: 4–12 weeks.";
  const keywords = "pain management services, AI pain diagnosis, phytotherapy treatment, movement therapy, cryotherapy pain relief";

  const faqData = [
    { question: "What is AI-powered pain diagnosis?", answer: "A blood test. We assess 60+ biomarkers through an AI-assisted model and interpret them alongside the clinical examination. You receive a written plan rather than a conclusion from imaging alone." },
    { question: "How does phytotherapy help with pain?", answer: "Phytotherapy is plant-molecular treatment aimed at inflammation and tissue repair. It is the medicine layer of the protocol, not a spa add-on. Most people stay on it through the 4–12 week active phase." },
    { question: "What is Movement RX and who is it for?", answer: "One-to-one exercise built from your diagnosis. We use it once pain and swelling are down, so the joint is actually supported. It is for the person who has been given a printout of generic physio and still cannot climb stairs." },
    { question: "How does cryotherapy work for pain relief?", answer: "Targeted cold on the painful area. It brings swelling down and takes the edge off a flare. Sessions are usually under 5 minutes. Useful early on, or after a Movement RX session, not as the whole treatment." },
    { question: "Which OPTM service is right for my condition?", answer: "Start with the assessment. The 60+ biomarker panel, medical history, and physical examination help identify the most appropriate next step. From there we may recommend phytotherapy, Movement RX, cryotherapy, or a combination." },
    { question: "Can I combine multiple OPTM services?", answer: "Yes — and most people do. Diagnosis finds the cause. Phytotherapy treats the biology. Movement RX rebuilds support. Cold therapy handles flares. Your clinician writes the mix after the assessment, not before." },
  ];

  const servicePageMap = {
    'ai-assessment': '/ai-pain-diagnosis-test',
    'phytotherapy': '/advanced-phytotherapy',
    'movement-rx': '/treatments',
    'cryotherapy': '/treatments',
  };

  const services = [
    {
      id: 'ai-assessment',
      name: t('services.aiAssessment.name'),
      description: t('services.aiAssessment.description'),
      icon: Brain,
      color: 'from-blue-600 to-sky-600',
      bgColor: 'from-blue-50 to-sky-50',
      stats: [
        { value: '60+', label: 'Biomarkers Analyzed' },
        { value: '60+', label: 'Biomarkers Analyzed' },
      ],
      benefits: [
        "Finds why you hurt, not just where",
        "Plan written from your markers",
        "Stops a lot of 'just get the MRI' loops"
      ]
    },
    {
      id: 'phytotherapy',
      name: t('services.phytotherapy.name'),
      description: t('services.phytotherapy.description'),
      icon: Leaf,
      color: 'from-green-600 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50',
      stats: [
        { value: '100%', label: 'Natural Compounds' },
        { value: 'Zero', label: 'Side Effects*' },
      ],
      benefits: [
        "Works on inflammation at tissue level",
        "Aimed at repair, not numbing",
        "Built for weeks of use, not one session"
      ]
    },
    {
      id: 'movement-rx',
      name: t('services.movementRx.name'),
      description: t('services.movementRx.description'),
      icon: Activity,
      color: 'from-purple-600 to-violet-600',
      bgColor: 'from-purple-50 to-violet-50',
      stats: [
        { value: '1-on-1', label: 'Guidance' },
        { value: 'Custom', label: 'Exercise Protocol' },
      ],
      benefits: [
        "Gets you walking and climbing again",
        "Strengthens the muscles that spare the joint",
        "Cuts the chance the pain returns"
      ]
    },
    {
      id: 'cryotherapy',
      name: t('services.cryotherapy.name'),
      description: t('services.cryotherapy.description'),
      icon: Snowflake,
      color: 'from-cyan-600 to-teal-600',
      bgColor: 'from-cyan-50 to-teal-50',
      stats: [
        { value: '<5 Min', label: 'Treatment Time' },
        { value: 'Targeted', label: 'Pain Relief' },
      ],
      benefits: [
        "Takes the edge off a flare",
        "Brings swelling down quickly",
        "Useful after movement sessions"
      ]
    }
  ];

  return (
    <>
      <SEOPageOptimizer title={pageTitle} description={metaDescription} keywords={keywords} />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Services", url: "/services" }
      ]} />
      <section className="bg-gray-50/70 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-base font-semibold text-green-600 tracking-wider uppercase">{t('services.subheading')}</h2>
          <h1 className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl lg:text-5xl">Our Non-Surgical Pain Management Services</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-gray-500">{t('services.description')}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-12 sm:mb-16">
          {services.map((service, index) => (
            <Link to={servicePageMap[service.id] || '/services'} key={index} className="group h-full block">
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
                className="h-full"
              >
                <div className={`bg-gradient-to-br ${service.bgColor} rounded-2xl sm:rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-green-200/50 transform hover:-translate-y-2 h-full relative overflow-hidden`}>
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 rounded-full transform translate-x-8 -translate-y-8`}></div>
                  
                  <div className="relative z-10 h-full flex flex-col">
                    <div className="flex items-start space-x-6 mb-6">
                      <div className="flex-shrink-0">
                        <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${service.color} rounded-2xl sm:rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                          <service.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors leading-tight">
                          {service.name}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-base">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 my-6 text-center">
                      {service.stats.map((stat, i) => (
                        <div key={i} className={`p-3 bg-white/50 rounded-lg`}>
                          <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                          <p className="text-sm text-gray-500">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-2 my-6 text-gray-700 flex-grow">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={`mt-auto w-full bg-gradient-to-r ${service.color} text-white px-6 py-4 rounded-xl font-bold text-base hover:shadow-lg transition-all duration-300 transform group-hover:scale-105 flex items-center justify-center group-hover:shadow-xl`}>
                      <span>{t('services.learnMoreButton')}</span>
                      <ArrowRight className="ml-2 w-5 h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>

      {/* How OPTM Services Work Together */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-6">How the four pieces fit</h2>
            <p className="text-lg text-gray-600 text-center mb-8 max-w-3xl mx-auto">One service is rarely the whole job. Diagnosis first, then treatment, then movement, with cold therapy when a flare gets in the way.</p>
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">1. AI-Powered Diagnosis — the map</h3>
                <p className="text-gray-700 leading-relaxed">We start with blood. A test of 60+ biomarkers covers inflammation, muscle age, metabolic health, and tissue-repair capacity. That is what we use to write your plan. An MRI can show structure. This shows the biology that is actually hurting.</p>
              </div>
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">2. Phytotherapy — the treatment layer</h3>
                <p className="text-gray-700 leading-relaxed">From your marker profile we pick plant-molecular compounds matched to the inflammation and repair gaps we found. This is not a generic herbal oil. It is the medicine you use for weeks while the biology shifts — without the gut and kidney cost of long-term NSAIDs.</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">3. Movement RX — so the joint stays quiet</h3>
                <p className="text-gray-700 leading-relaxed">When pain and swelling are down, we retrain the muscles that should have been supporting the joint. Not a photocopied physio sheet. Exercises picked from the same diagnosis, so you are not strengthening the wrong pattern.</p>
              </div>
              <div className="bg-cyan-50 rounded-xl p-6 border border-cyan-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">4. Cryotherapy — for flares, not as the whole plan</h3>
                <p className="text-gray-700 leading-relaxed">Targeted cold takes swelling down and eases a bad day. We use it early, or after a Movement RX session. Under 5 minutes. It is a tool, not the protocol.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-6">Typical Treatment Timeline</h2>
            <div className="space-y-4">
              {[
                { phase: "Day 1", title: "AI Assessment & Diagnosis", detail: "Blood test of 60+ markers plus a physical exam. Written protocol, usually within 24 hours. This visit is diagnosis, not a sales close." },
                { phase: "Week 1–4", title: "Active Treatment Phase", detail: "Phytotherapy starts. Many people notice 30–50% less pain in the first 2 weeks. Cold therapy if a flare is still loud." },
                { phase: "Week 4–12", title: "Rebuild support", detail: "Movement RX starts. Phytotherapy continues. Stairs, walking, and sleep are what we watch — not a pain score in isolation." },
                { phase: "Week 12+", title: "Keep it from coming back", detail: "Maintenance plan, how you sit and lift, and follow-up markers so we catch a slide before it becomes the same old pain." },
              ].map(({ phase, title, detail }) => (
                <div key={phase} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 flex items-start gap-4">
                  <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">{phase}</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                    <p className="text-gray-600 text-sm">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cost Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-6">What the assessment includes</h2>
            <p className="text-lg text-gray-600 text-center mb-8">No surprise add-ons on the day. Treatment cost depends on the condition we find.</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">AI Diagnosis</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Head to Toe Checkup</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Head to Toe Diagnosis</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Consultation</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Registration Fees</li>
                </ul>
              </div>
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Treatment Packages</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> Custom-priced by condition</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> All therapies included</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> Follow-up monitoring</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> EMI options available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Voice Search Q&A - Enhanced with Speakable Schema */}
      <VoiceSearchQA
        qaPairs={[
          { question: "What services does OPTM Healthcare offer for pain?", answer: "OPTM offers AI biomarker diagnostics, phytotherapy, Movement RX, and cryotherapy — combined based on your blood work, not a generic protocol." },
          { question: "How does OPTM's AI diagnosis work?", answer: "A blood test measures more than 60 biomarkers including inflammation, muscle enzymes, and metabolic markers. The results are interpreted with your history and examination to guide an individualised plan." },
          { question: "Can I combine OPTM services?", answer: "Yes, most patients use multiple services. Diagnosis finds the cause, phytotherapy treats the biology, Movement RX rebuilds support, and cryotherapy handles flares." },
          { question: "Where can I access OPTM services?", answer: "OPTM has clinics in Delhi, Kolkata, and Panchkula. All locations offer the same AI diagnostics and phyto-molecular protocol." }
        ]}
        title="Quick Answers (Voice Search Optimized)"
      />

      {/* Speakable Schema for AI Answer Extraction */}
      <SpeakableSchema
        cssSelectors={[
          '.voice-answer',
          '.voice-snippet',
          '.quick-answer',
          '[data-speakable="true"]',
          '#voice-qa-0',
          '#voice-qa-1',
          '#voice-qa-2',
          '#voice-qa-3',
          '.voice-qa-pair'
        ]}
        type="MedicalWebPage"
      />

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalSafetyDisclaimer
          condition="musculoskeletal pain"
          emergencySymptoms={[
            "Severe, sudden pain with trauma or injury",
            "Pain with fever, chills, or unexplained weight loss",
            "Sudden loss of function or inability to move",
            "Signs of infection (redness, swelling, warmth)"
          ]}
          surgeryIndications={[
            "Structural damage requiring surgical intervention",
            "Progressive neurological deficits",
            "Failed conservative treatment after adequate trial"
          ]}
          contraindications={[
            "Active pregnancy — requires medical clearance",
            "Blood thinning medications — full disclosure required",
            "Active cancer or recent radiotherapy",
            "Severe uncontrolled systemic disease"
          ]}
        />
      </div>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.question}
                  <span className="text-green-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                <div hidden={openFaq !== i} className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.answer}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Explore our treatments</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/non-surgical-pain-management", "Non-Surgical Pain Management"], ["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/spine-pain-treatment", "Spine Pain Treatment"], ["/cervical-spondylosis", "Cervical Spondylosis"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium hover:bg-green-100 border border-green-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Author Byline */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        
      </div>
    </>
  );
}

