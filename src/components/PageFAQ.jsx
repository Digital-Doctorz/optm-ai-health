import React from 'react';
import { useLocation } from 'react-router-dom';
import { getFaqsForPath } from '@/seo/faq-data';

/**
 * Route-aware FAQ block.
 *
 * Renders the same questions that the prerender pipeline emits as FAQPage
 * JSON-LD (src/seo/faq-data.js). Google requires every question marked up in
 * FAQPage schema to be visible on the page, so pages that carry FAQ schema
 * must render this component instead of a hand-written list.
 *
 * Uses native <details>/<summary> so the answers are in the static HTML even
 * before hydration (no client-side state needed).
 */
export default function PageFAQ({
  path,
  title = 'Frequently Asked Questions',
  headingLevel = 'h2',
  className = 'py-16 bg-gray-50',
  intro,
}) {
  const { pathname } = useLocation();
  const faqs = getFaqsForPath(path || pathname);

  if (!faqs || faqs.length === 0) return null;

  const Heading = headingLevel;

  return (
    <section className={className} aria-labelledby="page-faq-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading id="page-faq-heading" className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          {title}
        </Heading>
        {intro ? (
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">{intro}</p>
        ) : (
          <div className="mb-8" />
        )}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden"
              open={i === 0}
            >
              <summary className="flex items-start justify-between gap-4 cursor-pointer list-none p-5">
                <span className="font-bold text-gray-900">{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="text-green-600 text-xl leading-none shrink-0 group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="text-green-600 text-xl leading-none shrink-0 hidden group-open:inline"
                >
                  −
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-700 leading-relaxed">{faq.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
