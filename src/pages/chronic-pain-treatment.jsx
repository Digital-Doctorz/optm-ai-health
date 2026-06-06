import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, XCircle, Shield, Brain, Activity, Heart } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import MedicalAuthorByline from '../components/MedicalAuthorByline';

export default function ChronicPainTreatmentPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const pageTitle = "Chronic Pain Treatment India | Advanced Natural Pain Relief";
  const metaDescription = "End chronic pain with OPTM's advanced, non-surgical treatments. Our AI diagnostics and natural therapies offer lasting relief for back pain, arthritis, and more. Book now.";
  const keywords = "chronic pain treatment, natural pain relief, non-surgical pain treatment, back pain india, arthritis treatment, pain management clinic";
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalTherapy",
    "name": "Chronic Pain Treatment",
    "description": "A comprehensive, non-surgical treatment for chronic pain conditions using AI-powered diagnostics and natural phytotherapy.",
    "bodyLocation": ["Back", "Knee", "Neck", "Shoulder", "Joints"],
    "medicalSpecialty": "PainMedicine",
    "provider": {
      "@type": "MedicalBusiness",
      "name": "OPTM Healthcare",
      "url": "https://www.optmhealthcare.com"
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <SEOPageOptimizer title={pageTitle} description={metaDescription} keywords={keywords} schemaData={schema} />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-700 via-teal-600 to-green-600 text-white py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4">Advanced Chronic Pain Treatment</h1>
            <p className="text-xl sm:text-2xl text-blue-100 max-w-4xl mx-auto">
              Break free from the cycle of chronic pain with our scientifically-proven, natural, and non-surgical solutions.
            </p>
            <button 
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="mt-8 bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg transform hover:scale-105"
            >
              Get Your Pain-Free Life Back
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Why Conventional Treatments Fail */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why Most Pain Treatments Fail</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">The conventional approach often masks symptoms instead of addressing the true biological root cause.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
              <div className="flex items-center mb-3">
                <XCircle className="w-8 h-8 text-red-500 mr-3" />
                <h3 className="text-2xl font-bold text-red-800">The Conventional Approach</h3>
              </div>
              <ul className="space-y-2 text-red-700">
                <li><strong className="font-semibold">Symptom Masking:</strong> Uses painkillers and anti-inflammatories that hide pain without healing.</li>
                <li><strong className="font-semibold">Inaccurate Diagnosis:</strong> Relies on MRIs that often miss the cellular-level cause of pain.</li>
                <li><strong className="font-semibold">Risky Interventions:</strong> Pushes for invasive surgeries and steroid injections with major side effects.</li>
                <li><strong className="font-semibold">One-Size-Fits-All:</strong> Ignores your unique body chemistry and biomarker data.</li>
              </ul>
            </div>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
              <div className="flex items-center mb-3">
                <CheckCircle className="w-8 h-8 text-green-600 mr-3" />
                <h3 className="text-2xl font-bold text-green-800">The OPTM Healthcare Solution</h3>
              </div>
              <ul className="space-y-2 text-green-700">
                <li><strong className="font-semibold">Root Cause Healing:</strong> Targets the biological source of pain for lasting relief.</li>
                <li><strong className="font-semibold">AI-Powered Precision:</strong> Our biomarker analysis is 97% accurate in diagnosing the root cause.</li>
                <li><strong className="font-semibold">Safe & Natural:</strong> Uses non-surgical, natural therapies with zero side effects.</li>
                <li><strong className="font-semibold">Personalized For You:</strong> Creates a unique treatment plan based on your personal biomarker profile.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-16 sm:py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our 4-Step Path to a Pain-Free Life</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Brain, title: "AI Diagnosis", desc: "Pinpoint the true source of pain with our advanced biomarker testing." },
                { icon: Heart, title: "Personalized Plan", desc: "Receive a custom treatment protocol based on your unique biological data." },
                { icon: Activity, title: "Natural Therapy", desc: "Heal with non-surgical phyto-therapy and guided Movement RX." },
                { icon: Shield, title: "Lasting Wellness", desc: "Achieve sustainable health with continuous monitoring and optimization." }
              ].map((step, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.5 }} className="text-center p-6 bg-white rounded-xl shadow-lg">
                    <div className="flex justify-center items-center mb-4 bg-blue-100 rounded-full w-16 h-16 mx-auto">
                        <step.icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{step.title}</h3>
                    <p className="text-gray-600">{step.desc}</p>
                </motion.div>
              ))}
            </div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalAuthorByline
          lastUpdated="2026-05-01"
          nextReviewDue="2026-08-01"
          readTime="4 min"
        />
      </div>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}