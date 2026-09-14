import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

export default function PCOSNaturalTreatmentPanchkula() {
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
    "Hormone and insulin biomarker panel",
    "Phytotherapy aimed at reproductive hormones",
    "Food that actually improves insulin sensitivity",
    "Cortisol and sleep — because stress wrecks the same axis",
    "Daily changes written for your numbers, not a generic list",
    "Anti-inflammatory treatment where the blood shows it"
  ];

  const whyChooseUs = [
    "89% success at restoring regular cycles",
    "No long-term hormone tablet as the first move",
    "We treat insulin and inflammation, not only the calendar",
    "Protocol follows your biomarkers",
    "Over 3,000 women treated",
    "A plan for keeping the cycle once it returns"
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
                PCOS Natural Treatment in Panchkula
              </h1>
              <p className="text-xl text-pink-200 mb-6">
                Periods, acne, weight — treated as a metabolic problem, not a pill to hide it
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919988623407'}
                className="bg-white text-pink-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-pink-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Consultation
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
                PCOS is a hormone and metabolism problem, not a pair of ovaries that “have cysts.” Periods skip, hair grows where it should not, acne stays, weight sticks, and conceiving gets harder. Birth control can make the calendar look tidy. It does not fix insulin resistance. In Sector 11 we treat the metabolic side — the blood, the inflammation, the insulin — so the cycle has a chance to run on its own.
              </p>
            </motion.section>

            {/* What is PCOS */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Polycystic Ovary Syndrome (PCOS)?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  The ovaries stop releasing eggs on a regular clock. Small follicles stack up. Androgens rise. That is the textbook. Underneath, insulin is often the driver: the body does not use it well, the ovary reacts, and the cycle breaks. Genes load the gun. Food, sleep, and stress pull the trigger.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We start with a biomarker panel: hormones, insulin, inflammation. Then we write a plan that matches those numbers — phytotherapy, food, and the few lifestyle changes that actually move insulin. Not a photocopied “PCOS diet.”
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
                  Catch it early. Untreated PCOS raises the risk of type 2 diabetes and heart disease later. Treating insulin now is cheaper than treating those later. Call +91-99886-23407.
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
                <h2 className="text-2xl font-bold text-gray-900">How We Treat PCOS Here</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  The usual plan is a pill to force a bleed. The bleed is not the same as a cycle. In Panchkula we work on insulin and inflammation so the ovary can try again without a synthetic calendar.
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
                      <span className="text-sm"><strong>Month 1-3:</strong> Improved insulin sensitivity and reduced acne/hair growth</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-6:</strong> Regulation of menstrual cycles</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Sustainable hormonal balance and improved fertility outcomes</span>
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
                Lifestyle is not a slogan here. Weight, walking, sleep, and sugar are the levers that move insulin. We pick the ones that match your blood work.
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
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get a Real Hormone Report</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Hormone and insulin panel — Sector 11</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919988623407'}
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-700 text-white font-bold py-4 px-6 rounded-full hover:from-pink-700 hover:to-purple-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-pink-500" />
                    <span className="font-semibold">+91-99886-23407</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>89% Success in Regulating Cycles</span>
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
        defaultLocation="Panchkula"
      />
    </div>
  );
}


