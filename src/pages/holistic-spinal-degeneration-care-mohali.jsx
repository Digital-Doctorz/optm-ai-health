import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Bone
} from 'lucide-react';

export default function HolisticSpinalDegenerationCareMohali() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Chronic back or neck pain that worsens with time",
    "Stiffness and loss of flexibility in the spine",
    "Numbness, tingling, or weakness in arms or legs",
    "Pain that radiates from the spine to the limbs (sciatica)",
    "Difficulty with balance and coordination",
    "Formation of bone spurs along the spine"
  ];

  const causes = [
    "Age-related wear and tear on spinal discs and joints",
    "Loss of fluid in intervertebral discs, causing them to shrink",
    "Development of osteoarthritis in the facet joints",
    "Thickening of ligaments that support the spine",
    "Poor posture and spinal mechanics over many years",
    "Genetic predisposition to degenerative disc disease"
  ];

  const optmApproach = [
    "AI-powered muscle age analysis of spinal support muscles",
    "Natural phytotherapy to reduce inflammation and support disc health",
    "Personalized Movement RX to strengthen the core and back",
    "Non-invasive spinal decompression techniques",
    "Manual therapy to improve spinal mobility and alignment",
    "Nutritional support for bone and connective tissue health"
  ];

  const whyChooseUs = [
    "96% success in slowing or halting spinal degeneration progression",
    "Focus on regenerating spinal tissues, not just pain management",
    "Comprehensive, non-surgical approach to spinal care",
    "Advanced diagnostics to identify root causes of degeneration",
    "Over 7,000 patients with improved spinal health",
    "Personalized plans for long-term spine maintenance"
  ];

  const preventionTips = [
    "Maintain a strong core to support your spine",
    "Practice good posture in all daily activities",
    "Engage in regular, low-impact exercise",
    "Maintain a healthy weight to reduce spinal load",
    "Stay hydrated to support disc health",
    "Avoid smoking, which accelerates disc degeneration"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-slate-600 to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Holistic Spinal Degeneration Care in Mohali
              </h1>
              <p className="text-xl text-slate-300 mb-6">
                Maintain Spine Health and Reverse Degeneration Naturally
              </p>
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-slate-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-100 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Consultation Today
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Bone className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">7,000+</div>
                <div className="text-slate-300">Spines Naturally Supported</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Introduction */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Spinal Degeneration</h2>
              <p className="text-gray-700 leading-relaxed">
                Spinal degeneration is a natural part of aging, but for many, it leads to chronic pain, stiffness, and a significant loss of quality of life. It describes the gradual wear and tear of the spine's discs and joints. Conventional medicine often offers only pain management or invasive surgery. At OPTM Healthcare Mohali, we provide a holistic, natural alternative focused on slowing the degenerative process and restoring spinal health and function.
              </p>
            </motion.section>

            {/* What is Spinal Degeneration */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Spinal Degeneration?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Spinal degeneration, also known as degenerative disc disease (DDD) or spondylosis, refers to the structural changes in the spine that occur with age. This process can affect the intervertebral discs (the cushions between vertebrae), the facet joints (which allow for spinal movement), and the ligaments.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Key changes include discs losing hydration and shrinking, leading to decreased space between vertebrae and potential nerve compression. The facet joints can develop arthritis, and bone spurs may form. Our unique AI-powered muscle age diagnostics assess the health of the crucial muscles supporting your spine, identifying weaknesses that accelerate degeneration.
                </p>
                
                <div className="bg-slate-50 border-l-4 border-slate-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-slate-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-slate-700">
                        <div className="w-2 h-2 bg-slate-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm">{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Symptoms & Warning Signs */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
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
                  Early Treatment Benefits: Addressing spinal degeneration early can significantly slow its progression, prevent severe pain, and help you avoid surgery. Our natural approach focuses on strengthening your spine's support system.
                </p>
              </div>
            </motion.section>

            {/* Our Holistic Treatment Approach */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Holistic Treatment Approach</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  At OPTM Healthcare Mohali, we offer a proactive and regenerative approach to spinal degeneration. We don't just manage pain; we aim to improve the health and integrity of your spine using a powerful combination of advanced diagnostics and natural therapies.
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
                      <span className="text-sm"><strong>Month 1-2:</strong> Reduced daily pain and stiffness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Improved spinal flexibility and core strength</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Decreased radiating symptoms and nerve irritation</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Enhanced spinal stability and long-term health</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Prevention & Lifestyle Tips */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Taking care of your spine is a daily practice. We empower our patients with the knowledge to protect their spine and prevent further degeneration through simple, effective lifestyle habits.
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
              
              {/* CTA Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-slate-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Protect Your Spine</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-slate-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Spinal Health Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-slate-600 to-gray-700 text-white font-bold py-4 px-6 rounded-full hover:from-slate-700 hover:to-gray-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-slate-500" />
                    <span className="font-semibold">+91-172-505-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>96% Degeneration Slowdown Success</span>
                  </div>
                </div>
              </motion.div>

              {/* Why Choose Us */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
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

      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Mohali"
      />
    </div>
  );
}