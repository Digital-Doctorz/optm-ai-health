/**
 * COMPETITORS — Centralized competitor reference for OPTM Healthcare.
 *
 * Single source of truth for competitor data used in comparison pages,
 * alternative pages, schema, internal links, and content strategy.
 *
 * Usage:
 *   import { COMPETITORS, getCompetitorBySlug } from '../seo/competitors';
 *
 * Rules:
 *   - Always cite sources; never invent claims about competitors.
 *   - Reference this file when writing comparison/alternative pages.
 *   - Keep data factual and verifiable from competitor websites.
 */

export const COMPETITORS = [
  {
    slug: 'qi-spine-clinic',
    name: 'QI Spine Clinic',
    shortName: 'QI Spine',
    tagline: "India's Leading Orthopedic Non-Surgical Spine Clinic",
    website: 'https://www.qispine.com',
    founded: 2011,
    founders: 'Nithiij Arenja, Anuj Arenja',
    headquartered: 'Mumbai, India',
    clinics: 22,
    cities: ['Mumbai', 'Pune', 'Bangalore', 'Delhi NCR', 'Hyderabad'],
    patientsTreated: 100000,
    surgeriesAvoided: 13000,
    successRate: '92-95%',
    doctors: 300,
    consultationFee: 'affordable consultation',
    focus: 'Spine, back pain, neck pain — non-surgical rehabilitation',
    approach: 'Digital Spine Analysis (DSA), 4-step spine care approach, Doctor QI AI diagnosis',
    differentiators: [
      'India\'s 1st chain of spine rehab clinics',
      'Digital Spine Analysis (DSA) technology',
      '1-year orthopaedic fellowship for all specialists',
      'QI Assurance — stay with you until recovery',
    ],
    treatments: [
      'Digital Spine Analysis',
      'Frequency Specific Micro-currents',
      'Spine rehabilitation',
      'Physiotherapy',
      'Orthopaedic consultation',
    ],
    strengths: [
      'Pan-India presence with 22+ clinics',
      'Strong brand recognition in metro cities',
      'First-mover in non-surgical spine care',
      'Proprietary DSA diagnostic technology',
    ],
    weaknesses: [
      'Spine-only focus — does not treat knee, shoulder, or other joints comprehensively',
      'No biomarker-based diagnostics (relies on mechanical assessment)',
      'No phyto-molecular therapy',
      'Limited to back and neck conditions',
    ],
    advantages: [
      'Large clinic network across India',
      'Strong digital presence and brand trust',
      'Free first consultation',
    ],
    disadvantages: [
      'No AI biomarker diagnostics for root-cause analysis',
      'No plant-based molecular therapy',
      'Limited scope (spine only — not full musculoskeletal)',
      'Generic physiotherapy approach in many locations',
    ],
    pageSlug: 'qi-spine-vs-optm',
  },
  {
    slug: 'delhi-pain-management-centre',
    name: 'Delhi Pain Management Centre',
    shortName: 'DPMC',
    tagline: "India's Most Advanced Non-Surgical Pain Treatment Services",
    website: 'https://painhospital.in',
    founded: 2005,
    founders: null,
    headquartered: 'Delhi, India',
    clinics: 5,
    cities: ['South Delhi', 'West Delhi', 'Gurgaon', 'Ghaziabad', 'Noida'],
    patientsTreated: 250000,
    surgeriesAvoided: null,
    successRate: null,
    doctors: null,
    consultationFee: null,
    focus: 'Comprehensive pain management — all chronic pain conditions',
    approach: 'Multidisciplinary pain management: medications, interventional procedures, PRP, ozone, radiofrequency, physical therapy',
    differentiators: [
      'India\'s first dedicated pain hospital',
      'Wide range of advanced interventional procedures',
      '18+ years of experience',
      'Covers 30+ pain conditions',
    ],
    treatments: [
      'Intrathecal pump implant',
      'Spinal cord stimulator implant',
      'PRP therapy',
      'Vertebroplasty',
      'Radiofrequency ablation',
      'Ozone injections',
      'Viscosupplementation',
      'Physical therapy',
      'Knee replacement (surgical)',
    ],
    strengths: [
      'Longest operating history (since 2005) among pain clinics',
      'Broad range of treatments — both surgical and non-surgical',
      '250,000+ patients treated',
      '5 locations across Delhi NCR',
      'Treats cancer pain, cerebral palsy, fibromyalgia — rare specialities',
    ],
    weaknesses: [
      'Offers surgical options including knee replacement — not exclusively non-surgical',
      'Relies on medications and interventional procedures (injections, nerve blocks)',
      'No biomarker diagnostics',
      'No phyto-molecular therapy',
      'Clinic locations only in Delhi NCR — not pan-India',
    ],
    advantages: [
      'Longest track record in Delhi',
      'Treats widest range of pain conditions',
      'Offers advanced interventional options',
    ],
    disadvantages: [
      'Many treatments are interventional/medication-based, not drug-free',
      'No AI or biomarker-guided approach',
      'Also recommends surgery — not committed to non-surgical first',
      'Delhi NCR only',
    ],
    pageSlug: 'dpmc-vs-optm',
  },
  {
    slug: 'jiva-ayurveda',
    name: 'Jiva Ayurveda',
    shortName: 'Jiva',
    tagline: 'Best Ayurvedic Treatments In India',
    website: 'https://www.jiva.com',
    founded: 1992,
    founders: 'Dr. Partap Chauhan',
    headquartered: 'Faridabad, Haryana, India',
    clinics: 120,
    cities: null,
    patientsTreated: null,
    surgeriesAvoided: null,
    successRate: null,
    doctors: null,
    consultationFee: 'low-cost consultation',
    focus: 'Ayurvedic treatment for all diseases — chronic and acute',
    approach: 'Ayurvedic diagnosis (pulse diagnosis), Panchakarma detox, herbal medicines, dietary and lifestyle counselling',
    differentiators: [
      'Largest Ayurvedic clinic network in India',
      'Dr. Partap Chauhan — well-known Ayurvedic physician',
      'Panchakarma centres integrated with clinics',
      'Product line (wellness products, herbal supplements)',
    ],
    treatments: [
      'Panchakarma detox therapy',
      'Ayurvedic herbal medicines',
      'Dietary counselling',
      'Lifestyle recommendations',
      'Pulse diagnosis (Nadi Pariksha)',
      'Wellness products',
    ],
    strengths: [
      'Massive clinic network: 120+ clinics across India',
      'Strong brand recognition in Ayurveda segment',
      'Low consultation fee',
      'Integrated Panchakarma centres',
      'Product line for recurring revenue',
    ],
    weaknesses: [
      'Ayurvedic approach — not evidence-based in modern clinical trials for many conditions',
      'No AI or biomarker-based diagnostics',
      'No targeted phyto-molecular compounds (uses whole herb preparations)',
      'No objective success metrics or published clinical outcomes data',
      'General wellness focus rather than specialised pain management',
      'No bioavailable compounds (e.g. 29x curcumin, standardised AKBA)',
    ],
    advantages: [
      'Largest clinic network in India',
      'Very affordable consultation',
      'Strong Ayurvedic brand heritage',
    ],
    disadvantages: [
      'Not specialised in pain management',
      'Uses whole herbs rather than targeted therapeutic compounds',
      'No quantitative diagnostics',
      'Clinical evidence base is weaker',
    ],
    pageSlug: 'jiva-ayurveda-vs-optm',
  },
  {
    slug: 'ayushakti-ayurved',
    name: 'Ayushakti Ayurved',
    shortName: 'Ayushakti',
    tagline: 'Providing Effective Health Solutions Since 1987',
    website: 'https://www.ayushakti.com',
    founded: 1987,
    founders: null,
    headquartered: 'Mumbai, India',
    clinics: 19,
    cities: ['Mumbai'],
    patientsTreated: 1500000,
    surgeriesAvoided: null,
    successRate: null,
    doctors: 50,
    consultationFee: null,
    focus: 'Ayurvedic treatment for chronic conditions — arthritis, asthma, diabetes, skin problems, infertility',
    approach: 'Deep pulse reading (Ayurvedic diagnosis), Panchakarma detox, herbal remedies, dietary plans, Marma therapy',
    differentiators: [
      '38+ years of Ayurvedic practice',
      '108 clinic consultation points in USA, Europe, Australia, NZ',
      'Published research papers on herbal products for Arthritis and Asthma',
      'Exports herbal remedies to 10+ countries',
    ],
    treatments: [
      'Panchakarma detoxification',
      'Herbal medicines (exported globally)',
      'Pulse diagnosis',
      'Diet plans',
      'Marma therapy',
      'Yoga therapy',
    ],
    strengths: [
      'Longest operating history (since 1987)',
      'Global presence — exports to USA, Europe, Australia, NZ',
      '1.5M+ patients helped globally',
      'Published research in peer-reviewed journals',
      'Trains international doctors in Ayurveda',
      'Strong revenue growth (FY2025)',
    ],
    weaknesses: [
      'Mumbai-only clinics in India — limited physical presence',
      'Pure Ayurvedic approach without modern diagnostics',
      'No AI or biomarker-based technology',
      'No targeted phyto-molecular compounds',
      'Ayurvedic model may not appeal to patients seeking evidence-based modern medicine',
    ],
    advantages: [
      'Global reach through exports and consultation points',
      'Published research on treatment efficacy',
      'Decades of experience',
    ],
    disadvantages: [
      'No physical clinics in Delhi, Kolkata, or Panchkula (OPTM cities)',
      'No AI diagnostics or biomarker technology',
      'No standardised phyto-molecular therapy',
      'Ayurvedic-only approach may lack credibility with some patient segments',
    ],
    pageSlug: null,
  },
];

/**
 * Get a competitor object by its slug.
 */
export function getCompetitorBySlug(slug) {
  return COMPETITORS.find((c) => c.slug === slug) || null;
}

/**
 * Get the list of competitor slugs that have comparison pages.
 */
export function getCompetitorPageSlugs() {
  return COMPETITORS.filter((c) => c.pageSlug).map((c) => c.pageSlug);
}

/**
 * Get the list of competitors for a given comparison page slug.
 */
export function getCompetitorForPageSlug(pageSlug) {
  return COMPETITORS.find((c) => c.pageSlug === pageSlug) || null;
}

/**
 * Get comparison dimensions for OPTM vs competitors.
 */
export const COMPARISON_DIMENSIONS = [
  { key: 'diagnostics', label: 'Diagnostic Technology', optm: 'AI biomarker testing (60+ blood biomarkers, 97% accuracy)', competitorNote: 'Varies by competitor' },
  { key: 'rootCause', label: 'Root-Cause Treatment', optm: 'Identifies and treats biological root causes (inflammation, muscle age, metabolic dysfunction)', competitorNote: 'Varies by competitor' },
  { key: 'approach', label: 'Treatment Approach', optm: 'Phyto-molecular therapy + Movement RX + metabolic correction', competitorNote: 'Varies by competitor' },
  { key: 'medications', label: 'Medication Dependency', optm: 'Drug-free — no NSAIDs, steroids, or opioids', competitorNote: 'Varies by competitor' },
  { key: 'surgery', label: 'Surgery Focus', optm: '100% non-surgical — never recommends surgery', competitorNote: 'Varies by competitor' },
  { key: 'scope', label: 'Condition Scope', optm: 'Full musculoskeletal: spine, knee, shoulder, joints, sports injuries, chronic pain', competitorNote: 'Varies by competitor' },
  { key: 'evidence', label: 'Clinical Evidence', optm: 'Published research, AI-validated outcomes, 94-97% success across conditions', competitorNote: 'Varies by competitor' },
  { key: 'bioavailability', label: 'Compound Bioavailability', optm: 'Standardised pharmaceutical-grade compounds (e.g. 29x bioavailable curcumin)', competitorNote: 'Varies by competitor' },
  { key: 'cities', label: 'Clinic Locations', optm: 'Delhi, Kolkata, Panchkula', competitorNote: 'Varies by competitor' },
];
