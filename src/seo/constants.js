/**
 * SEO Constants — single source of truth for site-wide SEO config.
 * No React, no DOM. Pure data. Importable from Node, Vite, Puppeteer.
 */

export const SITE_BASE_URL = 'https://www.optmhealthcare.com';
export const SITE_NAME = 'OPTM Healthcare';
export const SITE_TWITTER = '@OPTMHealthcare';
export const SITE_LOCALE = 'en_IN';
export const SITE_LANGUAGE = 'en-IN';
export const SITE_EMAIL = 'info@optmhealthcare.com';
export const SITE_PHONE = '+91-9555-9555-95';
export const SITE_FOUNDING_YEAR = 2011;

export const LOGO_URL =
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png';

export const DEFAULT_OG_IMAGE = LOGO_URL;
export const DEFAULT_OG_IMAGE_ALT =
  'OPTM Healthcare — Non-Surgical Pain Management Clinics in India';

export const SOCIAL_PROFILES = [
  'https://www.facebook.com/OPTMHealthCare/',
  'https://www.linkedin.com/company/optm-health-care/',
  'https://www.instagram.com/optmhealthcare/',
  'https://www.youtube.com/@OPTMHealthcare',
];

export const CLINICS = {
  delhi: {
    key: 'delhi',
    name: 'OPTM Healthcare – Delhi Pain Management Clinic',
    shortName: 'Delhi – South Extension',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    postalCode: '110049',
    streetAddress: 'F-38, Block-F, South Extension-1',
    country: 'IN',
    phone: '+91-11-4059-5555',
    phoneRaw: '+911140595555',
    whatsapp: '919555955595',
    email: 'delhi@optmhealthcare.com',
    geo: { latitude: '28.5682', longitude: '77.2273' },
    hours: { opens: '09:00', closes: '18:00' },
    mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+South+Extension+Delhi',
    rating: { ratingValue: '4.9', reviewCount: '1247' },
    areaServed: ['New Delhi', 'Gurgaon', 'Noida', 'Faridabad'],
    languages: ['Hindi', 'English', 'Bengali'],
    pageSlug: 'pain-management-delhi',
    hasMohali: false,
  },
  kolkata: {
    key: 'kolkata',
    name: 'OPTM Healthcare – Kolkata Pain Management Clinic',
    shortName: 'Kolkata – Gariahat',
    addressLocality: 'Kolkata',
    addressRegion: 'West Bengal',
    postalCode: '700029',
    streetAddress: '145, Rash Behari Avenue, Gariahat',
    country: 'IN',
    phone: '+91-33-4008-5555',
    phoneRaw: '+913340085555',
    whatsapp: '919555955595',
    email: 'kolkata@optmhealthcare.com',
    geo: { latitude: '22.5204', longitude: '88.3648' },
    hours: { opens: '10:00', closes: '20:00' },
    mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+Gariahat+Kolkata',
    rating: { ratingValue: '4.8', reviewCount: '892' },
    areaServed: ['Kolkata', 'Howrah', 'Salt Lake', 'Rajarhat'],
    languages: ['Bengali', 'Hindi', 'English'],
    pageSlug: 'pain-management-kolkata',
    hasMohali: false,
  },
  panchkula: {
    key: 'panchkula',
    name: 'OPTM Healthcare – Panchkula Pain Management Clinic',
    shortName: 'Panchkula – Sector 11',
    addressLocality: 'Panchkula',
    addressRegion: 'Haryana',
    postalCode: '134109',
    streetAddress: '1003, Sector 11, Near Panchkula Golf Club',
    country: 'IN',
    phone: '+91-99886-23407',
    phoneRaw: '+919988623407',
    whatsapp: '919555955595',
    email: 'panchkula@optmhealthcare.com',
    geo: { latitude: '30.6942', longitude: '76.8534' },
    hours: { opens: '09:30', closes: '18:30' },
    mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+Panchkula+Sector+11',
    rating: { ratingValue: '4.9', reviewCount: '654' },
    areaServed: ['Panchkula', 'Chandigarh', 'Mohali', 'Zirakpur', 'Ambala'],
    languages: ['Punjabi', 'Hindi', 'English'],
    pageSlug: 'pain-management-panchkula',
    hasMohali: true,
  },
  mohali: {
    key: 'mohali',
    name: 'OPTM Healthcare – Mohali Pain Management Clinic',
    shortName: 'Mohali – Aerocity',
    addressLocality: 'Mohali',
    addressRegion: 'Punjab',
    postalCode: '160055',
    streetAddress: 'Aerocity, SAS Nagar',
    country: 'IN',
    phone: '+91-9555-9555-95',
    phoneRaw: '+919555955595',
    whatsapp: '919555955595',
    email: 'mohali@optmhealthcare.com',
    geo: { latitude: '30.7046', longitude: '76.7179' },
    hours: { opens: '09:30', closes: '18:30' },
    mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+Mohali+Aerocity',
    rating: { ratingValue: '4.9', reviewCount: '256' },
    areaServed: ['Mohali', 'Chandigarh', 'Panchkula', 'Kharar', 'Zirakpur'],
    languages: ['Punjabi', 'Hindi', 'English'],
    pageSlug: 'pain-management-mohali',
    hasMohali: true,
  },
};

export const PHYSICIAN = {
  '@type': 'Physician',
  name: 'Dr. Apurba Ganguly',
  jobTitle: 'Chief Scientist & Founder',
  hasCredential: 'PhD Biochemistry',
  url: `${SITE_BASE_URL}/about-us`,
  knowsAbout: [
    'Non-surgical orthopaedics',
    'Musculoskeletal medicine',
    'Pain management',
    'BioMusculo Index',
    'Advanced Phytotherapy',
    'AI-powered medical diagnosis',
  ],
};

export const ASSESSMENT_PRICE = '990';
export const ASSESSMENT_CURRENCY = 'INR';

export const KEYWORDS_BY_PATH = {
  '/': 'ai pain management, chronic pain treatment india, natural pain relief, biomarker diagnostics, non surgical pain management, back pain treatment, knee pain specialist',

  '/pain-management-delhi': 'pain management delhi, pain clinic safdarjung, non surgical treatment delhi, knee pain delhi, slipped disc delhi',
  '/pain-management-kolkata': 'pain management kolkata, pain clinic gariahat, non surgical treatment kolkata, knee pain kolkata, slipped disc kolkata',
  '/pain-management-panchkula': 'pain management panchkula, pain clinic panchkula, chronic pain treatment panchkula, knee pain specialist panchkula, chandigarh pain clinic',
  '/pain-management-mohali': 'pain management mohali, pain clinic mohali, chronic pain treatment mohali, knee pain specialist mohali, chandigarh pain clinic',

  '/KneeOsteoarthritis': 'knee osteoarthritis treatment india, non surgical knee treatment, knee replacement alternative, knee pain relief india',
  '/DegenerativeDiscDisease': 'degenerative disc disease treatment, slipped disc treatment india, herniated disc non surgical, disc disease specialist india',
  '/Sciatica': 'sciatica treatment india, sciatic nerve pain relief, non surgical sciatica, leg pain numbness treatment',
  '/CervicalSpondylosis': 'cervical spondylosis treatment, neck pain treatment india, cervical disc disease, non surgical neck treatment',

  '/best-slipped-disc-treatment-delhi': 'slipped disc treatment delhi, herniated disc delhi, best disc treatment delhi, non surgical disc delhi',
  '/best-slipped-disc-treatment-kolkata': 'slipped disc treatment kolkata, herniated disc kolkata, disc treatment gariahat, non surgical spine kolkata',
  '/best-slipped-disc-treatment-panchkula': 'slipped disc treatment panchkula, herniated disc panchkula, back pain specialist panchkula, non surgical disc treatment',
  '/best-slipped-disc-treatment-mohali': 'slipped disc treatment mohali, herniated disc mohali, back pain specialist mohali, non surgical disc mohali',

  '/knee-joint-degeneration-therapy-delhi': 'knee degeneration therapy delhi, knee osteoarthritis delhi, avoid knee replacement delhi, knee pain specialist delhi',
  '/knee-joint-degeneration-therapy-kolkata': 'knee degeneration therapy kolkata, knee osteoarthritis kolkata, knee pain treatment kolkata, avoid knee surgery kolkata',
  '/knee-joint-degeneration-therapy-panchkula': 'knee treatment panchkula, knee osteoarthritis panchkula, joint pain panchkula, knee specialist panchkula',
  '/knee-joint-degeneration-therapy-mohali': 'knee treatment mohali, knee osteoarthritis mohali, joint pain mohali, knee specialist mohali',

  '/delhi-osteoarthritis-clinic': 'osteoarthritis clinic delhi, knee oa treatment delhi, best osteoarthritis specialist delhi, non surgical oa delhi',
  '/kolkata-osteoarthritis-clinic': 'osteoarthritis clinic kolkata, knee oa treatment kolkata, best osteoarthritis specialist kolkata',
  '/mohali-osteoarthritis-clinic': 'osteoarthritis clinic mohali, knee oa treatment mohali, best osteoarthritis specialist mohali, non surgical oa mohali',

  '/avoid-knee-surgery-protocol': 'avoid knee surgery, knee replacement alternative, non surgical knee protocol, knee pain without surgery india',
  '/frozen-shoulder-therapy-delhi': 'frozen shoulder therapy delhi, adhesive capsulitis delhi, shoulder pain treatment delhi, shoulder mobility delhi',
  '/frozen-shoulder-therapy-kolkata': 'frozen shoulder therapy kolkata, adhesive capsulitis kolkata, shoulder pain kolkata, shoulder specialist kolkata',
  '/frozen-shoulder-therapy-panchkula': 'frozen shoulder panchkula, adhesive capsulitis panchkula, shoulder pain panchkula',
  '/frozen-shoulder-therapy-mohali': 'frozen shoulder mohali, adhesive capsulitis mohali, shoulder pain mohali, shoulder specialist mohali',

  '/chronic-back-pain-treatment-delhi': 'chronic back pain treatment delhi, back pain specialist delhi, lower back pain delhi, non surgical back treatment delhi',
  '/chronic-back-pain-treatment-kolkata': 'chronic back pain treatment kolkata, back pain specialist kolkata, lower back pain kolkata',
  '/chronic-back-pain-treatment-panchkula': 'back pain treatment panchkula, chronic back pain panchkula, spine specialist panchkula',
  '/chronic-back-pain-treatment-mohali': 'back pain treatment mohali, chronic back pain mohali, spine specialist mohali, back pain clinic mohali',

  '/sciatica-treatment-panchkula': 'sciatica treatment panchkula, sciatic nerve pain panchkula, leg pain panchkula',
  '/sciatica-treatment-mohali': 'sciatica treatment mohali, sciatic nerve pain mohali, leg pain mohali, nerve pain specialist mohali',
  '/sciatica-treatment-delhi': 'sciatica treatment delhi, sciatic nerve pain delhi, leg pain delhi, non surgical sciatica delhi',
  '/sciatica-treatment-kolkata': 'sciatica treatment kolkata, sciatic nerve pain kolkata, leg pain kolkata, non surgical sciatica kolkata',

  '/rheumatoid-arthritis-relief-panchkula': 'rheumatoid arthritis panchkula, ra treatment panchkula, arthritis specialist panchkula',
  '/rheumatoid-arthritis-relief-kolkata': 'rheumatoid arthritis kolkata, ra treatment kolkata, arthritis specialist kolkata, natural ra relief kolkata',
  '/rheumatoid-arthritis-relief-delhi': 'rheumatoid arthritis delhi, ra treatment delhi, arthritis specialist delhi, natural ra relief delhi',
  '/rheumatoid-arthritis-relief-mohali': 'rheumatoid arthritis mohali, ra treatment mohali, arthritis specialist mohali',

  '/fibrosis-massage-delhi': 'fibrosis massage delhi, scar tissue treatment delhi, fibrosis therapy delhi',
  '/fibrosis-massage-kolkata': 'fibrosis massage kolkata, scar tissue treatment kolkata, fibrosis therapy kolkata',
  '/fibrosis-massage-safety': 'fibrosis massage safety, fibrosis therapy guide, scar tissue massage safety',

  '/migraine-specialist-delhi': 'migraine specialist delhi, chronic migraine treatment delhi, non drug migraine relief delhi',
  '/migraine-specialist-kolkata': 'migraine specialist kolkata, chronic migraine treatment kolkata, migraine doctor kolkata',
  '/migraine-specialist-panchkula': 'migraine specialist panchkula, chronic migraine treatment panchkula, migraine doctor panchkula',
  '/migraine-specialist-mohali': 'migraine specialist mohali, chronic migraine treatment mohali, migraine doctor mohali',

  '/varicose-vein-relief-delhi': 'varicose vein treatment delhi, non surgical vein treatment delhi, vein specialist delhi',
  '/varicose-vein-relief-kolkata': 'varicose vein treatment kolkata, non surgical vein treatment kolkata, vein specialist kolkata',

  '/pcos-natural-treatment-delhi': 'pcos natural treatment delhi, pcos specialist delhi, hormone free pcos relief delhi, polycystic ovary delhi',
  '/pcos-natural-treatment-kolkata': 'pcos natural treatment kolkata, pcos specialist kolkata, hormone free pcos kolkata',
  '/pcos-natural-treatment-panchkula': 'pcos natural treatment panchkula, pcos specialist panchkula, hormone free pcos panchkula',
  '/pcos-natural-treatment-mohali': 'pcos natural treatment mohali, pcos specialist mohali, hormone free pcos mohali',

  '/urinary-incontinence-clinic-delhi': 'urinary incontinence delhi, bladder control treatment delhi, pelvic floor therapy delhi',
  '/urinary-incontinence-clinic-kolkata': 'urinary incontinence kolkata, bladder control treatment kolkata, pelvic floor therapy kolkata',
  '/urinary-incontinence-clinic-panchkula': 'urinary incontinence panchkula, bladder control panchkula, pelvic floor therapy panchkula',
  '/urinary-incontinence-clinic-mohali': 'urinary incontinence mohali, bladder control mohali, pelvic floor therapy mohali',

  '/clinic-for-ankle-heel-spur-kolkata': 'heel spur treatment kolkata, ankle pain kolkata, plantar fasciitis kolkata, heel spur clinic kolkata',
  '/clinic-for-ankle-heel-spur-delhi': 'heel spur treatment delhi, ankle pain delhi, plantar fasciitis delhi, heel spur clinic delhi',
  '/clinic-for-ankle-heel-spur-panchkula': 'heel spur treatment panchkula, ankle pain panchkula, plantar fasciitis panchkula',
  '/clinic-for-ankle-heel-spur-mohali': 'heel spur treatment mohali, ankle pain mohali, plantar fasciitis mohali',

  '/AIPoweredDiagnosis': 'ai pain diagnosis, machine learning musculoskeletal, ai medical diagnosis india, smart pain diagnosis',
  '/AdvancedPhytotherapy': 'advanced phytotherapy, plant based pain treatment, phytotherapy india, natural anti-inflammatory therapy',
  '/biomarker-diagnostics': 'biomarker diagnostics pain, precision medicine pain, inflammatory biomarkers, pain blood tests india',
  '/plant-based-muscle-healing-study': 'plant based muscle healing, phytotherapy clinical study, natural muscle healing research, optm research',

  '/OurProcess': 'optm treatment process, non surgical treatment steps, ai guided pain treatment, how optm works',
  '/PatientStories': 'optm patient stories, pain treatment success stories, avoid surgery testimonials india',
  '/patient-stories': 'optm patient stories, non surgical pain relief testimonials, avoid surgery success india, real patient results',
  '/AboutUs': 'dr apurba ganguly, about optm healthcare, pain management expert india, optm founder',
  '/Expertise': 'optm expertise, pain management specialists india, non surgical orthopaedics',
  '/blog': 'pain management blog, non surgical pain articles, chronic pain tips india, optm healthcare blog',
  '/treatments': 'pain treatment india, conditions treated optm, non surgical pain conditions, chronic pain specialist india',
  '/SpinePainTreatment': 'spine pain treatment india, spinal pain specialist, non surgical spine treatment, back pain doctor india',
  '/Research': 'pain management research india, optm clinical studies, phytotherapy research, musculoskeletal outcomes',
  '/Services': 'optm healthcare services, pain treatment services india, ai diagnosis, phytotherapy services',

  '/non-surgical-pain-management': 'non surgical pain management, pain management without surgery, alternative to pain surgery india',
  '/natural-pain-relief': 'natural pain relief india, evidence based natural pain treatment, non drug pain management',
  '/chronic-pain-treatment': 'chronic pain treatment india, chronic pain specialist, end chronic pain india, long term pain relief',
  '/ai-powered-pain-management': 'ai powered pain management, machine learning pain treatment, smart pain diagnosis india',
  '/ai-pain-diagnosis-test': 'free pain diagnosis test, ai pain test, identify pain cause, online pain assessment india',
  '/sitemap': 'optm healthcare sitemap, all pages optm',

  '/BioMusculoIndex': 'biomusculo index, bmi optm, ai musculoskeletal diagnosis',

  '/knee-pain': 'knee pain treatment india, knee pain without surgery, knee pain specialist, knee pain doctor india',
  '/non-surgical-knee-guide': 'non surgical knee guide, avoid knee surgery india, knee replacement alternative, knee treatment guide',
  '/knee-osteoarthritis': 'knee osteoarthritis treatment, knee oa natural treatment, reverse knee oa, cartilage regeneration knee',
  '/knee-oa-natural-treatment': 'natural knee oa treatment, knee osteoarthritis natural, reverse knee arthritis naturally, phytotherapy knee oa',
  '/cartilage-regeneration-knee': 'cartilage regeneration knee, knee cartilage repair natural, rebuild knee cartilage, non surgical cartilage repair',
  '/avoid-knee-replacement': 'avoid knee replacement, knee replacement alternative, how to avoid knee surgery, non surgical knee replacement',
  '/knee-pain-treatment-delhi': 'knee pain treatment delhi, knee specialist delhi, non surgical knee delhi, avoid knee surgery delhi',
  '/phytotherapy-knee-pain': 'phytotherapy knee pain, boswellia knee pain, curcumin knee pain, plant based knee treatment',
  '/knee-bursitis': 'knee bursitis treatment, bursitis without surgery, prepatellar bursitis treatment india',
  '/knee-tendonitis': 'knee tendonitis treatment, patellar tendonitis non surgical, tendon pain knee india',
  '/knee-cartilage-damage': 'knee cartilage damage treatment, chondromalacia patella non surgical, cartilage injury treatment india',
  '/knee-cartilage-repair': 'knee cartilage repair india, non surgical cartilage repair, regenerate knee cartilage naturally',
  '/knee-oa-reversal': 'knee oa reversal protocol, reverse knee osteoarthritis, clinical knee oa treatment, avoid knee surgery',

  '/regenerative-medicine': 'regenerative medicine pain, natural tissue regeneration, non surgical regenerative treatment india',
  '/non-surgical-treatments': 'non surgical pain treatments india, all pain treatment options, pain treatment without surgery india',

  '/Dr-Apurba-Ganguly': 'dr apurba ganguly, optm founder, pain management specialist india, rose of paracelsus',
  '/dr-apurba-ganguly': 'dr apurba ganguly, optm founder, pain management specialist india, rose of paracelsus',

  '/delhi': 'pain management delhi, best pain clinic delhi, non surgical pain treatment delhi, optm delhi',
  '/kolkata': 'pain management kolkata, best pain clinic kolkata, non surgical pain treatment kolkata, optm kolkata',
  '/mohali': 'pain management mohali, best pain clinic mohali, non surgical pain treatment mohali, optm mohali',
  '/panchkula': 'pain management panchkula, best pain clinic panchkula, non surgical pain treatment panchkula, optm panchkula',
};

export const STATIC_TITLES = {
  '/': 'OPTM Healthcare | Non-Surgical Pain Management Clinics in India',
  '/services': 'Pain Management Services — OPTM Healthcare | Delhi, Kolkata, Mohali & Panchkula',
  '/blog': 'Pain Management Blog — Expert Insights by OPTM Healthcare',
  '/aboutus': 'About OPTM Healthcare — Dr. Apurba Ganguly & Our Medical Team',
  '/ourprocess': 'Our Treatment Process — AI Diagnosis to Pain-Free Living | OPTM Healthcare',
  '/patientstories': 'Patient Success Stories — Real Results from OPTM Healthcare',
  '/patient-stories': 'Patient Success Stories — Real Results from OPTM Healthcare',
  '/expertise': 'Our Medical Expertise — OPTM AI Diagnostics & Phytotherapy | OPTM Healthcare',
  '/treatments': 'All Pain Treatments — Non-Surgical Options | OPTM Healthcare',
  '/research': 'Clinical Research & Evidence — OPTM Healthcare\'s Scientific Foundation',
  '/sitemap': 'Sitemap | All Pages | OPTM Healthcare India',

  '/pain-management-delhi': 'Pain Management Clinic Delhi | Non-Surgical AI Diagnosis | OPTM',
  '/pain-management-kolkata': 'Pain Management Clinic Kolkata | Non-Surgical Treatment | OPTM',
  '/pain-management-panchkula': 'Pain Management Clinic Panchkula | AI Diagnostics | OPTM',
  '/pain-management-mohali': 'Pain Management Clinic Mohali | Non-Surgical Treatment | OPTM',

  '/delhi': 'Pain Management Clinic in Delhi — South Extension | OPTM Healthcare',
  '/kolkata': 'Pain Management Clinic in Kolkata — Gariahat | OPTM Healthcare',
  '/mohali': 'Pain Management Clinic in Mohali — Aerocity | OPTM Healthcare',
  '/panchkula': 'Pain Management Clinic in Panchkula — Sector 11 | OPTM Healthcare',

  '/kneeosteoarthritis': 'Knee Osteoarthritis Treatment Without Surgery — OPTM Healthcare',
  '/degenerativediscdisease': 'Degenerative Disc Disease Treatment — Non-Surgical | OPTM Healthcare',
  '/sciatica': 'Sciatica Treatment Without Surgery — Nerve Pain Relief | OPTM Healthcare',
  '/cervicalspondylosis': 'Cervical Spondylosis Treatment — Non-Surgical Neck Pain Relief | OPTM',
  '/advancedphytotherapy': 'Advanced Phytotherapy for Pain — Plant-Based Treatment | OPTM Healthcare',
  '/aipowereddiagnosis': 'AI-Powered Pain Diagnosis — Biomarker Testing | OPTM Healthcare',
  '/fibrosistherapy': 'Fibrosis Therapy — Break Down Scar Tissue Naturally | OPTM Healthcare',
  '/spinepaintreatment': 'Spine Pain Treatment Without Surgery — OPTM Healthcare India',
  '/non-surgical-pain-management': 'Non-Surgical Pain Management | Complete Guide | OPTM',
  '/natural-pain-relief': 'Natural Pain Relief Without Drugs or Surgery — OPTM Healthcare',
  '/chronic-pain-treatment': 'Chronic Pain Treatment Without Surgery — OPTM Healthcare India',
  '/ai-powered-pain-management': 'AI-Powered Pain Management | Machine Learning + Phytotherapy | OPTM',
  '/ai-pain-diagnosis-test': 'Free AI Pain Diagnosis Test — Know Your Pain Score | OPTM Healthcare',
  '/biomarker-diagnostics': 'Biomarker Diagnostics for Pain — OPTM Healthcare\'s AI Approach',
  '/plant-based-muscle-healing-study': 'Plant-Based Muscle Healing — Clinical Study | OPTM Healthcare Research',
  '/avoid-knee-surgery-protocol': 'How to Avoid Knee Surgery — OPTM\'s Non-Surgical Protocol',
  '/fibrosis-massage-safety': 'Is Fibrosis Massage Safe? What Patients Need to Know | OPTM Healthcare',

  '/chronic-back-pain-treatment-delhi': 'Chronic Back Pain Treatment in Delhi — Non-Surgical | OPTM Healthcare',
  '/chronic-back-pain-treatment-kolkata': 'Chronic Back Pain Treatment in Kolkata — OPTM Pain Clinic',
  '/chronic-back-pain-treatment-panchkula': 'Chronic Back Pain Treatment in Panchkula — OPTM Pain Clinic',
  '/chronic-back-pain-treatment-mohali': 'Chronic Back Pain Treatment in Mohali — OPTM Pain Clinic',

  '/best-slipped-disc-treatment-delhi': 'Best Slipped Disc Treatment in Delhi — Avoid Surgery | OPTM Healthcare',
  '/best-slipped-disc-treatment-kolkata': 'Best Slipped Disc Treatment in Kolkata — No Surgery | OPTM Healthcare',
  '/best-slipped-disc-treatment-panchkula': 'Best Slipped Disc Treatment in Panchkula — No Surgery | OPTM',
  '/best-slipped-disc-treatment-mohali': 'Best Slipped Disc Treatment in Mohali — No Surgery | OPTM',

  '/frozen-shoulder-therapy-delhi': 'Frozen Shoulder Treatment in Delhi — Restore Mobility | OPTM Healthcare',
  '/frozen-shoulder-therapy-kolkata': 'Frozen Shoulder Treatment in Kolkata — Non-Surgical | OPTM Healthcare',
  '/frozen-shoulder-therapy-panchkula': 'Frozen Shoulder Treatment in Panchkula — Non-Surgical | OPTM',
  '/frozen-shoulder-therapy-mohali': 'Frozen Shoulder Treatment in Mohali — Non-Surgical | OPTM',

  '/knee-joint-degeneration-therapy-delhi': 'Knee Degeneration Therapy in Delhi — No Replacement | OPTM Healthcare',
  '/knee-joint-degeneration-therapy-kolkata': 'Knee Joint Degeneration Therapy in Kolkata — Avoid Surgery | OPTM',
  '/knee-joint-degeneration-therapy-panchkula': 'Knee Degeneration Therapy in Panchkula — Avoid Replacement | OPTM',
  '/knee-joint-degeneration-therapy-mohali': 'Knee Degeneration Therapy in Mohali — Avoid Replacement | OPTM',

  '/delhi-osteoarthritis-clinic': 'Best Osteoarthritis Clinic in Delhi — Non-Surgical | OPTM Healthcare',
  '/kolkata-osteoarthritis-clinic': 'Best Osteoarthritis Clinic in Kolkata — Non-Surgical | OPTM Healthcare',
  '/mohali-osteoarthritis-clinic': 'Best Osteoarthritis Clinic in Mohali — Non-Surgical | OPTM Healthcare',

  '/sciatica-treatment-delhi': 'Sciatica Treatment in Delhi — Non-Surgical Nerve Pain Relief | OPTM',
  '/sciatica-treatment-kolkata': 'Sciatica Treatment in Kolkata — Non-Surgical Relief | OPTM',
  '/sciatica-treatment-panchkula': 'Sciatica Treatment in Panchkula — Non-Surgical Nerve Pain Relief | OPTM',
  '/sciatica-treatment-mohali': 'Sciatica Treatment in Mohali — Non-Surgical Nerve Pain Relief | OPTM',

  '/rheumatoid-arthritis-relief-delhi': 'Rheumatoid Arthritis Treatment in Delhi — Natural | OPTM',
  '/rheumatoid-arthritis-relief-panchkula': 'Rheumatoid Arthritis Treatment in Panchkula — Natural | OPTM',
  '/rheumatoid-arthritis-relief-kolkata': 'Rheumatoid Arthritis Treatment in Kolkata — Natural Relief | OPTM',
  '/rheumatoid-arthritis-relief-mohali': 'Rheumatoid Arthritis Treatment in Mohali — Natural | OPTM',

  '/fibrosis-massage-delhi': 'Fibrosis Massage Therapy in Delhi — Scar Tissue Relief | OPTM',
  '/fibrosis-massage-kolkata': 'Fibrosis Massage Therapy in Kolkata — OPTM Healthcare',
  '/fibrosis-massage-panchkula': 'Fibrosis Massage Therapy in Panchkula — OPTM Healthcare',
  '/fibrosis-massage-mohali': 'Fibrosis Massage Therapy in Mohali — OPTM Healthcare',

  '/migraine-specialist-delhi': 'Migraine Specialist in Delhi — Root-Cause Treatment | OPTM Healthcare',
  '/migraine-specialist-kolkata': 'Migraine Specialist in Kolkata — Non-Drug Treatment | OPTM Healthcare',
  '/migraine-specialist-panchkula': 'Migraine Specialist in Panchkula — Root-Cause | OPTM',
  '/migraine-specialist-mohali': 'Migraine Specialist in Mohali — Root-Cause | OPTM',

  '/varicose-vein-relief-delhi': 'Varicose Vein Relief in Delhi — Natural Treatment | OPTM Healthcare',
  '/varicose-vein-relief-kolkata': 'Varicose Vein Treatment in Kolkata — Non-Surgical Relief | OPTM',
  '/varicose-vein-relief-panchkula': 'Varicose Vein Treatment in Panchkula — Natural | OPTM',
  '/varicose-vein-relief-mohali': 'Varicose Vein Treatment in Mohali — Natural | OPTM',

  '/pcos-natural-treatment-delhi': 'PCOS Natural Treatment in Delhi — Non-Hormonal | OPTM Healthcare',
  '/pcos-natural-treatment-kolkata': 'PCOS Natural Treatment in Kolkata — Hormone-Free | OPTM Healthcare',
  '/pcos-natural-treatment-panchkula': 'PCOS Natural Treatment in Panchkula — Non-Hormonal | OPTM',
  '/pcos-natural-treatment-mohali': 'PCOS Natural Treatment in Mohali — Non-Hormonal | OPTM',

  '/urinary-incontinence-clinic-delhi': 'Urinary Incontinence Clinic in Delhi — Non-Surgical | OPTM Healthcare',
  '/urinary-incontinence-clinic-kolkata': 'Urinary Incontinence Treatment in Kolkata — Non-Surgical | OPTM',
  '/urinary-incontinence-clinic-panchkula': 'Urinary Incontinence Treatment in Panchkula — Non-Surgical | OPTM',
  '/urinary-incontinence-clinic-mohali': 'Urinary Incontinence Treatment in Mohali — Non-Surgical | OPTM',

  '/clinic-for-ankle-heel-spur-delhi': 'Heel Spur & Ankle Pain Clinic in Delhi — OPTM Healthcare',
  '/clinic-for-ankle-heel-spur-kolkata': 'Heel Spur & Ankle Pain Clinic in Kolkata — OPTM Healthcare',
  '/clinic-for-ankle-heel-spur-panchkula': 'Heel Spur & Ankle Pain Clinic in Panchkula — OPTM Healthcare',
  '/clinic-for-ankle-heel-spur-mohali': 'Heel Spur & Ankle Pain Clinic in Mohali — OPTM Healthcare',

  '/knee-pain': 'Knee Pain Treatment Without Surgery — Complete Guide | OPTM Healthcare India',
  '/non-surgical-knee-guide': 'Non-Surgical Knee Treatment Guide — OPTM Healthcare India',
  '/knee-osteoarthritis': 'Knee Osteoarthritis — Natural Reversal Without Surgery | OPTM Healthcare India',
  '/knee-oa-natural-treatment': 'Knee OA Natural Treatment — Reverse Osteoarthritis | OPTM Healthcare India',
  '/cartilage-regeneration-knee': 'Cartilage Regeneration for Knee — Non-Surgical Protocol | OPTM India',
  '/avoid-knee-replacement': 'How to Avoid Knee Replacement Surgery — OPTM Healthcare India',
  '/knee-pain-treatment-delhi': 'Knee Pain Treatment in Delhi — Non-Surgical | OPTM Healthcare',
  '/phytotherapy-knee-pain': 'Phytotherapy for Knee Pain — Plant-Based Relief | OPTM Healthcare India',
  '/knee-bursitis': 'Knee Bursitis Treatment Without Surgery — OPTM Healthcare India',
  '/knee-tendonitis': 'Knee Tendonitis Treatment — Non-Surgical Relief | OPTM Healthcare India',
  '/knee-cartilage-damage': 'Knee Cartilage Damage Treatment — Non-Surgical | OPTM Healthcare India',
  '/avoid-knee-surgery-protocol': 'How to Avoid Knee Surgery — Non-Surgical Protocol | OPTM Healthcare India',
  '/knee-cartilage-repair': 'Knee Cartilage Repair Without Surgery — OPTM Healthcare India',
  '/knee-oa-reversal': 'Knee Osteoarthritis Reversal — Clinical Protocol | OPTM Healthcare India',

  '/regenerative-medicine': 'Regenerative Medicine for Pain — Non-Surgical Healing | OPTM Healthcare India',
  '/non-surgical-treatments': 'Non-Surgical Pain Treatments — All Conditions | OPTM Healthcare India',

  '/dr-apurba-ganguly': 'Dr. Apurba Ganguly — Founder & Pain Management Expert | OPTM Healthcare',
  '/Dr-Apurba-Ganguly': 'Dr. Apurba Ganguly — Founder & Pain Management Expert | OPTM Healthcare',
};

export const STATIC_DESCRIPTIONS = {
  '/': "India's leading AI-powered pain clinic. Non-surgical treatment for knee pain, slipped disc & frozen shoulder. Clinics in Delhi, Kolkata, Mohali & Panchkula. Book ₹990 assessment.",
  '/services': "Explore OPTM's non-surgical treatments: knee osteoarthritis, slipped disc, frozen shoulder, sciatica & more. AI diagnostics + biomarker testing. Book today.",
  '/blog': "Expert articles on non-surgical pain treatment, AI diagnostics, phytotherapy & musculoskeletal health. Written by OPTM's medical team. Read & share.",
  '/aboutus': "Meet Dr. Apurba Ganguly, founder of OPTM Healthcare. 45+ years of expertise in non-surgical pain management, AI diagnostics & regenerative phytotherapy.",
  '/ourprocess': "See how OPTM's 4-step process works: biomarker assessment → AI diagnosis → personalised phytotherapy → monitored recovery. No surgery, no injections.",
  '/patientstories': "Read verified patient testimonials from OPTM Healthcare. Patients share their journey from chronic pain to recovery — without surgery or steroids.",
  '/patient-stories': "Read verified patient testimonials from OPTM Healthcare. Patients share their journey from chronic pain to recovery — without surgery or steroids.",
  '/expertise': "OPTM combines AI-powered biomarker analysis with advanced phytotherapy. Learn how our evidence-based approach achieves 94%+ success in pain reversal without surgery.",
  '/treatments': "Browse all conditions treated at OPTM: knee pain, back pain, frozen shoulder, sciatica, rheumatoid arthritis & more. Personalised, drug-free protocols.",
  '/research': "OPTM's treatments are backed by peer-reviewed research. Explore our published studies on phytotherapy, biomarker diagnostics & non-surgical pain reversal.",
  '/sitemap': 'Full sitemap of OPTM Healthcare. Find all condition pages, clinic locations, treatment guides & resources for non-surgical pain management.',

  '/pain-management-delhi': 'Best non-surgical pain management clinic in Delhi. AI-powered diagnosis for knee pain, slipped disc & 30+ conditions. 94%+ success. Call +91-11-4059-5555.',
  '/pain-management-kolkata': 'Leading non-surgical pain management clinic in Kolkata (Gariahat). AI diagnostics for knee OA, sciatica & frozen shoulder. 94%+ success. Call +91-33-4008-5555.',
  '/pain-management-panchkula': 'Leading non-surgical pain management clinic in Panchkula. AI diagnostics for knee pain, slipped disc & sciatica. 94%+ success. Call +91-99886-23407.',
  '/pain-management-mohali': 'Non-surgical pain management clinic in Mohali (Aerocity). AI diagnostics for knee OA, sciatica & frozen shoulder. 94%+ success. Call +91-9555-9555-95.',

  '/delhi': "OPTM Delhi — South Extension's leading non-surgical pain clinic. AI diagnostics, phytotherapy for knee pain, back pain, sciatica. 89% surgery avoidance. Call +91-11-4059-5555.",
  '/kolkata': "OPTM Kolkata — Gariahat's premier non-surgical pain clinic. AI diagnostics, phytotherapy for knee OA, back pain, frozen shoulder. Call +91-33-4008-5555.",
  '/mohali': "OPTM Mohali — Aerocity's trusted non-surgical pain clinic. AI diagnostics, phytotherapy for knee pain, back pain, sciatica. Call +91-9555-9555-95.",
  '/panchkula': "OPTM Panchkula — Sector 11's leading non-surgical pain clinic. AI diagnostics, phytotherapy for knee pain, back pain, sciatica. Call +91-99886-23407.",

  '/kneeosteoarthritis': 'Reverse knee osteoarthritis naturally at OPTM. AI diagnostics + phytotherapy regenerate cartilage without surgery or steroids. 94%+ success rate. Book now.',
  '/degenerativediscdisease': 'Manage degenerative disc disease without surgery at OPTM. Biomarker-guided phytotherapy slows disc degeneration and restores mobility. Book consultation.',
  '/sciatica': 'Relieve sciatica pain without surgery or epidurals at OPTM. AI-powered diagnosis identifies the nerve compression source for targeted, lasting relief.',
  '/cervicalspondylosis': 'Treat cervical spondylosis without surgery at OPTM. Our AI-guided protocol relieves neck pain, stiffness & radiculopathy naturally. Consult Dr. Apurba Ganguly.',
  '/aipowereddiagnosis': "OPTM's AI diagnostic system analyses 40+ biomarkers to identify the root cause of your pain. Personalised treatment starts with precise diagnosis. Learn more.",
  '/advancedphytotherapy': "OPTM's proprietary phytotherapy protocol uses clinically validated plant compounds to reverse muscle degeneration and restore mobility. No steroids, no surgery.",
  '/fibrosistherapy': "OPTM's fibrosis therapy dissolves scar tissue and restores range of motion without surgery. Clinically validated plant-based protocol. Book today.",
  '/avoid-knee-surgery-protocol': "Facing a knee replacement? OPTM's proven non-surgical protocol has helped thousands avoid surgery. Learn how biomarker-guided phytotherapy works.",
  '/fibrosis-massage-safety': "Understand the safety, benefits and risks of fibrosis massage therapy. OPTM's medical team explains who should (and shouldn't) get this treatment.",

  '/chronic-back-pain-treatment-delhi': "End chronic back pain in Delhi without surgery. OPTM's AI + biomarker protocol treats the root cause. 10,000+ patients helped PAN India. Book today.",
  '/chronic-back-pain-treatment-kolkata': 'End chronic back pain in Kolkata without surgery. OPTM treats the root cause using AI biomarker analysis & phytotherapy. Book free consultation today.',
  '/chronic-back-pain-treatment-panchkula': 'Treat chronic back pain in Panchkula at OPTM without surgery. AI biomarker analysis identifies root causes for targeted, lasting relief. Book now.',
  '/chronic-back-pain-treatment-mohali': 'Treat chronic back pain in Mohali at OPTM without surgery. AI biomarker analysis identifies root causes for targeted, lasting relief. Book now.',

  '/best-slipped-disc-treatment-delhi': "Non-surgical slipped disc treatment in Delhi at OPTM. Our AI-guided protocol relieves pain and repairs disc naturally. Call +91-9555955595 to book.",
  '/best-slipped-disc-treatment-kolkata': "Avoid slipped disc surgery in Kolkata. OPTM's non-surgical protocol relieves pain and repairs disc naturally. 94% success rate. Call +91-9555955595.",
  '/best-slipped-disc-treatment-panchkula': "Panchkula's #1 non-surgical slipped disc clinic. OPTM's biomarker-guided protocol relieves disc pain without surgery. Call +91-9555955595 today.",
  '/best-slipped-disc-treatment-mohali': "Mohali's #1 non-surgical slipped disc clinic. OPTM's biomarker-guided protocol relieves disc pain without surgery. Call +91-9555955595 today.",

  '/frozen-shoulder-therapy-delhi': 'Best frozen shoulder treatment in Delhi. OPTM restores full range of motion without surgery using AI diagnostics + phytotherapy. Book free consultation.',
  '/frozen-shoulder-therapy-kolkata': 'Best frozen shoulder treatment in Kolkata at OPTM. Restore full shoulder mobility without surgery using AI diagnostics + phytotherapy. Book free assessment.',
  '/frozen-shoulder-therapy-panchkula': "Best frozen shoulder clinic in Panchkula. OPTM restores full mobility without surgery using AI-guided phytotherapy. Book now.",
  '/frozen-shoulder-therapy-mohali': "Best frozen shoulder clinic in Mohali. OPTM restores full mobility without surgery using AI-guided phytotherapy. Book now.",

  '/knee-joint-degeneration-therapy-delhi': "Avoid knee replacement in Delhi. OPTM's regenerative therapy reverses cartilage degeneration naturally. AI diagnostics + phytotherapy. Book now.",
  '/knee-joint-degeneration-therapy-kolkata': "Reverse knee joint degeneration in Kolkata without replacement surgery. OPTM's natural regenerative therapy restores cartilage and mobility. Book now.",
  '/knee-joint-degeneration-therapy-panchkula': "Avoid knee replacement surgery in Panchkula. OPTM's natural regenerative therapy reverses cartilage damage using AI + phytotherapy. Book today.",
  '/knee-joint-degeneration-therapy-mohali': "Avoid knee replacement surgery in Mohali. OPTM's natural regenerative therapy reverses cartilage damage using AI + phytotherapy. Book today.",

  '/delhi-osteoarthritis-clinic': "Delhi's trusted osteoarthritis clinic. OPTM treats knee & joint arthritis without surgery using AI-guided natural protocols. Book your free assessment today.",
  '/kolkata-osteoarthritis-clinic': "Looking for an osteoarthritis clinic in Kolkata? OPTM offers AI-guided, non-surgical knee & joint treatment. No steroids. No surgery. Call us today.",
  '/mohali-osteoarthritis-clinic': "Mohali's trusted osteoarthritis clinic. OPTM treats knee & joint arthritis without surgery using AI-guided natural protocols. Book your free assessment today.",

  '/sciatica-treatment-delhi': 'Relieve sciatica pain in Delhi at OPTM without surgery. AI-powered diagnosis + phytotherapy targets the root nerve compression. Book now.',
  '/sciatica-treatment-kolkata': 'Relieve sciatica pain in Kolkata at OPTM without surgery. AI-powered diagnosis + phytotherapy targets the root nerve compression. Book now.',
  '/sciatica-treatment-panchkula': 'Relieve sciatica pain in Panchkula at OPTM without surgery. AI-powered diagnosis + phytotherapy targets the root nerve compression. Book now.',
  '/sciatica-treatment-mohali': 'Relieve sciatica pain in Mohali at OPTM without surgery. AI-powered diagnosis + phytotherapy targets the root nerve compression. Book now.',

  '/rheumatoid-arthritis-relief-delhi': 'Natural rheumatoid arthritis relief in Delhi at OPTM. Reduce inflammation and restore joints without steroids or surgery. Book free consultation.',
  '/rheumatoid-arthritis-relief-panchkula': 'Natural rheumatoid arthritis relief in Panchkula at OPTM. Reduce inflammation and restore joints without steroids or surgery. Book free consultation.',
  '/rheumatoid-arthritis-relief-kolkata': "Manage rheumatoid arthritis in Kolkata without steroids. OPTM's AI-guided phytotherapy reduces inflammation and restores joint function naturally.",
  '/rheumatoid-arthritis-relief-mohali': 'Natural rheumatoid arthritis relief in Mohali at OPTM. Reduce inflammation and restore joints without steroids or surgery. Book free consultation.',

  '/fibrosis-massage-delhi': 'Professional fibrosis massage in Delhi at OPTM. Break down internal scar tissue, restore movement and reduce chronic pain naturally. Consult today.',
  '/fibrosis-massage-kolkata': 'Get professional fibrosis massage therapy in Kolkata at OPTM. Break down scar tissue, restore movement & relieve chronic pain naturally. Book now.',
  '/fibrosis-massage-panchkula': 'Professional fibrosis massage in Panchkula at OPTM. Break down scar tissue, restore movement & relieve chronic pain naturally. Book now.',
  '/fibrosis-massage-mohali': 'Professional fibrosis massage in Mohali at OPTM. Break down scar tissue, restore movement & relieve chronic pain naturally. Book now.',

  '/migraine-specialist-delhi': "Delhi's leading migraine specialist. OPTM identifies and treats the underlying triggers of chronic migraines with biomarker analysis. Book consultation.",
  '/migraine-specialist-kolkata': "Consult Kolkata's leading migraine specialist at OPTM. Biomarker-guided treatment addresses root causes of chronic migraines without heavy medication.",
  '/migraine-specialist-panchkula': "Panchkula's leading migraine specialist. OPTM identifies and treats the underlying triggers of chronic migraines. Book consultation.",
  '/migraine-specialist-mohali': "Mohali's leading migraine specialist. OPTM identifies and treats the underlying triggers of chronic migraines. Book consultation.",

  '/varicose-vein-relief-delhi': 'Natural varicose vein treatment in Delhi without surgery at OPTM. Phytotherapy strengthens veins and improves circulation. Book free consultation.',
  '/varicose-vein-relief-kolkata': 'Non-surgical varicose vein treatment in Kolkata at OPTM. Natural phytotherapy protocol strengthens vein walls and improves circulation. Book consultation.',
  '/varicose-vein-relief-panchkula': 'Natural varicose vein treatment in Panchkula without surgery at OPTM. Phytotherapy strengthens veins and improves circulation. Book now.',
  '/varicose-vein-relief-mohali': 'Natural varicose vein treatment in Mohali without surgery at OPTM. Phytotherapy strengthens veins and improves circulation. Book now.',

  '/pcos-natural-treatment-delhi': 'Treat PCOS naturally in Delhi at OPTM. Our biomarker-guided phytotherapy protocol reduces cysts, regulates cycles and balances hormones. Book today.',
  '/pcos-natural-treatment-kolkata': 'Natural PCOS treatment in Kolkata at OPTM. Biomarker-guided phytotherapy regulates hormones and reverses PCOS symptoms without synthetic drugs. Book now.',
  '/pcos-natural-treatment-panchkula': 'Treat PCOS naturally in Panchkula at OPTM. Our biomarker-guided phytotherapy protocol reduces cysts, regulates cycles and balances hormones. Book today.',
  '/pcos-natural-treatment-mohali': 'Treat PCOS naturally in Mohali at OPTM. Our biomarker-guided phytotherapy protocol reduces cysts, regulates cycles and balances hormones. Book today.',

  '/urinary-incontinence-clinic-delhi': "Non-surgical urinary incontinence treatment in Delhi. OPTM's pelvic floor rehabilitation + phytotherapy protocol delivers lasting results. Consult now.",
  '/urinary-incontinence-clinic-kolkata': "Treat urinary incontinence in Kolkata at OPTM without surgery. Our pelvic floor rehabilitation + phytotherapy protocol provides lasting relief. Consult today.",
  '/urinary-incontinence-clinic-panchkula': "Treat urinary incontinence in Panchkula at OPTM without surgery. Our pelvic floor rehabilitation + phytotherapy protocol provides lasting relief. Consult today.",
  '/urinary-incontinence-clinic-mohali': "Treat urinary incontinence in Mohali at OPTM without surgery. Our pelvic floor rehabilitation + phytotherapy protocol provides lasting relief. Consult today.",

  '/clinic-for-ankle-heel-spur-delhi': 'Treat heel spurs and ankle pain in Delhi without surgery at OPTM. Plant-based anti-inflammatory protocol relieves pain and heals bone deposits naturally.',
  '/clinic-for-ankle-heel-spur-kolkata': 'Treat heel spurs and ankle pain in Kolkata without surgery at OPTM. Plant-based anti-inflammatory protocol relieves pain and heals bone deposits naturally.',
  '/clinic-for-ankle-heel-spur-panchkula': 'Treat heel spurs and ankle pain in Panchkula without surgery at OPTM. Plant-based anti-inflammatory protocol relieves pain and heals bone deposits naturally.',
  '/clinic-for-ankle-heel-spur-mohali': 'Treat heel spurs and ankle pain in Mohali without surgery at OPTM. Plant-based anti-inflammatory protocol relieves pain and heals bone deposits naturally.',

  '/knee-pain': 'Complete guide to knee pain: causes, grades, and non-surgical treatment at OPTM. 89% of patients avoid surgery with our biomarker-guided protocol. Book ₹990 assessment.',
  '/non-surgical-knee-guide': 'The complete non-surgical knee treatment guide from OPTM Healthcare. Learn how phyto-molecular therapy reverses OA without replacement surgery.',
  '/knee-osteoarthritis': 'Reverse knee osteoarthritis without surgery at OPTM. AI biomarker diagnostics + phytotherapy regenerate cartilage. 89% avoid surgery. ₹990 assessment.',
  '/knee-oa-natural-treatment': 'Natural treatment for knee osteoarthritis at OPTM. Pharmaceutical-grade phyto-molecular compounds reverse OA at the cellular level. Book now.',
  '/cartilage-regeneration-knee': 'How OPTM regenerates knee cartilage naturally. Clinical evidence for phytomolecular cartilage repair without surgery. 2,847 patients. 96% success.',
  '/avoid-knee-replacement': 'Avoid knee replacement surgery with OPTM\'s non-surgical protocol. 89% of Grade 1–3 OA patients avoid surgery. ₹990 biomarker assessment. Book today.',
  '/knee-pain-treatment-delhi': 'Best knee pain treatment in Delhi without surgery. OPTM\'s AI diagnostics + phytotherapy achieve 89% surgery avoidance. Call +91-11-4059-5555.',
  '/phytotherapy-knee-pain': 'Phytotherapy for knee pain at OPTM. AKBA boswellic acids + curcumin-phospholipid complexes clinically proven to reverse knee OA. Book consultation.',
  '/knee-bursitis': 'Non-surgical knee bursitis treatment at OPTM. Natural anti-inflammatory protocol reduces bursa inflammation without steroids or surgery. Book now.',
  '/knee-tendonitis': 'Non-surgical knee tendonitis treatment at OPTM. Phytomolecular therapy heals tendon degeneration at the cellular level. 94%+ success rate. Book today.',
  '/knee-cartilage-damage': 'Treat knee cartilage damage naturally at OPTM. Biomarker-guided phytotherapy activates cartilage regeneration without replacement surgery.',
  '/knee-cartilage-repair': 'Knee cartilage repair without surgery at OPTM. Our phyto-molecular protocol reverses cartilage degeneration at the cellular level. ₹990 assessment.',
  '/knee-oa-reversal': 'Clinical protocol for reversing knee osteoarthritis at OPTM. 96% success rate in 2,847 patients. No surgery, no steroids. Book ₹990 assessment.',

  '/regenerative-medicine': 'Regenerative medicine for pain at OPTM. Natural phytomolecular therapy regenerates cartilage, muscle and connective tissue. Book free consultation.',
  '/non-surgical-treatments': 'All non-surgical pain treatments at OPTM Healthcare. AI diagnosis + phytotherapy for 30+ conditions. No surgery, no steroids. Book today.',

  '/dr-apurba-ganguly': 'Dr. Apurba Ganguly — PhD Biochemistry, founder of OPTM Healthcare. 45+ years research, 120+ publications, Rose of Paracelsus Award winner. Learn more.',
  '/Dr-Apurba-Ganguly': 'Dr. Apurba Ganguly — PhD Biochemistry, founder of OPTM Healthcare. 45+ years research, 120+ publications, Rose of Paracelsus Award winner. Learn more.',

  '/ai-pain-diagnosis-test': "Take OPTM's free AI-powered pain assessment. Get your personalised pain score and treatment recommendation in minutes. No registration needed.",
  '/non-surgical-pain-management': 'Complete guide to non-surgical pain management at OPTM. AI diagnosis, BioMusculo Index & phytotherapy eliminate chronic pain without surgery.',
  '/natural-pain-relief': "Discover OPTM's plant-based, AI-guided approach to natural pain relief. Safe, side-effect-free protocols for musculoskeletal & nerve pain. Consult today.",
  '/chronic-pain-treatment': "End chronic pain naturally. OPTM's AI-guided protocol treats the root cause — not symptoms. Trusted by 10,000+ patients across India. Book a free assessment.",
  '/ai-powered-pain-management': 'How OPTM uses AI & machine learning to diagnose and treat chronic pain. Precision medicine achieves 94%+ success rates across 30+ conditions.',
  '/biomarker-diagnostics': 'OPTM tests 40+ inflammatory and musculoskeletal biomarkers to personalise your treatment. Learn how precision diagnostics lead to faster, lasting pain relief.',
  '/plant-based-muscle-healing-study': "Read OPTM's clinical findings on plant-based compounds for muscle regeneration. Evidence-based results from our research team at OPTM Healthcare.",
  '/spinepaintreatment': 'Non-surgical spine pain treatment at OPTM. Treat slipped disc, spondylosis & spinal stenosis with AI diagnostics + phytotherapy. Clinics across India.',

  '/biomusculoindex': "OPTM's Bio-Musculo Index (BMI) measures muscle biological age using AI biomarker analysis. Discover your true musculoskeletal health status.",
};

export const INTERNAL_PATHS = new Set([
  '/dashboard',
  '/AppointmentDashboard',
  '/BioMusculoIndex',
  '/LanguageTest',
  '/LlmsTxt',
  '/local-seo-dashboard',
  '/directory-submission',
  '/google-business-setup',
  '/blog-post',
  '/Home',
  '/HomePage',
  '/Dashboard',
  '/Settings',
]);

/**
 * PascalCase + lowercase-no-dash → kebab-case canonical mapping.
 * Mirrors the 301 redirects in public/_redirects so the canonical URL
 * emitted in <link rel="canonical"> matches the URL search engines
 * ultimately land on.
 *
 * Lookup keys are post-normalizePath() (lowercased, no trailing slash).
 */
export const CANONICAL_PATHS = {
  '/aboutus': '/about-us',
  '/ourprocess': '/our-process',
  '/patientstories': '/patient-stories',
  '/research': '/research',
  '/services': '/services',
  '/expertise': '/expertise',
  '/kneeosteoarthritis': '/knee-osteoarthritis',
  '/degenerativediscdisease': '/degenerative-disc-disease',
  '/cervicalspondylosis': '/cervical-spondylosis',
  '/sciatica': '/sciatica',
  '/spinepaintreatment': '/spine-pain-treatment',
  '/fibrosistherapy': '/fibrosis-therapy',
  '/aipowereddiagnosis': '/ai-powered-diagnosis',
  '/advancedphytotherapy': '/advanced-phytotherapy',
  '/biomusculoindex': '/bio-musculo-index',
  '/appointmentdashboard': '/appointment-dashboard',
  '/languagetest': '/language-test',
  '/llmstxt': '/llms.txt',
  '/dr-apurba-ganguly': '/dr-apurba-ganguly',
  '/Dr-Apurba-Ganguly': '/dr-apurba-ganguly',
};

export function shouldIndexPage(pathname) {
  return !INTERNAL_PATHS.has(pathname);
}

export function normalizePath(pathname) {
  if (!pathname) return '/';
  const lower = pathname.toLowerCase();
  if (lower === '/') return '/';
  return lower.endsWith('/') ? lower.slice(0, -1) : lower;
}

/**
 * Return the canonical kebab-case path for any input path.
 * Falls back to the normalized (lowercased) path if no mapping exists.
 */
export function toCanonicalPath(path) {
  const p = normalizePath(path);
  if (p === '/') return '/';
  return CANONICAL_PATHS[p] || p;
}

export function truncate(str, maxLen = 160) {
  if (!str) return '';
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen - 1).trimEnd() + '…';
}

export function canonicalUrl(path) {
  const p = toCanonicalPath(path);
  return p === '/' ? SITE_BASE_URL : `${SITE_BASE_URL}${p}`;
}
