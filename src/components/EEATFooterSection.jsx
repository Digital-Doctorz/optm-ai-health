import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/components/hooks/useLanguage';
import { ShieldCheck, Stethoscope, Award, Calendar, ArrowRight } from 'lucide-react';
import { CITATION_SETS } from './CitationBlock';

/**
 * EEATFooterSection — the ONE "Clinical Evidence" section on every page.
 * Rendered globally by Layout.jsx immediately above the footer.
 *
 * Intentionally compact: a single responsive card with the medical-review
 * byline on the left and the 3 most relevant peer-reviewed references on the
 * right. Per-page/full evidence lives on /research — this strip stays small,
 * clean, and identical in position across desktop and mobile.
 */

const PAGE_TO_CONDITION = {
  // Home & general
  'Home': { condition: 'non-surgical pain management', citationSet: 'knee-osteoarthritis' },
  'AboutUs': { condition: 'OPTM Healthcare', citationSet: 'phytotherapy' },
  'treatments': { condition: 'non-surgical pain treatments', citationSet: 'phytotherapy' },
  'patient-stories': { condition: 'patient outcomes', citationSet: 'knee-osteoarthritis' },
  'our-process': { condition: 'treatment process', citationSet: 'phytotherapy' },
  'blog': { condition: 'pain management research', citationSet: 'phytotherapy' },
  'research': { condition: 'pain management research', citationSet: 'phytotherapy' },
  'expertise': { condition: 'clinical expertise', citationSet: 'phytotherapy' },
  'services': { condition: 'medical services', citationSet: 'phytotherapy' },
  'contact-us': { condition: 'patient care', citationSet: 'phytotherapy' },
  'ai-powered-diagnosis': { condition: 'AI diagnostics', citationSet: 'ai-diagnostics' },
  'advanced-phytotherapy': { condition: 'phyto-molecular therapy', citationSet: 'phytotherapy' },
  'bio-musculo-index': { condition: 'Bio-Musculo Index', citationSet: 'ai-diagnostics' },
  'biomarker-diagnostics': { condition: 'biomarker diagnostics', citationSet: 'ai-diagnostics' },
  'ai-powered-pain-management': { condition: 'AI pain management', citationSet: 'ai-diagnostics' },
  'ai-pain-diagnosis-test': { condition: 'AI pain diagnosis', citationSet: 'ai-diagnostics' },
  'non-surgical-pain-management': { condition: 'non-surgical pain management', citationSet: 'knee-osteoarthritis' },
  'non-surgical-treatments': { condition: 'non-surgical treatments', citationSet: 'phytotherapy' },
  'regenerative-medicine': { condition: 'regenerative medicine', citationSet: 'phytotherapy' },
  'plant-based-muscle-healing-study': { condition: 'plant-based muscle healing', citationSet: 'phytotherapy' },

  // Knee conditions
  'knee-osteoarthritis': { condition: 'knee osteoarthritis', citationSet: 'knee-osteoarthritis' },
  'knee-pain': { condition: 'knee pain', citationSet: 'knee-osteoarthritis' },
  'knee-oa-natural-treatment': { condition: 'knee osteoarthritis natural treatment', citationSet: 'knee-osteoarthritis' },
  'knee-pain-treatment': { condition: 'knee pain treatment', citationSet: 'knee-osteoarthritis' },
  'knee-joint-degeneration-therapy': { condition: 'knee joint degeneration', citationSet: 'knee-osteoarthritis' },
  'knee-bursitis': { condition: 'knee bursitis', citationSet: 'knee-osteoarthritis' },
  'knee-tendonitis': { condition: 'knee tendonitis', citationSet: 'knee-osteoarthritis' },
  'knee-cartilage-damage': { condition: 'knee cartilage damage', citationSet: 'knee-osteoarthritis' },
  'knee-cartilage-repair': { condition: 'knee cartilage repair', citationSet: 'knee-osteoarthritis' },
  'knee-oa-reversal': { condition: 'knee OA reversal', citationSet: 'knee-osteoarthritis' },
  'avoid-knee-replacement': { condition: 'avoiding knee replacement', citationSet: 'knee-osteoarthritis' },
  'avoid-knee-surgery-protocol': { condition: 'avoiding knee surgery', citationSet: 'knee-osteoarthritis' },
  'non-surgical-knee-guide': { condition: 'non-surgical knee guide', citationSet: 'knee-osteoarthritis' },
  'cartilage-regeneration-knee': { condition: 'knee cartilage regeneration', citationSet: 'knee-osteoarthritis' },
  'phytotherapy-knee-pain': { condition: 'phytotherapy for knee pain', citationSet: 'phytotherapy' },
  'knee-osteoarthritis-clinic': { condition: 'knee osteoarthritis clinic', citationSet: 'knee-osteoarthritis' },

  // Spine conditions
  'slipped-disc': { condition: 'slipped disc', citationSet: 'sciatica' },
  'best-slipped-disc-treatment': { condition: 'slipped disc treatment', citationSet: 'sciatica' },
  'chronic-back-pain-treatment': { condition: 'chronic back pain', citationSet: 'degenerative-disc-disease' },
  'chronic-back-pain': { condition: 'chronic back pain', citationSet: 'degenerative-disc-disease' },
  'sciatica': { condition: 'sciatica', citationSet: 'sciatica' },
  'sciatica-treatment': { condition: 'sciatica treatment', citationSet: 'sciatica' },
  'degenerative-disc-disease': { condition: 'degenerative disc disease', citationSet: 'degenerative-disc-disease' },
  'cervical-spondylosis': { condition: 'cervical spondylosis', citationSet: 'cervical-spondylosis' },
  'spine-pain-treatment': { condition: 'spine pain', citationSet: 'sciatica' },
  'muscle-joint-connection-osteoarthritis': { condition: 'muscle-joint connection', citationSet: 'knee-osteoarthritis' },

  // Joint & muscle conditions
  'osteoarthritis-clinic': { condition: 'osteoarthritis', citationSet: 'knee-osteoarthritis' },
  'frozen-shoulder': { condition: 'frozen shoulder', citationSet: 'frozen-shoulder' },
  'frozen-shoulder-therapy': { condition: 'frozen shoulder therapy', citationSet: 'frozen-shoulder' },
  'ankle-heel-spur': { condition: 'ankle heel spur', citationSet: 'phytotherapy' },
  'clinic-for-ankle-heel-spur': { condition: 'ankle heel spur clinic', citationSet: 'phytotherapy' },

  // Specialized conditions
  'fibrosis': { condition: 'fibrosis', citationSet: 'phytotherapy' },
  'fibrosis-massage': { condition: 'fibrosis massage', citationSet: 'phytotherapy' },
  'fibrosis-therapy': { condition: 'fibrosis therapy', citationSet: 'phytotherapy' },
  'pcos': { condition: 'PCOS', citationSet: 'phytotherapy' },
  'pcos-natural-treatment': { condition: 'PCOS natural treatment', citationSet: 'phytotherapy' },
  'urinary-incontinence': { condition: 'urinary incontinence', citationSet: 'phytotherapy' },
  'urinary-incontinence-clinic': { condition: 'urinary incontinence clinic', citationSet: 'phytotherapy' },
  'varicose-vein': { condition: 'varicose veins', citationSet: 'phytotherapy' },
  'varicose-vein-relief': { condition: 'varicose vein relief', citationSet: 'phytotherapy' },
  'chronic-pain-treatment': { condition: 'chronic pain', citationSet: 'degenerative-disc-disease' },
  'chronic-pain-relief': { condition: 'chronic pain relief', citationSet: 'degenerative-disc-disease' },
  'natural-pain-relief': { condition: 'natural pain relief', citationSet: 'phytotherapy' },

  // City pages
  'delhi': { condition: 'Delhi clinic', citationSet: 'knee-osteoarthritis' },
  'kolkata': { condition: 'Kolkata clinic', citationSet: 'knee-osteoarthritis' },
  'panchkula': { condition: 'Panchkula clinic', citationSet: 'knee-osteoarthritis' },

  // Comparison pages
  'qi-spine-vs-optm': { condition: 'OPTM vs Qi Spine', citationSet: 'knee-osteoarthritis' },
  'dpmc-vs-optm': { condition: 'OPTM vs DPMC', citationSet: 'knee-osteoarthritis' },
  'jiva-ayurveda-vs-optm': { condition: 'OPTM vs Jiva Ayurveda', citationSet: 'phytotherapy' },
};

const normalizePageKey = (value) => (value || '').toString().toLowerCase().replace(/[^a-z0-9]/g, '');

const NORMALIZED_PAGE_CONFIG = Object.fromEntries(
  Object.entries(PAGE_TO_CONDITION).map(([key, config]) => [normalizePageKey(key), config])
);

function getPageConfig(pageName) {
  const key = normalizePageKey(pageName);
  if (NORMALIZED_PAGE_CONFIG[key]) {
    return NORMALIZED_PAGE_CONFIG[key];
  }
  const stripped = key.replace(/(treatment|clinic|therapy|relief|guide|reversal|repair|damage|hub)$/, '');
  if (NORMALIZED_PAGE_CONFIG[stripped]) {
    return NORMALIZED_PAGE_CONFIG[stripped];
  }
  return { condition: 'musculoskeletal conditions', citationSet: 'knee-osteoarthritis' };
}

export default function EEATFooterSection({
  currentPageName,
  condition: overrideCondition,
  citationSet: overrideCitationSet,
  lastReviewed = '2025-01-15',
  className = ''
}) {
  const { language } = useLanguage();
  const pageConfig = getPageConfig(currentPageName);
  const condition = overrideCondition || pageConfig.condition;
  const citationSet = overrideCitationSet || pageConfig.citationSet;

  const citations = (CITATION_SETS[citationSet] || CITATION_SETS['knee-osteoarthritis']).slice(0, 3);

  const formattedDate = new Date(lastReviewed).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  const i18n = {
    hi: {
      trust: 'चिकित्सा विश्वास',
      heading: 'विशेषज्ञ समीक्षित · साक्ष्य-आधारित',
      intro: `Dr. Apurba Ganguly (35+ वर्ष अनुभव) द्वारा समीक्षित · ${citations.length} समीक्षित अध्ययनों पर आधारित`,
      reviewed: 'अंतिम समीक्षा:',
      experience: '35+ वर्ष अनुभव',
      evidence: 'नैदानिक साक्ष्य',
      fullLibrary: 'पूर्ण शोध लाइब्रेरी देखें',
      disclaimer: 'अस्वीकरण: यह जानकारी केवल शैक्षणिक उद्देश्यों के लिए है। व्यक्तिगत परिणाम भिन्न हो सकते हैं। व्यक्तिगत मूल्यांकन के लिए OPTM Healthcare से परामर्श लें।'
    },
    bn: {
      trust: 'চিকিৎসা বিশ্বাসযোগ্যতা',
      heading: 'বিশেষজ্ঞ পর্যালোচিত · সাক্ষ্য-ভিত্তিক',
      intro: `ড. অপুরবা গাঙ্গুলি (৩৫+ বছর অভিজ্ঞতা) দ্বারা পর্যালোচিত · ${citations.length} পিয়ার-রিভিউড গবেষণার উপর ভিত্তি করে`,
      reviewed: 'সর্বশেষ পর্যালোচনা:',
      experience: '৩৫+ বছর অভিজ্ঞতা',
      evidence: 'ক্লিনিক্যাল সাক্ষ্য',
      fullLibrary: 'সম্পূর্ণ গবেষণা লাইব্রেরি',
      disclaimer: 'অস্বীকৃতি: এই তথ্য শুধুমাত্র শিক্ষামূলক। ব্যক্তিগত ফলাফল ভিন্ন হতে পারে। ব্যক্তিগত মূল্যায়নের জন্য OPTM হেলথকেয়ার থেকে পরামর্শ নিন।'
    },
    pa: {
      trust: 'ਮੈਡੀਕਲ ਭਰੋਸਯੋਗਤਾ',
      heading: 'ਮਾਹਰ ਸਮੀਖਿਆਤ · ਸਬੂਤ-ਅਧਾਰਤ',
      intro: `ਡਾ. ਅਪੂਰਬਾ ਗੰਗੁਲੀ (35+ ਸਾਲ ਤਜਰਬਾ) ਦੁਆਰਾ ਸਮੀਖਿਆਤ · ${citations.length} ਪੀਅਰ-ਰੀਵਿਊਡ ਅਧਿਐਨਾਂ ਤੇ ਆਧਾਰਿਤ`,
      reviewed: 'ਅੰਤਿਮ ਸਮੀਖਿਆ:',
      experience: '35+ ਸਾਲ ਤਜਰਬਾ',
      evidence: 'ਕਲੀਨੀਕਲ ਸਬੂਤ',
      fullLibrary: 'ਪੂਰੀ ਖੋਜ ਲਾਇਬ੍ਰੇਰੀ ਵੇਖੋ',
      disclaimer: 'ਅਸਵੀਕਾਰਤਾ: ਇਹ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਸਿੱਖਿਆ ਲਈ ਹੈ। ਵਿਅਕਤੀਗਤ ਨਤੀਜੇ ਵੱਖ-ਵੱਖ ਹੋ ਸਕਦੇ ਹਨ। ਵਿਅਕਤੀਗਤ ਮੁਲਾਂਕਣ ਲਈ OPTM ਹੇਲਥਕੇਅਰ ਨਾਲ ਸਲਾਹ ਕਰੋ।'
    },
    en: {
      trust: 'Expert-Reviewed',
      heading: 'Evidence-Based, Clinically Reviewed',
      intro: `Reviewed by Dr. Apurba Ganguly (35+ yrs) · ${citations.length} peer-reviewed studies cited below`,
      reviewed: 'Last reviewed:',
      experience: '35+ yrs experience',
      evidence: 'Clinical Evidence',
      fullLibrary: 'Full research library',
      disclaimer: 'Educational only, not medical advice. Individual results vary — consult OPTM Healthcare for a personal assessment.'
    }
  };

  const L = i18n[language] || i18n.en;

  return (
    <section
      className={`bg-white border-t border-gray-200 ${className}`}
      aria-labelledby="clinical-evidence-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="grid gap-5 md:grid-cols-12 md:gap-8 md:items-center">
          {/* Left: badge + heading + byline */}
          <div className="md:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {L.trust}
            </span>
            <h2
              id="clinical-evidence-heading"
              className="text-lg md:text-xl font-bold text-gray-900 leading-snug mt-2"
            >
              {L.heading}
            </h2>
            <p className="text-xs md:text-[13px] text-gray-600 leading-snug mt-1">
              {L.intro}
            </p>

            <div className="flex items-center gap-2.5 mt-3">
              <div className="w-9 h-9 bg-gradient-to-br from-green-600 to-emerald-700 rounded-lg flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-gray-900 leading-tight">Dr. Apurba Ganguly</p>
                <p className="text-[11px] text-gray-500 leading-snug flex flex-wrap items-center gap-x-2.5 mt-0.5">
                  <span className="inline-flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    Rose of Paracelsus
                  </span>
                  <span>{L.experience}</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {L.reviewed} {formattedDate}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Right: compact key references */}
          <div className="md:col-span-7">
            <div className="flex items-center justify-between gap-3 mb-1.5 px-0.5">
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
                {L.evidence}
              </h3>
              <Link
                to="/research"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-green-700 hover:text-green-900 transition-colors whitespace-nowrap"
              >
                {L.fullLibrary}
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <ol className="divide-y divide-gray-100 rounded-xl border border-gray-100 bg-gray-50/70">
              {citations.map((citation, i) => (
                <li key={i} className="flex items-start gap-2 px-3 py-1.5 md:py-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-md bg-green-100 text-green-800 text-[10px] font-bold flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span className="min-w-0 text-[11px] leading-snug">
                    <a
                      href={citation.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-800 hover:text-green-800 font-medium hover:underline underline-offset-2"
                    >
                      {citation.text}
                    </a>
                    <span className="block text-[10px] text-gray-500 italic mt-0.5">
                      {citation.journal} · {citation.year}
                      {citation.keyFinding ? ` — ${citation.keyFinding}` : ''}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Single-line disclaimer */}
        <p className="text-[10px] leading-snug text-gray-400 text-center mt-4 pt-3 border-t border-gray-100">
          {L.disclaimer}
        </p>

        {/* Citations structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Dataset',
              'name': `Clinical Evidence for ${condition}`,
              'description': `Peer-reviewed clinical references supporting OPTM Healthcare's non-surgical treatment protocols for ${condition}.`,
              'creator': { '@type': 'Organization', 'name': 'OPTM Healthcare' },
              'license': {
                '@type': 'CreativeWork',
                'name': 'OPTM Healthcare Clinical Evidence Dataset license',
                'url': 'https://optmhealthcare.com/#statistics-license'
              },
              'citation': citations.map((c) => ({
                '@type': 'ScholarlyArticle',
                'name': (c.text.match(/"([^"]+)"/) || [null, c.text])[1],
                'author': c.authors ? [{ '@type': 'Person', 'name': c.authors }] : undefined,
                'isPartOf': c.journal ? { '@type': 'Periodical', 'name': c.journal } : undefined,
                'datePublished': c.year ? `${c.year}-01-01` : undefined,
                'identifier': c.doi ? `doi:${c.doi}` : undefined,
                'url': c.url,
                'about': { '@type': 'Thing', 'name': c.condition || condition }
              }))
            })
          }}
        />
      </div>
    </section>
  );
}
