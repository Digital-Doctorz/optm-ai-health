import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Droplet
} from 'lucide-react';

export default function NaturalGoutTreatmentMohali() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Intense, sudden pain in a joint, often the big toe",
    "Swelling, redness, and tenderness in the affected joint",
    "Limited range of motion in the joint during an attack",
    "Lingering discomfort that can last for days or weeks",
    "Tophi: Lumps of uric acid crystals under the skin",
    "Attacks that often begin during the night"
  ];

  const causes = [
    "High levels of uric acid in the blood (hyperuricemia)",
    "A diet high in purines (found in red meat, organ meats, some seafood)",
    "Obesity and related metabolic conditions",
    "Certain medications, like diuretics",
    "Kidney problems that impair uric acid excretion",
    "Genetic factors influencing uric acid metabolism"
  ];

  const optmApproach = [
    "Biomarker testing to assess uric acid levels and kidney function",
    "Natural phytotherapy to reduce uric acid production and inflammation",
    "Personalized dietary plans to manage purine intake",
    "Alkalizing protocols to help dissolve uric acid crystals",
    "Lifestyle modifications to support healthy metabolism",
    "Nutritional support for joint and kidney health"
  ];

  const whyChooseUs = [
    "Expertise in naturally managing metabolic conditions like gout",
    "88% success rate in preventing recurrent gout attacks",
    "Focus on correcting the root cause (high uric acid)",
    "Drug-free approach, avoiding side effects of conventional medication",
    "Comprehensive plans for long-term gout management",
    "Personalized care tailored to your metabolic profile"
  ];

  const preventionTips = [
    "Stay well-hydrated by drinking plenty of water",
    "Limit or avoid alcohol, especially beer",
    "Limit intake of purine-rich foods like red meat and shellfish",
    "Maintain a healthy weight through diet and exercise",
    "Include cherries and other anti-inflammatory foods in your diet",
    "Get regular check-ups to monitor uric acid levels"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-red-600 to-orange-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Natural Gout Treatment in Mohali
              </h1>
              <p className="text-xl text-red-200 mb-6">
                Control Uric Acid and Ease Joint Pain, Naturally
              </p>
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-red-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Metabolic Assessment
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Droplet className="w-16 h-16 text-red-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">88%</div>
                <div className="text-red-200">Attack Prevention Rate</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Gout</h2>
              <p className="text-gray-700 leading-relaxed">
                Gout is a common and painful form of inflammatory arthritis. It's characterized by sudden, severe attacks of pain, swelling, redness, and tenderness in one or more joints, most often in the big toe. Gout attacks can happen suddenly, often waking you up in the middle of the night with the sensation that your big toe is on fire. At OPTM Healthcare Mohali, we offer a natural, holistic approach to manage gout by addressing its root metabolic cause.
              </p>
            </motion.section>

            {/* What is Gout */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Gout?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Gout is caused by a condition known as hyperuricemia, where there is too much uric acid in the body. Uric acid is produced when the body breaks down purines, which are found naturally in your body and in certain foods. When your body either produces too much uric acid or your kidneys excrete too little, it can build up.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  This excess uric acid can form sharp, needle-like crystals (monosodium urate) in a joint or surrounding tissue, causing the intense pain, inflammation, and swelling of a gout attack. Our approach focuses on naturally lowering uric acid levels and reducing inflammation to prevent these painful attacks from occurring.
                </p>
                
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-red-800 mb-2">Common Contributing Factors:</h3>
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
                <h2 className="text-2xl font-bold text-gray-900">Common Symptoms & Warning Signs of a Gout Attack</h2>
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
                  Early Treatment Benefits: Early and effective management of gout can prevent it from becoming chronic, which can lead to joint damage and kidney problems. Our natural approach helps manage uric acid levels to prevent future attacks.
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
                  At OPTM Healthcare Mohali, we treat gout by focusing on the underlying metabolic issues. Our science-backed natural therapies aim to reduce uric acid levels, decrease inflammation, and support your body's ability to process purines effectively, all without the side effects of long-term medication.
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
                      <span className="text-sm"><strong>Week 1-2:</strong> Relief from acute attack pain and inflammation</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 1-3:</strong> Lowered uric acid levels and reduced risk of new attacks</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Improved joint health and metabolic function</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term control and prevention of chronic gout</span>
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
                Preventing future gout attacks is highly achievable with the right lifestyle and dietary choices. Our team provides personalized guidance to help you stay attack-free.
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
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Manage Gout Naturally</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-red-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Metabolic & Uric Acid Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-red-600 to-orange-700 text-white font-bold py-4 px-6 rounded-full hover:from-red-700 hover:to-orange-800 transition-all shadow-lg text-lg mb-4"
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
                    <span>88% Attack Prevention Rate</span>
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