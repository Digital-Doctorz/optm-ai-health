import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Bone
} from 'lucide-react';

export default function KneeJointDegenerationTherapyMohali() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Persistent knee pain, especially with movement",
    "Stiffness and swelling in the knee joint",
    "A grinding or crunching sensation (crepitus)",
    "Difficulty bending or straightening the knee fully",
    "Feeling of weakness or instability in the knee",
    "Pain that disrupts sleep or daily activities"
  ];

  const causes = [
    "Age-related wear and tear of cartilage",
    "Previous knee injuries (e.g., ligament or meniscus tears)",
    "Chronic inflammation from conditions like osteoarthritis",
    "Obesity placing excess stress on the knee joint",
    "Repetitive stress from certain sports or occupations",
    "Genetic factors influencing cartilage health"
  ];

  const optmApproach = [
    "AI-powered biomarker testing to assess cartilage and muscle age",
    "Natural phytotherapy to reduce inflammation and support cartilage repair",
    "Personalized Movement RX to strengthen supporting muscles",
    "Advanced manual therapies to improve joint mechanics",
    "Nutritional protocols to support joint health",
    "Non-invasive techniques to promote tissue regeneration"
  ];

  const whyChooseUs = [
    "96% success rate in improving knee function without surgery",
    "Focus on regenerating tissue, not just managing pain",
    "Advanced diagnostics to find the true cause of degeneration",
    "Drug-free and non-surgical treatment plans",
    "Over 10,000 knee degeneration cases successfully treated",
    "Comprehensive approach for lasting knee health"
  ];

  const preventionTips = [
    "Maintain a healthy weight to reduce stress on knees",
    "Engage in low-impact exercises like swimming or cycling",
    "Strengthen the muscles around the knee (quads, hamstrings)",
    "Wear supportive and well-fitting footwear",
    "Avoid activities that cause repetitive, high impact on knees",
    "Listen to your body and rest when you feel pain"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-cyan-600 to-sky-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Knee Joint Degeneration Therapy in Mohali
              </h1>
              <p className="text-xl text-cyan-200 mb-6">
                Strengthen and Restore Knee Function Naturally
              </p>
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-cyan-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-50 transition-all shadow-lg flex items-center"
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
                <Bone className="w-16 h-16 text-cyan-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">10,000+</div>
                <div className="text-cyan-200">Knees Naturally Healed</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Knee Joint Degeneration</h2>
              <p className="text-gray-700 leading-relaxed">
                Knee joint degeneration is a progressive condition where the cartilage in the knee wears down, leading to pain, stiffness, and reduced mobility. It's one of the most common causes of disability among older adults. Many are told that surgery is their only option, but at OPTM Healthcare Mohali, we offer a revolutionary natural approach. We focus on healing the joint from within, regenerating tissue, and restoring function without invasive procedures.
              </p>
            </motion.section>

            {/* What is Knee Joint Degeneration */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Knee Joint Degeneration?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Knee joint degeneration, often diagnosed as osteoarthritis, is a condition where the articular cartilage—the smooth, white tissue covering the ends of bones in the knee—gradually deteriorates. This process also involves changes in the bone underneath the cartilage and inflammation of the joint lining (synovium).
                </p>
                <p className="text-gray-700 leading-relaxed">
                  As the cartilage wears away, the protective space between the bones decreases. This can result in bone rubbing on bone, causing significant pain and damage. Our advanced AI-powered biomarker tests can determine the biological age of your knee muscles and cartilage, revealing the true extent of degeneration and allowing for a highly targeted treatment plan.
                </p>
                
                <div className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-cyan-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-cyan-700">
                        <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                  Early Treatment Benefits: Addressing knee degeneration early is crucial to prevent the need for knee replacement surgery. Our natural therapies can slow down the degenerative process and even promote tissue repair, preserving your natural joint for years to come.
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
                  At OPTM Healthcare Mohali, we offer a comprehensive, science-backed alternative to knee surgery. Our focus is on healing the joint by reducing inflammation, strengthening surrounding muscles, and providing the building blocks for tissue regeneration through natural, non-invasive methods.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Reduced pain and swelling, improved comfort</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Increased range of motion and stability</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Significant improvement in strength and function</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Return to most activities with sustained joint health</span>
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
                Protecting your knees is key to preventing or slowing degeneration. Simple lifestyle changes can make a big difference in maintaining joint health and avoiding future pain.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-cyan-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Save Your Knees Today</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-cyan-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Knee Health Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-cyan-600 to-sky-600 text-white font-bold py-4 px-6 rounded-full hover:from-cyan-700 hover:to-sky-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-cyan-500" />
                    <span className="font-semibold">+91-172-505-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>96% Knee Surgery Avoidance</span>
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