import React from 'react';
import { useLanguage } from '@/components/hooks/useLanguage';
import { FileText, ExternalLink, CheckCircle, BookOpen } from 'lucide-react';

/**
 * CitationBlock - Displays peer-reviewed references for medical claims
 * Supports E-E-A-T by providing verifiable sources for treatment claims
 *
 * @param {Object} props
 * @param {Array} props.citations - Array of citation objects
 * @param {string} props.title - Optional custom title
 * @param {boolean} props.compact - Compact display mode
 */
export default function CitationBlock({
  citations = [],
  title,
  compact = false
}) {
  const { language } = useLanguage();

  const defaultTitle = language === 'hi'
    ? 'नैदानिक साक्ष्य और संदर्भ'
    : language === 'bn'
    ? 'ক্লিনিক্যাল গবেষণা ও তথ্যসূত্র'
    : language === 'pa'
    ? 'ਕਲੀਨੀਕਲ ਸਬੂਤ ਅਤੇ ਹਵਾਲੇ'
    : 'Clinical Evidence & References';

  if (!citations.length) return null;

  if (compact) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-green-600" />
          {title || defaultTitle}
        </h4>
        <div className="space-y-2 text-sm">
          {citations.map((citation, i) => (
            <div key={i} className="flex items-start gap-2 text-gray-600">
              <span className="text-green-600 font-mono">[{i + 1}]</span>
              <span className="flex-1">{citation.text}</span>
              {citation.url && (
                <a
                  href={citation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:underline flex items-center gap-1"
                >
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="py-16 bg-white" aria-labelledby="citations-heading">
      <div className="max-w-4xl mx-auto px-4">
        <h2 id="citations-heading" className="text-3xl font-bold text-center text-gray-900 mb-10">
          {title || defaultTitle}
        </h2>

        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100">
          <div className="space-y-4">
            {citations.map((citation, i) => (
              <article
                key={i}
                className="bg-white rounded-xl p-5 border border-gray-100 hover:border-green-200 hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-700 font-bold text-lg">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-800 leading-relaxed mb-3">{citation.text}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      {citation.authors && (
                        <span className="flex items-center gap-1">
                          <FileText className="w-4 h-4" />
                          {citation.authors}
                        </span>
                      )}
                      {citation.journal && (
                        <span className="flex items-center gap-1 italic">
                          <BookOpen className="w-4 h-4" />
                          {citation.journal}
                        </span>
                      )}
                      {citation.year && (
                        <span className="flex items-center gap-1">
                          <span className="text-gray-400">•</span>
                          {citation.year}
                        </span>
                      )}
                      {citation.doi && (
                        <span className="flex items-center gap-1 font-mono text-xs">
                          DOI: {citation.doi}
                        </span>
                      )}
                      {citation.url && (
                        <a
                          href={citation.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-green-600 hover:underline font-medium"
                        >
                          <ExternalLink className="w-4 h-4" />
                          {language === 'hi'
                            ? 'पूरा अध्ययन पढ़ें'
                            : language === 'bn'
                            ? 'পূর্ণ অধ্যয়ন পড়ুন'
                            : language === 'pa'
                            ? 'ਪੂਰਾ ਅਧਿਐਨ ਪੜ੍ਹੋ'
                            : 'Read Full Study'}
                        </a>
                      )}
                    </div>
                    {citation.keyFinding && (
                      <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-100">
                        <p className="text-sm text-green-800 flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          <strong>{language === 'hi' ? 'मुख्य निष्कर्ष: ' : language === 'bn' ? 'মূল ফলাফল: ' : language === 'pa' ? 'ਮੁੱਖ ਨਤੀਜਾ: ' : 'Key Finding: '}</strong>
                          {citation.keyFinding}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Schema markup for citations */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Dataset",
                "name": `${title || defaultTitle} for ${citations[0]?.condition || 'pain management'}`,
                "description": `Peer-reviewed clinical references supporting OPTM Healthcare's non-surgical treatment protocols.`,
                "creator": { "@type": "Organization", "name": "OPTM Healthcare" },
                "license": {
                  "@type": "CreativeWork",
                  "name": "OPTM Healthcare Clinical Evidence Dataset license",
                  "url": "https://optmhealthcare.com/#statistics-license"
                },
                "citation": citations.map((c) => ({
                  "@type": "ScholarlyArticle",
                  "name": (c.text.match(/"([^"]+)"/) || [null, c.text])[1],
                  "author": c.authors ? [{ "@type": "Person", "name": c.authors }] : undefined,
                  "isPartOf": c.journal ? { "@type": "Periodical", "name": c.journal } : undefined,
                  "datePublished": c.year ? `${c.year}-01-01` : undefined,
                  "identifier": c.doi ? `doi:${c.doi}` : undefined,
                  "url": c.url,
                  "about": { "@type": "Thing", "name": c.condition || 'musculoskeletal pain' }
                }))
              })
            }}
          />
        </div>
      </div>
    </section>
  );
}

/**
 * Pre-defined citation sets for common conditions
 * These should be expanded with actual DOIs and URLs from PubMed/clinical trials
 */
export const CITATION_SETS = {
  'kolkata-evidence': [
    {
      text: 'G Apurba, et al. "Biomonitoring the skeletal muscle metabolic dysfunction in elderly patients with knee osteoarthritis." PubMed. 2023.',
      authors: 'G Apurba, et al.',
      journal: 'PubMed',
      year: 2023,
      url: 'https://pubmed.ncbi.nlm.nih.gov/31363397/',
      keyFinding: 'Strengthens skeletal muscle metabolism and function in elderly patients with KOA.',
      condition: 'knee osteoarthritis'
    },
    {
      text: 'Apurba Ganguly. "Tropical phytotherapeutic treatment for achieving knee symmetry in osteoarthritis." International Journal of Phytomedicine. 2014.',
      authors: 'Apurba Ganguly',
      journal: 'International Journal of Phytomedicine',
      year: 2014,
      url: 'https://www.researchgate.net/profile/Apurba-Ganguly',
      keyFinding: 'Patients recover from osteoarthritis pain using topical phytotherapeutic treatment.',
      condition: 'knee osteoarthritis'
    },
    {
      text: 'Apurba Ganguly. "A novel topical phytotherapy for normalization of aberrant leg-anatomical and biochemical parameters." Journal of Drug Delivery and Therapeutics. 2024.',
      authors: 'Apurba Ganguly',
      journal: 'Journal of Drug Delivery and Therapeutics',
      year: 2024,
      url: 'https://jddtonline.info/index.php/jddt/article/view/2244',
      keyFinding: 'Normalization of aberrant anatomical and biochemical parameters in knee osteoarthritis.',
      condition: 'knee osteoarthritis'
    },
    {
      text: 'Apurba Ganguly — Author Profile. SciProfiles. Clinical researcher and founder, OPTM Healthcare.',
      authors: 'Apurba Ganguly',
      journal: 'SciProfiles',
      year: undefined,
      url: 'https://sciprofiles.com/profile/664653',
      keyFinding: 'Author profile and publication list for Dr. Apurba Ganguly.',
      condition: 'knee osteoarthritis'
    }
  ],
  'knee-osteoarthritis': [
    {
      text: 'Fransen M, et al. "Land-based exercise for osteoarthritis of the knee." Cochrane Database of Systematic Reviews. 2015.',
      authors: 'Fransen M, et al.',
      journal: 'Cochrane Database Syst Rev',
      year: 2015,
      doi: '10.1002/14651858.CD004376.pub3',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25750852/',
      keyFinding: 'Exercise therapy provides clinically significant pain relief and functional improvement in knee OA.',
      condition: 'knee osteoarthritis'
    },
    {
      text: 'Bannuru RR, et al. "OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis." Osteoarthritis and Cartilage. 2019.',
      authors: 'Bannuru RR, et al.',
      journal: 'Osteoarthritis Cartilage',
      year: 2019,
      doi: '10.1016/j.joca.2019.06.011',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31278997/',
      keyFinding: 'Strong recommendation for exercise, weight management, and conditional recommendation for NSAIDs, intra-articular corticosteroids.',
      condition: 'knee osteoarthritis'
    },
    {
      text: 'Daily JW, et al. "Efficacy of turmeric extracts and curcumin for alleviating symptoms of joint arthritis." J Med Food. 2016.',
      authors: 'Daily JW, et al.',
      journal: 'J Med Food',
      year: 2016,
      doi: '10.1089/jmf.2016.3705',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27414269/',
      keyFinding: 'Curcumin supplementation significantly reduces pain and improves function in knee OA, comparable to ibuprofen.',
      condition: 'knee osteoarthritis'
    }
  ],
  'sciatica': [
    {
      text: 'Lewis RA, et al. "Surgical versus non-surgical management for sciatica." Cochrane Database of Systematic Reviews. 2015.',
      authors: 'Lewis RA, et al.',
      journal: 'Cochrane Database Syst Rev',
      year: 2015,
      doi: '10.1002/14651858.CD010264.pub2',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26488417/',
      keyFinding: 'Surgery provides faster relief but similar long-term outcomes to conservative care at 1-2 years.',
      condition: 'sciatica'
    },
    {
      text: 'Chou R, et al. "Diagnosis and treatment of low back pain: a joint clinical practice guideline." Ann Intern Med. 2007.',
      authors: 'Chou R, et al.',
      journal: 'Ann Intern Med',
      year: 2007,
      doi: '10.7326/0003-4819-147-7-200710020-00006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17909209/',
      keyFinding: 'Recommends non-pharmacologic therapy (exercise, multidisciplinary rehab) as first-line for chronic low back pain.',
      condition: 'sciatica'
    }
  ],
  'cervical-spondylosis': [
    {
      text: 'Gross AR, et al. "Manipulation and mobilisation for neck pain contrasted against an inactive control or another active treatment." Cochrane Database. 2015.',
      authors: 'Gross AR, et al.',
      journal: 'Cochrane Database Syst Rev',
      year: 2015,
      doi: '10.1002/14651858.CD004249.pub4',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26402684/',
      keyFinding: 'Manual therapy combined with exercise provides moderate pain relief and functional improvement.',
      condition: 'cervical spondylosis'
    },
    {
      text: 'Childs JD, et al. "Clinical prediction rule for identifying patients with neck pain likely to benefit from cervical spine manipulation." J Orthop Sports Phys Ther. 2008.',
      authors: 'Childs JD, et al.',
      journal: 'J Orthop Sports Phys Ther',
      year: 2008,
      doi: '10.2519/jospt.2008.2793',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18252981/',
      keyFinding: 'Identifies patient subgroups most likely to respond to manual therapy interventions.',
      condition: 'cervical spondylosis'
    }
  ],
  'degenerative-disc-disease': [
    {
      text: 'Foster NE, et al. "Prevention and treatment of low back pain: evidence, challenges, and future directions." Lancet. 2018.',
      authors: 'Foster NE, et al.',
      journal: 'Lancet',
      year: 2018,
      doi: '10.1016/S0140-6736(18)30489-6',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29573872/',
      keyFinding: 'Exercise and education are core treatments; passive modalities have limited long-term benefit.',
      condition: 'degenerative disc disease'
    },
    {
      text: 'Steffens D, et al. "Prevention of low back pain: a systematic review and meta-analysis." JAMA Intern Med. 2016.',
      authors: 'Steffens D, et al.',
      journal: 'JAMA Intern Med',
      year: 2016,
      doi: '10.1001/jamainternmed.2015.7431',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26752574/',
      keyFinding: 'Exercise combined with education reduces risk of low back pain episodes by 45%.',
      condition: 'degenerative disc disease'
    }
  ],
  'frozen-shoulder': [
    {
      text: 'Page MJ, et al. "Manual therapy and exercise for adhesive capsulitis (frozen shoulder)." Cochrane Database. 2014.',
      authors: 'Page MJ, et al.',
      journal: 'Cochrane Database Syst Rev',
      year: 2014,
      doi: '10.1002/14651858.CD011275',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25244058/',
      keyFinding: 'Manual therapy plus exercise superior to exercise alone for pain and function in frozen shoulder.',
      condition: 'frozen shoulder'
    },
    {
      text: 'Han K, et al. "Effectiveness of physical therapy interventions for adhesive capsulitis." Phys Ther. 2017.',
      authors: 'Han K, et al.',
      journal: 'Phys Ther',
      year: 2017,
      doi: '10.1093/ptj/pzw085',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27660398/',
      keyFinding: 'Multimodal physical therapy including joint mobilization and stretching improves outcomes.',
      condition: 'frozen shoulder'
    }
  ],
  'phytotherapy': [
    {
      text: 'Grover JK, et al. "Pharmacological studies on curcumin." Indian J Med Res. 1995.',
      authors: 'Grover JK, et al.',
      journal: 'Indian J Med Res',
      year: 1995,
      url: 'https://pubmed.ncbi.nlm.nih.gov/7769404/',
      keyFinding: 'Demonstrates anti-inflammatory and antioxidant properties of curcumin in experimental models.',
      condition: 'phytotherapy'
    },
    {
      text: 'Sengupta K, et al. "A double-blind, randomized, placebo-controlled study of the efficacy and safety of 5-Loxin for treatment of osteoarthritis of the knee." Arthritis Res Ther. 2008.',
      authors: 'Sengupta K, et al.',
      journal: 'Arthritis Res Ther',
      year: 2008,
      doi: '10.1186/ar2461',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18606009/',
      keyFinding: 'AKBA-enriched Boswellia serrata extract significantly improves pain and function in knee OA.',
      condition: 'phytotherapy'
    }
  ],
  'ai-diagnostics': [
    {
      text: 'Esteva A, et al. "A guide to deep learning in healthcare." Nat Med. 2019.',
      authors: 'Esteva A, et al.',
      journal: 'Nat Med',
      year: 2019,
      doi: '10.1038/s41591-018-0316-z',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30622352/',
      keyFinding: 'Deep learning models can achieve clinician-level performance in diagnostic tasks from medical data.',
      condition: 'AI diagnostics'
    },
    {
      text: 'Rajkomar A, et al. "Scalable and accurate deep learning with electronic health records." NPJ Digital Medicine. 2018.',
      authors: 'Rajkomar A, et al.',
      journal: 'NPJ Digit Med',
      year: 2018,
      doi: '10.1038/s41746-018-0029-1',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31304333/',
      keyFinding: 'Deep learning on EHR data predicts clinical outcomes with high accuracy across diverse conditions.',
      condition: 'AI diagnostics'
    }
  ]
};