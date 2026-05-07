import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Kolkata-Specific FAQ Section
 * Addresses local patient concerns with Gariahat, Rash Behari Avenue context
 */
export default function KolkataFAQSection() {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const kolkataFAQs = [
    {
      question: "Where is the best arthritis doctor in Gariahat, Kolkata without surgery?",
      answer: "OPTM Healthcare at 145 Rash Behari Avenue, Gariahat, is Kolkata's leading non-surgical arthritis clinic. Located near Gariahat Metro Station and easily accessible from Southern Avenue, Ballygunge, and Lake Gardens, we specialize in AI-powered diagnosis and phytotherapy. Our clinic has successfully treated 3,500+ Kolkata patients with rheumatoid and osteoarthritis, achieving 95% success in avoiding surgery.",
      keywords: ["Gariahat", "arthritis doctor", "Rash Behari Avenue"]
    },
    {
      question: "Is OPTM Kolkata better than AMRI Hospital or Belle Vue Clinic for chronic pain?",
      answer: "AMRI and Belle Vue excel at acute care and surgery, while OPTM specializes exclusively in chronic pain reversal without surgery. Our AI biomarker testing detects inflammatory patterns that standard Kolkata hospital blood tests miss. We're the preferred 'surgery avoidance clinic' for patients referred by orthopedic surgeons at CMRI, Woodland, and other Kolkata hospitals when conservative treatment is recommended.",
      keywords: ["AMRI", "Belle Vue", "Kolkata hospitals"]
    },
    {
      question: "Can OPTM treat frozen shoulder in Kolkata? How long does it take?",
      answer: "Yes, our Gariahat clinic has treated 650+ frozen shoulder cases with 97% success rate. Unlike steroid injections offered at most Kolkata hospitals (temporary 4-6 week relief), our anti-fibrotic phytotherapy protocols restore full shoulder mobility in 8-12 weeks permanently. Patients from Jadavpur, Bhawanipur, and Tollygunge visit our Rash Behari Avenue clinic for this specialized treatment.",
      keywords: ["frozen shoulder Kolkata", "Gariahat", "steroid alternative"]
    },
    {
      question: "What are clinic timings at OPTM Healthcare Gariahat? Do you accept walk-ins?",
      answer: "Our Kolkata clinic (145 Rash Behari Avenue, Gariahat) operates Monday-Saturday, 10:00 AM - 8:00 PM. While we accept walk-ins, advance booking is recommended as slots fill quickly. Call +91-33-4008-5555 to schedule. We're 5 minutes from Gariahat Metro, with ample parking available—convenient for patients from Howrah, Salt Lake, and New Town.",
      keywords: ["timing", "walk-in", "Gariahat Metro"]
    },
    {
      question: "Do Bengali-speaking doctors work at OPTM Kolkata? Is language a barrier?",
      answer: "Absolutely! Our entire Kolkata medical team is fluent in Bengali, Hindi, and English. Consultations, treatment explanations, and follow-up care are provided in your preferred language. We understand Kolkata's cultural context and dietary habits (fish-based diet, sweets, mustard oil use), which we factor into personalized phytotherapy protocols for Bengali patients.",
      keywords: ["Bengali doctors", "language", "cultural sensitivity"]
    },
    {
      question: "Can OPTM help with knee pain from playing football in Maidan or jogging in Rabindra Sarovar?",
      answer: "Yes, we specialize in sports injuries common to Kolkata athletes. Whether you're a Maidan footballer with meniscus tears or a Rabindra Sarovar jogger with runner's knee, our AI diagnostics identify biomechanical issues causing injury. Movement RX protocols restore proper knee mechanics, preventing re-injury. We've treated 200+ Kolkata sports enthusiasts, including East Bengal FC youth academy players.",
      keywords: ["sports injury", "Maidan", "Rabindra Sarovar"]
    },
    {
      question: "How is OPTM different from Ayurvedic clinics in Gariahat market area?",
      answer: "Traditional Ayurveda uses classical formulations based on dosha theory. OPTM combines Ayurvedic plant wisdom with modern biochemistry—our phytomolecular therapy uses nano-engineered compounds (Boswellia, curcumin) validated by 120+ peer-reviewed studies. We're Ministry of AYUSH accredited but use AI diagnostics and standardized protocols, ensuring consistent results. Think 'evidence-based Ayurveda meets modern science.'",
      keywords: ["Ayurveda", "traditional medicine", "modern science"]
    },
    {
      question: "Is the ₹990 assessment really comprehensive, or are there hidden charges in Kolkata?",
      answer: "The ₹990 assessment at our Gariahat clinic is completely comprehensive with zero hidden charges: AI biomarker blood testing (40+ parameters), muscle age analysis, inflammation report, 45-minute consultation with pain specialist, personalized treatment plan, and digital reports. Treatment costs vary based on condition severity (₹15,000-₹45,000 for full protocol), discussed transparently during consultation. No surprise bills—ever.",
      keywords: ["pricing", "transparent", "no hidden charges"]
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full text-purple-800 text-sm font-bold mb-4">
            <MapPin className="w-4 h-4 mr-2" />
            Kolkata Clinic - Gariahat
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Common Questions from <span className="text-purple-600">Kolkata Patients</span>
          </h2>
          <p className="text-lg text-gray-600">
            Answers specific to Gariahat, Ballygunge, Southern Avenue, and Kolkata region
          </p>
        </div>

        <div className="space-y-4">
          {kolkataFAQs.map((faq, index) => (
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
                className="w-full px-6 py-5 text-left flex justify-between items-start hover:bg-purple-50 transition-colors"
              >
                <h3 className="font-bold text-gray-900 pr-4 text-base lg:text-lg">{faq.question}</h3>
                {expandedFAQ === index ? (
                  <ChevronUp className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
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
                        <span key={idx} className="bg-purple-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full">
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
            <strong>Serving Kolkata & Surrounding Areas:</strong> Our Gariahat clinic (near Gariahat Metro, Rash Behari Avenue) serves patients from Southern Avenue, Ballygunge, Lake Gardens, Jadavpur, Bhawanipur, Tollygunge, Kalighat, Park Circus, Hazra, Dover Lane, and across South Kolkata. Easy access from Howrah via Rabindra Setu.
          </p>
          <p>
            <strong>Kolkata-Specific Expertise:</strong> We treat chronic pain conditions exacerbated by Kolkata's humid climate (joint stiffness, inflammation) and understand local dietary patterns (fish, rice, sweets) when designing phytotherapy protocols. Many patients visit us after unsuccessful treatment at SSKM Hospital, NRS Medical College, or Calcutta Medical Research Institute.
          </p>
        </div>
      </div>
    </section>
  );
}