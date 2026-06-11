/**
 * Central SEO configuration for OPTM Healthcare
 * Single source of truth for titles, descriptions, noindex rules, and schema
 */

export const SITE_BASE_URL = 'https://optmhealthcare.com';
export const SITE_NAME = 'OPTM Healthcare';

// Pages that must NEVER be indexed or appear in sitemap
export const INTERNAL_PATHS = [
  '/dashboard',
  '/AppointmentDashboard',
  '/BioMusculoIndex',
  '/LanguageTest',
  '/LlmsTxt',
  '/local-seo-dashboard',
  '/directory-submission',
  '/google-business-setup',
  '/blog-post',
];

export const shouldIndexPage = (pathname) => !INTERNAL_PATHS.includes(pathname);

/**
 * Normalize a pathname: lowercase, no trailing slash (except root)
 */
export const normalizePath = (pathname) => {
  const lower = pathname.toLowerCase();
  if (lower === '/') return '/';
  return lower.endsWith('/') ? lower.slice(0, -1) : lower;
};

/**
 * Truncate a string to maxLen chars, appending ellipsis if needed
 */
export const truncate = (str, maxLen = 155) =>
  str.length <= maxLen ? str : str.slice(0, maxLen - 1).trimEnd() + '…';

/**
 * Generate SEO-optimized page title (target 50–60 chars)
 */
export const getPageTitle = (pathname, pageData = {}) => {
  const path = normalizePath(pathname);

  const staticTitles = {
    '/': 'OPTM Healthcare | Non-Surgical Pain Management',
    '/services': 'Pain Management Services — OPTM Healthcare | Kolkata, Delhi & Panchkula',
    '/blog': 'Pain Management Blog — Expert Insights by OPTM Healthcare',
    '/about-us': 'About OPTM Healthcare — Dr. Apurba Ganguly & Our Medical Team',
    '/aboutus': 'About OPTM Healthcare — Dr. Apurba Ganguly & Our Medical Team',
    '/ourprocess': 'Our Treatment Process — AI Diagnosis to Pain-Free Living | OPTM Healthcare',
    '/patient-stories': 'Patient Success Stories — Real Results from OPTM Healthcare',
    '/patientstories': 'Patient Success Stories — Real Results from OPTM Healthcare',
    '/expertise': 'Our Medical Expertise — OPTM AI Diagnostics & Phytotherapy | OPTM Healthcare',
    '/treatments': 'All Pain Treatments — Non-Surgical Options | OPTM Healthcare',
    '/research': 'Clinical Research & Evidence — OPTM Healthcare\'s Scientific Foundation',
    '/sitemap': 'Sitemap | All Pages | OPTM Healthcare India',
    '/delhi': 'Pain Management Clinic in Delhi — South Extension | OPTM Healthcare',
    '/kolkata': 'Pain Management Clinic in Kolkata — Salt Lake & Gariahat | OPTM Healthcare',
    '/panchkula': 'Pain Management Clinic in Panchkula — Sector 11 | OPTM Healthcare',
    '/pain-management-delhi': 'Pain Management Clinic Delhi | Non-Surgical AI Diagnosis | OPTM',
    '/pain-management-kolkata': 'Pain Management Clinic Kolkata | Non-Surgical Treatment | OPTM',
    '/pain-management-panchkula': 'Pain Management Clinic Panchkula | AI Diagnostics | OPTM',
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
    '/best-slipped-disc-treatment-delhi': 'Best Slipped Disc Treatment in Delhi — Avoid Surgery | OPTM Healthcare',
    '/best-slipped-disc-treatment-kolkata': 'Best Slipped Disc Treatment in Kolkata — No Surgery | OPTM Healthcare',
    '/best-slipped-disc-treatment-panchkula': 'Best Slipped Disc Treatment in Panchkula — No Surgery | OPTM',
    '/frozen-shoulder-therapy-delhi': 'Frozen Shoulder Treatment in Delhi — Restore Mobility | OPTM Healthcare',
    '/frozen-shoulder-therapy-kolkata': 'Frozen Shoulder Treatment in Kolkata — Non-Surgical | OPTM Healthcare',
    '/frozen-shoulder-therapy-panchkula': 'Frozen Shoulder Treatment in Panchkula — Non-Surgical | OPTM',
    '/knee-joint-degeneration-therapy-delhi': 'Knee Degeneration Therapy in Delhi — No Replacement | OPTM Healthcare',
    '/knee-joint-degeneration-therapy-kolkata': 'Knee Joint Degeneration Therapy in Kolkata — Avoid Surgery | OPTM',
    '/knee-joint-degeneration-therapy-panchkula': 'Knee Degeneration Therapy in Panchkula — Avoid Replacement | OPTM',
    '/delhi-osteoarthritis-clinic': 'Best Osteoarthritis Clinic in Delhi — Non-Surgical | OPTM Healthcare',
    '/kolkata-osteoarthritis-clinic': 'Best Osteoarthritis Clinic in Kolkata — Non-Surgical | OPTM Healthcare',
    '/sciatica-treatment-panchkula': 'Sciatica Treatment in Panchkula — Non-Surgical Nerve Pain Relief | OPTM',
    '/rheumatoid-arthritis-relief-panchkula': 'Rheumatoid Arthritis Treatment in Panchkula — Natural | OPTM',
    '/rheumatoid-arthritis-relief-kolkata': 'Rheumatoid Arthritis Treatment in Kolkata — Natural Relief | OPTM',
    '/fibrosis-massage-delhi': 'Fibrosis Massage Therapy in Delhi — Scar Tissue Relief | OPTM',
    '/fibrosis-massage-kolkata': 'Fibrosis Massage Therapy in Kolkata — OPTM Healthcare',
    '/migraine-specialist-delhi': 'Migraine Specialist in Delhi — Root-Cause Treatment | OPTM Healthcare',
    '/migraine-specialist-kolkata': 'Migraine Specialist in Kolkata — Non-Drug Treatment | OPTM Healthcare',
    '/varicose-vein-relief-delhi': 'Varicose Vein Relief in Delhi — Natural Treatment | OPTM Healthcare',
    '/varicose-vein-relief-kolkata': 'Varicose Vein Treatment in Kolkata — Non-Surgical Relief | OPTM',
    '/pcos-natural-treatment-delhi': 'PCOS Natural Treatment in Delhi — Non-Hormonal | OPTM Healthcare',
    '/pcos-natural-treatment-kolkata': 'PCOS Natural Treatment in Kolkata — Hormone-Free | OPTM Healthcare',
    '/urinary-incontinence-clinic-delhi': 'Urinary Incontinence Clinic in Delhi — Non-Surgical | OPTM Healthcare',
    '/urinary-incontinence-clinic-kolkata': 'Urinary Incontinence Treatment in Kolkata — Non-Surgical | OPTM',
    '/clinic-for-ankle-heel-spur-kolkata': 'Heel Spur & Ankle Pain Clinic in Kolkata — OPTM Healthcare',
    // Knee cluster pages
    '/knee-pain': 'Knee Pain Treatment Without Surgery — Complete Guide | OPTM Healthcare',
    '/non-surgical-knee-guide': 'Non-Surgical Knee Treatment Guide — OPTM Healthcare India',
    '/knee-osteoarthritis': 'Knee Osteoarthritis — Natural Reversal Without Surgery | OPTM Healthcare',
    '/knee-oa-natural-treatment': 'Knee OA Natural Treatment — Reverse Osteoarthritis | OPTM Healthcare',
    '/cartilage-regeneration-knee': 'Cartilage Regeneration for Knee — Non-Surgical Protocol | OPTM',
    '/avoid-knee-replacement': 'How to Avoid Knee Replacement Surgery — OPTM Healthcare India',
    '/knee-pain-treatment-delhi': 'Knee Pain Treatment in Delhi — Non-Surgical | OPTM Healthcare',
    '/phytotherapy-knee-pain': 'Phytotherapy for Knee Pain — Plant-Based Relief | OPTM Healthcare',
    '/knee-bursitis': 'Knee Bursitis Treatment Without Surgery — OPTM Healthcare India',
    '/knee-tendonitis': 'Knee Tendonitis Treatment — Non-Surgical Relief | OPTM Healthcare',
    '/knee-cartilage-damage': 'Knee Cartilage Damage Treatment — Non-Surgical | OPTM Healthcare',
    '/avoid-knee-surgery-protocol': 'How to Avoid Knee Surgery — OPTM\'s Non-Surgical Protocol',
    '/knee-cartilage-repair': 'Knee Cartilage Repair Without Surgery — OPTM Healthcare India',
    '/knee-oa-reversal': 'Knee Osteoarthritis Reversal — Clinical Protocol | OPTM Healthcare',
    // Regenerative & non-surgical
    '/regenerative-medicine': 'Regenerative Medicine for Pain — Non-Surgical Healing | OPTM Healthcare',
    '/non-surgical-treatments': 'Non-Surgical Pain Treatments — All Conditions | OPTM Healthcare',
    // Other
    '/dr-apurba-ganguly': 'Dr. Apurba Ganguly — Founder & Pain Management Expert | OPTM Healthcare',
    '/Dr-Apurba-Ganguly': 'Dr. Apurba Ganguly — Founder & Pain Management Expert | OPTM Healthcare',
  };

  if (staticTitles[path]) return staticTitles[path];

  // Blog post dynamic title
  if (path.startsWith('/blog/') && pageData.title) {
    return `${pageData.title} — OPTM Healthcare Blog`;
  }

  // Generic condition/location pattern fallback
  return pageData.title ? `${pageData.title} | ${SITE_NAME}` : SITE_NAME;
};

/**
 * Generate SEO meta description (max 155 chars)
 */
export const getPageDescription = (pathname, pageData = {}) => {
  const path = normalizePath(pathname);

  const staticDescriptions = {
    '/': "India's leading AI-powered pain clinic. Non-surgical treatment for knee pain, slipped disc & frozen shoulder. Clinics in Kolkata, Delhi & Panchkula. Book free consultation.",
    '/services': "Explore OPTM's non-surgical treatments: knee osteoarthritis, slipped disc, frozen shoulder, sciatica & more. AI diagnostics + biomarker testing. Book today.",
    '/blog': "Expert articles on non-surgical pain treatment, AI diagnostics, phytotherapy & musculoskeletal health. Written by OPTM's medical team. Read & share.",
    '/about-us': "Meet Dr. Apurba Ganguly, founder of OPTM Healthcare. 20+ years of expertise in non-surgical pain management, AI diagnostics & regenerative phytotherapy.",
    '/aboutus': "Meet Dr. Apurba Ganguly, founder of OPTM Healthcare. 20+ years of expertise in non-surgical pain management, AI diagnostics & regenerative phytotherapy.",
    '/ourprocess': "See how OPTM's 4-step process works: biomarker assessment → AI diagnosis → personalised phytotherapy → monitored recovery. No surgery, no injections.",
    '/patient-stories': "Read verified patient testimonials from OPTM Healthcare. Patients share their journey from chronic pain to recovery — without surgery or steroids.",
    '/patientstories': "Read verified patient testimonials from OPTM Healthcare. Patients share their journey from chronic pain to recovery — without surgery or steroids.",
    '/expertise': "OPTM combines AI-powered biomarker analysis with advanced phytotherapy. Learn how our evidence-based approach achieves 94%+ success in pain reversal without surgery.",
    '/treatments': "Browse all conditions treated at OPTM: knee pain, back pain, frozen shoulder, sciatica, rheumatoid arthritis & more. Personalised, drug-free protocols.",
    '/research': "OPTM's treatments are backed by peer-reviewed research. Explore our published studies on phytotherapy, biomarker diagnostics & non-surgical pain reversal.",
    '/delhi': "OPTM Healthcare's Delhi clinic in South Extension offers non-surgical treatment for knee pain, slipped disc, frozen shoulder & chronic pain. AI-powered biomarker diagnosis. Book online.",
    '/kolkata': "OPTM Healthcare's Kolkata clinic offers non-surgical treatment for knee pain, slipped disc, frozen shoulder, sciatica & chronic pain. AI-powered diagnosis. Book online.",
    '/panchkula': "OPTM Healthcare's Panchkula clinic in Sector 11 offers non-surgical treatment for knee pain, slipped disc, frozen shoulder & chronic pain. AI-powered diagnosis. Book online.",
    '/pain-management-delhi': 'Best non-surgical pain management clinic in Delhi. AI-powered diagnosis for knee pain, slipped disc & 30+ conditions. 94%+ success. Call +91-11-4059-5555.',
    '/pain-management-kolkata': 'Leading non-surgical pain management clinic in Kolkata (Gariahat). AI diagnostics for knee OA, sciatica & frozen shoulder. 94%+ success. Call +91-33-4008-5555.',
    '/pain-management-panchkula': 'Leading non-surgical pain management clinic in Panchkula. AI diagnostics for knee pain, slipped disc & sciatica. 94%+ success. Call +91-99886-23407.',
    '/kneeosteoarthritis': 'Reverse knee osteoarthritis naturally at OPTM. AI diagnostics + phytotherapy regenerate cartilage without surgery or steroids. 94%+ success rate. Book now.',
    '/degenerativediscdisease': 'Manage degenerative disc disease without surgery at OPTM. Biomarker-guided phytotherapy slows disc degeneration and restores mobility. Book consultation.',
    '/sciatica': 'Relieve sciatica pain without surgery or epidurals at OPTM. AI-powered diagnosis identifies the nerve compression source for targeted, lasting relief.',
    '/cervicalspondylosis': 'Treat cervical spondylosis without surgery at OPTM. Our AI-guided protocol relieves neck pain, stiffness & radiculopathy naturally. Consult Dr. Apurba Ganguly.',
    '/aipowereddiagnosis': "OPTM's AI diagnostic system analyses 50+ biomarkers to identify the root cause of your pain. Personalised treatment starts with precise diagnosis. Learn more.",
    '/advancedphytotherapy': "OPTM's proprietary phytotherapy protocol uses clinically validated plant compounds to reverse muscle degeneration and restore mobility. No steroids, no surgery.",
    '/fibrosistherapy': "OPTM's fibrosis therapy dissolves scar tissue and restores range of motion without surgery. Clinically validated plant-based protocol. Book today.",
    '/avoid-knee-surgery-protocol': "Facing a knee replacement? OPTM's proven non-surgical protocol has helped thousands avoid surgery. Learn how biomarker-guided phytotherapy works.",
    '/fibrosis-massage-safety': "Understand the safety, benefits and risks of fibrosis massage therapy. OPTM's medical team explains who should (and shouldn't) get this treatment.",
    '/chronic-back-pain-treatment-delhi': "End chronic back pain in Delhi without surgery. OPTM's AI + biomarker protocol treats the root cause. 10,000+ patients helped PAN India. Book today.",
    '/chronic-back-pain-treatment-kolkata': 'End chronic back pain in Kolkata without surgery. OPTM treats the root cause using AI biomarker analysis & phytotherapy. Book free consultation today.',
    '/chronic-back-pain-treatment-panchkula': 'Treat chronic back pain in Panchkula at OPTM without surgery. AI biomarker analysis identifies root causes for targeted, lasting relief. Book now.',
    '/best-slipped-disc-treatment-delhi': "Non-surgical slipped disc treatment in Delhi at OPTM. Our AI-guided protocol relieves pain and repairs disc naturally. Call +91-9555955595 to book.",
    '/best-slipped-disc-treatment-kolkata': "Avoid slipped disc surgery in Kolkata. OPTM's non-surgical protocol relieves pain and repairs disc naturally. 94% success rate. Call +91-9555955595.",
    '/best-slipped-disc-treatment-panchkula': "Panchkula's #1 non-surgical slipped disc clinic. OPTM's biomarker-guided protocol relieves disc pain without surgery. Call +91-9555955595 today.",
    '/frozen-shoulder-therapy-delhi': 'Best frozen shoulder treatment in Delhi. OPTM restores full range of motion without surgery using AI diagnostics + phytotherapy. Book free consultation.',
    '/frozen-shoulder-therapy-kolkata': 'Best frozen shoulder treatment in Kolkata at OPTM. Restore full shoulder mobility without surgery using AI diagnostics + phytotherapy. Book free assessment.',
    '/frozen-shoulder-therapy-panchkula': "Best frozen shoulder clinic in Panchkula. OPTM restores full mobility without surgery using AI-guided phytotherapy. Book now.",
    '/knee-joint-degeneration-therapy-delhi': "Avoid knee replacement in Delhi. OPTM's regenerative therapy reverses cartilage degeneration naturally. AI diagnostics + phytotherapy. Book now.",
    '/knee-joint-degeneration-therapy-kolkata': "Reverse knee joint degeneration in Kolkata without replacement surgery. OPTM's natural regenerative therapy restores cartilage and mobility. Book now.",
    '/knee-joint-degeneration-therapy-panchkula': "Avoid knee replacement surgery in Panchkula. OPTM's natural regenerative therapy reverses cartilage damage using AI + phytotherapy. Book today.",
    '/delhi-osteoarthritis-clinic': "Delhi's trusted osteoarthritis clinic. OPTM treats knee & joint arthritis without surgery using AI-guided natural protocols. Book your free assessment today.",
    '/kolkata-osteoarthritis-clinic': "Looking for an osteoarthritis clinic in Kolkata? OPTM offers AI-guided, non-surgical knee & joint treatment. No steroids. No surgery. Call us today.",
    '/sciatica-treatment-panchkula': 'Relieve sciatica pain in Panchkula at OPTM without surgery. AI-powered diagnosis + phytotherapy targets the root nerve compression. Book now.',
    '/rheumatoid-arthritis-relief-panchkula': 'Natural rheumatoid arthritis relief in Panchkula at OPTM. Reduce inflammation and restore joints without steroids or surgery. Book free consultation.',
    '/rheumatoid-arthritis-relief-kolkata': "Manage rheumatoid arthritis in Kolkata without steroids. OPTM's AI-guided phytotherapy reduces inflammation and restores joint function naturally.",
    '/fibrosis-massage-delhi': 'Professional fibrosis massage in Delhi at OPTM. Break down internal scar tissue, restore movement and reduce chronic pain naturally. Consult today.',
    '/fibrosis-massage-kolkata': 'Get professional fibrosis massage therapy in Kolkata at OPTM. Break down scar tissue, restore movement & relieve chronic pain naturally. Book now.',
    '/migraine-specialist-delhi': "Delhi's leading migraine specialist. OPTM identifies and treats the underlying triggers of chronic migraines with biomarker analysis. Book consultation.",
    '/migraine-specialist-kolkata': "Consult Kolkata's leading migraine specialist at OPTM. Biomarker-guided treatment addresses root causes of chronic migraines without heavy medication.",
    '/varicose-vein-relief-delhi': 'Natural varicose vein treatment in Delhi without surgery at OPTM. Phytotherapy strengthens veins and improves circulation. Book free consultation.',
    '/varicose-vein-relief-kolkata': 'Non-surgical varicose vein treatment in Kolkata at OPTM. Natural phytotherapy protocol strengthens vein walls and improves circulation. Book consultation.',
    '/pcos-natural-treatment-delhi': 'Treat PCOS naturally in Delhi at OPTM. Our biomarker-guided phytotherapy protocol reduces cysts, regulates cycles and balances hormones. Book today.',
    '/pcos-natural-treatment-kolkata': 'Natural PCOS treatment in Kolkata at OPTM. Biomarker-guided phytotherapy regulates hormones and reverses PCOS symptoms without synthetic drugs. Book now.',
    '/urinary-incontinence-clinic-delhi': "Non-surgical urinary incontinence treatment in Delhi. OPTM's pelvic floor rehabilitation + phytotherapy protocol delivers lasting results. Consult now.",
    '/urinary-incontinence-clinic-kolkata': "Treat urinary incontinence in Kolkata at OPTM without surgery. Our pelvic floor rehabilitation + phytotherapy protocol provides lasting relief. Consult today.",
    '/clinic-for-ankle-heel-spur-kolkata': 'Treat heel spurs and ankle pain in Kolkata without surgery at OPTM. Plant-based anti-inflammatory protocol relieves pain and heals bone deposits naturally.',
    // Knee cluster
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
    '/biomarker-diagnostics': 'OPTM tests 50+ inflammatory and musculoskeletal biomarkers to personalise your treatment. Learn how precision diagnostics lead to faster, lasting pain relief.',
    '/plant-based-muscle-healing-study': "Read OPTM's clinical findings on plant-based compounds for muscle regeneration. Evidence-based results from our research team at OPTM Healthcare.",
    '/spinepaintreatment': 'Non-surgical spine pain treatment at OPTM. Treat slipped disc, spondylosis & spinal stenosis with AI diagnostics + phytotherapy. Clinics across India.',
    '/sitemap': 'Full sitemap of OPTM Healthcare. Find all condition pages, clinic locations, treatment guides & resources for non-surgical pain management.',
    '/biomusculoindex': 'OPTM\'s Bio-Musculo Index (BMI) measures muscle biological age using AI biomarker analysis. Discover your true musculoskeletal health status.',
    '/research': 'Clinical research and peer-reviewed publications by OPTM Healthcare. Evidence-based phytotherapy and AI biomarker diagnostics for pain management.',
  };

  if (staticDescriptions[path]) return truncate(staticDescriptions[path]);

  // Blog post dynamic description
  if (path.startsWith('/blog/') && pageData.description) {
    return truncate(pageData.description);
  }

  return truncate(pageData.description || staticDescriptions['/']);
};

/**
 * Generate MedicalBusiness + LocalBusiness schema for a page
 */
export const getMedicalBusinessSchema = (pageData = {}) => ({
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'LocalBusiness'],
  '@id': `${SITE_BASE_URL}/#medicalbusiness`,
  name: SITE_NAME,
  description: pageData.description || "Non-surgical pain management using AI diagnostics and phytotherapy",
  url: SITE_BASE_URL,
  telephone: '+919555955595',
  email: 'info [at] optmhealthcare [dot] com',
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, Credit Card, UPI',
  medicalSpecialty: 'Pain Management',
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'F-38, South Extension-1',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110049',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: '145 Rash Behari Avenue, Gariahat',
      addressLocality: 'Kolkata',
      addressRegion: 'West Bengal',
      postalCode: '700029',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: '1003 Sector 11',
      addressLocality: 'Panchkula',
      addressRegion: 'Haryana',
      postalCode: '134109',
      addressCountry: 'IN',
    },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  founder: {
    '@type': 'Physician',
    name: 'Dr. Apurba Ganguly',
    medicalSpecialty: 'Pain Management',
    url: `${SITE_BASE_URL}/about-us`,
  },
  sameAs: [
    'https://www.facebook.com/OPTMHealthCare/',
    'https://www.linkedin.com/company/optm-health-care/',
    'https://www.instagram.com/optmhealthcare/',
    'https://www.youtube.com/@OPTMHealthcare',
  ],
});

/**
 * Generate FAQPage schema
 */
export const getFAQSchema = (faqs = []) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});