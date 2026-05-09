import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Users, Heart, AlertTriangle
} from 'lucide-react';

export default function PelvicFloorClinicMohali() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Urinary or fecal incontinence (leakage)",
    "Frequent or urgent need to urinate",
    "Pain during intercourse",
    "Pelvic pain or pressure",
    "Constipation or difficulty with bowel movements",
    "A feeling of heaviness or a bulge in the pelvic area (prolapse)"
  ];

  const causes = [
    "Pregnancy and childbirth, which can stretch or damage muscles",
    "Age-related weakening of pelvic floor muscles",
    "Chronic coughing or constipation leading to constant straining",
    "High-impact sports or heavy lifting",
    "Pelvic surgery or trauma",
    "Obesity, which increases pressure on the pelvic floor"
  ];

  const optmApproach = [
    "Comprehensive biomechanical assessment of the pelvic floor",
    "Personalized pelvic floor muscle training (Kegels and more)",
    "Biofeedback to improve muscle awareness and control",
    "Manual therapy to release trigger points and restrictions",
    "Breathing and core coordination exercises",
    "Lifestyle and behavioral modifications for bladder and bowel health"
  ];

  const whyChooseUs = [
    "Specialized therapists with expertise in pelvic health",
    "92% success rate in improving pelvic floor function",
    "A private, compassionate, and comfortable environment",
    "Non-invasive, drug-free solutions for common pelvic issues",
    "Holistic approach connecting pelvic health to overall well-being",
    "Empowering patients with education and self-management tools"
  ];

  const preventionTips = [
    "Perform regular pelvic floor exercises correctly",
    "Maintain good posture to support the pelvic girdle",
    "Avoid straining during bowel movements",
    "Practice proper lifting techniques",
    "Maintain a healthy weight",
    "Stay hydrated and eat a fiber-rich diet to prevent constipation"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-rose-500 to-pink-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Pelvic Floor Clinic in Mohali
              </h1>
              <p className="text-xl text-rose-200 mb-6">
                Rebuild Core Strength and Improve Pelvic Function, Naturally
              </p>
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-rose-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-rose-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Pelvic Health Assessment
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Users className="w-16 h-16 text-rose-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">92%</div>
                <div className="text-rose-200">Improvement in Function</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Pelvic Floor Health</h2>
              <p className="text-gray-700 leading-relaxed">
                The pelvic floor is a group of muscles that support the pelvic organs, including the bladder, bowels, and uterus. Pelvic floor dysfunction is a common but often misunderstood condition that can lead to issues like incontinence, pelvic pain, and prolapse. Many suffer in silence, believing it's a normal part of aging or childbirth. At OPTM Healthcare Mohali, we offer specialized, non-invasive therapy to restore strength and function to this crucial muscle group.
              </p>
            </motion.section>

            {/* What is Pelvic Floor Dysfunction */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Pelvic Floor Dysfunction?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Pelvic floor dysfunction occurs when you're unable to correctly relax and coordinate the muscles in your pelvic floor. This can mean the muscles are too weak (hypotonic), leading to issues like incontinence or organ prolapse. Conversely, the muscles can be too tight (hypertonic), leading to problems like constipation, painful intercourse, or urinary urgency.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Effective treatment requires a proper diagnosis to determine whether the muscles need strengthening or relaxation. Our expert therapists conduct a thorough assessment to create a personalized treatment plan, as simply doing Kegel exercises can worsen the problem if the muscles are already too tight.
                </p>
                
                <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-rose-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-rose-700">
                        <div className="w-2 h-2 bg-rose-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                  Early Treatment Benefits: Addressing pelvic floor issues early can prevent them from worsening and significantly improve your quality of life. Our therapy can help you avoid surgery and regain confidence and control.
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
                  Our Pelvic Floor Clinic at OPTM Healthcare Mohali offers a specialized, one-on-one therapy program. We create a safe and supportive environment to address these sensitive issues with a comprehensive, evidence-based approach.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Improved muscle awareness and initial symptom relief</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Significant improvement in control and reduction in pain</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Increased confidence and return to normal activities</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>4+ Months:</strong> Long-term management skills and pelvic health</span>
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
                Maintaining a healthy pelvic floor is an important part of overall wellness. These daily habits can help prevent dysfunction and support the work you do in therapy.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-rose-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Restore Your Core Confidence</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-rose-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Pelvic Health Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-rose-600 to-pink-700 text-white font-bold py-4 px-6 rounded-full hover:from-rose-700 hover:to-pink-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-rose-500" />
                    <span className="font-semibold">+91-172-505-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>92% Pelvic Function Improvement</span>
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