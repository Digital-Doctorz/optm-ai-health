import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle } from 'lucide-react';

export default function FibrosisMassagePanchkula() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Thick, tough scar tissue formation",
    "Limited range of motion in affected areas",
    "Pain and stiffness in muscles or joints",
    "Swelling and inflammation around scar tissue",
    "Numbness or tingling sensations",
    "Muscle weakness in affected regions",
    "Chronic pain that worsens with movement"
  ];

  const causes = [
    "Post-surgical adhesion formation",
    "Injury or trauma leading to excessive scar tissue",
    "Chronic inflammation causing tissue thickening",
    "Repetitive strain injuries with poor healing",
    "Autoimmune conditions affecting connective tissue",
    "Radiation therapy side effects"
  ];

  const optmApproach = [
    "Biomarker assessment of how much fibrosis is still active",
    "Manual therapy aimed at breaking down stuck scar",
    "Anti-fibrotic phytotherapy",
    "Movement work so the tissue stays mobile after it releases",
    "Ultrasound for deeper, older scars",
    "Nutrition that supports tissue repair instead of more scarring"
  ];

  const whyChooseUs = [
    "93% success at reducing fibrotic tissue",
    "No surgery, no extra scar from treating the last one",
    "Hands-on work written for scar, not a general massage",
    "We treat the inflammation that keeps laying down fibre",
    "Over 1,800 patients with better movement",
    "A plan so the tissue does not stiffen again after you leave"
  ];

  const preventionTips = [
    "Follow proper wound care after injuries or surgery",
    "Perform gentle stretching exercises during healing",
    "Maintain adequate hydration for tissue health",
    "Avoid excessive strain on healing tissues",
    "Include anti-inflammatory foods in your diet",
    "Seek early treatment for persistent inflammation"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Fibrosis Massage Therapy in Panchkula
              </h1>
              <p className="text-xl text-indigo-200 mb-6">
                Scar tissue that will not stretch — treated in Sector 11
              </p>
              <button onClick={() => window.location.href = 'tel:+919988623407'} className="bg-white text-indigo-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Book Consultation
              </button>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-center">
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Activity className="w-16 h-16 text-indigo-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">1,800+</div>
                <div className="text-indigo-200">Patients with Restored Mobility</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Fibrosis</h2>
              <p className="text-gray-700 leading-relaxed">
                Fibrosis is extra scar tissue. After surgery, injury, or months of inflammation, the body lays down fibres that should have stopped. They do not. The area goes stiff, the nerve gets trapped, and movement starts to hurt. In Sector 11 we treat that tissue with our hands and with plant compounds that slow the fibrosis — not another operation to cut it out.
              </p>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Fibrosis?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Scar tissue is part of healing. Fibrosis is that process refusing to switch off. The new tissue is tougher than muscle, so it glues layers together — muscle to nerve, tendon to skin. After a knee surgery, a fracture, or years of inflammation, that glue is often the reason you still cannot bend the joint.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  At the Panchkula clinic we combine hands-on work with anti-fibrotic plant compounds. The scar has to become pliable again. The blood test tells us whether leftover inflammation is still feeding the fibrosis — if it is, massage alone will not hold.
                </p>
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-gray-700">
                        <div className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm">{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Common Symptoms & Warning Signs</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {symptoms.map((symptom, index) => (
                  <div key={index} className="flex items-center bg-amber-50 p-3 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-amber-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{symptom}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                <p className="text-red-800 font-semibold">
                  Treat it early. Fresh fibrosis is softer. Wait a year and you are fighting rope. Call +91-99886-23407 if a scar from surgery or injury still dictates how you move.
                </p>
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How We Treat Fibrosis Here</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Fibrosis work in Panchkula is slow and specific. We remodel the scar until it moves like tissue again, then we keep it that way with movement and the blood work.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {optmApproach.map((approach, index) => (
                    <div key={index} className="flex items-start bg-green-50 p-4 rounded-lg">
                      <Zap className="w-5 h-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{approach}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-green-100 border-l-4 border-green-500 p-6 rounded-r-lg">
                  <h3 className="font-bold text-green-800 mb-3">Expected Recovery Timeline:</h3>
                  <div className="space-y-2 text-green-700">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 1-2:</strong> Reduced pain and noticeable softening of tissue</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-4:</strong> Significant improvement in range of motion and flexibility</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Restoration of normal movement patterns</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 }} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                While some fibrosis is unavoidable after injury, these steps can help promote healthy healing.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {preventionTips.map((tip, index) => (
                  <div key={index} className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <Activity className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{tip}</span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 1 }} className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-indigo-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get the Scar Moving</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Tissue assessment in Sector 11</div>
                </div>
                <button onClick={() => window.location.href = 'tel:+919988623407'} className="w-full bg-gradient-to-r from-indigo-600 to-purple-700 text-white font-bold py-4 px-6 rounded-full hover:from-indigo-700 hover:to-purple-800 transition-all shadow-lg text-lg mb-4">
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Consultation
                </button>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-indigo-500" />
                    <span className="font-semibold">+91-99886-23407</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Scar and fibrosis work — Sector 11, Panchkula</span>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 1.2 }} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <Award className="w-6 h-6 text-green-600 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900">Why Choose Us?</h3>
                </div>
                <div className="space-y-3">
                  {whyChooseUs.map((reason, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{reason}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} defaultLocation="Panchkula" />
    </div>
  );
}


