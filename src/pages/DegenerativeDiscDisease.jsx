import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Activity, Shield, Users, TrendingUp, ChevronDown } from 'lucide-react';
import AppointmentModal from '@/components/AppointmentModal';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';
import { useLanguage } from '../components/hooks/useLanguage';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';
import ServiceSchema from '../components/ServiceSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
export default function DegenerativeDiscDiseasePage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = `${t('degenerativeDisc.name')} | OPTM Healthcare`;const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t('degenerativeDisc.metaTitle'));
    }
  }, [language, t]);

  const metrics = [
    { icon: TrendingUp, value: t('degenerativeDisc.metric1Value'), label: t('degenerativeDisc.metric1Label'), description: t('degenerativeDisc.metric1Desc') },
    { icon: Users, value: t('degenerativeDisc.metric2Value'), label: t('degenerativeDisc.metric2Label'), description: t('degenerativeDisc.metric2Desc') },
    { icon: Activity, value: t('degenerativeDisc.metric3Value'), label: t('degenerativeDisc.metric3Label'), description: t('degenerativeDisc.metric3Desc') },
    { icon: Shield, value: t('degenerativeDisc.metric4Value'), label: t('degenerativeDisc.metric4Label'), description: t('degenerativeDisc.metric4Desc') },
  ];

  const faqData = [
    { question: "Can degenerative disc disease be reversed without surgery?", answer: "The disc will not become new. Symptoms, supporting muscle, and function may improve in selected cases without fusion. The goal is a usable, comfortable spine—not a miracle disc." },
    { question: "How long does DDD treatment take?", answer: "Pain usually drops in 3–4 weeks. The slower tissue and strength work runs 12–16 weeks." },
    { question: "Is DDD treatment painful?", answer: "No incisions, no injections. Manual work, plant compounds, and exercises dosed so you can do them. A flare is a reason to adjust load, not to push through." },
    { question: "What causes degenerative disc disease?", answer: "Discs lose water and protein with age. Posture, repeated strain, smoking, extra weight, and genes speed it. Weak paraspinal muscle is what turns an ageing disc into daily pain." },
    { question: "How is OPTM's DDD treatment different from standard care?", answer: "Standard care: pills, physio, then fusion talk. We measure inflammatory and muscle markers, then treat those with medical-dose plant compounds and a strength plan built off that data." },
    { question: "Does OPTM treat DDD at all clinic locations?", answer: "Yes, OPTM treats degenerative disc disease at all clinics — Delhi, Kolkata, and Panchkula. Same diagnostics. Same protocol." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Hero Section */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-blue-100 rounded-full text-blue-800 text-sm font-bold mb-6">
              <Award className="w-5 h-5 mr-2" />
              {t('degenerativeDisc.badge')}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Degenerative Disc Disease Treatment
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              {t('degenerativeDisc.heroSubtitle')}
            </p>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 max-w-4xl mx-auto mb-8">
              <p className="text-lg lg:text-xl text-gray-800 leading-relaxed font-medium">
                <strong className="text-blue-700">94% of our DDD patients skip surgery.</strong> The disc is drying and thinning. The back or neck stays angry. Nerves can get involved. We treat the inflammation and the muscle that should have been sharing the load — not a fusion as the first offer.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-gradient-to-r from-blue-700 to-purple-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-800 hover:to-purple-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                {t('common.bookAssessment')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            {/* Success Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <metric.icon className="w-6 h-6 text-blue-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-blue-700 mb-1">{metric.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{metric.label}</div>
                  <div className="text-xs text-gray-600">{metric.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Patient Reality Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                {t('degenerativeDisc.sectionTitle')}
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {t('degenerativeDisc.sectionDesc')}
              </p>

              <div className="space-y-4 mb-8">
                {Array.isArray(t('degenerativeDisc.strugglePoints.items')) && t('degenerativeDisc.strugglePoints.items').map((pain, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <p className="text-gray-700">{pain}</p>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                <p className="text-blue-900 font-semibold">
                  {t('degenerativeDisc.strugglePoints.truth')}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80"
                alt="Patient with degenerative disc disease experiencing chronic back pain — non-surgical treatment at OPTM Healthcare"
                width="800"
                height="533"
                className="w-full h-auto max-w-full rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.currentTarget); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Symptoms Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">Symptoms of Degenerative Disc Disease</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Chronic low back or neck pain that worsens with sitting, bending, or twisting",
                "Pain that improves with walking or changing positions",
                "Radiating pain, numbness, or tingling in arms or legs (if nerves are affected)",
                "Weakness in leg or foot muscles (lumbar) or hand grip (cervical)",
                "Pain that flares up unpredictably, lasting days to weeks",
                "Reduced flexibility and range of motion in the spine",
                "A sensation of instability or giving way in the back",
                "Pain aggravated by prolonged standing or heavy lifting"
              ].map(symptom => (
                <div key={symptom} className="flex items-start bg-blue-50 rounded-lg p-4 border border-blue-100">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">{symptom}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Causes Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Causes of Disc Degeneration</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { cause: "Age-Related Disc Drying", detail: "After age 30, spinal discs progressively lose water content, becoming thinner, stiffer, and less able to absorb shock. This natural aging process is the primary cause of DDD." },
                { cause: "Repetitive Mechanical Stress", detail: "Years of improper lifting, prolonged sitting, repetitive bending, and poor posture accelerate disc wear beyond normal aging." },
                { cause: "Muscle Weakness", detail: "Weak core and back muscles force the spine to bear loads that muscles should handle, accelerating disc degeneration." },
                { cause: "Smoking & Metabolic Factors", detail: "Smoking reduces blood supply to discs, accelerating degeneration. Obesity and diabetes also contribute to faster disc breakdown." },
                { cause: "Acute Injury", detail: "A single traumatic event like a fall or car accident can initiate degenerative changes that progress over years." },
                { cause: "Genetic Predisposition", detail: "Some individuals inherit genes that cause earlier or more rapid disc degeneration, regardless of lifestyle factors." }
              ].map(({ cause, detail }) => (
                <div key={cause} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">{cause}</h3>
                  <p className="text-gray-600 text-sm">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">Non-Surgical Treatment Protocol & Recovery Timeline</h2>
            <div className="space-y-4">
              {[
                { phase: "Week 1–2", title: "AI Diagnostics & Planning", detail: "Blood panel: inflammation, muscle age, metabolic health. MRI review if you have one. Exam. Then the protocol is written — not before." },
                { phase: "Week 2–6", title: "Inflammation Reduction & Pain Relief", detail: "Pharmaceutical-grade phyto-molecular therapy targets disc inflammation. Pain reduces 40–60%. Mobility begins to improve. Sleep quality enhances." },
                { phase: "Week 6–12", title: "Disc Matrix Support & Muscle Rebuilding", detail: "Collagen precursors and proteoglycan-supporting compounds promote disc matrix health. Movement RX strengthens core and paraspinal muscles to offload discs." },
                { phase: "Week 12–16", title: "Functional Restoration", detail: "Advanced strengthening and proprioceptive training. Return to normal activities. Maintenance protocol established. Follow-up biomarker confirmation." },
              ].map(({ phase, title, detail }) => (
                <div key={phase} className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">{phase}</div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                      <p className="text-gray-600 leading-relaxed">{detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cost Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">Cost of DDD Treatment</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Initial Assessment</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-blue-600 mr-2">✓</span> Head to Toe Checkup</li>
                  <li className="flex items-start"><span className="text-blue-600 mr-2">✓</span> Head to Toe Diagnosis</li>
                  <li className="flex items-start"><span className="text-blue-600 mr-2">✓</span> Consultation</li>
                  <li className="flex items-start"><span className="text-blue-600 mr-2">✓</span> Registration Fees</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6 shadow-md border border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Treatment Packages</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Custom-priced by condition severity</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> All compounds and sessions included</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Biomarker monitoring throughout</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> EMI options available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.question}
                  <ChevronDown className={`w-5 h-5 text-blue-600 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 pb-5">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Voice Search Q&A - Enhanced with Speakable Schema */}
      <VoiceSearchQA
        qaPairs={[
          { question: "Can degenerative disc disease be managed without surgery?", answer: "The disc will not regenerate, but selected patients can improve function and symptoms without fusion. Treatment focuses on inflammation, load management, and rehabilitation of the supporting muscles." },
          { question: "How long does DDD treatment take?", answer: "Pain usually drops in 3–4 weeks. The slower tissue and strength work runs 12–16 weeks for lasting results." },
          { question: "What causes degenerative disc disease to get worse?", answer: "Discs lose water and protein with age. Posture, repeated strain, smoking, extra weight, and genes accelerate it. Weak paraspinal muscle turns an aging disc into daily pain." },
          { question: "Where can I get non-surgical DDD treatment near me?", answer: "OPTM Healthcare treats degenerative disc disease at all clinics — Delhi, Kolkata, and Panchkula. Book an assessment for full biomarker and imaging evaluation." }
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

      {/* SEO Content Block */}
      <ConditionPageSEOContent condition="degenerativeDisc" />

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {t('degenerativeDisc.ctaTitle')}
            </h2>
            <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">{t('degenerativeDisc.ctaDesc')}</p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              {t('common.bookAssessment')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalSafetyDisclaimer
          condition="degenerative disc disease"
          emergencySymptoms={[
            "Sudden loss of bowel or bladder control",
            "Progressive weakness in both legs",
            "Severe, unrelenting pain not relieved by rest",
            "Numbness in the 'saddle area' (groin/perineum)"
          ]}
          surgeryIndications={[
            "Cauda equina syndrome (medical emergency)",
            "Progressive neurological deficit despite conservative care",
            "Spinal instability with significant deformity",
            "Failed conservative treatment with documented progression"
          ]}
          contraindications={[
            "Active pregnancy — requires medical clearance",
            "Blood thinning medications — full disclosure required",
            "Active infection or recent spine surgery (within 3 months)",
            "Severe uncontrolled systemic disease"
          ]}
        />
      </div>

      <ServiceSchema
        name="Degenerative Disc Disease Treatment"
        description="Non-surgical care for degenerative disc symptoms using biomarker assessment, phyto-molecular therapy, and rehabilitation to support function and reduce nerve irritation."
        url="/degenerative-disc-disease"
        serviceType="MedicalTherapy"
        conditions={["Degenerative Disc Disease", "Spinal Disc Degeneration", "Lumbar Disc Disease", "Cervical Disc Disease"]}
        successRate={91}
        bodyLocation="Spine (intervertebral discs)"
        howPerformed="AI biomarker diagnostics + phyto-molecular therapy for disc matrix regeneration + spinal rehabilitation exercises"
        followup="Ongoing monitoring and personalised plan adjustments over 12-16 week protocol"
        status="ActiveActionStatus"
        medicalSpecialty="Pain Management"
      />
    </div>
  );
}

