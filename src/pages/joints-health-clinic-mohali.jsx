import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

export default function JointsHealthClinicMohali() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Pain in any joint (knees, hips, shoulders, etc.)",
    "Stiffness and limited range of motion",
    "Swelling, warmth, or redness around a joint",
    "A clicking, popping, or grinding sensation",
    "Weakness or instability in a joint",
    "Difficulty with daily activities like walking or climbing stairs"
  ];

  const causes = [
    "Osteoarthritis (wear-and-tear)",
    "Rheumatoid Arthritis (autoimmune)",
    "Gout (uric acid crystal buildup)",
    "Bursitis (inflammation of bursae)",
    "Tendinitis (inflammation of tendons)",
    "Previous injuries or overuse"
  ];

  const optmApproach = [
    "Comprehensive AI-powered biomarker testing to identify the root cause",
    "Personalized, natural phytotherapy to reduce inflammation",
    "Targeted Movement RX to improve strength and mobility",
    "Advanced manual therapy to restore joint function",
    "Nutritional guidance to support tissue repair",
    "Lifestyle modifications for long-term joint preservation"
  ];

  const whyChooseUs = [
    "Holistic approach treating all types of joint problems",
    "Focus on natural, non-surgical, and drug-free solutions",
    "Advanced diagnostics to pinpoint the exact cause of pain",
    "Personalized care plans for effective, lasting relief",
    "Team of experienced specialists in joint health",
    "High success rates across a wide range of conditions"
  ];

  const preventionTips = [
    "Maintain a healthy weight to reduce stress on joints",
    "Engage in regular low-impact exercise",
    "Eat a balanced, anti-inflammatory diet",
    "Practice good posture and body mechanics",
    "Listen to your body and avoid overexertion",
    "Stay hydrated to support cartilage health"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-emerald-600 to-green-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Joints Health Clinic in Mohali
              </h1>
              <p className="text-xl text-emerald-200 mb-6">
                Comprehensive Care for All Your Joint Issues
              </p>
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-emerald-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Joint Assessment
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Heart className="w-16 h-16 text-emerald-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">95%+</div>
                <div className="text-emerald-200">Success Across Joint Conditions</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Comprehensive Joint Care</h2>
              <p className="text-gray-700 leading-relaxed">
                Joint pain is one of the most common health complaints, affecting people of all ages and stemming from a wide variety of causes, from arthritis to injury. It can severely impact your ability to enjoy daily life. At OPTM Healthcare's Joints Health Clinic in Mohali, we offer a holistic and comprehensive approach, diagnosing the specific root cause of your joint issue and providing targeted, natural treatments to restore function and eliminate pain.
              </p>
            </motion.section>

            {/* What We Treat */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Common Causes of Joint Pain We Treat</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Joint pain can arise from many different conditions. Unlike specialized clinics that only focus on one issue, we have the expertise to diagnose and treat a wide spectrum of joint problems. Our advanced AI-biomarker technology allows us to differentiate between inflammatory, degenerative, and mechanical causes of pain.
                </p>
                
                <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-emerald-800 mb-2">Conditions We Address:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-emerald-700">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                <h2 className="text-2xl font-bold text-gray-900">General Symptoms of Joint Problems</h2>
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
                  Early Treatment Benefits: Don't ignore joint pain. Early and accurate diagnosis is key to preventing long-term damage and disability. Our natural approach can halt progression and restore health.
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
                  The OPTM Healthcare Joints Health Clinic in Mohali provides a unique, integrated approach to joint care. We combine cutting-edge diagnostics with proven natural therapies to create a treatment plan that's as unique as you are.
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
                    <p className="text-sm">Recovery timelines vary based on the specific condition, but most patients experience:</p>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Initial relief</strong> within 2-4 weeks.</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Functional improvement</strong> within 2-3 months.</span>
                    </div>
                     <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Long-term stability</strong> and management from 6+ months.</span>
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
                Protecting your joints is a lifelong commitment. We empower our patients with the knowledge to maintain joint health for years to come.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-emerald-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Take Control of Your Joint Health</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Joint Health Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-emerald-600 to-green-700 text-white font-bold py-4 px-6 rounded-full hover:from-emerald-700 hover:to-green-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-emerald-500" />
                    <span className="font-semibold">+91-172-505-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Comprehensive Joint Care Specialists</span>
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