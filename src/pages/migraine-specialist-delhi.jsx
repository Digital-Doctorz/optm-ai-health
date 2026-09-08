import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Brain
} from 'lucide-react';

export default function MigraineSpecialistDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Severe, throbbing headache, often on one side",
    "Sensitivity to light, sound, and smells",
    "Nausea and vomiting",
    "Visual disturbances (aura), like flashing lights or blind spots",
    "Dizziness or vertigo",
    "Fatigue and difficulty concentrating"
  ];

  const causes = [
    "Neurological imbalances in the brainstem",
    "Triggers like stress, certain foods, or hormonal changes",
    "Genetic predisposition",
    "Cervical spine (neck) issues contributing to tension",
    "Metabolic or inflammatory imbalances",
    "Sleep disturbances"
  ];

  const optmApproach = [
    "AI-biomarker testing to identify inflammatory and metabolic triggers",
    "Natural phytotherapy to stabilize neurological pathways",
    "Gentle manual therapy for the cervical spine to relieve tension",
    "Personalized dietary and lifestyle modification plans",
    "Stress management and relaxation techniques",
    "Nutritional supplements to support brain health"
  ];

  const whyChooseUs = [
    "88% success in reducing migraine frequency and severity",
    "Focus on identifying and eliminating individual triggers",
    "Drug-free approach, avoiding medication overuse headaches",
    "Comprehensive plan addressing neurological and musculoskeletal factors",

    "Treatment designed to provide long-term prevention, not just acute relief",
    "Experienced specialists in holistic headache management"
  ];

  const preventionTips = [
    "Keep a consistent sleep schedule",
    "Stay hydrated throughout the day",
    "Eat regular meals to avoid blood sugar drops",
    "Practice stress-reduction techniques like meditation",
    "Identify and avoid your personal food triggers",
    "Engage in regular, gentle exercise"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-purple-700 to-violet-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Migraine Specialist in Delhi
              </h1>
              <p className="text-xl text-purple-200 mb-6">
                Headache-Free Life Without Heavy Medications
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-purple-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all shadow-lg flex items-center"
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
                <Brain className="w-16 h-16 text-purple-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">88%</div>
                <div className="text-purple-200">Reduction in Migraine Attacks</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Migraines</h2>
              <p className="text-gray-700 leading-relaxed">
                Migraines are more than just a bad headache. They are a complex neurological condition that can cause debilitating pain, nausea, and sensitivity to light and sound, disrupting your life for hours or even days. At OPTM Healthcare Delhi, our migraine specialists move beyond simply prescribing painkillers. We use a holistic, drug-free approach to identify your unique triggers and address the root causes of your migraines, aiming for long-term prevention and relief.
              </p>
            </motion.section>

            {/* What is a Migraine */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What Causes a Migraine?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  The exact cause of migraines isn't fully understood, but genetics and environmental factors appear to play a role. They are thought to be the result of abnormal brain activity temporarily affecting nerve signals, chemicals, and blood vessels in the brain. For many, issues in the cervical spine (neck) can also be a major contributing factor.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our advanced diagnostic process looks at all potential factors, from metabolic imbalances to musculoskeletal issues in the neck. By understanding your specific profile, we can create a multi-pronged treatment plan that provides more effective and sustainable relief than one-size-fits-all medications.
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
                  Early Treatment Benefits: Identifying and managing migraine triggers early can significantly reduce the frequency and severity of attacks, preventing the condition from becoming chronic and disrupting your life.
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
                  Our migraine specialists in Delhi provide a comprehensive program aimed at preventing attacks before they start, rather than just managing pain when it occurs.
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
                      <span className="text-sm"><strong>Month 1:</strong> Reduction in frequency and intensity of migraine attacks</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Improved ability to manage triggers and less reliance on pain medication</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Long-term stability and significant improvement in quality of life</span>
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
                Proactive lifestyle management is a cornerstone of our successful migraine treatment program.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-purple-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Take Back Your Life from Migraines</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-purple-700 mb-2">â‚¹/-</div>
                  <div className="text-gray-600">Complete Migraine Trigger Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-purple-700 to-violet-900 text-white font-bold py-4 px-6 rounded-full hover:from-purple-800 hover:to-violet-950 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-purple-500" />
                    <span className="font-semibold">+91-11-4059-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Holistic Headache & Migraine Specialists</span>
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
        defaultLocation="Delhi"
      />
    </div>
  );
}

