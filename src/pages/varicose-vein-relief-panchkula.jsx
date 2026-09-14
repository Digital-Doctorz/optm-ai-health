import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Droplet
} from 'lucide-react';

export default function VaricoseVeinReliefPanchkula() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Twisted, bulging, dark purple or blue veins",
    "An achy or heavy feeling in your legs",
    "Burning, throbbing, muscle cramping and swelling in your lower legs",
    "Pain that gets worse after sitting or standing for a long time",
    "Itching around one or more of your veins",
    "Skin discoloration around a varicose vein"
  ];

  const causes = [
    "Weak or damaged vein valves",
    "Ageing, which causes wear and tear on vein valves",
    "Pregnancy, which increases blood volume and pressure on veins",
    "Family history of varicose veins",
    "Obesity, which adds pressure to your veins",
    "Standing or sitting for long periods of time"
  ];

  const optmApproach = [
    "AI-powered assessment of circulatory health and inflammation",
    "Natural phytotherapy to strengthen vein walls and improve circulation",
    "Manual therapy to move blood out of a heavy calf",
    "Personalized Movement RX with non-strenuous exercises",
    "Nutritional guidance to reduce inflammation and support vascular health",
    "Lifestyle adjustments to reduce pressure on leg veins"
  ];

  const whyChooseUs = [
    "92% success at reducing pain and swelling from varicose veins",
    "No stripping, no laser as the first step",
    "We treat the circulation, not only the look",
    "Ache, itch, and heaviness first — appearance follows",
    "The point is to stop this becoming an ulcer",
    "A plan for your standing hours, your weight, and your veins"
  ];

  const preventionTips = [
    "Exercise regularly to improve leg strength and circulation",
    "Maintain a healthy weight",
    "Eat a high-fiber, low-salt diet",
    "Avoid high heels and tight hosiery",
    "Elevate your legs when resting",
    "Avoid long periods of sitting or standing"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-blue-700 to-sky-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Varicose Vein Relief in Panchkula
              </h1>
              <p className="text-xl text-blue-200 mb-6">
                Heavy, aching legs — treated in Sector 11 without stripping the vein
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919988623407'}
                className="bg-white text-blue-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Consultation
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Droplet className="w-16 h-16 text-blue-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">92%</div>
                <div className="text-blue-200">Symptom Relief Success Rate</div>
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
                Varicose veins are not only a look. They ache, they swell, they itch, and if you ignore them they can ulcerate. The valves in the leg veins fail, blood pools, the vein stretches. Surgery and laser close the vein. We work on the wall of the vein, the swelling, and the circulation so the legs feel lighter — without stripping anything.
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
                  Arteries send blood down. Veins have to send it back up, against gravity, with one-way valves. When those valves leak, blood sits in the calf. The vein balloons and twists. Standing all day at a shop or a desk makes it worse. Pregnancy and family history load the risk.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We do not start with laser or stripping. Phytotherapy is aimed at the vein wall and the swelling. Movement and elevation do the rest. The goal is a lighter leg and a vein that is not getting worse — not a cosmetic promise overnight.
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
                  Treat the ache before the skin darkens. Ulcers, bleeds, and clots are the late story. Call +91-99886-23407 if the legs are heavy by evening or the veins are starting to itch.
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
                <h2 className="text-2xl font-bold text-gray-900">How We Treat Vein Pain Here</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  In Sector 11 we treat the circulation problem, not only the rope you can see. Pain, swelling, and heaviness usually move first. The look of the vein takes longer.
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
                      <span className="text-sm"><strong>Month 1-2:</strong> Reduction in leg pain, swelling, and heaviness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Improved appearance of veins and skin discoloration</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Better circulation and a vein that is not marching toward an ulcer</span>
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
                <Shield className="w-8 h-8 text-sky-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Walk. Do not stand still for an hour. Elevate the legs in the evening. Skip the high heel if the calf is already heavy. These are not extras — they are how veins survive gravity.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {preventionTips.map((tip, index) => (
                  <div key={index} className="flex items-start bg-sky-50 p-4 rounded-lg">
                    <Activity className="w-5 h-5 text-sky-600 mr-3 mt-1 flex-shrink-0" />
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-blue-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Heavy Legs, Straight Answer</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Vein assessment — Sector 11, Panchkula</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919988623407'}
                  className="w-full bg-gradient-to-r from-blue-700 to-sky-800 text-white font-bold py-4 px-6 rounded-full hover:from-blue-800 hover:to-sky-900 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold">+91-99886-23407</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Non-Surgical Vein Care Specialists</span>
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
        defaultLocation="Panchkula"
      />
    </div>
  );
}


