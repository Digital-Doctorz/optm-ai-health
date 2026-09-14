import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function UrinaryIncontinenceClinicPanchkula() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Leaking urine when coughing, sneezing, laughing, or exercising",
    "A sudden, strong urge to urinate that's hard to control",
    "Frequent urination",
    "Waking up multiple times at night to urinate (nocturia)",
    "Bedwetting",
    "Leaking urine without any warning or urge"
  ];

  const causes = [
    "Weakened pelvic floor muscles (due to childbirth, menopause, or surgery)",
    "Nerve damage affecting bladder control",
    "Overactive bladder muscles",
    "Prostate problems in men",
    "Chronic conditions like diabetes or multiple sclerosis",
    "Certain medications, foods, or drinks"
  ];

  const optmApproach = [
    "Assessment of how the pelvic floor actually contracts",
    "Pelvic-floor training you can feel, not guess",
    "Biofeedback so you stop squeezing the wrong muscle",
    "Bladder timing for urgency",
    "Phytotherapy where the tissue needs support",
    "Caffeine, fluid, and bowel habits that are feeding the leak"
  ];

  const whyChooseUs = [
    "91% success rate in improving bladder control and reducing leakage",
    "A private room. No audience.",
    "No surgery and no tablet as the opening plan",
    "The protocol matches stress, urge, or mixed leak — not a generic Kegel sheet",
    "Therapists whose job is pelvic floor, not a bit of everything",
    "You leave knowing how to keep control after the visits stop"
  ];

  const preventionTips = [
    "Perform pelvic floor exercises daily",
    "Maintain a healthy weight",
    "Avoid bladder irritants like caffeine, alcohol, and spicy foods",
    "Eat more fiber to prevent constipation",
    "Quit smoking to reduce coughing",
    "Practice timed voiding and bladder training"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-cyan-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Urinary Incontinence Clinic in Panchkula
              </h1>
              <p className="text-xl text-cyan-200 mb-6">
                Leakage is common. It is not something you have to live with.
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919988623407'}
                className="bg-white text-cyan-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book a Private Consult
              </button>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-center">
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <ShieldCheck className="w-16 h-16 text-cyan-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">91%</div>
                <div className="text-cyan-200">Success in Restoring Control</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Urinary Incontinence</h2>
              <p className="text-gray-700 leading-relaxed">
                Incontinence is leaking when you do not mean to. A cough, a laugh, a jump, or a sudden urge that does not wait for the toilet. It is common after childbirth, after menopause, and in men after prostate trouble. It is also treatable. In Sector 11 the consult is private. We strengthen the pelvic floor and retrain the bladder — no mesh, no tablet as the first answer.
              </p>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What Causes Urinary Incontinence?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Incontinence is a symptom, not a diagnosis. Stress leak: cough, sneeze, lift. Urge leak: the bladder shouts and you do not make it. Mixed is both. The muscle, the nerve, and the bladder wall can each be the problem. Treating the wrong one is why Kegels from a YouTube video so often fail.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We start by measuring how the pelvic floor actually works — not by handing you a leaflet. Then we train the muscle you have, and we train the bladder’s timing. The leak is usually a weak floor, an overactive bladder, or both. The plan names which.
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
                  You do not have to “just wear a pad.” Treated early, the muscle responds faster. Wait years and the bladder has learned a bad habit. Call +91-99886-23407 for a private slot.
                </p>
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How We Treat Incontinence Here</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Kegels alone are not a clinic. In Panchkula we combine pelvic-floor training, biofeedback so you know you are using the right muscle, bladder timing, and plant support where the tissue needs it.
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
                      <span className="text-sm"><strong>Month 1:</strong> Improved awareness and initial strengthening of pelvic floor muscles</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Significant reduction in leakage episodes</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Increased confidence and control during daily activities</span>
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
                Small daily changes help the therapy hold: caffeine down, constipation treated, timed voids. We will tell you which ones matter for your type of leak.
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
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 1 }} className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-cyan-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">A Private First Visit</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Pelvic-floor assessment — Sector 11</div>
                </div>
                <button onClick={() => window.location.href = 'tel:+919988623407'} className="w-full bg-gradient-to-r from-cyan-600 to-blue-800 text-white font-bold py-4 px-6 rounded-full hover:from-cyan-700 hover:to-blue-900 transition-all shadow-lg text-lg mb-4">
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Consultation
                </button>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-cyan-500" />
                    <span className="font-semibold">+91-99886-23407</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Specialists in Pelvic Floor Rehabilitation</span>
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


