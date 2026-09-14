
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Bone
} from 'lucide-react';

export default function BestSlippedDiscTreatmentKolkata() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Sharp, shooting pain in the back or neck",
    "Pain that radiates down arms or legs",
    "Numbness or tingling in extremities",
    "Muscle weakness in affected areas",
    "Pain that worsens with movement, coughing, or sneezing",
    "Difficulty sitting or standing for long periods",
    "Loss of bladder or bowel control (severe cases)"
  ];

  const causes = [
    "Age-related disc degeneration",
    "Heavy lifting with improper technique",
    "Sudden twisting or turning movements",
    "Trauma from accidents or falls",
    "Repetitive strain from poor posture",
    "Genetic predisposition to disc problems"
  ];

  const optmApproach = [
    "AI-powered spinal analysis to identify exact disc damage",
    "Non-surgical spinal decompression therapy",
    "Targeted phytotherapy for inflammation reduction",
    "Specialized movement therapy for spine alignment",
    "Pain-free manual manipulation techniques",
    "Nutritional support for disc regeneration"
  ];

  const whyChooseUs = [
    "94% success rate in avoiding disc surgery",
    "Non-invasive, drug-free treatment — no operation as the first plan",
    "AI spinal analysis that names which disc is involved",
    "Spine specialists who treat herniation without surgery first",
    "Over 8,000 patients treated successfully",
    "We treat the disc and the muscles that failed around it"
  ];

  const preventionTips = [
    "Maintain proper posture while sitting and standing",
    "Use correct lifting techniques - bend knees, not back",
    "Strengthen core muscles to support the spine",
    "Stay active with low-impact exercises",
    "Maintain healthy weight to reduce spine pressure",
    "Sleep on a supportive mattress"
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
                Slipped Disc Treatment in Kolkata: Non-Surgical Relief for Back Pain
              </h1>
              <p className="text-xl text-red-200 mb-6">
                A herniated disc at Gariahat, treated without going under the knife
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Slipped Disc</h2>
              <p className="text-gray-700 leading-relaxed">
                A slipped disc (herniated or prolapsed) is when the soft center of a spinal disc pushes through a crack in the tougher outer ring. That gel can press on a nerve. You feel it as shooting pain, numbness, or weakness in an arm or a leg — often after sitting in a South Kolkata commute or lifting something at home. Many surgeons in the city jump to an operation. At OPTM Healthcare, 145 Rash Behari Avenue, Gariahat, we treat the disc without surgery. Pain usually eases in the first 1–2 weeks. Function improves by weeks 6–8. Disc healing is typically 3–4 months.
              </p>
            </motion.section>

            {/* What is Slipped Disc */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is a Slipped Disc?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Your spine is a stack of bones (vertebrae) with discs in between. Each disc has a tough outer ring and a gel center. When that ring tears, the gel can bulge or leak. That is a herniated disc. It is mechanical, not mysterious.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Where it sits decides where it hurts. A neck disc can send pain into the arm and hand. A lower-back disc often sends pain down the leg — sciatica. Coughing, sitting, or getting out of a car in Gariahat traffic can light it up. Call +91-33-4008-5555 if the pain is already running down a limb.
                </p>
                
                <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-orange-800 mb-2">Common Causes & Risk Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-orange-700">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                  Emergency Warning: Seek immediate medical attention if you experience sudden loss of bladder or bowel control, severe numbness in the legs, or progressive weakness. These may indicate severe nerve compression requiring urgent care.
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
                <h2 className="text-2xl font-bold text-gray-900">How We Treat a Slipped Disc in Gariahat</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  At the Gariahat clinic we do not start with surgery. AI spinal analysis shows which disc is involved. Then spinal decompression, phytotherapy for inflammation, and movement work to get the spine stacking again. The point is to let the disc settle and the nerve quiet down without an operation.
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
                      <span className="text-sm"><strong>Week 1-2:</strong> Pain reduction and inflammation control</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Week 3-4:</strong> Improved mobility and nerve function</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Week 6-8:</strong> Significant functional improvement</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>3-4 Months:</strong> Full recovery and disc healing</span>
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
                A disc that has herniated once can herniate again if you lift with a round back or sit slumped for hours. These habits protect the spine after treatment:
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
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Avoid Spine Surgery</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Complete Spine Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold py-4 px-6 rounded-full hover:from-red-700 hover:to-orange-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-red-500" />
                    <span className="font-semibold">+91-33-4008-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>94% Surgery Avoidance Rate</span>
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


