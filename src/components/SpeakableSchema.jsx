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
 * Voice Search Q&A Block Component
 * Pre-styled component for voice search optimized Q&A pairs
 */
export function VoiceSearchQA({ qaPairs = [], questions = [], title, className = '' }) {
  const defaultTitle = 'Quick Answers (Voice Search)';
  const visibleQaPairs = qaPairs.length > 0 ? qaPairs : questions;

  const voiceSearchSection = (
    <section
      className={`py-16 bg-amber-50 ${className}`}
      aria-labelledby="voice-search-heading"
    >
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/>
            </svg>
          </div>
          <h2 id="voice-search-heading" className="text-2xl font-bold text-gray-900">
            {title || defaultTitle}
          </h2>
        </div>
        <div className="space-y-5 mb-8">
          {visibleQaPairs.map(({ question, answer }, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-orange-200 p-5 shadow-sm voice-qa-pair"
              data-speakable="true"
              id={`voice-qa-${i}`}
            >
              <p className="font-bold text-gray-900 mb-2 flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">Q.</span>
                <span className="voice-answer">{question}</span>
              </p>
              <p className="text-gray-700 text-sm leading-relaxed pl-6 voice-snippet">
                {answer}
              </p>
            </div>
          ))}
        </div>
        <SpeakableSchema cssSelectors={visibleQaPairs.map((_, i) => `#voice-qa-${i}`)} />
      </div>
    </section>
  );

  const portalContext = useContext(VoiceSearchPortalContext);
  if (!portalContext) return voiceSearchSection;

  return (
    <PortalToSlot slot="sectionSlot">
      {voiceSearchSection}
    </PortalToSlot>
  );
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
