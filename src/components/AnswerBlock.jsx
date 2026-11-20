import React from 'react';

/**
 * AnswerBlock - A self-contained 40-60 word answer block for AEO/GEO extractability
 *
 * Renders a compact answer callout wrapped in the `.answer-block` CSS class,
 * which is automatically picked up by the SpeakableSchema for AI/voice extraction.
 * 
 * Designed to be inserted at the top of each major section on condition/treatment
 * pages, city hub pages, and comparison pages. Does NOT add duplicate H2 headings;
 * instead it renders a bold-lead answer paragraph within a styled callout.
 *
 * Usage:
 *   <AnswerBlock
 *     answer="Knee osteoarthritis is a degenerative joint disease where cartilage wears down, causing bone-on-bone friction, inflammation, and progressive pain. It affects 28% of Indians over 60 and is the leading cause of knee replacement surgery — which OPTM treats non-surgically in 85% of early-stage cases."
 *   />
 *
 * @param {Object} props
 * @param {string} props.answer - 40-60 word answer paragraph (HTML safe, no H2 needed)
 * @param {string} [props.className] - Additional CSS classes
 */
export default function AnswerBlock({ answer, className }) {
  const baseClasses = 'answer-block bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-8';

  return (
    <section className={`${baseClasses} ${className || ''}`} data-speakable="true">
      <p className="answer-text text-gray-700 leading-relaxed">
        <strong>{answer}</strong>
      </p>
    </section>
  );
}