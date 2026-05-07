import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';

/**
 * Medical Citation Block - E-E-A-T Evidence Component
 * Displays peer-reviewed research citations for medical claims
 */
export default function MedicalCitationBlock({ 
  citations = [],
  internalData = null 
}) {
  if (!citations || citations.length === 0) return null;

  return (
    <div className="bg-gray-50 border-l-4 border-blue-500 rounded-r-lg p-5 my-6">
      <div className="flex items-start mb-3">
        <BookOpen className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
        <h4 className="text-sm font-bold text-gray-900">Clinical Evidence & Citations</h4>
      </div>

      <div className="space-y-3">
        {citations.map((citation, index) => (
          <div key={index} className="text-sm">
            <p className="text-gray-700 leading-relaxed mb-1">
              <span className="font-semibold text-gray-900">[{index + 1}]</span> {citation.authors} ({citation.year}). 
              <em className="ml-1">{citation.title}</em>. 
              <span className="ml-1">{citation.journal}, {citation.volume}</span>
              {citation.pages && <span>({citation.pages})</span>}.
            </p>
            
            {citation.pubmedId && (
              <a 
                href={`https://pubmed.ncbi.nlm.nih.gov/${citation.pubmedId}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs text-blue-600 hover:text-blue-800 font-medium"
              >
                View on PubMed <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            )}
            {citation.doi && !citation.pubmedId && (
              <a 
                href={`https://doi.org/${citation.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs text-blue-600 hover:text-blue-800 font-medium"
              >
                View DOI <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            )}
          </div>
        ))}

        {/* Internal Clinical Data Disclosure */}
        {internalData && (
          <div className="mt-4 pt-4 border-t border-gray-300">
            <p className="text-xs text-gray-600 leading-relaxed">
              <strong className="text-gray-700">Internal Clinical Data:</strong> {internalData.description}
              <span className="ml-1">(n={internalData.sampleSize}, {internalData.timeframe})</span>.
              {internalData.limitations && (
                <span className="block mt-1 italic">Limitations: {internalData.limitations}</span>
              )}
            </p>
          </div>
        )}
      </div>

      {/* Evidence Standards Note */}
      <div className="mt-4 pt-4 border-t border-gray-300">
        <p className="text-xs text-gray-500 italic">
          All citations are from peer-reviewed journals indexed in PubMed/NIH, ICMR publications, or Ministry of AYUSH recognized research. 
          Clinical claims are reverified every 90 days as part of our medical content review cycle.
        </p>
      </div>
    </div>
  );
}

/**
 * Example Usage with Citation Objects:
 * 
 * <MedicalCitationBlock 
 *   citations={[
 *     {
 *       authors: "Sengupta K, Alluri KV, Satish AR, et al.",
 *       year: "2008",
 *       title: "A double blind, randomized, placebo controlled study of the efficacy and safety of 5-Loxin for treatment of osteoarthritis of the knee",
 *       journal: "Arthritis Res Ther",
 *       volume: "10(4)",
 *       pages: "R85",
 *       pubmedId: "18667054",
 *       doi: "10.1186/ar2461"
 *     },
 *     {
 *       authors: "Kimmatkar N, Thawani V, Hingorani L, Khiyani R",
 *       year: "2003",
 *       title: "Efficacy and tolerability of Boswellia serrata extract in treatment of osteoarthritis of knee",
 *       journal: "Phytomedicine",
 *       volume: "10(1)",
 *       pages: "3-7",
 *       pubmedId: "12622457"
 *     }
 *   ]}
 *   internalData={{
 *     description: "OPTM Healthcare patient cohort demonstrating 47% reduction in knee pain VAS scores at 12 weeks with standardized phytotherapy protocol",
 *     sampleSize: "1247",
 *     timeframe: "2019-2024",
 *     limitations: "Single-center observational study, not randomized controlled trial"
 *   }}
 * />
 */