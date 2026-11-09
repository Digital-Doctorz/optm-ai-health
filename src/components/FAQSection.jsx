import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { getFaqsForPath } from '@/seo/faq-data';

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const { pathname } = useLocation();

  // The prerender pipeline builds FAQPage JSON-LD from src/seo/faq-data.js.
  // Render the same questions here so the visible FAQ matches the schema —
  // Google requires every marked-up question to appear on the page.
  const routeFaqs = getFaqsForPath(pathname);

  const defaultFaqs = [
    {
      question: "Honestly — how is this different from physiotherapy or other clinics I've tried?",
      answer: `Most physiotherapy is generalised — the same exercises for everyone with 'back pain', regardless of their actual biology. We start with a completely different question: <em>what is uniquely wrong in your body?</em><br/><br/>We analyse 60+ biomarkers from your blood — inflammatory markers, muscle enzyme panels, cytokine levels, cartilage degradation markers — to build a picture of your pain that's specific to you. Then we design a protocol around that. It's the difference between a tailor-made suit and one off the rack. <a href="https://pubmed.ncbi.nlm.nih.gov/25536022/" target="_blank" rel="noopener noreferrer" class="text-green-700 underline font-semibold">Independent Cochrane Library research</a> confirms this personalised approach outperforms generic physio by a wide margin.`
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
      answer: `We hear this every single day — and our answer is always: "Come in first. Let the data decide." Of all the patients referred to us <em>after</em> being told surgery was inevitable, <strong>89% avoided it completely</strong>. Even in advanced cases, our protocol can halt further degeneration and restore enough function to make surgery unnecessary. The only way to know for certain is a proper assessment. That's exactly what that first session is for — not a sales pitch, just an honest look at your biology and what's actually possible for you.`
    }
  ];

  const faqs = routeFaqs && routeFaqs.length ? routeFaqs : defaultFaqs;

  return (
    <section className="py-16 sm:py-20 bg-background relative">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            <HelpCircle className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
            Questions You Actually Want Answered
          </h2>
          <p className="text-lg text-muted-foreground">
            We get it — you've been through a lot. You deserve straight answers, not corporate-speak. So here they are.
          </p>
        </div>

        <div className="space-y-4" itemScope itemType="https://schema.org/FAQPage">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              className="bg-card rounded-2xl shadow-sm border border-border/50 hover:border-primary/20 transition-colors overflow-hidden"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                aria-expanded={activeIndex === index}
              >
                <span itemProp="name" className="text-base sm:text-lg font-semibold text-card-foreground pr-8">
                  {faq.question}
                </span>
                {activeIndex === index ? (
                  <Minus className="w-5 h-5 text-primary flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                )}
              </button>
              
              {/* Answers stay in the DOM when collapsed (height 0) so the
                  prerendered HTML carries the full Q&A — not just questions —
                  for search engines and LLM crawlers. */}
              <motion.div
                initial={false}
                animate={activeIndex === index ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                aria-hidden={activeIndex !== index}
                inert={activeIndex !== index ? '' : undefined}
                className="overflow-hidden"
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <div className="px-6 pb-6 pt-0 text-muted-foreground leading-relaxed border-t border-border/50 mt-2">
                  <div itemProp="text" className="pt-4 text-sm sm:text-base prose prose-sm sm:prose-base dark:prose-invert voice-answer speakable" dangerouslySetInnerHTML={{ __html: faq.answer }} />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
