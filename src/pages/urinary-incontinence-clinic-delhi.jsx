import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, ShieldCheck
} from 'lucide-react';

export default function UrinaryIncontinenceClinicDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Leaking urine when coughing, sneezing, laughing, or exercising",
    "A sudden, strong urge to urinate that's hard to control",
    "Frequent urination",
    "Waking up multiple times at night to urinate (nocturia)",
    "Bedwetting",
    "Leaking urine without any warning or urge"
  ];

  const causes = [
    "Weakened pelvic floor muscles (due to childbirth, menopause, or surgery)",
    "Nerve damage affecting bladder control",
    "Overactive bladder muscles",
    "Prostate problems in men",
    "Chronic conditions like diabetes or multiple sclerosis",
    "Certain medications, foods, or drinks"
  ];

  const optmApproach = [
    "AI assessment of pelvic floor muscle health — not a pamphlet of Kegels",
    "Pelvic floor training matched to your type of leak",
    "Biofeedback so you know you are contracting the right muscle",
    "Bladder training for urgency, not 'just hold it'",
    "Phytotherapy to support bladder tissue",
    "Drink, food, and toilet-timing changes that actually matter"
  ];

  const whyChooseUs = [
    "91% success rate in improving bladder control and reducing leakage",
    "Private rooms. No corridor conversations about this.",
    "No surgery, no anticholinergic fog as the plan",
    "Stress leak and urge leak are treated as different problems",
    "Therapists who work on pelvic floor every day",
    "You leave knowing how to keep control, not just pad up"
  ];

  const preventionTips = [
    "Perform pelvic floor exercises daily",
    "Maintain a healthy weight",
    "Avoid bladder irritants like caffeine, alcohol, and spicy foods",
    "Eat more fiber to prevent constipation",
    "Quit smoking to reduce coughing",
    "Practice timed voiding and bladder training"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-cyan-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Urinary Incontinence Clinic in South Extension, Delhi
              </h1>
              <p className="text-xl text-cyan-200 mb-6">
                Leaks with a cough, or a sudden urge — treated without rushing to surgery
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-cyan-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Confidential Consultation
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <ShieldCheck className="w-16 h-16 text-cyan-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">91%</div>
                <div className="text-cyan-200">Success in Restoring Control</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">This is common. It is also treatable.</h2>
              <p className="text-gray-700 leading-relaxed">
                Urinary incontinence is leaking urine you did not mean to. A cough, a laugh, a sneeze — or a sudden urge that does not wait for a toilet. People from GK, Defence Colony, and Noida delay for years because they do not want to say it out loud. Pads and "avoid water" are not treatment. At OPTM, F-38, Block-F, South Extension-1, this is a private consult. No surgery, no tablet fog. Call +91-11-4059-5555.
              </p>
            </motion.section>

            {/* What is Urinary Incontinence */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What Causes Urinary Incontinence?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  It is a symptom, not a diagnosis by itself. Stress incontinence leaks when pressure hits — cough, lift, laugh. Urge incontinence is a sudden, hard-to-ignore need. Childbirth, menopause, prostate problems, diabetes, and some medicines all play a part.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  A printed Kegel sheet fails because most people cannot find the right muscle. We assess pelvic floor strength with AI-supported testing, then train the muscle you actually have, and retrain the bladder. That is the difference between "I tried Kegels" and control coming back.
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
                  You do not have to organise your day around toilets. Early treatment is simpler. Waiting until every laugh is a leak makes the muscle work harder.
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
                <h2 className="text-2xl font-bold text-gray-900">How we treat this in South Extension</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  More than a Kegel handout. We find the weak muscle, train it, settle the bladder, and change the habits that keep triggering urgency.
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
                      <span className="text-sm"><strong>Month 1:</strong> Improved awareness and initial strengthening of pelvic floor muscles</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Significant reduction in leakage episodes</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Increased confidence and control during daily activities</span>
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
                What you drink, when you void, and constipation all change leak frequency. We keep the list short and specific.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-cyan-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Book a private pelvic assessment</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">F-38, Block-F, South Extension-1. Call +91-11-4059-5555.</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-800 text-white font-bold py-4 px-6 rounded-full hover:from-cyan-700 hover:to-blue-900 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-cyan-500" />
                    <span className="font-semibold">+91-11-4059-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Specialists in Pelvic Floor Rehabilitation</span>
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

