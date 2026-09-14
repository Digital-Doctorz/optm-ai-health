
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Cpu
} from 'lucide-react';

export default function KneeJointDegenerationTherapyKolkata() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Progressive knee pain that worsens over time",
    "Stiffness and reduced range of motion",
    "Swelling and tenderness around the knee",
    "Grinding or clicking sounds during movement",
    "Difficulty climbing stairs or getting up from chairs",
    "Knee instability or feeling of 'giving way'",
    "Morning stiffness that improves with movement"
  ];

  const causes = [
    "Age-related cartilage wear and tear",
    "Previous knee injuries or trauma",
    "Excessive weight putting pressure on knees",
    "Genetic predisposition to joint problems",
    "Repetitive stress from sports or occupation",
    "Inflammatory conditions affecting joints"
  ];

  const optmApproach = [
    "AI-powered joint analysis to assess degeneration levels",
    "Targeted phytotherapy for cartilage regeneration",
    "Specialized knee mobility restoration exercises",
    "Natural anti-inflammatory treatments",
    "Biomechanical correction therapy",
    "Nutritional support for joint health"
  ];

  const whyChooseUs = [
    "92% success rate in improving knee function",
    "Non-surgical work on cartilage and the muscles that spare the joint",
    "AI joint analysis before we treat, so the plan matches the grade of wear",
    "Knee protocols used at the Gariahat clinic, not a one-size physio sheet",
    "Over 12,000 knee patients treated successfully",
    "A plan that keeps the knee working after the pain eases"
  ];

  const preventionTips = [
    "Maintain healthy weight to reduce knee stress",
    "Strengthen quadriceps and hamstring muscles",
    "Use proper footwear with good support",
    "Avoid high-impact activities on hard surfaces",
    "Include joint-friendly exercises like swimming",
    "Practice good posture and body mechanics"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-teal-600 to-cyan-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Knee Pain Specialist Kolkata – Reverse Joint Degeneration Naturally
              </h1>
              <p className="text-xl text-teal-200 mb-6">
                Worn cartilage, treated in Gariahat — without jumping to replacement
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-teal-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-lg flex items-center"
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
                <Cpu className="w-16 h-16 text-teal-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">12,000+</div>
                <div className="text-teal-200">Knees Restored</div>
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
                Knee joint degeneration is the slow wearing of the cartilage that cushions the joint. Stairs hurt. Sitting cross-legged at a family function becomes a calculation. The US National Institute of Arthritis and Musculoskeletal and Skin Diseases has a clear overview of osteoarthritis at{' '}
                <a href="https://www.niams.nih.gov/health-topics/osteoarthritis" className="text-teal-700 underline" target="_blank" rel="noopener noreferrer">niams.nih.gov</a>.
                At OPTM Healthcare, 145 Rash Behari Avenue, Gariahat, we treat this without starting at replacement surgery. Pain and swelling often ease in weeks 1–3. Daily function is the 10–16 week mark. Cartilage support is a 4–6 month job. Call +91-33-4008-5555.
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
                  This is usually osteoarthritis: the smooth cartilage on the ends of the bones wears thin. That cartilage is a shock absorber. When it goes, bone rubs on bone. You get pain, swelling, and a knee that will not bend the way it used to — getting out of an auto, climbing the stairs at home in Ballygunge.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The knee is three bones — femur, tibia, kneecap — held by ligaments, tendons, and menisci. Degeneration can touch any of those. Cartilage loss is still the part that changes walking first.
                </p>
                
                <div className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-cyan-800 mb-2">Common Causes & Risk Factors:</h3>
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
              initial={{ opacity: 0, y: 20 }} /* Fixed syntax error here */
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
                  Early Intervention is Key: The sooner knee degeneration is addressed with natural therapies, the better the outcomes. Our AI diagnostics can detect early changes before severe damage occurs.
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
                <h2 className="text-2xl font-bold text-gray-900">How We Treat a Worn Knee in Gariahat</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  At the Gariahat clinic we do not mask a worn knee with tablets. AI joint analysis shows how far the degeneration has gone. Phytotherapy, mobility work, and load correction then support cartilage and the muscles that spare the joint.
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
                  <h3 className="font-bold text-green-800 mb-3">Expected Recovery & Improvement Timeline:</h3>
                  <div className="space-y-2 text-green-700">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Week 1-3:</strong> Pain reduction and inflammation control</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Week 4-8:</strong> Improved mobility and reduced stiffness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Week 10-16:</strong> Significant functional improvement in daily activities</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>4-6 Months:</strong> Long-term knee stability and cartilage regeneration</span>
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
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Knee Health Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Weight, quadriceps strength, and footwear decide how much load the knee takes on a Kolkata pavement. Keep these habits after treatment:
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-teal-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Restore Your Knees</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Complete Knee Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-bold py-4 px-6 rounded-full hover:from-teal-700 hover:to-cyan-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-teal-500" />
                    <span className="font-semibold">+91-33-4008-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>92% Function Improvement Rate</span>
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


