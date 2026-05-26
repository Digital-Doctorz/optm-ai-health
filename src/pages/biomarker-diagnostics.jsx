import React, { useState } from "react";
import { motion } from "framer-motion";
import { TestTube2, BrainCircuit, FileText, CheckCircle, ArrowRight } from "lucide-react";
import AppointmentModal from '../components/AppointmentModal';
import { useLanguage } from '../components/hooks/useLanguage';

export default function BiomarkerDiagnosticsPage() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const keyBiomarkers = [
    "Inflammatory Markers (e.g., hs-CRP, IL-6)",
    "Muscle Health & Degeneration Indicators",
    "Metabolic & Nutritional Status",
    "Cellular Stress & Oxidative Markers",
    "Nerve Health Indicators",
    "Connective Tissue Health Markers"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            Advanced Biomarker Diagnostics
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl sm:text-2xl text-indigo-200 max-w-4xl mx-auto leading-relaxed mb-8"
          >
            See what MRIs and X-rays miss. Our AI-powered analysis of 40+ key biomarkers reveals the precise biological root cause of your chronic pain.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <button
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-white text-indigo-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Book Your Biomarker Test - ₹990
            </button>
          </motion.div>
        </div>
      </section>

      {/* What are Biomarkers Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                What Are Biomarkers and Why Do They Matter?
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Biomarkers are measurable indicators in your blood that provide a clear picture of your body's biological processes. For chronic pain, they tell us exactly what's going wrong at a cellular level.
              </p>
              <p className="text-lg text-gray-600">
                While an MRI shows structural problems, biomarkers reveal the functional problems — inflammation, degeneration, and metabolic imbalances that are often the true drivers of persistent pain.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-100 p-6 rounded-lg text-center">
                    <h3 className="text-xl font-bold">MRI/X-Ray</h3>
                    <p className="text-gray-600 mt-2">Shows structure (the "what")</p>
                </div>
                <div className="bg-indigo-50 p-6 rounded-lg text-center border-2 border-indigo-200">
                    <h3 className="text-xl font-bold text-indigo-700">Biomarkers</h3>
                    <p className="text-gray-600 mt-2">Shows function (the "why")</p>
                </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Process Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Our Diagnostic Process
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} viewport={{ once: true }} className="bg-white p-8 rounded-xl border border-gray-100">
              <TestTube2 className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">1. Simple Blood Test</h3>
              <p className="text-gray-600">A quick and easy blood draw is all that's needed to gather comprehensive data about your body's internal state.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} viewport={{ once: true }} className="bg-white p-8 rounded-xl border border-gray-100">
              <BrainCircuit className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">2. AI-Powered Analysis</h3>
              <p className="text-gray-600">Our platform analyzes 40+ biomarkers, comparing your data against a massive database to find hidden patterns of dysfunction.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} viewport={{ once: true }} className="bg-white p-8 rounded-xl border border-gray-100">
              <FileText className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">3. Detailed Report</h3>
              <p className="text-gray-600">You receive a clear, understandable report explaining your results, your "Muscle Age," and a precise healing plan.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Biomarkers Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Key Biomarkers We Analyze</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">Our comprehensive panel provides a 360-degree view of your body's health.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {keyBiomarkers.map((marker, index) => (
                    <div key={index} className="flex items-center bg-gray-50 p-4 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{marker}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-indigo-700 via-purple-800 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready for a Diagnosis That Makes a Difference?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
            Move beyond symptom management. Get the precise data you need to heal for good.
          </p>
          <button
            onClick={() => window.location.href = 'tel:+919555955595'}
            className="bg-white text-indigo-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Schedule Your Biomarker Test Today
            <ArrowRight className="inline ml-2 w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}