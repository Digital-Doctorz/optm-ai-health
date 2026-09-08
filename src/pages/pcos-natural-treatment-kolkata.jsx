import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

export default function PCOSNaturalTreatmentKolkata() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Irregular or missed periods",
    "Excessive hair growth on face and body (hirsutism)",
    "Acne and oily skin",
    "Weight gain or difficulty losing weight",
    "Hair thinning or male-pattern baldness",
    "Skin darkening (acanthosis nigricans)",
    "Difficulty getting pregnant"
  ];

  const causes = [
    "Insulin resistance and metabolic dysfunction",
    "Hormonal imbalances affecting ovarian function",
    "Genetic predisposition and family history",
    "Chronic inflammation affecting hormone production",
    "Lifestyle factors including diet and stress",
    "Environmental toxins disrupting endocrine system"
  ];

  const optmApproach = [
    "Comprehensive hormonal biomarker assessment",
    "Natural phytotherapy to balance reproductive hormones",
    "Insulin sensitivity improvement through targeted nutrition",
    "Stress management and cortisol regulation protocols",
    "Customized lifestyle modification programs",
    "Anti-inflammatory natural treatments"
  ];

  const whyChooseUs = [
    "89% success rate in restoring regular cycles",
    "Drug-free approach without side effects",
    "Holistic treatment addressing root causes",
    "Personalized protocols based on individual biomarkers",
    "Over 3,000 women successfully treated",
    "Long-term hormonal balance maintenance"
  ];

  const preventionTips = [
    "Maintain healthy weight through balanced nutrition",
    "Exercise regularly to improve insulin sensitivity",
    "Manage stress through meditation and yoga",
    "Avoid processed foods and refined sugars",
    "Get adequate sleep for hormonal regulation",
    "Include omega-3 rich foods in your diet"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-pink-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                PCOS Natural Treatment in Kolkata
              </h1>
              <p className="text-xl text-pink-200 mb-6">
                Hormonal Balance & Symptom Relief Naturally
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-pink-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-pink-50 transition-all shadow-lg flex items-center"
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
                <Heart className="w-16 h-16 text-pink-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">3,000+</div>
                <div className="text-pink-200">Women Successfully Treated</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding PCOS</h2>
              <p className="text-gray-700 leading-relaxed">
                Polycystic Ovary Syndrome (PCOS) is a common hormonal disorder affecting women of reproductive age. 
                It impacts 1 in 10 women and can significantly affect fertility, metabolism, and overall quality of life. 
                At OPTM Healthcare Kolkata, we understand that PCOS is not just about irregular periods - it's a complex 
                condition requiring comprehensive, natural treatment that addresses the root causes of hormonal imbalance.
              </p>
            </motion.section>

            {/* What is PCOS */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is PCOS?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  PCOS is a hormonal disorder characterized by enlarged ovaries containing multiple small cysts. 
                  Despite its name, the "cysts" are actually immature follicles, not true cysts. The condition 
                  involves three main features: irregular ovulation, excess androgen hormones, and polycystic ovaries.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The disorder affects multiple body systems, leading to reproductive, metabolic, and psychological symptoms. 
                  Women with PCOS often struggle with insulin resistance, which can lead to weight gain, diabetes risk, 
                  and cardiovascular complications. The hormonal imbalance also affects mood, energy levels, and self-esteem.
                </p>
                
                <div className="bg-pink-50 border-l-4 border-pink-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-pink-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-pink-700">
                        <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                  Early Detection Benefits: Identifying PCOS early allows for natural intervention that can prevent 
                  long-term complications like diabetes, heart disease, and infertility. Our natural approach helps 
                  restore hormonal balance before symptoms become severe.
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
                  At OPTM Healthcare Kolkata, we treat PCOS as a multi-system disorder requiring comprehensive care. 
                  Our approach focuses on restoring hormonal balance naturally, improving insulin sensitivity, and 
                  addressing the underlying inflammation that contributes to PCOS symptoms.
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
                      <span className="text-sm"><strong>Month 1-2:</strong> Improved energy levels and mood</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Reduction in acne and hair loss</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Regular menstrual cycles return</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Sustained hormonal balance and fertility improvement</span>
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
                While PCOS has genetic components, lifestyle modifications can significantly improve symptoms and prevent complications. 
                Our natural approach emphasizes sustainable changes that support long-term hormonal health.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-pink-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Restore Hormonal Balance</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-pink-600 mb-2">â‚¹/-</div>
                  <div className="text-gray-600">Complete PCOS Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold py-4 px-6 rounded-full hover:from-pink-700 hover:to-purple-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-pink-500" />
                    <span className="font-semibold">+91-33-4008-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>89% Hormonal Balance Success Rate</span>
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

