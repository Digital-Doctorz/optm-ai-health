import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

export default function VaricoseVeinReliefKolkata() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Enlarged, twisted, bulging veins (usually in legs)",
    "Aching pain that gets worse after sitting or standing",
    "Burning, throbbing, or cramping in leg muscles",
    "Worsened pain after long periods of sitting or standing",
    "Itching around one or more of the veins",
    "Skin discoloration around a varicose vein",
    "Heavy or tired feeling in the legs"
  ];

  const causes = [
    "Weak or damaged vein valves causing blood pooling",
    "Prolonged standing or sitting occupations",
    "Pregnancy and hormonal changes",
    "Age-related weakening of vein walls",
    "Genetic predisposition to venous insufficiency",
    "Obesity increasing pressure on leg veins"
  ];

  const optmApproach = [
    "Advanced vascular biomarker assessment",
    "Natural circulation enhancement therapies",
    "Targeted phytotherapy to strengthen vein walls",
    "Personalized movement therapy for venous health",
    "Nutritional protocols for vascular support",
    "Manual lymphatic drainage techniques"
  ];

  const whyChooseUs = [
    "94% success rate in improving venous circulation",
    "Non-invasive treatment without surgical risks",
    "Natural approach addressing underlying causes",
    "Comprehensive vascular health assessment",
    "Over 2,500 patients successfully treated",
    "Long-term vein health maintenance protocols"
  ];

  const preventionTips = [
    "Avoid prolonged standing or sitting in one position",
    "Elevate legs when resting to improve circulation",
    "Exercise regularly to strengthen leg muscles",
    "Maintain healthy weight to reduce vein pressure",
    "Wear compression stockings if recommended",
    "Stay hydrated and eat foods rich in flavonoids"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-blue-600 to-teal-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Varicose Vein Relief in Kolkata
              </h1>
              <p className="text-xl text-blue-200 mb-6">
                Reduce Pain, Swelling, and Discomfort Naturally
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg flex items-center"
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
                <Heart className="w-16 h-16 text-blue-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">2,500+</div>
                <div className="text-blue-200">Patients with Improved Circulation</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Varicose Veins</h2>
              <p className="text-gray-700 leading-relaxed">
                Varicose veins are enlarged, twisted veins that commonly appear in the legs and feet. They occur when 
                vein valves become weak or damaged, causing blood to pool and veins to stretch. While often considered 
                a cosmetic concern, varicose veins can cause significant discomfort and lead to serious complications. 
                At OPTM Healthcare Kolkata, we offer natural, non-invasive treatments that address the root causes 
                and provide lasting relief.
              </p>
            </motion.section>

            {/* What are Varicose Veins */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What are Varicose Veins?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Varicose veins develop when the small valves inside veins stop working properly. In healthy veins, 
                  these valves ensure blood flows toward the heart. When valves weaken or are damaged, blood can flow 
                  backward and collect in the vein, causing it to enlarge and become varicose.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The condition affects approximately 35% of people in the United States, with women being twice as 
                  likely as men to develop varicose veins. Beyond cosmetic concerns, untreated varicose veins can lead 
                  to blood clots, skin ulcers, and chronic venous insufficiency.
                </p>
                
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-blue-700">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                  Early Detection Benefits: Treating varicose veins early prevents complications such as blood clots, 
                  skin ulcers, and chronic venous insufficiency. Our natural approach improves circulation and 
                  strengthens vein walls before symptoms worsen.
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
                  At OPTM Healthcare Kolkata, we treat varicose veins by addressing the underlying vascular health issues. 
                  Our comprehensive approach focuses on improving circulation, strengthening vein walls, and reducing 
                  inflammation through natural, non-invasive methods that provide lasting results.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Reduced pain and leg heaviness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Improved circulation and less swelling</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Visible reduction in vein appearance</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term vascular health improvement</span>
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
                While some risk factors like genetics can't be changed, many lifestyle modifications can prevent varicose 
                veins from developing or worsening. Our natural approach emphasizes sustainable vascular health practices.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-blue-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Improve Circulation</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-blue-600 mb-2">â‚¹/-</div>
                  <div className="text-gray-600">Complete Vascular Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white font-bold py-4 px-6 rounded-full hover:from-blue-700 hover:to-teal-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold">+91-33-4008-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>94% Circulation Improvement Success</span>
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
        defaultLocation="Kolkata"
      />
    </div>
  );
}

