import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

export default function KneeJointDegenerationTherapyDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Aching pain in the knee, especially after activity",
    "Stiffness and reduced ability to bend or straighten the knee",
    "Swelling and tenderness around the knee joint",
    "A grinding or clicking sound during movement",
    "Feeling of weakness or the knee 'giving way'",
    "Pain that disrupts sleep"
  ];

  const causes = [
    "Progressive wear and tear of knee cartilage (osteoarthritis)",
    "Previous knee injuries like ligament or meniscus tears",
    "Chronic inflammation from joint issues or metabolic factors",
    "Being overweight, which increases stress on the knees",
    "Repetitive stress from certain sports or occupations",
    "Age-related changes in joint fluid and cartilage"
  ];

  const optmApproach = [
    "AI-powered muscle age analysis of leg muscles supporting the knee",
    "Natural phytotherapy to reduce inflammation and promote cartilage health",
    "Personalized Movement RX to strengthen quadriceps and hamstrings",

    "Advanced manual therapy to improve joint alignment and function",
    "Nutritional protocols to support tissue regeneration",
    "Lifestyle coaching to reduce strain on the knees"
  ];

  const whyChooseUs = [
    "96% success rate in improving knee function without surgery",
    "Focus on regenerating joint health, not just masking pain",
    "Avoids side effects of long-term pain medication use",
    "Comprehensive diagnostics for a highly personalized treatment",
    "Over 12,000 knee degeneration cases successfully treated",
    "Empowers patients with tools for long-term knee health"
  ];

  const preventionTips = [
    "Maintain a healthy weight to lessen the load on your knees",
    "Switch to low-impact exercises like swimming or cycling",
    "Wear supportive and well-fitting footwear",
    "Strengthen the muscles around your knees",
    "Avoid activities that cause sharp knee pain",
    "Eat an anti-inflammatory diet"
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
                Knee Joint Degeneration Treatment in Delhi: Non-Surgical Therapy
              </h1>
              <p className="text-xl text-teal-200 mb-6">
                Strengthen and Restore Knee Function Naturally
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
                <Activity className="w-16 h-16 text-teal-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">12,000+</div>
                <div className="text-teal-200">Knees Strengthened & Restored</div>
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
                Knee joint degeneration is a progressive condition where the cartilage in the knee wears down, leading to pain, stiffness, and loss of function. This process can be accelerated by injury, obesity, and age. It often prevents people from enjoying simple activities like walking or playing with grandchildren. At OPTM Healthcare Delhi, we offer a groundbreaking therapy that focuses on halting the degenerative process and restoring your knee's natural strength and mobility, helping you avoid knee replacement surgery.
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
                  This condition, often a precursor to severe osteoarthritis, involves the slow breakdown of the articular cartilage that allows your knee to move smoothly. As the cartilage thins, the bones can rub together, causing pain and inflammation. The muscles supporting the knee also weaken, creating a vicious cycle of more instability and further degeneration.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our unique approach analyzes the biological age and health of the muscles around your knee. By strengthening these crucial support structures and using natural anti-inflammatory treatments, we can reduce the load on the damaged cartilage, allowing it to heal and preventing further wear and tear.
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
                  Early Treatment Benefits: Early intervention can significantly slow the degenerative process, preserve your natural knee joint, and help you maintain an active lifestyle for years to come.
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
                  We don't just treat the pain; we treat the entire knee ecosystem. Our therapy at the Delhi clinic is designed to rebuild the foundations of a healthy knee joint.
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
                      <span className="text-sm"><strong>Month 1-2:</strong> Reduced pain and inflammation</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-4:</strong> Increased muscle strength and knee stability</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Improved range of motion and ability to perform daily tasks</span>
                    </div>
                     <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Sustainable joint health and reduced risk of surgery</span>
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
                Protecting your knees is key to long-term mobility. These simple lifestyle changes can make a big difference.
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
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Restore Your Knees, Restore Your Life</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-teal-600 mb-2">â‚¹/-</div>
                  <div className="text-gray-600">Complete Knee Health Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-700 text-white font-bold py-4 px-6 rounded-full hover:from-teal-700 hover:to-cyan-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-teal-500" />
                    <span className="font-semibold">+91-11-4059-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>96% Success in Improving Knee Function</span>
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

