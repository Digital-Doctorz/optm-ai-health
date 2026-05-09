import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

export default function ChronicBackPainTreatmentMohali() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Persistent pain in lower, middle, or upper back",
    "Stiffness and reduced flexibility in spine",
    "Pain that radiates to hips, legs, or arms",
    "Muscle spasms and tension in back muscles",
    "Difficulty standing, sitting, or walking for long periods",
    "Pain that worsens with certain movements or positions",
    "Sleep disturbances due to back pain"
  ];

  const causes = [
    "Muscle degeneration and weakness from aging",
    "Poor posture from prolonged sitting or standing",
    "Previous injuries or trauma to the spine",
    "Disc degeneration or herniation",
    "Arthritis and inflammatory conditions",
    "Stress and psychological factors affecting muscle tension"
  ];

  const optmApproach = [
    "Advanced biomarker testing to identify muscle age degeneration",
    "Targeted phytotherapy to reverse muscle deterioration",
    "Personalized Movement RX to strengthen supporting muscles",
    "Natural anti-inflammatory protocols for pain relief",
    "Posture correction and ergonomic guidance",
    "Stress management techniques for muscle tension relief"
  ];

  const whyChooseUs = [
    "97% success rate in chronic back pain relief",
    "Drug-free approach without surgical risks",
    "Advanced AI diagnostics for precise treatment",
    "Personalized protocols based on muscle age testing",
    "Over 5,000 patients successfully treated",
    "Long-term spine health maintenance programs"
  ];

  const preventionTips = [
    "Maintain proper posture while sitting and standing",
    "Strengthen core muscles to support the spine",
    "Use ergonomic furniture and workstation setup",
    "Practice regular stretching and flexibility exercises",
    "Maintain healthy weight to reduce spine pressure",
    "Sleep with proper spinal alignment and support"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-orange-600 to-red-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Chronic Back Pain Treatment Mohali
              </h1>
              <p className="text-xl text-orange-200 mb-6">
                Lasting Solutions for Spine & Muscle Pain
              </p>
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-lg flex items-center"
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
                <Shield className="w-16 h-16 text-orange-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">5,000+</div>
                <div className="text-orange-200">Back Pain Cases Resolved</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Chronic Back Pain</h2>
              <p className="text-gray-700 leading-relaxed">
                Chronic back pain affects over 540 million people worldwide and is the leading cause of disability globally. 
                Unlike acute back pain that resolves within weeks, chronic back pain persists for 3 months or longer, 
                significantly impacting daily activities, work productivity, and quality of life. At OPTM Healthcare Mohali, 
                we understand that chronic back pain is often the result of underlying muscle degeneration and systemic 
                imbalances that require comprehensive, natural treatment approaches.
              </p>
            </motion.section>

            {/* What is Chronic Back Pain */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Chronic Back Pain?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Chronic back pain is persistent pain in the lumbar (lower), thoracic (middle), or cervical (upper) spine 
                  that lasts longer than 12 weeks. It can result from various factors including muscle degeneration, disc 
                  problems, arthritis, or structural abnormalities. The condition creates a cycle where pain leads to 
                  reduced activity, which further weakens muscles and worsens the problem.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our research shows that 80% of chronic back pain cases involve muscle age degeneration - where supporting 
                  muscles become weaker and older than a person's chronological age. Traditional treatments often miss this 
                  crucial factor, focusing only on pain relief rather than addressing the underlying muscle deterioration 
                  that maintains the pain cycle.
                </p>
                
                <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-orange-800 mb-2">Root Causes We Address:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-orange-700">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                  Critical Intervention Point: Don't let chronic back pain become a lifelong burden. Our muscle age 
                  diagnostics can identify the exact cause of your pain and reverse the underlying muscle degeneration 
                  before permanent damage occurs.
                </p>
              </div>
            </motion.section>

            {/* Our Revolutionary Treatment Approach */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Revolutionary Treatment Approach</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  At OPTM Healthcare Mohali, we've developed a breakthrough approach to chronic back pain that addresses 
                  the root cause - muscle age degeneration. Our AI-powered biomarker testing reveals your muscle's true 
                  age and guides personalized treatment that reverses degeneration at the cellular level, providing 
                  lasting relief without drugs or surgery.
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
                      <span className="text-sm"><strong>Week 1-2:</strong> Initial pain reduction and improved mobility</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 1-2:</strong> Significant muscle strength improvement</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Reversal of muscle age degeneration</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term spine health and pain prevention</span>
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
                Preventing chronic back pain requires maintaining spine health through proper posture, regular exercise, 
                and lifestyle modifications that support muscle strength and flexibility. Our comprehensive approach 
                includes sustainable habits that protect your spine long-term.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-orange-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">End Back Pain Forever</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-orange-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Spine Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-4 px-6 rounded-full hover:from-orange-700 hover:to-red-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-orange-500" />
                    <span className="font-semibold">+91-172-505-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>97% Back Pain Relief Success</span>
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