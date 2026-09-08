import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

export default function ClinicForAnkleHeelSpurKolkata() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Sharp, stabbing pain in heel especially in morning",
    "Pain that worsens after prolonged standing or walking",
    "Tenderness and swelling around the heel area",
    "Difficulty bearing weight on affected foot",
    "Pain that improves with rest but returns with activity",
    "Stiffness in the foot and ankle joint",
    "Visible bony protrusion on heel or ankle (in some cases)"
  ];

  const causes = [
    "Chronic plantar fasciitis leading to calcium deposits",
    "Repetitive stress and strain on heel and foot muscles",
    "Poor biomechanics and gait abnormalities",
    "Age-related wear and tear of foot structures",
    "Obesity increasing pressure on foot joints",
    "Inflammatory arthritis affecting foot joints"
  ];

  const optmApproach = [
    "Advanced imaging and biomechanical analysis",
    "Natural anti-inflammatory protocols to reduce spur formation",
    "Specialized manual therapy for foot and ankle mobility",
    "Custom Movement RX for gait correction",
    "Phytotherapy for bone and joint health",
    "Nutritional support for calcium metabolism regulation"
  ];

  const whyChooseUs = [
    "92% success rate in heel spur pain relief",
    "Non-surgical approach avoiding procedure risks",
    "Comprehensive foot biomechanics assessment",
    "Personalized treatment addressing root causes",
    "Over 1,200 patients walking pain-free",
    "Long-term foot health maintenance protocols"
  ];

  const preventionTips = [
    "Wear supportive footwear with proper arch support",
    "Maintain healthy weight to reduce foot pressure",
    "Stretch calf muscles and plantar fascia regularly",
    "Avoid prolonged standing on hard surfaces",
    "Gradually increase activity levels and intensity",
    "Address foot pain early before it becomes chronic"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-green-600 to-teal-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Ankle Heel Spur Clinic Kolkata
              </h1>
              <p className="text-xl text-green-200 mb-6">
                Step Without Pain Through Natural Care
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-lg flex items-center"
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
                <Activity className="w-16 h-16 text-green-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">1,200+</div>
                <div className="text-green-200">Patients Walking Pain-Free</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Heel Spurs</h2>
              <p className="text-gray-700 leading-relaxed">
                Heel spurs are bony outgrowths that develop on the heel bone (calcaneus) or around the ankle joint, 
                often causing significant pain and mobility limitations. While the spur itself may not always cause pain, 
                the associated inflammation and tissue damage can make walking and standing extremely uncomfortable. 
                At OPTM Healthcare Kolkata, we understand that heel spurs are often a symptom of underlying biomechanical 
                issues and chronic inflammation that require comprehensive, natural treatment approaches.
              </p>
            </motion.section>

            {/* What are Heel Spurs */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What are Heel Spurs?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Heel spurs are calcium deposits that form pointed, hook-like projections on the bottom of the heel bone 
                  or around the ankle joint. They develop when the plantar fascia (the ligament connecting heel to toes) 
                  or other soft tissues are repeatedly strained, causing the body to deposit calcium in an attempt to 
                  provide extra support to the stressed area.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The condition often develops gradually over months or years and is closely associated with plantar fasciitis. 
                  While heel spurs can occur in anyone, they're more common in people over 40, athletes, and those who spend 
                  long hours on their feet. The pain typically occurs when the spur irritates surrounding soft tissues during 
                  weight-bearing activities.
                </p>
                
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-green-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-green-700">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                  Early Treatment Benefits: Addressing heel spur pain early prevents compensation patterns that can lead 
                  to ankle, knee, or hip problems. Our natural approach reduces inflammation and corrects biomechanical 
                  issues before permanent gait changes occur.
                </p>
              </div>
            </motion.section>

            {/* Our Specialized Treatment Approach */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Specialized Treatment Approach</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  At OPTM Healthcare Kolkata, we treat heel spurs by addressing both the symptoms and underlying causes. 
                  Our comprehensive approach focuses on reducing inflammation, correcting biomechanical imbalances, and 
                  promoting natural healing without the need for surgery or steroid injections that can weaken tissues.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Reduced morning heel pain and stiffness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 1-2:</strong> Improved walking tolerance and comfort</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Significant pain reduction during activities</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>4+ Months:</strong> Return to normal activities pain-free</span>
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
                Preventing heel spurs involves maintaining proper foot mechanics, supporting the plantar fascia, and 
                avoiding activities that place excessive stress on the heel. Our comprehensive approach emphasizes 
                sustainable foot health practices that prevent recurrence.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-green-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Walk Pain-Free Again</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-green-600 mb-2">â‚¹/-</div>
                  <div className="text-gray-600">Complete Foot Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold py-4 px-6 rounded-full hover:from-green-700 hover:to-teal-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-green-500" />
                    <span className="font-semibold">+91-33-4008-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>92% Heel Spur Relief Success</span>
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

