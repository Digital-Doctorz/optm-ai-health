import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What makes OPTM Healthcare in Mohali different for pain management?",
    answer: "Our Mohali clinic uses AI-powered biomarker diagnostics to identify the root cause of chronic pain at a cellular level, which traditional imaging often misses. We then provide personalised, natural phytotherapy protocols that are scientifically proven to reverse tissue degeneration without surgery or drugs."
  },
  {
    question: "Do you treat knee pain without surgery in Mohali?",
    answer: "Yes. OPTM Healthcare Mohali specialises in non-surgical knee pain treatment. Our protocol regenerates cartilage and normalises joint function, helping patients avoid knee replacement surgery with a high success rate."
  },
  {
    question: "Can I get treatment for chronic back pain at your Mohali clinic?",
    answer: "Absolutely. We offer advanced non-surgical treatments for chronic back pain in Mohali, addressing slipped discs, sciatica, and spinal degeneration by healing the underlying muscular and structural imbalances."
  },
  {
    question: "What types of conditions do you treat at OPTM Mohali?",
    answer: "Beyond knee and back pain, our Mohali clinic effectively treats frozen shoulder, sciatica, rheumatoid arthritis, fibromyalgia, cervical spondylosis, and more — all with natural, evidence-based methods."
  },
  {
    question: "How long does treatment usually take at OPTM Mohali?",
    answer: "Most patients experience significant pain relief within 6–12 weeks. Full protocols run 12–16 weeks to ensure lasting anatomical and biochemical normalisation."
  },
  {
    question: "How much does the initial assessment cost at OPTM Mohali?",
    answer: "We offer a comprehensive AI-powered assessment for ₹990, including advanced biomarker testing and a detailed consultation to outline your personalised treatment plan."
  }
];

export default function MohaliFAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions —{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                Mohali Clinic
              </span>
            </h2>
            <p className="text-lg text-gray-600">Answers to common questions about pain management at our Mohali clinic.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
              >
                <button
                  className="w-full flex justify-between items-center p-5 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-500 flex-shrink-0 ml-4 transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`} />
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}