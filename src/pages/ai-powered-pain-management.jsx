
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Brain, Target, BarChart2, XCircle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';

export default function AIPoweredPainManagementPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const pageTitle = "AI-Powered Pain Management | Advanced Pain Diagnostics";
  const metaDescription = "Discover how OPTM Healthcare's AI-powered diagnostics and biomarker testing uncover the true root cause of chronic pain with 97% accuracy. Book your assessment today.";
  const keywords = "ai pain management, ai diagnostics, biomarker testing, muscle age, chronic pain diagnosis, advanced pain management";
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "name": "AI-Powered Pain Diagnostics",
    "description": "An advanced diagnostic procedure using artificial intelligence and biomarker analysis to determine the root cause of chronic pain with high accuracy.",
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
              Our AI diagnostics system uses 60+ biomarker analysis to reveal the true biological source of your chronic pain. 97% accuracy.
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

      {/* Comparison Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why Traditional Methods Fall Short</h2>
            <p className="mt-4 text-lg text-gray-600">Standard MRIs and X-rays only show structure, not function. Our AI sees what they miss.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <div className="bg-white p-8 rounded-xl shadow-lg border">
              <h3 className="text-2xl font-bold text-gray-500 mb-4">Traditional MRI/X-Ray</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1" /><span>Shows only structural damage, not pain source.</span></li>
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1" /><span>Often leads to misdiagnosis and ineffective treatments.</span></li>
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1" /><span>Cannot measure muscle health or cellular inflammation.</span></li>
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1" /><span>Low correlation with actual pain levels experienced.</span></li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-8 rounded-xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">OPTM AI Diagnostics</h3>
              <ul className="space-y-3">
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-3 mt-1" /><strong>97% Accuracy in identifying the root cause of pain.</strong></li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-3 mt-1" /><strong>Measures Muscle Age and cellular-level inflammation.</strong></li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-3 mt-1" /><strong>Creates a personalized, targeted treatment plan.</strong></li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-3 mt-1" /><strong>Enables true healing, not just symptom management.</strong></li>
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
                { icon: BarChart2, title: "Biomarker Analysis", desc: "A simple blood test is used to analyze over 120 unique biomarkers related to muscle health and inflammation." },
                { icon: Brain, title: "AI-Powered Algorithm", desc: "Our proprietary AI system processes your biomarker data, identifying patterns and calculating your true muscle age." },
                { icon: Target, title: "Precision Treatment Plan", desc: "We create a hyper-personalized therapy plan that targets the precise biological source of your pain." }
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
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Conditions Our AI Diagnostics Can Identify</h2>
            <p className="mt-4 text-lg text-gray-600">From muscle degeneration to hidden inflammation, our AI reveals conditions that traditional imaging often misses.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Muscle Fibrosis & Scar Tissue", desc: "Detects abnormal collagen deposition and muscle stiffness that standard exams cannot quantify." },
              { title: "Hidden Chronic Inflammation", desc: "Identifies low-grade systemic inflammation driving joint pain, fatigue, and slow recovery." },
              { title: "Muscle Age Acceleration", desc: "Measures biological muscle age versus chronological age â€” a key predictor of fall risk and mobility decline." },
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
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12">Why AI Diagnostics Outperform Traditional Methods</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <p className="text-5xl font-bold text-green-600 mb-4">97%</p>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Diagnostic Accuracy</h3>
              <p className="text-gray-600 text-sm">Compared to ~65% accuracy of MRI-based diagnosis alone for chronic pain conditions without clear structural pathology.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <p className="text-5xl font-bold text-green-600 mb-4">40+</p>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Biomarkers Analyzed</h3>
              <p className="text-gray-600 text-sm">Our panel covers inflammatory, metabolic, muscular, neural, and oxidative stress markers for a complete picture.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <p className="text-5xl font-bold text-green-600 mb-4">89%</p>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Surgery Avoidance Rate</h3>
              <p className="text-gray-600 text-sm">Patients who follow our AI-guided treatment plan avoid surgery by addressing the true biological root cause of pain.</p>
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
              { q: "How is AI-powered pain diagnosis different from a standard doctor visit?", a: "A standard visit relies on physical examination and your description of symptoms. AI-powered diagnosis adds objective biomarker data â€” measuring inflammation, muscle health, and cellular stress that you cannot feel or describe. This eliminates guesswork and targets the actual biological cause." },
              { q: "Do I need to stop my current medications before the test?", a: "Most medications do not interfere with biomarker analysis, but certain anti-inflammatory drugs can temporarily alter inflammatory markers. Our team will advise you on any necessary adjustments when you book your assessment." },
              { q: "How long does it take to get AI diagnostic results?", a: "Your blood sample is processed within 24-48 hours. The AI analysis and personalized report are typically ready within 3-5 business days, and our specialists review the results with you in a follow-up consultation." },
              { q: "Can AI diagnostics detect conditions that don't show up on MRI?", a: "Absolutely. Many chronic pain conditions â€” such as muscle fibrosis, metabolic inflammation, and early nerve dysfunction â€” do not appear on structural scans like MRI or X-ray. Biomarker analysis reveals these functional problems that imaging technology simply cannot see." }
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


