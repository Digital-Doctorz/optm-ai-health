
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
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4">The Future of Pain Diagnosis is Here</h1>
            <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto">
              Our AI-Powered Pain Management system goes beyond symptoms to reveal the true biological source of your pain.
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

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}
