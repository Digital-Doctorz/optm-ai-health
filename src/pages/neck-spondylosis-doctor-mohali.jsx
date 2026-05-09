import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Bone
} from 'lucide-react';

export default function NeckSpondylosisDoctorMohali() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Neck pain and stiffness that worsens over time",
    "Headaches, often starting at the back of the head",
    "Grinding or popping sound when turning the neck",
    "Pain that radiates to the shoulders, arms, or hands",
    "Numbness, tingling, or weakness in the arms or hands",
    "Difficulty with balance and coordination"
  ];

  const causes = [
    "Age-related wear and tear on cervical discs and joints",
    "Dehydrated and shrinking spinal discs in the neck",
    "Formation of bone spurs on the vertebrae",
    "Stiffening of the ligaments in the neck",
    "Previous neck injuries or trauma",
    "Poor posture and ergonomics"
  ];

  const optmApproach = [
    "AI-powered muscle age analysis of neck and shoulder muscles",
    "Natural phytotherapy to reduce inflammation and nerve irritation",
    "Personalized Movement RX to improve neck flexibility and strength",
    "Gentle manual therapy to restore proper neck mechanics",
    "Postural correction and ergonomic advice",
    "Non-invasive techniques to decompress cervical spine"
  ];

  const whyChooseUs = [
    "94% success rate in providing relief from neck spondylosis",
    "Focus on treating the root cause, not just symptoms",
    "Avoids the need for risky surgery or lifelong medication",
    "Advanced diagnostics for a precise, personalized plan",
    "Over 6,000 neck-related cases successfully resolved",
    "Comprehensive care for long-term neck health"
  ];

  const preventionTips = [
    "Maintain good posture, especially when using screens",
    "Take regular breaks to stretch your neck and shoulders",
    "Use a supportive pillow for sleep",
    "Stay physically active to maintain flexibility",
    "Avoid carrying heavy bags on one shoulder",
    "Practice stress-reducing activities like yoga or meditation"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-gray-700 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Neck Spondylosis Doctor in Mohali
              </h1>
              <p className="text-xl text-gray-300 mb-6">
                End Neck Pain with Gentle, Effective, Natural Care
              </p>
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-gray-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Neck Health Assessment
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Bone className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">6,000+</div>
                <div className="text-gray-300">Neck Pain Cases Resolved</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Neck Spondylosis</h2>
              <p className="text-gray-700 leading-relaxed">
                Cervical Spondylosis, commonly known as neck arthritis or degenerative disc disease in the neck, is a condition involving age-related wear and tear of the spinal discs in your neck. As the discs dehydrate and shrink, signs of osteoarthritis develop, including bony projections along the edges of bones (bone spurs). It's a very common condition that worsens with age, but at OPTM Healthcare Mohali, we offer effective natural treatments to manage pain and restore mobility.
              </p>
            </motion.section>

            {/* What is Neck Spondylosis */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Neck Spondylosis?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Neck Spondylosis involves the gradual degeneration of the cervical spine. This process can narrow the space needed by the spinal cord and nerve roots that pass through the spine to the rest of your body. It can also lead to herniated discs and thickened ligaments, further compressing nerves and causing pain.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  While for most people, cervical spondylosis causes no symptoms, when symptoms do occur, they typically include pain and stiffness in the neck. Our approach uses advanced diagnostics to understand the specific cause of your neck pain—whether it's muscular, disc-related, or joint-related—to create a targeted and effective treatment plan.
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
                  Early Treatment Benefits: Addressing neck pain early can prevent chronic issues and nerve compression. Our natural approach focuses on restoring neck health and preventing further degeneration without surgery.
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
                  At OPTM Healthcare Mohali, we offer a comprehensive, non-surgical treatment for neck spondylosis that targets the root cause of pain and stiffness. We focus on strengthening the neck's support structures and reducing inflammation naturally.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Reduced neck pain and stiffness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Improved range of motion and fewer headaches</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Decrease in radiating arm symptoms</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term neck stability and pain management</span>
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
                Maintaining a healthy neck involves being mindful of your posture and daily habits. These tips can help prevent the worsening of spondylosis.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-gray-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Free Your Neck From Pain</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-gray-700 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Neck & Spine Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-gray-700 to-slate-800 text-white font-bold py-4 px-6 rounded-full hover:from-gray-800 hover:to-slate-900 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-gray-500" />
                    <span className="font-semibold">+91-172-505-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>94% Neck Pain Relief Success</span>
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