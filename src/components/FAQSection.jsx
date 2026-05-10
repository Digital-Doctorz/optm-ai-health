import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { useLanguage } from './hooks/useLanguage';

export default function FAQSection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Honestly — how is this different from physiotherapy or other clinics I've tried?",
      answer: `Most physiotherapy is generalised — the same exercises for everyone with 'back pain', regardless of their actual biology. We start with a completely different question: <em>what is uniquely wrong in your body?</em><br/><br/>We analyse 40+ biomarkers from your blood — inflammatory markers, muscle enzyme panels, cytokine levels, cartilage degradation markers — to build a picture of your pain that's specific to you. Then we design a protocol around that. It's the difference between a tailor-made suit and one off the rack. <a href="https://pubmed.ncbi.nlm.nih.gov/25536022/" target="_blank" rel="noopener noreferrer" class="text-green-700 underline font-semibold">Independent Cochrane Library research</a> confirms this personalised approach outperforms generic physio by a wide margin.`
    },
    {
      question: "Is the treatment completely non-surgical? Even for severe cases?",
      answer: `Yes — and this surprises most people. Even Grade 3-4 osteoarthritis patients who were told surgery was their <em>only</em> option have avoided it through our protocol. Here's the logic: surgery removes or replaces damaged tissue. Our phytomolecular therapy rebuilds it — at the cellular level. Plant-derived molecules like boswellic acids, curcuminoids, and specific proteolytic enzymes penetrate deep into tissue and trigger your body's own repair mechanisms. No cutting required. No stitches. No 6-month recovery. Just your body doing what it was designed to do, with the right biological support.`
    },
    {
      question: "How soon will I actually feel something? Be straight with me.",
      answer: `Most patients notice a meaningful shift within 2-3 weeks — reduced morning stiffness, better sleep, less reliance on painkillers. Full recovery — meaning restored mobility, zero or minimal pain, and strength — typically happens between 3 and 6 months depending on how long you've had the condition and how severe the muscle degeneration is. We'll give you honest milestones at your first assessment. No false promises. The longer you've had pain, the longer it takes to reverse — but in almost every case, it does reverse.`
    },
    {
      question: "Does insurance cover this? I've already spent so much.",
      answer: `We understand — chronic pain is expensive in every way. Coverage varies by insurer, but we provide full, detailed medical documentation of every test, diagnosis, and treatment. This gives you the best possible case for reimbursement. Many of our patients have successfully claimed partial or full coverage using our reports. Call your insurer before your appointment — and we'll make sure you have everything you need to file.`
    },
    {
      question: "Are there any side effects? I'm already on multiple medications.",
      answer: `In over 100,000 patients, we have recorded <strong>zero serious adverse effects</strong> from our phytomolecular therapies. These are topically applied, plant-based preparations — not pills, not steroids, not synthetic compounds. They work <em>with</em> your body's chemistry, not against it. That said, we always conduct a full medication and health history review before starting treatment. If you're on blood thinners or immunosuppressants, we factor that into your protocol. Safety first — always.`
    },
    {
      question: "I was recommended a knee replacement. Is it too late for me?",
      answer: `We hear this every single day — and our answer is always: "Come in first. Let the data decide." Of all the patients referred to us <em>after</em> being told surgery was inevitable, <strong>89% avoided it completely</strong>. Even in advanced cases, our protocol can halt further degeneration and restore enough function to make surgery unnecessary. The only way to know for certain is a proper assessment. That's exactly what the ₹990 session is for — not a sales pitch, just an honest look at your biology and what's actually possible for you.`
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="py-16 bg-gray-50">
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-full mb-4">
            <HelpCircle className="w-6 h-6 text-green-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Questions You Actually Want Answered
          </h2>
          <p className="text-lg text-gray-600">
            We get it — you've been through a lot. You deserve straight answers, not corporate-speak. So here they are.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                aria-expanded={activeIndex === index}
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                {activeIndex === index ? (
                  <Minus className="w-5 h-5 text-green-600 flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100 mt-2">
                      <div className="pt-4" dangerouslySetInnerHTML={{ __html: faq.answer }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}