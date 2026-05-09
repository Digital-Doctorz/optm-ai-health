import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

export default function FailedBackSurgerySyndromeExpertMohali() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Persistent or recurrent back pain after surgery",
    "New or different pain than what was present before surgery",
    "Radiating pain, numbness, or weakness in the legs (sciatica)",
    "Limited mobility and difficulty performing daily activities",
    "Dependence on pain medication with little relief",
    "Psychological distress, including depression and anxiety"
  ];

  const causes = [
    "Recurrent disc herniation at the same or different level",
    "Formation of excessive scar tissue (epidural fibrosis)",
    "Adjacent segment disease (degeneration above or below fusion)",
    "Instability of the spine post-surgery",
    "Hardware failure (e.g., loose screws or rods)",
    "Incorrect initial diagnosis or inappropriate surgery"
  ];

  const optmApproach = [
    "Advanced AI biomarker analysis to identify root cause of failure",
    "Natural phytotherapy to address scar tissue and inflammation",
    "Non-invasive techniques to reduce nerve compression",
    "Personalized Movement RX to stabilize the spine",
    "Manual therapy to improve biomechanics and reduce strain",
    "Psychological support and stress management for pain coping"
  ];

  const whyChooseUs = [
    "Expertise in treating complex post-surgical pain cases",
    "85% success rate in providing significant relief for FBSS",
    "Focus on natural healing and avoiding repeat surgery",
    "Comprehensive diagnostics to understand surgical failure",
    "Holistic approach addressing both physical and mental aspects",
    "Dedicated team for complex spinal conditions"
  ];

  const preventionTips = [
    "Thoroughly explore all non-surgical options before considering surgery",
    "Commit fully to post-surgical physical therapy and rehabilitation",
    "Maintain a strong core and healthy weight",
    "Practice proper body mechanics and posture",
    "Manage expectations about surgical outcomes",
    "Address any psychological factors contributing to pain"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-red-700 to-rose-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Failed Back Surgery Syndrome Expert in Mohali
              </h1>
              <p className="text-xl text-red-200 mb-6">
                Get Relief When Surgery Falls Short - Naturally
              </p>
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-red-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Second Opinion Consultation
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Shield className="w-16 h-16 text-red-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">85%</div>
                <div className="text-red-200">Success in Post-Surgical Relief</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Failed Back Surgery Syndrome</h2>
              <p className="text-gray-700 leading-relaxed">
                Failed Back Surgery Syndrome (FBSS) is a term used to describe persistent or recurrent pain after one or more spinal surgeries. It is a challenging and often devastating condition for patients who had hoped for relief. At OPTM Healthcare Mohali, we specialize in helping patients with FBSS. We offer a sophisticated, non-invasive approach that identifies the true source of your ongoing pain and provides a path to healing where surgery has failed.
              </p>
            </motion.section>

            {/* What is FBSS */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Failed Back Surgery Syndrome?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  FBSS is not a specific diagnosis but rather a general term for chronic pain following spinal surgery. It implies that the surgical procedure did not achieve the desired outcome of pain relief. The pain can be similar to the pre-surgery pain, or it can be a new type of pain altogether. It's a complex issue with multiple potential causes.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our advanced AI-driven diagnostics are crucial in these cases. They help us look beyond the structural changes from surgery to identify underlying biological issues like scar tissue inflammation, nerve irritation, and muscle degeneration in adjacent segments that are often the true culprits of persistent pain.
                </p>
                
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-red-800 mb-2">Common Reasons for Post-Surgical Pain:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-red-700">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                <h2 className="text-2xl font-bold text-gray-900">Common Symptoms & Warning Signs of FBSS</h2>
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
                  A New Path to Healing: If you're experiencing pain after back surgery, it's crucial not to lose hope. Our approach provides a new avenue for relief by addressing the biological factors that surgery could not fix.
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
                <h2 className="text-2xl font-bold text-gray-900">Our Holistic Treatment Approach for FBSS</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  At OPTM Healthcare Mohali, our treatment for FBSS is meticulously designed to address the complexities of post-surgical pain. We go beyond standard imaging to understand the biological environment of your spine and create a targeted, natural healing program.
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
                      <span className="text-sm"><strong>Month 1-2:</strong> Reduction in constant, sharp pain and inflammation</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Improved mobility and decreased nerve-related symptoms</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 5-6:</strong> Increased functional capacity and reduced reliance on medication</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Sustained relief and strategies to maintain spinal health</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Management and Lifestyle Tips */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Management & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Managing FBSS requires a comprehensive approach that includes professional treatment and supportive lifestyle changes.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-red-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Find Hope After Surgery</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-red-700 mb-2">₹990/-</div>
                  <div className="text-gray-600">Comprehensive Post-Surgical Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-red-700 to-rose-800 text-white font-bold py-4 px-6 rounded-full hover:from-red-800 hover:to-rose-900 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-red-500" />
                    <span className="font-semibold">+91-172-505-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>85% Post-Surgical Relief Rate</span>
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