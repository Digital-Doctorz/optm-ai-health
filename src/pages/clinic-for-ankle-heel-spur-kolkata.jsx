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
    "Non-surgical care — no heel operation as the first plan",
    "Foot biomechanics assessment that looks at gait, not only the X-ray",
    "Treatment aimed at the gait and inflammation, not only the bone spur",
    "Over 1,200 patients walking pain-free",
    "Habits that keep morning heel pain from returning"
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
                First-step morning pain, treated in Gariahat — without heel surgery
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
                A heel spur is a bony hook on the calcaneus, or around the ankle. The bone itself is not always the pain. The inflamed plantar fascia around it is. First steps out of bed hurt. A walk through Gariahat market becomes a limp. At OPTM Healthcare, 145 Rash Behari Avenue, we treat the inflammation and the way you load the foot — not only the X-ray spur. Morning pain often eases in weeks 2–4. Walking tolerance is months 1–2. Normal activity is around 4 months. Call +91-33-4008-5555.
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
                  Heel spurs are calcium deposits that form a pointed hook on the bottom of the heel, or around the ankle. 
                  They grow when the plantar fascia — the band from heel to toes — is strained again and again. The body 
                  lays down extra calcium as if that would brace the tissue. It does not. It irritates it.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  This builds over months, often with plantar fasciitis. It is more common after 40, in people who walk a lot on hard Kolkata pavements, and in anyone on their feet all day. Pain hits when the spur and the fascia load together — first steps in the morning, standing in a queue, getting off a bus.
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
                <h2 className="text-2xl font-bold text-gray-900">How We Treat Heel Spurs in Gariahat</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  At Gariahat we treat the inflamed fascia and the way the foot loads, not only the bone on the X-ray. 
                  Manual therapy, phytotherapy, gait correction. No surgery. No steroid shot that thins the tissue further.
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
                Supportive shoes, calf stretches, and not standing still on hard floors for hours keep the spur from 
                lighting up again. These are the habits we ask South Kolkata patients to keep:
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

