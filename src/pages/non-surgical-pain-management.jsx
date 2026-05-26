
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Heart, Activity, XCircle, Brain } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';

export default function NonSurgicalPainManagementPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const pageTitle = "Non-Surgical Pain Management | Avoid Surgery in India";
  const metaDescription = "Explore safe and effective non-surgical pain management at OPTM Healthcare. Our natural therapies for back, knee, and joint pain offer a powerful alternative to surgery.";
  const keywords = "non-surgical pain management, avoid surgery, surgery alternative, natural pain treatment, pain management without surgery";
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalTherapy",
    "name": "Non-Surgical Pain Management",
    "description": "A collection of natural, non-invasive therapies designed to treat chronic pain and avoid the need for surgery.",
    "medicalSpecialty": "PainMedicine",
    "provider": {
      "@type": "MedicalBusiness",
      "name": "OPTM Healthcare"
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <SEOPageOptimizer title={pageTitle} description={metaDescription} keywords={keywords} schemaData={schema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 to-emerald-700 text-white py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Shield className="w-16 h-16 mx-auto mb-4 text-green-200" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4">Pain Relief Without Surgery</h1>
            <p className="text-xl sm:text-2xl text-green-100 max-w-4xl mx-auto">
              Discover the power of healing your body naturally. Our non-surgical solutions have helped over 98% of our patients avoid invasive procedures.
            </p>
            <button 
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="mt-8 bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-lg transform hover:scale-105"
            >
              Explore Surgery Alternatives
            </button>
          </motion.div>
        </div>
      </section>

      {/* Why Avoid Surgery Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">The Hidden Risks of "Quick-Fix" Surgery</h2>
            <p className="mt-4 text-lg text-gray-600">Surgery should be a last resort, not the first option. It often comes with risks that are overlooked.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Long Recovery Time", desc: "Weeks or months of downtime, affecting your work and quality of life." },
              { title: "Risk of Complications", desc: "Including infections, blood clots, and nerve damage." },
              { title: "Doesn't Treat Root Cause", desc: "Surgery often fixes a structural issue but not the underlying biological problem." },
              { title: "Potential for Failed Surgery", desc: "A significant percentage of surgeries fail to provide long-term pain relief." }
            ].map((risk, index) => (
              <motion.div key={index} className="bg-white p-6 rounded-xl shadow-lg border">
                <XCircle className="w-8 h-8 text-red-500 mb-3" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">{risk.title}</h3>
                <p className="text-gray-600">{risk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Our Natural, Non-Surgical Approach */}
      <section className="py-16 sm:py-24 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Safe & Effective Alternatives</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Phyto-Molecular Therapy", desc: "Using concentrated plant-based compounds to reduce inflammation and regenerate damaged tissue at a cellular level." },
              { icon: Activity, title: "Personalized Movement RX", desc: "Customized physical therapy protocols that strengthen supporting muscles and restore proper biomechanics, preventing future injury." },
              { icon: Brain, title: "AI-Powered Guidance", desc: "Leveraging our diagnostic data to guide your treatment, ensuring we are always targeting the root cause for maximum effectiveness." }
            ].map((approach, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg text-center">
                <div className="flex justify-center items-center mb-4 bg-green-100 rounded-full w-20 h-20 mx-auto">
                  <approach.icon className="w-10 h-10 text-green-700" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{approach.title}</h3>
                <p className="text-gray-600">{approach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}
