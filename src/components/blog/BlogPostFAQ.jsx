import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function BlogPostFAQ({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  // FAQ schema is handled by BlogArticleSchema — no duplicate injection here

  return (
    <section className="bg-gray-50 rounded-xl p-6 md:p-8 mb-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden transition-all"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
            >
              <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
              <ChevronDown 
                className={`w-5 h-5 text-green-600 flex-shrink-0 transition-transform ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>
            {/* Always rendered, collapsed via `hidden`, so prerendered blog
                HTML contains the answers rather than questions alone. */}
            <div hidden={openIndex !== index} className="px-4 pb-4 text-gray-700 leading-relaxed">
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}