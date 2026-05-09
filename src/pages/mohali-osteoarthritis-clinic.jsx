import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Users, Heart, AlertTriangle
} from 'lucide-react';

export default function MohaliOsteoarthritisClinic() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Joint pain that worsens with activity",
    "Stiffness, especially in the morning or after sitting",
    "Tenderness when applying light pressure to the joint",
    "Loss of flexibility and range of motion",
    "Grating sensation (crepitus) when using the joint",
    "Bone spurs around the affected joint",
    "Swelling around the joint"
  ];

  const causes = [
    "Age-related wear and tear of cartilage",
    "Previous joint injuries or trauma",
    "Obesity putting extra stress on joints",
    "Genetics and family history",
    "Bone deformities or joint abnormalities",
    "Certain occupations with repetitive joint stress"
  ];

  const optmApproach = [
    "AI-powered biomarker analysis to identify inflammation patterns",
    "Natural phytotherapy to reduce joint inflammation",
    "Personalized movement therapy to improve joint mobility",
    "Nutritional guidance for cartilage regeneration",
    "Pain-free manual therapy techniques",
    "Lifestyle modifications for long-term joint health"
  ];

  const whyChooseUs = [
    "97% success rate in reducing osteoarthritis symptoms",
    "Drug-free, non-surgical treatment approach",
    "Experienced specialists with 35+ years expertise",
    "Personalized treatment plans based on AI diagnostics",
    "Proven results with over 15,000 patients treated",
    "Comprehensive care addressing root causes"
  ];

  const preventionTips = [
    "Maintain a healthy weight to reduce joint stress",
    "Stay physically active with low-impact exercises",
    "Eat anti-inflammatory foods rich in omega-3s",
    "Practice good posture and joint protection",
    "Avoid repetitive joint stress when possible",
    "Include strength training to support joints"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Osteoarthritis Treatment in Mohali
              </h1>
              <p className="text-xl text-purple-200 mb-6">
                Natural, Holistic Relief for Lasting Joint Comfort
              </p>
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all shadow-lg flex items-center"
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
                <Users className="w-16 h-16 text-purple-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">15,000+</div>
                <div className="text-purple-200">Patients Successfully Treated</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Osteoarthritis</h2>
              <p className="text-gray-700 leading-relaxed">
                Osteoarthritis is the most common form of arthritis, affecting millions of people in India. It occurs when the protective cartilage that cushions the ends of your bones wears down over time. While it can damage any joint, it most commonly affects joints in the hands, knees, hips, and spine. At OPTM Healthcare Mohali, we address the root causes of joint degeneration to provide lasting relief and improve quality of life.
              </p>
            </motion.section>

            {/* What is Osteoarthritis */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Osteoarthritis?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Osteoarthritis is a degenerative joint disease characterized by the breakdown of cartilage, the rubbery tissue that allows joints to move smoothly. As cartilage wears away, bones can rub directly against each other, causing pain, swelling, and stiffness. Over time, the joint may lose its normal shape, and small bone growths called osteophytes (or bone spurs) may develop.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The condition is often called a "wear-and-tear" disease, but it also involves inflammation and metabolic factors that contribute to cartilage breakdown. Unlike other forms of arthritis, osteoarthritis doesn't affect other organs of the body.
                </p>
                
                <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-purple-700">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                  Early Treatment Benefits: Addressing osteoarthritis early helps slow cartilage degeneration and preserves joint function. Our natural therapies aim to reduce inflammation and support cartilage health before irreversible damage occurs.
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
                  At OPTM Healthcare Mohali, we treat osteoarthritis by focusing on the underlying factors that cause cartilage breakdown. Our comprehensive, natural approach combines advanced diagnostics with personalized therapies to reduce inflammation, alleviate pain, and improve joint function without surgery or side effects.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Initial reduction in pain and stiffness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Improved joint mobility and daily function</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Significant reduction in inflammation</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term joint health maintenance</span>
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
                While some risk factors for osteoarthritis are not modifiable, lifestyle changes can significantly reduce your risk and slow the progression of the disease. Our approach emphasizes proactive joint care for long-term health.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-purple-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Restore Joint Health</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-purple-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Joint Health Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-full hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-purple-500" />
                    <span className="font-semibold">+91-172-505-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>97% Joint Pain Relief Success</span>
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