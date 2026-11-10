import React, { createContext, useContext, useId } from 'react';
import { createPortal } from 'react-dom';

/**
 * Portal targets supplied by Layout. Speakable JSON-LD is placed in the
 * schema slot, while the visible voice-search Q&A is placed in the section
 * slot immediately before the E-E-A-T trust section.
 */
export const VoiceSearchPortalContext = createContext(null);

function PortalToSlot({ slot, children }) {
  const portalContext = useContext(VoiceSearchPortalContext);
  const container = portalContext?.[slot];

  if (!container) return null;
  return createPortal(children, container);
}

/**
 * SpeakableSchema - Adds speakable schema.org markup for AI search and voice assistants
 * Enables Google Assistant, Alexa, Siri, and AI search engines to identify speakable content sections
 *
 * Based on: https://schema.org/speakable
 * Used by: Google AI Overviews, Perplexity, ChatGPT, Gemini for answer extraction
 *
 * @param {Object} props
 * @param {Array<string>} props.cssSelectors - CSS selectors for speakable sections (e.g., ['.voice-answer', '#quick-answer'])
 * @param {Array<string>} props.xpaths - XPath expressions for speakable sections (alternative to cssSelectors)
 * @param {string} props.type - Content type: 'WebPage', 'Article', 'MedicalWebPage', 'FAQPage'
 */
export default function SpeakableSchema({
  cssSelectors = [],
  xpaths = [],
  type = 'WebPage',
  inline = false
}) {
  // Default speakable selectors for OPTM pages
  const defaultSelectors = [
    '.voice-answer',
    '.voice-snippet',
    '[data-speakable="true"]',
    '.quick-answer',
    '.answer-block',
    'section[aria-labelledby*="voice"] .voice-answer',
    'section[aria-labelledby*="quick"] .voice-snippet'
  ];

  const combinedSelectors = [...new Set([...defaultSelectors, ...cssSelectors])];

  // Only render if we have selectors or xpaths
  if (combinedSelectors.length === 0 && xpaths.length === 0) {
    return null;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    "speakable": {
      "@type": "SpeakableSpecification",
      ...(combinedSelectors.length > 0 && { cssSelector: combinedSelectors }),
      ...(xpaths.length > 0 && { xpath: xpaths })
    }
  };

  const schemaScript = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );

  if (inline) return schemaScript;

  return (
    <PortalToSlot slot="schemaSlot">
      {schemaScript}
    </PortalToSlot>
  );
}

// Some pages import the component as a named export. Keep both forms
// available so the prerender bundle can tree-shake consistently.
export { SpeakableSchema };

/**
 * Hook for adding speakable markup to content sections
 * Usage: const { speakableProps } = useSpeakable();
 * Then add {...speakableProps} to any element you want marked as speakable
 */
export function useSpeakable(id) {
  const reactId = useId().replace(/:/g, '');
  return {
    'data-speakable': 'true',
    id: id || `speakable-${reactId}`
  };
}

/**
 * Pre-configured speakable schemas for common OPTM page types
 */
export const SPEAKABLE_CONFIGS = {
  conditionPage: {
    cssSelectors: [
      '.voice-answer',
      '.voice-snippet',
      '.quick-answer',
      '.answer-block',
      '[data-speakable="true"]',
      '#voice-search-qa .voice-answer',
      '#quick-answers .voice-snippet'
    ]
  },
  comparisonPage: {
    cssSelectors: [
      '.voice-answer',
      '.voice-snippet',
      '.answer-block',
      '[data-speakable="true"]',
      '#comparison-qa .voice-answer'
    ]
  },
  faqPage: {
    cssSelectors: [
      '[data-speakable="true"]',
      '.faq-answer',
      '.accordion-content',
      '.voice-answer'
    ]
  },
  blogPost: {
    cssSelectors: [
      '.tldr-box',
      '.key-takeaway',
      '.voice-answer',
      '[data-speakable="true"]',
      'article .answer-block'
    ]
  },
  aiDiagnosisPage: {
    cssSelectors: [
      '.voice-answer',
      '.voice-snippet',
      '.quick-answer',
      '[data-speakable="true"]',
      '#ai-qa .voice-answer'
    ]
  }
};

/**
 * Helper to generate speakable schema inline with content
 * Wraps content and adds both the visible element and schema
 */
export function SpeakableContent({ children, id, cssSelector, ...props }) {
  const reactId = useId().replace(/:/g, '');
  const speakableId = id || `speakable-${reactId}`;
  const selector = cssSelector || `#${speakableId}`;

  return (
    <>
      <div id={speakableId} data-speakable="true" {...props}>
        {children}
      </div>
      <SpeakableSchema cssSelectors={[selector]} />
    </>
  );
}

/**
 * Quick Answers Section - Professional, Compact, SEO-Optimized
 *
 * The main component for all pages to use. Provides:
 * - Compact, professional styling with brand colors
 * - FAQPage schema for rich results
 * - Speakable schema for voice assistants (Google Assistant, Alexa, Siri)
 * - Fully responsive design
 * - Proper accessibility (ARIA labels, semantic HTML)
 * - Consistent branding across all pages
 *
 * @param {Object} props
 * @param {Array<{question: string, answer: string}>} props.qaPairs - Q&A pairs
 * @param {Array<{question: string, answer: string}>} props.questions - Alias for qaPairs
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.title - Optional custom title (defaults to "Quick Answers (Voice Search)")
 * @param {string} props.iconColor - Icon background color theme: 'green' | 'blue' | 'purple' | 'orange' | 'teal' | 'red'
 */
export function QuickAnswersSection({
  qaPairs = [],
  questions = [],
  className = '',
  title,
  iconColor = 'green'
}) {
  const visibleQaPairs = qaPairs.length > 0 ? qaPairs : questions;

  const portalContext = useContext(VoiceSearchPortalContext);

  if (visibleQaPairs.length === 0) return null;

  const iconColorClasses = {
    green: 'bg-green-600',
    blue: 'bg-blue-600',
    purple: 'bg-purple-600',
    orange: 'bg-orange-600',
    teal: 'bg-teal-600',
    red: 'bg-red-600'
  };

  const borderColorClasses = {
    green: 'border-green-200',
    blue: 'border-blue-200',
    purple: 'border-purple-200',
    orange: 'border-orange-200',
    teal: 'border-teal-200',
    red: 'border-red-200'
  };

  const textColorClasses = {
    green: 'text-green-600',
    blue: 'text-blue-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
    teal: 'text-teal-600',
    red: 'text-red-600'
  };

  const bgColorClasses = {
    green: 'bg-green-50',
    blue: 'bg-blue-50',
    purple: 'bg-purple-50',
    orange: 'bg-orange-50',
    teal: 'bg-teal-50',
    red: 'bg-red-50'
  };

  // Generate FAQPage schema for these Q&A pairs
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": visibleQaPairs.map(({ question, answer }) => ({
      "@type": "Question",
      "name": question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": answer
      }
    }))
  };

  const sectionBg = bgColorClasses[iconColor] || bgColorClasses.green;
  const iconBg = iconColorClasses[iconColor] || iconColorClasses.green;
  const borderColor = borderColorClasses[iconColor] || borderColorClasses.green;
  const textColor = textColorClasses[iconColor] || textColorClasses.green;

  const defaultTitle = 'Quick Answers (Voice Search)';
  const displayTitle = title || defaultTitle;

  const quickAnswersSection = (
    <section
      className={`py-10 ${sectionBg} ${className}`}
      aria-labelledby="quick-answers-heading"
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className={`w-8 h-8 ${iconBg} rounded-full flex items-center justify-center flex-shrink-0`}>
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/>
            </svg>
          </div>
          <h2 id="quick-answers-heading" className="text-xl font-bold text-gray-900">
            {displayTitle}
          </h2>
        </div>
        <div className="space-y-3" role="list">
          {visibleQaPairs.map(({ question, answer }, i) => (
            <div
              key={i}
              className={`bg-white rounded-lg ${borderColor} p-4 shadow-sm transition-shadow hover:shadow-md`}
              data-speakable="true"
              id={`quick-qa-${i}`}
              itemScope
              itemType="https://schema.org/Question"
              role="listitem"
            >
              <p className="font-semibold text-gray-900 mb-1.5 flex items-start gap-2" itemProp="name">
                <span className={`${textColor} mt-0.5 flex-shrink-0`}>Q.</span>
                <span className="voice-answer" itemProp="name">{question}</span>
              </p>
              <p className="text-gray-700 text-sm leading-relaxed pl-6 voice-snippet" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                <span itemProp="text">{answer}</span>
              </p>
            </div>
          ))}
        </div>

        {/* FAQPage Schema - for rich results in Google Search */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        {/* Speakable Schema - for voice assistants (Google Assistant, Alexa, Siri) */}
        <SpeakableSchema
          cssSelectors={visibleQaPairs.map((_, i) => `#quick-qa-${i}`)}
          type="FAQPage"
        />
      </div>
    </section>
  );

  if (!portalContext) return quickAnswersSection;

  return (
    <PortalToSlot slot="sectionSlot">
      {quickAnswersSection}
    </PortalToSlot>
  );
}

/**
 * VoiceSearchQA - Backward compatible export
 * Now renders the compact professional design (same as QuickAnswersSection with green theme)
 * @deprecated Use QuickAnswersSection for new pages with iconColor option
 */
export function VoiceSearchQA({ qaPairs = [], questions = [], title, className = '' }) {
  return <QuickAnswersSection qaPairs={qaPairs} questions={questions} title={title} className={className} iconColor="green" />;
}

/**
 * Quick Answer Block - For direct answer extraction by AI
 * Use for the most important "what is X" or "how does Y work" questions
 */
export function QuickAnswerBlock({
  question,
  answer,
  condition,
  className = ''
}) {
  const id = `quick-answer-${condition?.replace(/\s+/g, '-') || 'main'}`;

  return (
    <div
      className={`bg-green-50 border border-green-200 rounded-xl p-6 ${className}`}
      data-speakable="true"
      id={id}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 text-white">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"/>
          </svg>
        </div>
        <div>
          <p className="font-bold text-green-800 mb-2">{question}</p>
          <p className="text-green-700 leading-relaxed voice-answer">{answer}</p>
        </div>
      </div>
      <SpeakableSchema cssSelectors={[`#${id}`]} />
    </div>
  );
}