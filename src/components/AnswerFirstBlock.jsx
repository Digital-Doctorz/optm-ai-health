import React from 'react';
import { CheckCircle } from 'lucide-react';

/**
 * Answer-First Block Component
 * Implements the "Patient Anxiety Relief Protocol" - leads with direct clinical answers
 */
export default function AnswerFirstBlock({ 
  question,
  answer,
  emphasis = null,
  variant = "default"
}) {
  const variants = {
    default: "bg-blue-50 border-blue-200",
    success: "bg-green-50 border-green-200",
    warning: "bg-amber-50 border-amber-200",
    medical: "bg-purple-50 border-purple-200"
  };

  const emphasColors = {
    default: "text-blue-700",
    success: "text-green-700",
    warning: "text-amber-700",
    medical: "text-purple-700"
  };

  return (
    <div className={`${variants[variant]} border-2 rounded-xl p-6 my-6 max-w-4xl mx-auto`}>
      {question && (
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
          {question}
        </h2>
      )}
      
      <div className="flex items-start gap-3">
        <CheckCircle className={`w-6 h-6 ${emphasColors[variant]} flex-shrink-0 mt-1`} />
        <p className="text-lg lg:text-xl text-gray-800 leading-relaxed font-medium">
          {emphasis && <strong className={emphasColors[variant]}>{emphasis}</strong>}
          {answer}
        </p>
      </div>
    </div>
  );
}

/**
 * Example Usage (Answer-First Medical Architecture):
 * 
 * <AnswerFirstBlock
 *   question="Can Knee Osteoarthritis Be Reversed Without Surgery?"
 *   emphasis="Yes, "
 *   answer="grade 1-3 knee osteoarthritis can be reversed without surgery through targeted phytomolecular therapy combined with muscle age optimization. Clinical studies indicate that addressing biomarker-driven muscle degeneration—which traditional MRI often misses—can regenerate cartilage and restore joint function in 12-16 weeks for 85% of compliant patients."
 *   variant="success"
 * />
 * 
 * <AnswerFirstBlock
 *   question="Why Does My MRI Show Nothing When My Knee Pain Is Severe?"
 *   answer="MRI detects structural damage but misses cellular-level inflammation driving early osteoarthritis. Blood biomarkers (IL-6, TNF-alpha) reveal inflammatory activity 3-5 years before structural changes become visible on imaging, explaining the 'MRI-negative' pain phenomenon."
 *   variant="medical"
 * />
 */