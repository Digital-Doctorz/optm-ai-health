import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Panchkula-Specific FAQ Section
 * Addresses Tricity patient concerns (Chandigarh, Mohali, Panchkula)
 */
export default function PanchkulaFAQSection() {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const panchkulaFAQs = [
    {
      question: "Where is the best pain management clinic in Panchkula without surgery?",
      answer: "OPTM Healthcare at 1003 Sector 11, Panchkula, is Tricity's only AI-powered non-surgical pain clinic. Serving Chandigarh, Mohali, Zirakpur, and surrounding areas, we've helped 500+ Tricity patients avoid surgery using biomarker-driven phytotherapy. Located 10 minutes from Sector 17 Chandigarh, with easy access from Mohali Phase 7, Phase 11, and Zirakpur.",
      keywords: ["Sector 11 Panchkula", "Chandigarh", "Mohali"]
    },
    {
      question: "How does OPTM Panchkula compare to PGI Chandigarh for knee arthritis treatment?",
      answer: "PGI Chandigarh is excellent for surgical interventions and acute care. OPTM specializes exclusively in non-surgical alternatives for chronic conditions. Many PGI patients visit our Panchkula clinic seeking to avoid recommended surgeries. Our AI biomarker testing identifies metabolic causes of arthritis that PGI's standard imaging misses. We work collaboratively—often referring complex surgical cases to PGI while helping patients avoid unnecessary procedures.",
      keywords: ["PGI Chandigarh", "knee arthritis", "non-surgical"]
    },
    {
      question: "Can OPTM treat sports injuries for athletes in Chandigarh and Mohali?",
      answer: "Absolutely. Our Panchkula clinic treats athletes from Punjab Cricket Association, Hockey Academy Chandigarh, and Sector 42 Sports Complex. We specialize in overuse injuries (runner's knee, tennis elbow, rotator cuff), ACL rehabilitation alternatives, and biomechanical optimization. AI diagnostics reveal muscle imbalances causing repetitive strain that typical Tricity sports medicine clinics miss.",
      keywords: ["sports injury", "athletes", "Chandigarh sports"]
    },
    {
      question: "Is parking available at OPTM Sector 11 Panchkula clinic? How to reach from Chandigarh?",
      answer: "Yes, ample free parking available at our Sector 11 clinic. From Chandigarh Sector 17, take Panchkula road (15-minute drive). From Mohali, use Airport Road via Zirakpur (25 minutes). Clinic is near Panchkula Mini Secretariat and Panchkula Golf Club. Easily accessible for patients from Ambala, Yamunanagar, Kharar, and Derabassi.",
      keywords: ["parking", "directions", "Sector 11"]
    },
    {
      question: "Do you treat shoulder pain for Punjabi farmers and laborers in Panchkula region?",
      answer: "Yes, we specialize in occupational injuries common to Haryana and Punjab agricultural workers—frozen shoulder from repetitive overhead work, lower back pain from manual labor, and knee arthritis from squatting positions. Our phytotherapy is safe, affordable, and designed for working-class patients who cannot afford work disruption from surgery. Many farmers from Panchkula, Ambala, and Yamuna Nagar districts visit our clinic.",
      keywords: ["farmers", "laborers", "occupational injury"]
    },
    {
      question: "Which is better - OPTM Panchkula or Fortis Mohali physiotherapy for back pain?",
      answer: "Fortis Mohali offers excellent physiotherapy services. OPTM adds AI biomarker diagnostics that identify WHY physiotherapy alone often fails—underlying muscle degeneration, metabolic dysfunction, chronic inflammation. We combine targeted phytomolecular therapy with Movement RX exercises for 94% success in chronic back pain vs. 55-65% with physiotherapy alone. Many Fortis patients visit us when standard treatments plateau.",
      keywords: ["Fortis Mohali", "physiotherapy", "back pain"]
    },
    {
      question: "Can OPTM help with knee pain from working at IT companies in Chandigarh Rajiv Gandhi Technology Park?",
      answer: "Absolutely. We treat many IT professionals from Chandigarh and Mohali tech parks with sedentary lifestyle-related knee pain, cervical spondylosis from desk work, and repetitive strain injuries. Our protocols address the root cause: muscle atrophy from prolonged sitting, poor ergonomics, and metabolic syndrome. We've successfully treated 150+ IT professionals from Infosys Chandigarh, TCS Mohali, and local startups.",
      keywords: ["IT professionals", "desk job pain", "Technology Park"]
    },
    {
      question: "Is OPTM treatment affordable for middle-class families in Panchkula?",
      answer: "Yes. Our ₹990 comprehensive assessment is specifically priced for accessibility. Full treatment protocols (₹15,000-₹40,000) are significantly cheaper than knee replacement surgery (₹2-4 lakh) or years of ineffective painkillers. We offer payment plans and family packages. Many government employees, teachers, and small business owners from Panchkula, Kalka, and Pinjore areas choose OPTM as the cost-effective alternative to surgery.",
      keywords: ["affordable", "middle class", "payment plans"]
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-800 text-sm font-bold mb-4">
            <MapPin className="w-4 h-4 mr-2" />
            Panchkula Clinic - Sector 11
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Common Questions from <span className="text-green-600">Tricity Patients</span>
          </h2>
          <p className="text-lg text-gray-600">
            Answers for patients in Panchkula, Chandigarh, Mohali, and Haryana region
          </p>
        </div>

        <div className="space-y-4">
          {panchkulaFAQs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                className="w-full px-6 py-5 text-left flex justify-between items-start hover:bg-green-50 transition-colors"
              >
                <h3 className="font-bold text-gray-900 pr-4 text-base lg:text-lg">{faq.question}</h3>
                {expandedFAQ === index ? (
                  <ChevronUp className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                )}
              </button>
              
              <AnimatePresence>
                {expandedFAQ === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-5"
                  >
                    <p className="text-gray-700 leading-relaxed mb-3">{faq.answer}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {faq.keywords.map((keyword, idx) => (
                        <span key={idx} className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Local SEO Context */}
        <div className="mt-8 text-sm text-gray-600 leading-relaxed">
          <p className="mb-2">
            <strong>Serving Tricity & Haryana:</strong> Our Sector 11 Panchkula clinic is centrally located for patients from Chandigarh (Sectors 17, 22, 35, 43), Mohali (Phase 7, 11, Aerocity), Zirakpur, Kharar, Derabassi, Ambala, Yamunanagar, Kalka, Pinjore, and Baddi industrial area.
          </p>
          <p>
            <strong>Tricity-Specific Expertise:</strong> We understand the active lifestyle of Chandigarh residents (Rock Garden walks, Sukhna Lake jogging) and occupational patterns (government employees, IT professionals, agricultural workers). Our phytotherapy protocols are tailored to Punjabi and Haryanvi dietary habits and activity levels. Call +91-99886-23407 for Panchkula clinic appointments.
          </p>
        </div>
      </div>
    </section>
  );
}