import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Bone
} from 'lucide-react';

export default function BestSlippedDiscTreatmentMohali() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Sharp, shooting pain in the back, buttocks, or legs",
    "Numbness or tingling in one leg or arm",
    "Muscle weakness in the affected limb",
    "Pain that worsens with coughing, sneezing, or sitting",
    "Difficulty with certain movements, like bending or lifting",
    "Loss of bladder or bowel control (a medical emergency)"
  ];

  const causes = [
    "Age-related disc degeneration (loss of fluid)",
    "Improper lifting techniques or sudden strain",
    "Repetitive activities that stress the spine",
    "Traumatic injury from a fall or accident",
    "Obesity, which adds stress to the lower back",
    "Sedentary lifestyle leading to weak core muscles"
  ];

  const optmApproach = [
    "Advanced AI diagnostics to pinpoint disc and nerve issues",
    "Natural anti-inflammatory phytotherapy to reduce swelling",
    "Gentle, non-invasive spinal decompression techniques",
    "Targeted Movement RX to strengthen core and back muscles",
    "Manual therapy to restore spinal alignment",
    "Lifestyle and ergonomic coaching for prevention"
  ];

  const whyChooseUs = [
    "95% success rate in avoiding surgery for slipped discs",
    "Safe, non-surgical spine recovery approach",
    "Treatment tailored to your specific disc issue",
    "Focus on healing the disc, not just masking pain",
    "Over 8,000 disc-related problems successfully resolved",
    "Comprehensive plan for long-term spinal health"
  ];

  const preventionTips = [
    "Use proper lifting techniques, bending at the knees",
    "Maintain good posture while sitting and standing",
    "Strengthen your core muscles with regular exercise",
    "Maintain a healthy weight to reduce spinal load",
    "Avoid prolonged sitting; take frequent breaks to move",
    "Quit smoking, as it can reduce disc health"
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
                Best Slipped Disc Treatment in Mohali
              </h1>
              <p className="text-xl text-red-200 mb-6">
                Safe, Non-Surgical Spine Recovery Without Surgery
              </p>
              <button
                onClick={() => setIsBookingModalOpen(true)}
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
                A "slipped disc," also known as a herniated or prolapsed disc, is a common cause of back, neck, and leg pain. It occurs when one of the soft cushions (discs) between the spinal vertebrae pushes out. This can irritate nearby nerves, leading to intense pain, numbness, or weakness. At OPTM Healthcare Mohali, we offer advanced, non-surgical solutions that address the root cause of disc problems, helping you heal naturally and avoid risky operations.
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
                  Your spine is made up of a series of bones (vertebrae) stacked onto one another. Between each vertebra are round cushions called intervertebral discs. These discs act as shock absorbers for the spinal bones. A slipped disc occurs when the soft, gel-like center (nucleus) of a spinal disc pushes through a tear in the tougher exterior (annulus).
                </p>
                <p className="text-gray-700 leading-relaxed">
                  This herniation can compress spinal nerves, leading to pain that can be severe. Most slipped discs occur in the lower back (lumbar spine), although they can also occur in the neck (cervical spine). Our AI-driven diagnostic approach precisely identifies the location and severity of the disc issue, allowing for highly targeted and effective natural treatment.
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
                  Early Treatment Benefits: Seeking early treatment for a slipped disc can prevent chronic pain and permanent nerve damage. Our non-surgical approach aims to reduce pressure on the nerve and promote natural disc healing.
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
                  At OPTM Healthcare Mohali, our goal is to provide lasting relief from slipped disc pain without resorting to surgery. Our integrated, natural approach focuses on reducing inflammation, decompressing the spine, and strengthening the muscles that support it, allowing the body to heal itself.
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
                      <span className="text-sm"><strong>Week 1-3:</strong> Significant reduction in sharp, radiating pain</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 1-2:</strong> Improved mobility and reduced numbness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Core strength restored, return to normal activities</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term spinal stability and prevention</span>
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
                Preventing a slipped disc involves protecting your spine from unnecessary strain. Lifestyle adjustments and proper body mechanics are key to long-term spinal health. Our team provides personalized guidance to help you stay pain-free.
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
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Heal Your Spine Naturally</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-red-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Spinal Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold py-4 px-6 rounded-full hover:from-red-700 hover:to-orange-700 transition-all shadow-lg text-lg mb-4"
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
                    <span>95% Surgery Avoidance Rate</span>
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