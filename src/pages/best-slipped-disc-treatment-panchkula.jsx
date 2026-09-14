import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Phone, MapPin, Award, Target, Shield } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import EvidenceBlock from '../components/EvidenceBlock';

export default function SlippedDiscTreatmentPanchkula() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Best Slipped Disc Treatment in Panchkula - Non-Surgical Relief | OPTM Healthcare",
    "description": "Slipped disc treatment in Sector 11, Panchkula without surgery. 91% success with AI diagnosis and phytotherapy. Serving Chandigarh and Tricity.",
    "mainEntity": {
      "@type": "MedicalCondition",
      "name": "Slipped Disc (Herniated Disc)",
      "alternateName": "Herniated Disc",
      "medicalSpecialty": "Pain Medicine"
    }
  };

  const benefits = [
    "No surgery and no injection as the opening move",
    "Pain relief without a long course of strong tablets",
    "AI diagnosis of why the disc is inflaming the nerve",
    "A plan written for your scan and your blood, not a template",
    "91% success rate, and it holds because the tissue is treated",
    "Most people feel a real change in 8–12 weeks"
  ];

  const symptoms = [
    "Severe back pain radiating to legs",
    "Numbness or tingling in extremities",
    "Weakness in legs or feet",
    "Sharp pain when bending or twisting",
    "Difficulty standing or walking",
    "Loss of bladder or bowel control (emergency)"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOOptimizer page={{ name: 'Slipped Disc Treatment Panchkula', url: '/best-slipped-disc-treatment-panchkula' }} customSchema={pageSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-bold mb-6"
            >
              Sector 11 — slipped disc care without surgery
            </motion.div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Slipped Disc Treatment in <span className="text-blue-400">Panchkula</span>: Non-Surgical Relief
            </h1>

            <p className="text-xl mb-8 text-gray-200">
              A herniated disc does not automatically mean an operation. We diagnose the inflammation around the nerve, treat that, and rebuild the muscles that keep the disc from slipping again. 91% of the discs we treat in Panchkula, Chandigarh, and Tricity stay out of theatre.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl flex items-center justify-center group"
              >
                Book Assessment
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="tel:+919555955595"
                className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call Panchkula Clinic
              </a>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-blue-400">91%</div>
                <div className="text-sm text-gray-300">Success Rate</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-green-400">100%</div>
                <div className="text-sm text-gray-300">Non-Surgical</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-purple-400">8-12</div>
                <div className="text-sm text-gray-300">Weeks Recovery</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-yellow-400">97%</div>
                <div className="text-sm text-gray-300">AI Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Understanding Slipped Disc */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 text-center">
              Understanding Slipped Disc (Herniated Disc)
            </h2>
            <p className="text-lg text-gray-700 mb-8 text-center max-w-3xl mx-auto">
              A slipped disc is the soft pad between two vertebrae pushing out of place. That bulge can sit on a nerve. The result is back pain, a dead-leg feeling, or weakness — not always a surgical emergency.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Award className="w-8 h-8 text-red-600 mr-3" />
                  Common Symptoms
                </h3>
                <ul className="space-y-3">
                  {symptoms.map((symptom, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Target className="w-8 h-8 text-green-600 mr-3" />
                  Our Treatment Benefits
                </h3>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose OPTM Panchkula */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12 text-center">
              Why Tricity Patients Bring Disc Pain Here
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">AI Diagnosis</h3>
                <p className="text-gray-700">
                  97% accurate biomarker analysis. An MRI shows the bulge. The blood shows whether inflammation and muscle failure are keeping that bulge angry.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Phytomedicine, Not a Steroid Shot</h3>
                <p className="text-gray-700">
                  Plant compounds aimed at the inflamed tissue around the disc. No surgery, no steroid, no “take this and rest for six weeks.”
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">35+ Years of Biochemistry</h3>
                <p className="text-gray-700">
                  Dr. Apurba Ganguly’s research sits under every protocol we run in Sector 11. This is not a new spa treatment with a medical name.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Non-Surgical Protocol */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 text-center">
              Our Non-Surgical Slipped Disc Protocol
            </h2>
            <p className="text-lg text-gray-700 mb-10 text-center max-w-3xl mx-auto">
              A herniated disc is a biological problem, not only a picture. In Sector 11 we quiet the inflammation on the nerve root and rebuild the deep muscles that keep the segment stable — so the disc has less reason to slip again.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center justify-center mb-5">01</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">AI Biomarker Assessment</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  A 60+ biomarker panel maps CRP, IL-6, and muscle-age signals around the affected segment. That tells us how the disc tissue is behaving — not only how it looks on film.
                </p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center justify-center mb-5">02</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Phyto-Molecular Disc Therapy</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Concentrated plant compounds calm the inflammation around the herniated disc and help the soft tissue repair. You skip the oral steroid, the injection, and the narcotic that only buys a quiet week.
                </p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center justify-center mb-5">03</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Spinal Movement RX</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Targeted movement rebuilds the deep core and paraspinal muscles that hold each segment. Most people notice a real drop in pain within 8–12 weeks of starting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Visit Our Panchkula Clinic
            </h2>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 mb-8">
              <div className="flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-blue-600 mr-3" />
                <div className="text-left">
                  <div className="font-semibold text-gray-900">1003 Sector 11</div>
                  <div className="text-gray-700">Panchkula, Haryana - 134109</div>
                </div>
              </div>
              <div className="flex items-center justify-center mb-6">
                <Phone className="w-6 h-6 text-blue-600 mr-3" />
                <a href="tel:+919555955595" className="text-blue-700 font-semibold text-lg hover:text-blue-800">
                  +91-99886-23407
                </a>
              </div>
              <div className="text-sm text-gray-600 mb-6">
                Panchkula, Chandigarh, Zirakpur, Ambala, and nearby. Call +91-99886-23407.
              </div>
            </div>

            <button
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-xl"
            >
              Book Assessment
            </button>

            <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-gray-600">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                No Surgery Required
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                91% Success Rate
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                Natural Treatment
              </div>
            </div>
          </div>
        </div>
      </section>

      <EvidenceBlock />

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Panchkula"
      />
    </div>
  );
}

