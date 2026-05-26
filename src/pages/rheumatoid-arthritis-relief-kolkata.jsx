import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

export default function RheumatoidArthritisReliefKolkata() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Morning stiffness lasting more than 30 minutes",
    "Symmetric joint pain affecting both sides of body",
    "Swelling and warmth in multiple joints",
    "Fatigue and general feeling of being unwell",
    "Loss of appetite and low-grade fever",
    "Joint deformity and loss of function over time",
    "Rheumatoid nodules under the skin"
  ];

  const causes = [
    "Autoimmune dysfunction attacking joint tissues",
    "Genetic predisposition and family history",
    "Environmental triggers like infections or stress",
    "Hormonal factors, especially in women",
    "Chronic inflammation affecting entire body system",
    "Immune system imbalance and dysfunction"
  ];

  const optmApproach = [
    "Comprehensive immune system biomarker assessment",
    "Natural immunomodulating therapies to restore balance",
    "Anti-inflammatory phytotherapy protocols",
    "Gentle movement therapy to maintain joint function",
    "Nutritional support for immune system regulation",
    "Stress management for autoimmune control"
  ];

  const whyChooseUs = [
    "89% success rate in reducing RA symptoms and flares",
    "Natural approach without immunosuppressive drug risks",
    "Comprehensive immune system rebalancing protocols",
    "Experienced rheumatic disease specialists",
    "Over 1,800 patients with improved quality of life",
    "Personalized treatment based on immune biomarkers"
  ];

  const preventionTips = [
    "Maintain anti-inflammatory diet rich in omega-3s",
    "Practice gentle, regular exercise to preserve joint function",
    "Manage stress through meditation and relaxation techniques",
    "Get adequate sleep for immune system recovery",
    "Avoid smoking and excessive alcohol consumption",
    "Monitor and manage other autoimmune triggers"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Rheumatoid Arthritis Relief Kolkata
              </h1>
              <p className="text-xl text-purple-200 mb-6">
                Reduce Inflammation, Improve Joint Health Naturally
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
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
                <Shield className="w-16 h-16 text-purple-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">1,800+</div>
                <div className="text-purple-200">Patients with Improved Quality of Life</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Rheumatoid Arthritis</h2>
              <p className="text-gray-700 leading-relaxed">
                Rheumatoid Arthritis (RA) is a chronic autoimmune disease that primarily affects the joints, causing 
                inflammation, pain, and progressive damage if left untreated. Unlike osteoarthritis which is wear-and-tear 
                related, RA occurs when the immune system mistakenly attacks healthy joint tissue. This complex condition 
                affects about 1% of the global population and can significantly impact quality of life. At OPTM Healthcare 
                Kolkata, we understand that RA requires a comprehensive approach that addresses immune system imbalance 
                while providing natural pain relief.
              </p>
            </motion.section>

            {/* What is Rheumatoid Arthritis */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Rheumatoid Arthritis?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Rheumatoid Arthritis is a systemic autoimmune disorder where the body's immune system attacks the synovium 
                  (lining of joints), causing inflammation, pain, and eventual joint damage. The condition typically affects 
                  joints symmetrically - if one hand is affected, usually both hands are involved. Over time, chronic 
                  inflammation can damage cartilage, bone, and surrounding tissues.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  RA is more than just joint pain - it's a systemic condition that can affect the heart, lungs, eyes, and 
                  other organs. The disease often follows a pattern of flares (periods of increased symptoms) and remission 
                  (periods of reduced symptoms). Early diagnosis and treatment are crucial to prevent permanent joint damage 
                  and maintain quality of life.
                </p>
                
                <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">Underlying Contributing Factors:</h3>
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
                  Early Detection Importance: Recognizing RA symptoms early allows for prompt natural intervention that can 
                  slow disease progression and prevent joint damage. Our approach focuses on immune system rebalancing 
                  rather than just symptom suppression.
                </p>
              </div>
            </motion.section>

            {/* Our Natural Treatment Approach */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Natural Treatment Approach</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  At OPTM Healthcare Kolkata, we treat Rheumatoid Arthritis by addressing the root cause - immune system 
                  dysfunction - rather than just suppressing symptoms. Our approach focuses on naturally modulating immune 
                  response, reducing systemic inflammation, and supporting joint health without the serious side effects 
                  of conventional immunosuppressive drugs.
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
                      <span className="text-sm"><strong>Month 1-2:</strong> Reduced joint stiffness and morning symptoms</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Decreased frequency and severity of flares</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 6-8:</strong> Improved joint function and reduced inflammation</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>1+ Year:</strong> Long-term remission and quality of life improvement</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Prevention & Lifestyle Management */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Management & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                While RA cannot be completely prevented due to its autoimmune nature, lifestyle modifications can significantly 
                reduce flare frequency and severity. Our comprehensive approach emphasizes sustainable changes that support 
                immune balance and joint health.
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
                  <div className="text-gray-600">Complete Immune Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 px-6 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-purple-500" />
                    <span className="font-semibold">+91-33-4008-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>89% Symptom Reduction Success</span>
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