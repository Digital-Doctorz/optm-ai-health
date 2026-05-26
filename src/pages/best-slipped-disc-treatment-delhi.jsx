import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Bone
} from 'lucide-react';

export default function BestSlippedDiscTreatmentDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Sharp, radiating pain in the back, buttocks, or legs",
    "Numbness or tingling in the affected area",
    "Muscle weakness in legs or feet",
    "Pain that worsens with sitting, coughing, or sneezing",
    "Difficulty with certain movements",
    "Pain in the arm or shoulder (for cervical slipped disc)"
  ];

  const causes = [
    "Age-related disc degeneration (loss of water content)",
    "Improper lifting techniques or sudden strain",
    "Repetitive strenuous activities",
    "Obesity, which adds stress to the spine",
    "A sedentary lifestyle leading to weak back muscles",
    "Sudden trauma or injury to the spine"
  ];

  const optmApproach = [
    "Advanced AI-biomarker testing to identify muscle imbalances",
    "Natural phytotherapy to reduce nerve inflammation",
    "Targeted Movement RX to strengthen core and back muscles",
    "Gentle, non-invasive spinal decompression techniques",
    "Pain-free manual therapy to restore alignment",
    "Postural education to prevent recurrence"
  ];

  const whyChooseUs = [
    "95% success rate in avoiding surgery for slipped disc",
    "Focus on treating the root cause of disc pressure",
    "Drug-free and non-invasive treatment methods",
    "Personalized plans based on precise diagnostic data",
    "Over 8,000 disc-related problems successfully resolved",
    "Comprehensive rehabilitation for long-term spine health"
  ];

  const preventionTips = [
    "Use proper lifting techniques (lift with your legs)",
    "Maintain a healthy weight",
    "Strengthen your core muscles through regular exercise",
    "Practice good posture when sitting and standing",
    "Avoid prolonged sitting and take regular breaks",
    "Quit smoking, as it can contribute to disc degeneration"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-red-600 to-orange-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Best Slipped Disc Treatment in Delhi
              </h1>
              <p className="text-xl text-red-200 mb-6">
                Safe, Non-Surgical Spine Recovery Without Surgery
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-red-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-lg flex items-center"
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
                <Bone className="w-16 h-16 text-red-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">8,000+</div>
                <div className="text-red-200">Disc Problems Resolved</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding a Slipped Disc</h2>
              <p className="text-gray-700 leading-relaxed">
                A "slipped" or herniated disc occurs when the soft, gel-like center of a spinal disc pushes out through a tear in its tougher exterior. This can irritate nearby nerves, resulting in pain, numbness, or weakness in an arm or leg. The condition can be debilitating, affecting your work, daily activities, and overall quality of life. At OPTM Healthcare Delhi, we offer an advanced, non-surgical treatment that addresses the root cause of disc herniation, providing lasting relief and helping you avoid risky surgery.
              </p>
            </motion.section>

            {/* What is a Slipped Disc */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is a Slipped Disc?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  The spinal discs act as shock absorbers between your vertebrae. When a disc herniates, its inner material can press on the spinal cord or nerve roots. The term "slipped disc" is slightly misleading, as the disc doesn't actually slip out of place. Rather, a part of it bulges or breaks open.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our approach at OPTM Healthcare Delhi focuses on why the disc herniated in the first place—often due to muscle imbalances and poor spinal mechanics. By correcting these underlying issues with personalized Movement RX and reducing inflammation with natural phytotherapy, we can help the body heal the disc naturally and prevent future occurrences.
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
                  Early Treatment Benefits: Addressing a slipped disc early with our non-invasive methods can prevent the need for surgery and lead to a faster, more complete recovery.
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
                  Our Delhi clinic offers a pioneering treatment for slipped discs that avoids surgery and medication. We empower your body's natural healing capabilities.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Reduction in radiating pain and numbness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Improved mobility and core strength</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Restoration of normal activities without pain</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term spine stability, reduced risk of recurrence</span>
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
                Protecting your spine is crucial for preventing future disc problems. We teach our patients how to maintain a healthy back for life.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-red-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get Relief Without Surgery</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-red-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Spine & Disc Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-red-600 to-orange-700 text-white font-bold py-4 px-6 rounded-full hover:from-red-700 hover:to-orange-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-red-500" />
                    <span className="font-semibold">+91-11-4059-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>95% Success in Avoiding Surgery</span>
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
        defaultLocation="Delhi"
      />
    </div>
  );
}