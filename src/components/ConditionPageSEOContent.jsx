import React from 'react';
import { useLanguage } from './hooks/useLanguage';

/**
 * ConditionPageSEOContent
 * Renders citation-ready, crawlable text blocks for condition pages:
 * - Definition block (60-word clinical description)
 * - Statistics block (prevalence + OPTM outcome data)
 * - Clinical FAQ (5-7 questions, 40-60 word answers)
 * - "When to seek treatment" criteria block
 *
 * All text is rendered as standard semantic HTML so crawlers can index it.
 */
export default function ConditionPageSEOContent({ condition }) {
  const { t } = useLanguage();
  
  // Pull data from translation registry
  const data = {
    name: t(`${condition}.name`),
    definition: t(`${condition}.definition`),
    stats: t(`${condition}.stats`),
    faqs: t(`${condition}.faqs`),
    whenToSeek: t(`${condition}.whenToSeek`),
    headings: {
      definition: t('conditionLabels.whatIs'),
      stats: t('conditionLabels.prevalence'),
      faq: t('conditionLabels.faq'),
      whenToSeek: t('conditionLabels.whenToSeek'),
      consultSpecialist: t('conditionLabels.consultSpecialist'),
      earlyIntervention: t('conditionLabels.earlyIntervention'),
    }
  };

  // Guard against missing data structure
  if (!data.definition || data.definition === `${condition}.definition`) return null;

  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

        {/* 1. Definition Block */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{data.headings.definition} {data.name}?</h2>
          <p className="text-lg text-gray-700 leading-relaxed">{data.definition}</p>
        </div>

        {/* 2. Statistics Block */}
        {Array.isArray(data.stats) && data.stats.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{data.headings.stats}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-black text-green-700 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Clinical FAQ */}
        {Array.isArray(data.faqs) && data.faqs.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{data.headings.faq}</h2>
            <div className="space-y-6">
              {data.faqs.map((faq, i) => (
                <div key={i} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. When to Seek Treatment */}
        {Array.isArray(data.whenToSeek) && data.whenToSeek.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{data.headings.whenToSeek}</h2>
            <p className="text-gray-700 mb-4">{data.headings.consultSpecialist}</p>
            <ul className="space-y-2">
              {data.whenToSeek.map((criterion, i) => (
                <li key={i} className="flex items-start text-gray-700">
                  <span className="text-red-500 font-bold mr-3 flex-shrink-0">•</span>
                  <span>{criterion}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-gray-600 italic">
              {data.headings.earlyIntervention}
            </p>
          </div>
        )}

      </div>
    </section>
  );
}