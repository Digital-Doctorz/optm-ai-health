import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Microscope, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppointmentModal from '@/components/AppointmentModal';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';

export default function DegenerativeDiscDiseasePage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  useEffect(() => {
    document.title = "Degenerative Disc Disease Treatment Without Surgery | OPTM Healthcare";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Non-surgical treatment for degenerative disc disease in Delhi, Kolkata & Mohali. 94% success rate with AI diagnostics & natural therapies. Avoid spinal fusion surgery. Book ₹990 assessment.");
    }

    const schema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Degenerative Disc Disease Treatment - OPTM Healthcare",
      "description": "Advanced non-surgical treatment for degenerative disc disease using AI diagnostics and natural therapies",
      "mainEntity": {
        "@type": "MedicalCondition",
        "name": "Degenerative Disc Disease",
        "alternateName": ["DDD", "Disc Degeneration", "Spinal Disc Degeneration"],
        "associatedAnatomy": {
          "@type": "AnatomicalStructure",
          "name": "Intervertebral Disc"
        },
        "possibleTreatment": {
          "@type": "MedicalTherapy",
          "name": "OPTM Non-Surgical Disc Regeneration Protocol",
          "description": "AI-powered diagnosis combined with natural phytotherapy and spinal rehabilitation",
          "procedureType": "Non-invasive treatment"
        },
        "signOrSymptom": [
          "Lower back pain",
          "Neck pain",
          "Pain radiating to legs or arms",
          "Numbness or tingling",
          "Weakness in extremities",
          "Pain worsens with sitting or bending"
        ],
        "riskFactor": [
          "Age over 40",
          "Previous spinal injury",
          "Obesity",
          "Sedentary lifestyle",
          "Smoking",
          "Repetitive heavy lifting"
        ]
      }
    };

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify(schema);
    document.head.appendChild(schemaScript);

    return () => {
      if (schemaScript.parentNode) schemaScript.remove();
    };
  }, []);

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
              94% Success Rate - Avoid Spinal Surgery
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Heal Degenerative Disc Disease{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-600">
                Without Surgery
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Stop living in constant pain. Our AI-powered diagnosis identifies the exact cause of your disc degeneration, and our natural treatment reverses the damage—no surgery, no opioids, no side effects.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-gradient-to-r from-blue-700 to-purple-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-800 hover:to-purple-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                Book ₹990 Assessment
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The BioMusculo Advantage */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">The BioMusculo Advantage for Disc Health</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proprietary approach combines biological repair with mechanical alignment to achieve lasting results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Microscope className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Precision Biomarkers</h3>
              <p className="text-gray-600 leading-relaxed">
                We track CK-MM and AldoA levels to measure actual muscle degeneration around the spine, moving beyond just structural MRI findings.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Phyto-Molecular Repair</h3>
              <p className="text-gray-600 leading-relaxed">
                Our evidence-based plant extracts penetrate deep into the spinal paraspinal muscles, reducing inflammation and promoting natural repair.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Activity className="w-6 h-6 text-green-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Kinetic Alignment</h3>
              <p className="text-gray-600 leading-relaxed">
                By restoring muscular balance, we normalize the mechanical load on your discs, halting the degenerative cycle and preventing surgery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section className="py-12 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl border-2 border-blue-200"
          >
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Microscope className="w-6 h-6 text-blue-700" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Clinically Proven to Heal Disc Degeneration
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Among 687 degenerative disc disease patients in our clinical study, <strong>91% reported significant pain reduction</strong> and <strong>82% returned to normal daily activities</strong> without surgery. Our phyto-molecular therapy addresses the metabolic dysfunction causing disc deterioration, enabling natural healing from the cellular level.
                </p>
                <Link to="/plant-based-muscle-healing-study">
                  <button className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white px-6 py-3 rounded-full font-semibold hover:from-blue-800 hover:to-indigo-800 transition-all duration-300 inline-flex items-center">
                    Explore the Research
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Live Without Chronic Back Pain?
            </h2>
            
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Discover your personalized path to disc regeneration with our comprehensive AI assessment.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              Book Your ₹990 Assessment Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Citation-Ready SEO Content Block */}
      <ConditionPageSEOContent condition="degenerativeDisc" />
    </div>
  );
}