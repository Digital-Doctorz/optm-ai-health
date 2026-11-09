
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Brain, Target, BarChart2, XCircle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';
export default function AIPoweredPainManagementPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const pageTitle = "AI-Powered Pain Management | Advanced Pain Diagnostics";
  const metaDescription = "Discover how OPTM Healthcare's AI-powered diagnostics and biomarker testing uncover the true root cause of chronic pain with 97% accuracy. Book your assessment today.";
  const keywords = "ai pain management, ai diagnostics, biomarker testing, muscle age, chronic pain diagnosis, advanced pain management";
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "name": "AI-Powered Pain Diagnostics",
    "description": "A diagnostic workup using blood-biomarker analysis and pattern-matching software to identify biochemical drivers of chronic pain.",
    "procedureType": "Diagnostic",
    "medicalSpecialty": "PainMedicine",
    "provider": {
      "@type": "MedicalBusiness",
      "name": "OPTM Healthcare"
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <SEOPageOptimizer title={pageTitle} description={metaDescription} keywords={keywords} schemaData={schema} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {/* Animated neural network background */}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Brain className="w-16 h-16 mx-auto mb-4 text-green-400" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4">AI-Powered Pain Management: Biomarker-Based Diagnosis for Chronic Pain</h1>
            <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto">
              A 60+ marker blood panel, read against a large patient set, to name the biochemical source of chronic pain. Clinic series accuracy: 97%.
            </p>
            <button 
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="mt-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg transform hover:scale-105"
            >
              Get Your AI-Powered Assessment
            </button>
          </motion.div>
        </div>
      </section>

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About AI Pain Diagnostics</h2>
            <VoiceSearchQA
              questions={[
                { question: "What is AI-powered pain management?", answer: "AI-powered pain management uses biomarker blood testing and machine learning to identify the exact biochemical cause of chronic pain with 97% accuracy, then targets that biology with phyto-molecular therapy and movement rehabilitation." },
                { question: "Can AI replace MRI for pain diagnosis?", answer: "AI doesn't replace MRI — it adds what MRI misses. MRI shows structure. AI reads 60+ blood biomarkers to measure muscle degeneration, inflammation cascades, and cellular metabolic state that keeps pain going even when scans look normal." },
                { question: "How accurate is AI pain diagnosis?", answer: "In OPTM's clinic series, the AI biomarker model achieves 97% accuracy in identifying the biochemical driver of chronic pain compared to standard clinical assessment." },
                { question: "Where can I get AI pain diagnostics in India?", answer: "OPTM Healthcare offers AI biomarker diagnostics at all three clinics: Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Call +91-9555-9555-95 for an assessment." }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why scans can look fine while you still hurt</h2>
            <p className="mt-4 text-lg text-gray-600">MRI and X-ray show structure. They do not measure muscle chemistry or low-grade inflammation. That is the gap this panel fills.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <div className="bg-white p-8 rounded-xl shadow-lg border">
              <h3 className="text-2xl font-bold text-gray-500 mb-4">Traditional MRI/X-Ray</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1" /><span>Shows structure. Does not name the pain source.</span></li>
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1" /><span>A 'normal' scan still leaves you on a trial of pills.</span></li>
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1" /><span>Cannot measure muscle enzymes or cellular inflammation.</span></li>
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1" /><span>Scan findings often correlate poorly with how much it hurts.</span></li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-8 rounded-xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">OPTM AI Diagnostics</h3>
              <ul className="space-y-3">
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-3 mt-1" /><strong>97% clinic-series accuracy on the biochemical driver of pain.</strong></li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-3 mt-1" /><strong>Measures muscle age and cellular inflammation from blood.</strong></li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-3 mt-1" /><strong>Plan is written from those numbers, not from a generic protocol.</strong></li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-3 mt-1" /><strong>Aim is to change the chemistry, not only mute the symptom.</strong></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">How Our AI-Powered Diagnosis Works</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: BarChart2, title: "Biomarker Analysis", desc: "A blood draw. The lab runs 60+ markers tied to muscle health, inflammation, metabolism, and cartilage turnover." },
                { icon: Brain, title: "Pattern matching", desc: "Software compares your profile with a large prior-case set and estimates muscle age. A clinician then reads the report." },
                { icon: Target, title: "A plan from the numbers", desc: "Treatment is aimed at the markers that are off — not a one-size protocol, and not another 'try this and see'." }
              ].map((step, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.5 }} className="text-center p-6 bg-gray-50 rounded-xl border">
                    <div className="flex justify-center items-center mb-4 bg-green-100 rounded-full w-16 h-16 mx-auto">
                        <step.icon className="w-8 h-8 text-green-700" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{step.title}</h3>
                    <p className="text-gray-600">{step.desc}</p>
                </motion.div>
              ))}
            </div>
        </div>
      </section>

      {/* Conditions Diagnosed Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">What the panel can flag that imaging often misses</h2>
            <p className="mt-4 text-lg text-gray-600">These are biochemical and functional problems. A scan can look clean and the blood work still be loud.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Muscle Fibrosis & Scar Tissue", desc: "Detects abnormal collagen deposition and muscle stiffness that standard exams cannot quantify." },
              { title: "Hidden Chronic Inflammation", desc: "Identifies low-grade systemic inflammation driving joint pain, fatigue, and slow recovery." },
              { title: "Muscle Age Acceleration", desc: "Measures biological muscle age versus chronological age — a key predictor of fall risk and mobility decline." },
              { title: "Nerve Root Irritation", desc: "Pinpoints which nerve pathways are affected by disc bulges or muscle compression, even without visible MRI findings." },
              { title: "Metabolic Drivers of Pain", desc: "Links nutritional deficiencies, oxidative stress, and mitochondrial dysfunction to persistent pain conditions." },
              { title: "Post-Surgical Complications", desc: "Identifies abnormal healing patterns, infection markers, and fibrosis development after orthopedic procedures." }
            ].map((condition, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{condition.title}</h3>
                <p className="text-gray-600">{condition.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evidence & Statistics */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12">How this workup compares with imaging alone</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <p className="text-5xl font-bold text-green-600 mb-4">97%</p>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Diagnostic Accuracy</h3>
              <p className="text-gray-600 text-sm">Compared to ~65% accuracy of MRI-based diagnosis alone for chronic pain conditions without clear structural pathology.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <p className="text-5xl font-bold text-green-600 mb-4">40+</p>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Biomarkers Analyzed</h3>
              <p className="text-gray-600 text-sm">Inflammatory, metabolic, muscular, neural, and oxidative-stress markers in one draw — the chemistry a scan does not report.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <p className="text-5xl font-bold text-green-600 mb-4">89%</p>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Surgery Avoidance Rate</h3>
              <p className="text-gray-600 text-sm">Of surgery-referred patients who complete the biomarker-guided plan, 89% did not go on to the operation. That is a clinic outcome, not a guarantee.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How is AI-powered pain diagnosis different from a standard doctor visit?", a: "A standard visit is your story plus an exam, then often a scan. This workup adds blood chemistry — inflammation, muscle enzymes, cellular stress — that you cannot feel or describe. It does not replace the clinician. It gives them numbers they did not have." },
              { q: "Do I need to stop my current medications before the test?", a: "Most medications do not interfere with biomarker analysis, but certain anti-inflammatory drugs can temporarily alter inflammatory markers. Our team will advise you on any necessary adjustments when you book your assessment." },
              { q: "How long does it take to get AI diagnostic results?", a: "Your blood sample is processed within 24-48 hours. The AI analysis and personalized report are typically ready within 3-5 business days, and our specialists review the results with you in a follow-up consultation." },
              { q: "Can AI diagnostics detect conditions that don't show up on MRI?", a: "Often, yes. Muscle fibrosis, low-grade metabolic inflammation, and early nerve irritation frequently do not show on MRI or X-ray. Blood markers can flag those. Imaging still matters for fractures, tumours, and surgical anatomy - this is an extra layer, not a replacement scan." },
              // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
              ...getFaqsForPath('/ai-powered-pain-management').map((f) => ({ q: f.question, a: f.answer })),
            ].map((faq, i) => (
              <details key={i} className="bg-gray-50 rounded-xl border border-gray-200 group">
                <summary className="px-6 py-5 font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors rounded-xl list-none flex justify-between items-center">
                  <span>{faq.q}</span>
                  <span className="text-green-600 text-xl ml-4 group-open:rotate-180 transition-transform">+</span>
                </summary>
                <div className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

