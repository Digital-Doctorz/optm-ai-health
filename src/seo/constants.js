/**
 * SEO Constants — single source of truth for site-wide SEO config.
 * No React, no DOM. Pure data. Importable from Node, Vite, Puppeteer.
 */

export const SITE_BASE_URL = 'https://optmhealthcare.com';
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
  'OPTM Healthcare — Non-Surgical Pain Management & Chronic Pain Relief Clinics in India';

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
    geo: { latitude: '28.5711', longitude: '77.2195' },
    hours: { opens: '09:00', closes: '18:00' },
    mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+South+Extension+Delhi',
    rating: { ratingValue: '4.9', reviewCount: '2000' },
    areaServed: ['New Delhi', 'Gurgaon', 'Noida', 'Faridabad'],
    languages: ['Hindi', 'English', 'Bengali'],
    pageSlug: 'pain-management-delhi',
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
    geo: { latitude: '22.5726', longitude: '88.3639' },
    hours: { opens: '10:00', closes: '20:00' },
    mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+Gariahat+Kolkata',
    rating: { ratingValue: '4.9', reviewCount: '2000' },
    areaServed: ['Kolkata', 'Howrah', 'Ballygunge', 'Dhakuria', 'Tollygunge', 'Jadavpur', 'Lake Gardens'],
    languages: ['Bengali', 'Hindi', 'English'],
    pageSlug: 'pain-management-kolkata',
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
    geo: { latitude: '30.6942', longitude: '76.8606' },
    hours: { opens: '09:30', closes: '18:30' },
    mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+Panchkula+Sector+11',
    rating: { ratingValue: '4.9', reviewCount: '2000' },
    areaServed: ['Panchkula', 'Chandigarh', 'Zirakpur', 'Ambala'],
    languages: ['Punjabi', 'Hindi', 'English'],
    pageSlug: 'pain-management-panchkula',
  },
  mohali: {
    key: 'mohali',
    name: 'OPTM Healthcare – Mohali Pain Management Clinic',
    shortName: 'Mohali – Sector 71',
    addressLocality: 'Mohali',
    addressRegion: 'Punjab',
    postalCode: '160071',
    streetAddress: 'SCF 43, Phase 11, Sector 71, Near Mohali Market',
    country: 'IN',
    phone: '+91-9555-9555-95',
    phoneRaw: '+919555955595',
    whatsapp: '919555955595',
    email: 'mohali@optmhealthcare.com',
    geo: { latitude: '30.7046', longitude: '76.7179' },
    hours: { opens: '09:30', closes: '18:30' },
    mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+Mohali+Sector+71',
    rating: { ratingValue: '4.9', reviewCount: '2000' },
    areaServed: ['Mohali', 'Chandigarh', 'Kharar', 'Panchkula'],
    languages: ['Punjabi', 'Hindi', 'English'],
    pageSlug: 'pain-management-mohali',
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
  '/': 'pain management India, chronic pain relief, AI diagnostics healthcare, non surgical pain treatment, knee pain specialist, back pain treatment, joint pain therapy, wellness healthcare India, regenerative therapy, best non-surgical pain treatment in India, advanced healthcare technologies India, OPTM Healthcare Dr Apurba Ganguly, biomarker diagnostics 40 markers, 89 percent surgery avoidance',

  '/pain-management-delhi': 'pain clinic South Extension Delhi, non surgical pain treatment Delhi, chronic pain relief Delhi, best pain management clinic Delhi, Dr Apurba Ganguly pain specialist Delhi, slipped disc treatment South Delhi, knee pain doctor Safdarjung, AI biomarker diagnosis Delhi, physiotherapy Delhi, OPTM Healthcare Delhi reviews',
  '/pain-management-kolkata': 'pain clinic Gariahat Kolkata, non surgical pain treatment Kolkata, chronic pain relief Kolkata, best pain management clinic Kolkata, Dr Apurba Ganguly Kolkata clinic, slipped disc treatment Rashbehari Avenue, knee pain doctor Gariahat, AI biomarker diagnosis Kolkata, physiotherapy Kolkata, OPTM Healthcare Kolkata reviews',
  '/pain-management-panchkula': 'pain clinic sector 11 Panchkula, non surgical pain treatment Panchkula, best pain specialist Panchkula Chandigarh, chronic pain relief Panchkula, slipped disc treatment Panchkula, knee pain doctor Panchkula, AI biomarker diagnosis Panchkula, physiotherapy Panchkula, OPTM Healthcare Panchkula reviews',

  '/KneeOsteoarthritis': 'knee osteoarthritis treatment without surgery, non surgical knee treatment India, knee replacement alternative, reverse knee osteoarthritis naturally, knee pain relief without surgery India, best knee osteoarthritis specialist, cartilage regeneration knee, OPTM Healthcare knee OA, grade 2 3 4 knee OA treatment, arthritis pain relief, early symptoms of osteoarthritis',
  '/DegenerativeDiscDisease': 'degenerative disc disease treatment without surgery, slipped disc treatment India, herniated disc non surgical treatment, disc degeneration natural treatment, back pain from degenerative disc, best spine specialist India, avoid disc surgery India, spine care tips, best therapy for lower back pain, OPTM Healthcare disc treatment',
  '/Sciatica': 'sciatica treatment without surgery India, sciatic nerve pain relief naturally, non surgical sciatica treatment, leg pain numbness treatment India, best sciatica specialist India, piriformis syndrome treatment, disc bulge sciatica relief, nerve pain relief, sciatica warning signs, OPTM Healthcare sciatica',
  '/CervicalSpondylosis': 'cervical spondylosis treatment without surgery, neck pain treatment India, cervical disc disease natural treatment, non surgical neck pain relief, cervical radiculopathy treatment, best cervical spondylosis specialist, dizziness neck pain treatment, cervical pain relief, how poor posture causes neck pain, OPTM Healthcare cervical spine',

  '/best-slipped-disc-treatment-delhi': 'slipped disc treatment Delhi, herniated disc treatment South Delhi, best disc specialist Delhi, non surgical spine treatment Delhi, slip disc pain relief L4 L5, back pain doctor Safdarjung, disc bulge treatment without surgery Delhi, spine care tips for office workers, best therapy for lower back pain, OPTM Healthcare Delhi disc treatment',
  '/best-slipped-disc-treatment-kolkata': 'slipped disc treatment Kolkata, herniated disc treatment Gariahat, best disc specialist Kolkata, non surgical spine treatment Kolkata, slip disc pain relief Kolkata, back pain doctor Rashbehari Avenue, disc bulge treatment without surgery Kolkata, spine care Kolkata, best therapy for lower back pain, OPTM Healthcare Kolkata',
  '/best-slipped-disc-treatment-panchkula': 'slipped disc treatment Panchkula, herniated disc treatment sector 11, best disc specialist Panchkula, non surgical spine treatment Panchkula, slip disc pain relief Panchkula, back pain doctor Chandigarh Tricity, disc bulge treatment without surgery Panchkula, spine care Panchkula, OPTM Healthcare',
  '/knee-joint-degeneration-therapy-delhi': 'knee degeneration treatment Delhi, knee osteoarthritis avoid replacement Delhi, best knee specialist South Extension, knee cartilage regeneration Delhi, bone on bone knee treatment without surgery Delhi, knee pain relief without replacement Delhi, grade 3 4 knee OA treatment Delhi, benefits of regenerative therapy, joint pain management Delhi, OPTM Healthcare Delhi knee',
  '/knee-joint-degeneration-therapy-kolkata': 'knee degeneration treatment Kolkata, knee osteoarthritis avoid replacement Kolkata, best knee specialist Gariahat, knee cartilage regeneration Kolkata, bone on bone knee treatment without surgery Kolkata, knee pain relief Gariahat, grade 3 knee OA treatment Kolkata, regenerative therapy Kolkata, joint pain management Kolkata, OPTM Healthcare Kolkata knee',
  '/knee-joint-degeneration-therapy-panchkula': 'knee degeneration treatment Panchkula, knee osteoarthritis avoid replacement Panchkula, best knee specialist sector 11, knee cartilage regeneration Panchkula, bone on bone knee treatment without surgery Panchkula, knee pain relief without replacement Tricity, grade 3 knee OA treatment Panchkula, regenerative therapy Panchkula, OPTM Healthcare',
  '/delhi-osteoarthritis-clinic': 'osteoarthritis clinic Delhi, knee OA treatment South Extension, best osteoarthritis specialist Delhi, non surgical OA treatment Delhi, hip osteoarthritis treatment Delhi, hand osteoarthritis natural treatment Delhi, joint arthritis specialist Delhi, early symptoms of osteoarthritis, causes of long-term joint pain, OPTM Healthcare osteoarthritis clinic Delhi',
  '/kolkata-osteoarthritis-clinic': 'osteoarthritis clinic Kolkata, knee OA treatment Gariahat, best osteoarthritis specialist Kolkata, non surgical OA treatment Kolkata, hip osteoarthritis treatment Kolkata, joint arthritis specialist Rashbehari Avenue, early symptoms of osteoarthritis, arthritis prevention tips, OPTM Healthcare osteoarthritis clinic Kolkata',
  '/avoid-knee-surgery-protocol': 'avoid knee surgery naturally, knee replacement alternative India, how to avoid knee replacement, non surgical knee protocol, knee pain without surgery India, avoid total knee replacement, natural knee treatment before surgery, natural treatment for knee pain, OPTM 89 percent avoid surgery',
  '/frozen-shoulder-therapy-delhi': 'frozen shoulder treatment Delhi, adhesive capsulitis therapy South Extension, shoulder pain treatment without surgery Delhi, best frozen shoulder specialist Delhi, shoulder mobility exercises Delhi, frozen shoulder physiotherapy Delhi, restore shoulder range of motion Delhi, joint pain relief Delhi, physiotherapy for shoulder, OPTM Healthcare frozen shoulder',
  '/frozen-shoulder-therapy-kolkata': 'frozen shoulder treatment Kolkata, adhesive capsulitis therapy Gariahat, shoulder pain treatment without surgery Kolkata, best frozen shoulder specialist Kolkata, shoulder mobility restoration Kolkata, frozen shoulder natural treatment Kolkata, joint pain relief Kolkata, physiotherapy Kolkata, OPTM Healthcare frozen shoulder Kolkata',
  '/frozen-shoulder-therapy-panchkula': 'frozen shoulder treatment Panchkula, adhesive capsulitis therapy sector 11, shoulder pain treatment without surgery Panchkula, best frozen shoulder specialist Panchkula, shoulder mobility restoration Tricity, frozen shoulder natural treatment Chandigarh, joint pain relief Panchkula, physiotherapy Panchkula, OPTM Healthcare frozen shoulder Panchkula',

  '/chronic-back-pain-treatment-delhi': 'chronic back pain treatment Delhi, lower back pain specialist South Extension, non surgical back pain relief Delhi, chronic back pain root cause treatment Delhi, upper back pain treatment Delhi, slipped disc chronic back pain Delhi, back pain doctor Safdarjung, best therapy for lower back pain, best physiotherapy exercises for back pain, spine care tips for office workers, OPTM Healthcare back pain Delhi',
  '/chronic-back-pain-treatment-kolkata': 'chronic back pain treatment Kolkata, lower back pain specialist Gariahat, non surgical back pain relief Kolkata, chronic back pain root cause treatment Kolkata, upper back pain treatment Kolkata, back pain doctor Rashbehari Avenue, best therapy for lower back pain, spine care tips for office workers, physiotherapy back pain Kolkata, OPTM Healthcare back pain Kolkata',
  '/chronic-back-pain-treatment-panchkula': 'chronic back pain treatment Panchkula, lower back pain specialist sector 11, non surgical back pain relief Panchkula, chronic back pain root cause treatment Tricity, upper back pain treatment Panchkula, back pain doctor Chandigarh, best therapy for lower back pain, best physiotherapy exercises for back pain, OPTM Healthcare back pain Panchkula',

  '/sciatica-treatment-panchkula': 'sciatica treatment Panchkula, sciatic nerve pain relief Chandigarh Tricity, leg pain numbness treatment Panchkula, non surgical sciatica treatment sector 11, best sciatica doctor Panchkula, piriformis syndrome treatment Panchkula, sciatica pain exercises Panchkula, nerve pain relief, understanding sciatica warning signs',
  '/sciatica-treatment-delhi': 'sciatica treatment Delhi, sciatic nerve pain relief South Extension, leg pain numbness treatment Delhi, non surgical sciatica treatment Delhi, best sciatica doctor Delhi, piriformis syndrome treatment Delhi, sciatica pain relief without surgery Delhi, nerve pain relief, understanding sciatica symptoms',
  '/sciatica-treatment-kolkata': 'sciatica treatment Kolkata, sciatic nerve pain relief Gariahat, leg pain numbness treatment Kolkata, non surgical sciatica treatment Kolkata, best sciatica doctor Kolkata, piriformis syndrome treatment Gariahat, sciatica pain relief without surgery Kolkata, nerve pain relief, sciatica treatment options',

  '/fibrosis-massage-delhi': 'fibrosis massage therapy Delhi, scar tissue treatment South Extension, internal scar tissue breakdown Delhi, post surgical fibrosis treatment Delhi, myofascial release therapy Delhi, fibrosis massage benefits Delhi, chronic pain scar tissue Delhi, physiotherapy Delhi, pain rehabilitation therapy',
  '/fibrosis-massage-kolkata': 'fibrosis massage therapy Kolkata, scar tissue treatment Gariahat, internal scar tissue breakdown Kolkata, post surgical fibrosis treatment Kolkata, myofascial release therapy Kolkata, fibrosis massage benefits Kolkata, physiotherapy Kolkata, pain rehabilitation therapy',
  '/fibrosis-massage-safety': 'fibrosis massage safety guide, scar tissue massage risks, fibrosis therapy precautions, is fibrosis massage safe, contraindications fibrosis massage, fibrosis massage side effects, who should avoid fibrosis massage, physiotherapy safety',

  '/migraine-specialist-delhi': 'migraine specialist Delhi, chronic migraine treatment South Extension, non drug migraine relief Delhi, root cause migraine treatment Delhi, biomarker testing migraines Delhi, hormonal migraine treatment Delhi, best migraine doctor Delhi, chronic pain relief, stress management migraines, OPTM Healthcare migraine',
  '/migraine-specialist-kolkata': 'migraine specialist Kolkata, chronic migraine treatment Gariahat, non drug migraine relief Kolkata, root cause migraine treatment Kolkata, biomarker testing migraines Kolkata, hormonal migraine treatment Kolkata, best migraine doctor Kolkata, chronic pain relief, stress management migraines',
  '/migraine-specialist-panchkula': 'migraine specialist Panchkula, chronic migraine treatment sector 11, non drug migraine relief Panchkula, root cause migraine treatment Panchkula, biomarker testing migraines Tricity, best migraine doctor Chandigarh Panchkula, chronic pain relief, stress management',

  '/varicose-vein-relief-delhi': 'varicose vein treatment Delhi, non surgical varicose vein relief South Extension, natural varicose vein treatment Delhi, spider vein treatment Delhi, chronic venous insufficiency treatment Delhi, best vein specialist Delhi, pain management Delhi, OPTM Healthcare varicose veins',
  '/varicose-vein-relief-kolkata': 'varicose vein treatment Kolkata, non surgical varicose vein relief Gariahat, natural varicose vein treatment Kolkata, spider vein treatment Kolkata, chronic venous insufficiency treatment Kolkata, best vein specialist Kolkata, pain management Kolkata',

  '/pcos-natural-treatment-delhi': 'PCOS natural treatment Delhi, PCOS specialist South Extension, hormone free PCOS relief Delhi, polycystic ovary syndrome natural treatment Delhi, PCOS without birth control Delhi, insulin resistance PCOS treatment Delhi, PCOS weight loss natural Delhi, wellness healthcare, lifestyle disorders management, OPTM Healthcare PCOS',
  '/pcos-natural-treatment-kolkata': 'PCOS natural treatment Kolkata, PCOS specialist Gariahat, hormone free PCOS relief Kolkata, polycystic ovary syndrome natural treatment Kolkata, PCOS without birth control Kolkata, insulin resistance PCOS treatment Kolkata, wellness healthcare, lifestyle disorders Kolkata',
  '/pcos-natural-treatment-panchkula': 'PCOS natural treatment Panchkula, PCOS specialist sector 11, hormone free PCOS relief Panchkula, polycystic ovary syndrome natural treatment Panchkula, PCOS without birth control Tricity, insulin resistance PCOS treatment Chandigarh, wellness healthcare, lifestyle disorders Panchkula',

  '/urinary-incontinence-clinic-delhi': 'urinary incontinence treatment Delhi, bladder control problems South Extension, pelvic floor therapy Delhi, stress urinary incontinence treatment Delhi, overactive bladder natural treatment Delhi, urge incontinence relief Delhi, best incontinence specialist Delhi, wellness healthcare Delhi',
  '/urinary-incontinence-clinic-kolkata': 'urinary incontinence treatment Kolkata, bladder control problems Gariahat, pelvic floor therapy Kolkata, stress urinary incontinence treatment Kolkata, overactive bladder natural treatment Kolkata, urge incontinence relief Kolkata, wellness healthcare Kolkata',
  '/urinary-incontinence-clinic-panchkula': 'urinary incontinence treatment Panchkula, bladder control problems sector 11, pelvic floor therapy Panchkula, stress urinary incontinence treatment Tricity, overactive bladder natural treatment Chandigarh, urge incontinence relief Panchkula, wellness healthcare',

  '/clinic-for-ankle-heel-spur-kolkata': 'heel spur treatment Kolkata, ankle pain relief Gariahat, plantar fasciitis treatment Kolkata, heel pain clinic Kolkata, bone spur foot treatment Kolkata, heel spur without surgery Kolkata, best podiatrist Kolkata OPTM, foot pain relief, joint pain management',
  '/clinic-for-ankle-heel-spur-delhi': 'heel spur treatment Delhi, ankle pain relief South Extension, plantar fasciitis treatment Delhi, heel pain clinic Delhi, bone spur foot treatment Delhi, heel spur without surgery Delhi, best foot specialist Delhi OPTM, foot pain relief, joint pain management',
  '/clinic-for-ankle-heel-spur-panchkula': 'heel spur treatment Panchkula, ankle pain relief sector 11, plantar fasciitis treatment Panchkula, heel pain clinic Chandigarh Tricity, bone spur foot treatment Panchkula, heel spur without surgery Panchkula, foot pain relief, joint pain management',

  '/AIPoweredDiagnosis': 'AI pain diagnosis India, machine learning musculoskeletal diagnosis, AI biomarker analysis pain, smart pain detection technology, artificial intelligence healthcare India, OPTM BioMusculo Index AI, precision medicine pain management, 40 biomarker AI analysis, AI-based pain diagnosis solutions, advanced healthcare technologies India',
  '/AdvancedPhytotherapy': 'advanced phytotherapy India, plant based pain treatment, Ayurvedic scientific treatment India, natural anti-inflammatory therapy, phyto-molecular medicine, evidence based herbal treatment, boswellia curcumin clinical, OPTM proprietary phytotherapy, how to reduce inflammation naturally, natural pain relief',
  '/biomarker-diagnostics': 'biomarker diagnostics pain management, precision medicine pain India, inflammatory biomarker blood test, musculoskeletal biomarker panel, cytokine testing pain India, oxidative stress biomarkers, OPTM 40 biomarker panel, root cause pain diagnosis blood test, AI diagnostics, inflammation testing',
  '/plant-based-muscle-healing-study': 'plant based muscle healing study, phytotherapy clinical research India, natural muscle regeneration research, OPTM clinical study results, phyto-molecular muscle repair, evidence based phytotherapy India, muscle degeneration reversal study, muscle pain relief, sports injury recovery, fitness recovery research',

  '/OurProcess': 'OPTM treatment process steps, non surgical pain treatment journey, AI guided pain therapy protocol, biomarker to recovery process, how OPTM works step by step, 4 step pain treatment plan, OPTM patient journey, from diagnosis to recovery, pain rehabilitation therapy, holistic pain management',
  '/PatientStories': 'OPTM patient success stories, pain treatment testimonials India, real patient results non surgical, knee pain recovery stories, back pain cured testimonials, slipped disc healed naturally, OPTM Healthcare reviews and ratings, before after pain treatment, chronic pain relief success',
  '/patient-stories': 'OPTM patient success stories, pain treatment testimonials India, real patient results non surgical, knee pain recovery stories, slipped disc healed naturally, OPTM Healthcare reviews, avoid surgery testimonials India, chronic pain relief success stories',
  '/AboutUs': 'Dr Apurba Ganguly OPTM founder, about OPTM Healthcare India, pain management expert PhD Biochemistry, Rose of Paracelsus award winner, 45 years pain research, OPTM Healthcare story, best pain doctor India non surgical, wellness healthcare, advanced healthcare technologies India',
  '/Expertise': 'OPTM Healthcare expertise, pain management specialists India, non surgical orthopaedics experts, AI diagnostics expertise, phytotherapy research team, Dr Apurba Ganguly qualifications, OPTM medical team India, orthopedic care, healthcare innovation India',
  '/blog': 'pain management blog India, non surgical pain relief articles, chronic pain self help tips, OPTM Healthcare blog, knee pain exercises guide, back pain prevention tips, natural pain management blog, musculoskeletal health blog India, wellness tips, stress management, lifestyle disorders, mental wellness pain connection',
  '/treatments': 'conditions treated at OPTM, non surgical pain treatment list, knee pain back pain sciatica treatment, arthritis disc disease frozen shoulder treatment, all pain conditions India, OPTM treatment for 30 conditions, drug free pain relief options, pain therapy, non-invasive pain management, holistic pain treatment',
  '/SpinePainTreatment': 'spine pain treatment India, non surgical spine care, slipped disc treatment specialist, spinal stenosis treatment without surgery, back pain spine specialist, degenerative spine disease treatment, OPTM spine health protocol, spine care tips for office workers, physiotherapy spine, back pain relief',
  '/Research': 'OPTM Healthcare research publications, phytotherapy clinical studies, pain management research India, biomarker diagnostics research, non surgical treatment evidence, Dr Apurba Ganguly publications, musculoskeletal outcomes research, regenerative therapy research, healthcare research India',
  '/Services': 'OPTM Healthcare services list, pain treatment services Delhi Kolkata Panchkula, AI biomarker diagnosis service, phytotherapy treatment service, non surgical pain management programs, OPTM comprehensive care services, pain therapy, rehabilitation, physiotherapy services',

  '/non-surgical-pain-management': 'non surgical pain management India, pain treatment without surgery, alternatives to surgery for pain, natural pain management strategies, drug free pain relief India, non invasive pain treatment, surgery alternative for back pain knee pain, OPTM non surgical protocol, pain therapy, best non-surgical pain treatment in India, joint pain management without surgery, holistic pain management, physiotherapy',
  '/natural-pain-relief': 'natural pain relief India, evidence based natural pain treatment, non drug pain management, herbal pain relief clinically proven, plant based pain relief, natural anti inflammatory treatment, Ayurveda scientific pain relief, OPTM natural protocol, how to reduce inflammation naturally, best foods for joint health, holistic pain management, stress management pain',
  '/chronic-pain-treatment': 'chronic pain treatment India, chronic pain root cause specialist, end chronic pain naturally, long term pain relief without drugs, chronic back pain knee pain treatment, chronic pain syndrome treatment, fibromyalgia treatment India, OPTM chronic pain protocol, how chronic pain affects mental health, chronic pain treatment options, sleep problems caused by chronic pain, long-term effects of untreated pain, difference between acute and chronic pain, mental wellness for chronic pain patients, stress management',
  '/ai-powered-pain-management': 'AI powered pain management India, machine learning pain diagnosis, smart pain treatment technology, artificial intelligence healthcare pain, precision medicine chronic pain, OPTM AI platform BioMusculo Index, computer aided pain diagnosis, AI diagnostics, AI-based pain diagnosis solutions, advanced healthcare technologies India, biomarker diagnostics',
  '/ai-pain-diagnosis-test': 'free AI pain assessment test, online pain diagnosis India, find root cause of pain test, pain score calculator, AI pain analysis free, biomarker pain test online, OPTM free pain evaluation, what is causing my pain test, AI diagnostics, healthcare technology',
  '/sitemap': 'OPTM Healthcare sitemap, all treatment pages OPTM, pain clinic location pages, knee pain back pain condition pages, OPTM website directory, pain management resources',

  '/BioMusculoIndex': 'BioMusculo Index OPTM, BMI biological muscle age, AI musculoskeletal health score, muscle health assessment India, biological vs chronological age muscle, OPTM BioMusculo Index test, muscle degeneration early detection, mobility assessment, healthy aging, fitness recovery, how to improve mobility naturally',
  '/bio-musculo-index': 'BioMusculo Index OPTM, BMI biological muscle age, AI musculoskeletal health score, muscle health assessment India, biological vs chronological age muscle, OPTM BioMusculo Index test, muscle degeneration early detection, mobility assessment, healthy aging, how to improve mobility naturally, healthcare awareness for aging adults',

  '/knee-pain': 'knee pain treatment India, knee pain without surgery, best knee pain specialist, knee pain causes and treatment, chronic knee pain relief, knee pain doctor Delhi Kolkata Panchkula, knee pain exercises, when to see doctor for knee pain, OPTM knee protocol, natural treatment for knee pain, how obesity affects knee joints, lifestyle changes to prevent joint pain, orthopedic care, sports injury knee',
  '/non-surgical-knee-guide': 'non surgical knee treatment guide, avoid knee replacement naturally, knee OA treatment without surgery, complete knee care guide, knee preservation protocol, save your knees without surgery, OPTM knee guide India, natural treatment for knee pain, bone health, healthy aging, how to improve mobility naturally, joint pain management without surgery',
  '/knee-osteoarthritis': 'knee osteoarthritis treatment without surgery, natural knee OA reversal, reverse knee arthritis naturally, cartilage regeneration for knees, knee bone on bone treatment without replacement, grade 2 3 4 knee OA treatment, best knee OA treatment India, OPTM osteoarthritis protocol, arthritis pain relief, early symptoms of osteoarthritis, best exercises for arthritis patients, best foods for joint health, causes of long-term joint pain',
  '/knee-oa-natural-treatment': 'natural knee OA treatment India, knee osteoarthritis natural cure, phytotherapy for knee osteoarthritis, reverse knee arthritis with plants, knee OA molecular treatment, pharmaceutical grade botanicals knee, OPTM natural OA protocol, natural treatment for knee pain, how to reduce inflammation naturally, best exercises for arthritis patients, best foods for joint health',
  '/cartilage-regeneration-knee': 'cartilage regeneration knee naturally, knee cartilage repair without surgery, rebuild knee cartilage naturally, non surgical cartilage regeneration, stimulate cartilage growth naturally, knee chondral defect treatment, OPTM cartilage regeneration protocol, 96 percent success cartilage repair, benefits of regenerative therapy, regenerative medicine knee, sports injury recovery',
  '/avoid-knee-replacement': 'avoid knee replacement naturally, how to avoid knee surgery, knee replacement alternative India, non surgical alternative to knee replacement, save your knee from replacement, avoid total knee arthroplasty, OPTM 89 percent avoid surgery protocol, natural treatment for knee pain, bone health, joint pain management without surgery',
  '/knee-pain-treatment-delhi': 'knee pain treatment Delhi, best knee specialist South Extension, non surgical knee treatment Delhi, avoid knee replacement Delhi, knee osteoarthritis doctor Delhi, knee pain relief without surgery Delhi, orthopedic care Delhi, natural treatment for knee pain, OPTM Healthcare Delhi knee clinic',
  '/phytotherapy-knee-pain': 'phytotherapy for knee pain, plant based knee treatment, AKBA boswellia knee pain, curcumin for knee osteoarthritis, phyto-molecular knee therapy, natural knee inflammation treatment, clinical herbal knee protocol, OPTM knee phytotherapy, how to reduce inflammation naturally, natural treatment for knee pain, anti-inflammatory treatment',
  '/knee-bursitis': 'knee bursitis treatment without surgery, prepatellar bursitis relief naturally, pes anserine bursitis treatment, knee bursitis natural anti-inflammatory, swollen knee natural treatment, housemaid knee treatment, OPTM knee bursitis protocol, knee pain relief, joint pain management, inflammation reduction',
  '/knee-tendonitis': 'knee tendonitis treatment without surgery, patellar tendonitis natural relief, quadriceps tendonitis treatment, jumpers knee treatment natural, knee tendon degeneration repair, tendinosis knee treatment, chronic knee tendon pain relief, OPTM tendon protocol, sports injury recovery, muscle pain relief',
  '/knee-cartilage-damage': 'knee cartilage damage treatment naturally, chondromalacia patella treatment without surgery, cartilage injury knee repair, knee articular cartilage damage treatment, grade 2 3 4 cartilage damage, knee cartilage thinning treatment, OPTM cartilage repair protocol, non surgical cartilage knee, bone health, regenerative therapy knee',
  '/knee-cartilage-repair': 'knee cartilage repair without surgery India, regenerate knee cartilage naturally, non surgical cartilage restoration, knee chondral defect repair, cartilage healing supplement protocol, stimulate cartilage growth knee, OPTM cartilage regeneration India, benefits of regenerative therapy, knee pain relief, sports injury recovery',
  '/knee-oa-reversal': 'reverse knee osteoarthritis naturally, knee OA reversal clinical protocol, can you reverse knee arthritis, osteoarthritis reversal without surgery, knee cartilage regrowth protocol, clinical knee OA treatment India, OPTM reversal protocol 96 success, early symptoms of osteoarthritis, arthritis pain relief, natural treatment for knee pain',

  '/regenerative-medicine': 'regenerative medicine for joints naturally, non surgical regenerative treatment India, natural tissue regeneration therapy, regenerative phytotherapy joints, cartilage regeneration without injections, muscle tissue regeneration natural, OPTM natural regenerative medicine, benefits of regenerative therapy, joint pain management without surgery, how to improve mobility naturally, causes of long-term joint pain, sports injury recovery, fitness recovery, bone health, healthy aging',
  '/non-surgical-treatments': 'non surgical pain treatments India, all treatment options at OPTM, pain relief without surgery list, non invasive pain treatment India, drug free therapy options, conditions treated without surgery, OPTM complete treatment directory, pain therapy, joint pain management without surgery, best non-surgical pain treatment in India, non-invasive pain management solutions, holistic pain management',

  '/Dr-Apurba-Ganguly': 'Dr Apurba Ganguly OPTM founder, pain management specialist India, PhD Biochemistry pain research, Rose of Paracelsus award, 45 years musculoskeletal expertise, best pain doctor India, OPTM Healthcare founder profile, non surgical pain expert, healthcare innovation, wellness advocate',
  '/dr-apurba-ganguly': 'Dr Apurba Ganguly OPTM founder, pain management specialist India, PhD Biochemistry pain research, Rose of Paracelsus award, 45 years musculoskeletal expertise, best pain doctor India, OPTM Healthcare founder profile, non surgical pain expert, healthcare innovation, wellness advocate',

  '/delhi': 'OPTM Healthcare Delhi, pain management clinic South Extension, non surgical treatment Delhi, best pain clinic Delhi, knee pain back pain treatment South Delhi, AI diagnostics Delhi phytotherapy, Dr Apurba Ganguly Delhi clinic, pain specialist Safdarjung Delhi, chronic pain relief Delhi, physiotherapy Delhi, orthopedic care Delhi',
  '/kolkata': 'OPTM Healthcare Kolkata, pain management clinic Gariahat, non surgical treatment Kolkata, best pain clinic Kolkata, knee pain back pain treatment Rashbehari Avenue, AI diagnostics Kolkata phytotherapy, Dr Apurba Ganguly Kolkata clinic, pain specialist Gariahat Kolkata, chronic pain relief Kolkata, physiotherapy Kolkata',
  '/panchkula': 'OPTM Healthcare Panchkula, pain management clinic sector 11, non surgical treatment Panchkula, best pain clinic Panchkula, knee pain back pain treatment Tricity, AI diagnostics Panchkula phytotherapy, pain specialist sector 11 Panchkula Chandigarh, chronic pain relief Panchkula, physiotherapy Panchkula',
  '/contact-us': 'contact optm healthcare, pain clinic contact, optm phone number, optm address, optm delhi clinic, optm kolkata clinic, optm panchkula clinic, book appointment pain clinic',

  '/qi-spine-vs-optm': 'QI Spine alternative, QI Spine vs OPTM, best spine clinic India comparison, non-surgical spine treatment comparison, QI Spine Clinic review vs OPTM, AI diagnostics vs DSA, phyto-molecular therapy vs physiotherapy, OPTM vs QI Spine for back pain, best non-surgical pain treatment in India',
  '/dpmc-vs-optm': 'Delhi Pain Management Centre alternative, DPMC vs OPTM, best pain hospital Delhi comparison, non-surgical pain treatment Delhi, interventional pain management vs AI diagnostics, drug-free pain relief vs medications, DPMC review vs OPTM, OPTM vs Delhi Pain Management Centre',
  '/jiva-ayurveda-vs-optm': 'Jiva Ayurveda alternative, Jiva Ayurveda vs OPTM, Ayurveda vs modern plant medicine, traditional Ayurveda vs phyto-molecular therapy, best Ayurveda clinic vs OPTM, Jiva Ayurveda review vs OPTM, scientific Ayurveda vs traditional, evidence based pain treatment vs Ayurveda, OPTM vs Jiva comparison',
};

export const STATIC_TITLES = {
  '/': 'OPTM Healthcare | AI-Powered Pain Relief & Chronic Pain Management | India',
  '/services': 'Pain Management Services | AI Diagnostics & Phytotherapy | OPTM Healthcare India',
  '/blog': 'Pain Management Blog | Chronic Pain & Wellness Insights | OPTM Healthcare',
  '/about-us': 'About OPTM | Dr. Apurba Ganguly, PhD – 45+ Years Pain Research | India',
  '/aboutus': 'About OPTM | Dr. Apurba Ganguly, PhD – 45+ Years Pain Research | India',
  '/ourprocess': 'How OPTM Works | AI Diagnosis to Pain-Free Living in 4 Steps',
  '/patient-stories': 'Patient Success Stories | Real Chronic Pain Relief Results | OPTM India',
  '/patientstories': 'Patient Success Stories | Real Chronic Pain Relief Results | OPTM India',
  '/patient-stories': 'Patient Success Stories | Real Chronic Pain Relief Results | OPTM India',
  '/expertise': 'Medical Expertise | AI Diagnostics, Phytotherapy & Orthopedic Care | OPTM',
  '/treatments': 'All Pain Treatments | Non-Surgical Options for Joint & Back Pain | OPTM',
  '/research': 'Clinical Research | Evidence-Based Pain Treatment & Regenerative Therapy | OPTM',
  '/sitemap': 'Sitemap | All Pages | OPTM Healthcare India',

  '/pain-management-delhi': 'Pain Management Clinic Delhi | AI Diagnosis & Physiotherapy | OPTM',
  '/pain-management-kolkata': 'Pain Management Clinic Kolkata | Non-Surgical Chronic Pain Relief | OPTM',
  '/pain-management-panchkula': 'Pain Management Panchkula | AI Biomarker Diagnostics & Spine Care | OPTM',

  '/delhi': 'Pain Management Clinic in Delhi — South Extension | Knee & Back Pain | OPTM Healthcare',
  '/kolkata': 'Pain Management Clinic in Kolkata — Gariahat | Joint Pain Relief | OPTM Healthcare',
  '/panchkula': 'Pain Management Clinic in Panchkula — Sector 11 | Spine Care | OPTM Healthcare',

  '/kneeosteoarthritis': 'Knee Osteoarthritis Treatment – Avoid Surgery | 89% Success | OPTM India',
  '/degenerativediscdisease': 'Degenerative Disc Disease – Non-Surgical Spine Care | OPTM India',
  '/sciatica': 'Sciatica & Nerve Pain Treatment – Root Cause Relief | OPTM',
  '/cervicalspondylosis': 'Cervical Spondylosis & Neck Pain Relief – Non-Surgical | OPTM',
  '/advancedphytotherapy': 'Advanced Phytotherapy – Natural Anti-Inflammatory Relief | OPTM India',
  '/aipowereddiagnosis': 'AI-Powered Pain Diagnosis – 40+ Biomarkers & AI Diagnostics | OPTM',
  '/fibrosistherapy': 'Fibrosis Therapy – Break Scar Tissue, Restore Mobility | OPTM',
  '/spinepaintreatment': 'Spine Pain Treatment – Physiotherapy & Non-Surgical Care | OPTM',
  '/non-surgical-pain-management': 'Non-Surgical Pain Management – Pain Therapy & Rehabilitation | OPTM',
  '/natural-pain-relief': 'Natural Pain Relief – Reduce Inflammation Without Drugs | OPTM Healthcare',
  '/chronic-pain-treatment': 'Chronic Pain Treatment – Root Cause Relief & Stress Management | OPTM India',
  '/ai-powered-pain-management': 'AI-Powered Pain Management – ML Diagnostics & Healthcare Tech | OPTM',
  '/ai-pain-diagnosis-test': 'Free AI Pain Diagnosis – Know Your Pain Score | OPTM Healthcare',
  '/biomarker-diagnostics': 'Biomarker Diagnostics for Pain – Inflammation & Joint Health | OPTM',
  '/plant-based-muscle-healing-study': 'Plant-Based Muscle Healing – Sports Injury Recovery Study | OPTM',
  '/fibrosis-massage-safety': 'Is Fibrosis Massage Safe? – Physiotherapy Safety Guide | OPTM Healthcare',

  '/chronic-back-pain-treatment-delhi': 'Chronic Back Pain Treatment Delhi – Spine Care & Relief | OPTM',
  '/chronic-back-pain-treatment-kolkata': 'Chronic Back Pain Treatment Kolkata – Non-Surgical Relief | OPTM',
  '/chronic-back-pain-treatment-panchkula': 'Chronic Back Pain Treatment Panchkula – Natural Spine Care | OPTM',

  '/best-slipped-disc-treatment-delhi': 'Slipped Disc Treatment Delhi – Avoid Surgery | Dr. Ganguly | OPTM',
  '/best-slipped-disc-treatment-kolkata': 'Slipped Disc Treatment Kolkata – Non-Surgical Spine Care | OPTM',
  '/best-slipped-disc-treatment-panchkula': 'Slipped Disc Treatment Panchkula – Natural Disc Healing | OPTM',

  '/frozen-shoulder-therapy-delhi': 'Frozen Shoulder Treatment Delhi – Restore Mobility & Joint Health | OPTM',
  '/frozen-shoulder-therapy-kolkata': 'Frozen Shoulder Treatment Kolkata – No Surgery Joint Relief | OPTM',
  '/frozen-shoulder-therapy-panchkula': 'Frozen Shoulder Treatment Panchkula – Natural Joint Care | OPTM',

  '/knee-joint-degeneration-therapy-delhi': 'Knee Degeneration Therapy Delhi – Avoid Replacement | OPTM',
  '/knee-joint-degeneration-therapy-kolkata': 'Knee Degeneration Therapy Kolkata – Non-Surgical | OPTM',
  '/knee-joint-degeneration-therapy-panchkula': 'Knee Degeneration Therapy Panchkula – Save Your Knee | OPTM',

  '/delhi-osteoarthritis-clinic': 'Osteoarthritis Clinic Delhi – Arthritis Pain Relief | Dr. Ganguly',
  '/kolkata-osteoarthritis-clinic': 'Osteoarthritis Clinic Kolkata – Non-Surgical Joint Relief | OPTM',

  '/sciatica-treatment-delhi': 'Sciatica Treatment Delhi – Nerve & Back Pain Relief | Dr. Ganguly | OPTM',
  '/sciatica-treatment-kolkata': 'Sciatica Treatment Kolkata – Non-Surgical Nerve Pain Relief | OPTM',
  '/sciatica-treatment-panchkula': 'Sciatica Treatment Panchkula – Natural Nerve & Back Care | OPTM',

  '/fibrosis-massage-delhi': 'Fibrosis Massage Delhi – Scar Tissue & Chronic Pain Relief | OPTM Healthcare',
  '/fibrosis-massage-kolkata': 'Fibrosis Massage Kolkata – Break Down Scar Tissue Naturally | OPTM',
  '/fibrosis-massage-panchkula': 'Fibrosis Massage Panchkula – Natural Scar Tissue Relief | OPTM',

  '/migraine-specialist-delhi': 'Migraine Specialist Delhi – Root Cause Chronic Migraine Treatment | Dr. Ganguly',
  '/migraine-specialist-kolkata': 'Migraine Specialist Kolkata – Non-Drug Chronic Migraine Relief | OPTM',
  '/migraine-specialist-panchkula': 'Migraine Specialist Panchkula – Find Your Migraine Trigger | OPTM',

  '/varicose-vein-relief-delhi': 'Varicose Vein Relief Delhi – Natural Pain-Free Treatment | OPTM Healthcare',
  '/varicose-vein-relief-kolkata': 'Varicose Vein Treatment Kolkata – No Surgery Natural Care | OPTM',
  '/varicose-vein-relief-panchkula': 'Varicose Vein Treatment Panchkula – Natural Vein Health | OPTM',

  '/pcos-natural-treatment-delhi': 'PCOS Natural Treatment Delhi – Hormone Balance & Wellness | OPTM Healthcare',
  '/pcos-natural-treatment-kolkata': 'PCOS Natural Treatment Kolkata – Drug-Free Hormone Care | OPTM',
  '/pcos-natural-treatment-panchkula': 'PCOS Natural Treatment Panchkula – Natural Wellness Balance | OPTM',

  '/urinary-incontinence-clinic-delhi': 'Urinary Incontinence Clinic Delhi – Non-Surgical Bladder Care | OPTM',
  '/urinary-incontinence-clinic-kolkata': 'Urinary Incontinence Treatment Kolkata – Drug-Free Care | OPTM',
  '/urinary-incontinence-clinic-panchkula': 'Urinary Incontinence Treatment Panchkula – Natural Care | OPTM',

  '/clinic-for-ankle-heel-spur-delhi': 'Heel Spur & Ankle Pain Clinic Delhi – Joint Pain Relief | OPTM',
  '/clinic-for-ankle-heel-spur-kolkata': 'Heel Spur & Ankle Pain Clinic Kolkata – No Surgery Relief | OPTM',
  '/clinic-for-ankle-heel-spur-panchkula': 'Heel Spur & Ankle Pain Clinic Panchkula – Natural Relief | OPTM',

  '/knee-pain': 'Knee Pain Treatment Without Surgery – Complete Orthopedic Guide | OPTM India',
  '/non-surgical-knee-guide': 'Non-Surgical Knee Guide – Avoid Replacement Naturally | OPTM India',
  '/knee-osteoarthritis': 'Knee Osteoarthritis Treatment – 89% Avoid Surgery | Arthritis Relief | OPTM India',
  '/knee-oa-natural-treatment': 'Knee OA Natural Treatment – Reverse Arthritis & Inflammation | OPTM India',
  '/cartilage-regeneration-knee': 'Knee Cartilage Regeneration – Regenerative Therapy | OPTM India',
  '/avoid-knee-replacement': 'How to Avoid Knee Replacement – Natural Joint Preservation | Dr. Ganguly',
  '/knee-pain-treatment-delhi': 'Knee Pain Treatment Delhi – Orthopedic Care | Dr. Ganguly | OPTM',
  '/phytotherapy-knee-pain': 'Phytotherapy for Knee Pain – Natural Anti-Inflammatory Relief | OPTM India',
  '/knee-bursitis': 'Knee Bursitis Treatment – Joint Pain Relief Without Surgery | OPTM India',
  '/knee-tendonitis': 'Knee Tendonitis Treatment – Sports Injury Recovery | OPTM India',
  '/knee-cartilage-damage': 'Knee Cartilage Damage Treatment – Bone Health & Repair | OPTM India',
  '/knee-cartilage-repair': 'Knee Cartilage Repair – Regenerative Therapy Without Surgery | OPTM India',
  '/knee-oa-reversal': 'Reverse Knee Osteoarthritis – Clinical Arthritis Protocol | OPTM India',

  '/regenerative-medicine': 'Regenerative Medicine for Joints & Sports Injury Recovery | OPTM India',
  '/non-surgical-treatments': 'Non-Surgical Treatments – Pain Therapy & Joint Care | OPTM India',

  '/dr-apurba-ganguly': 'Dr. Apurba Ganguly – PhD, Rose of Paracelsus | Pain Research Pioneer',
  '/Dr-Apurba-Ganguly': 'Dr. Apurba Ganguly – PhD, Rose of Paracelsus | Pain Research Pioneer',

  '/avoid-knee-surgery-protocol': 'Avoid Knee Surgery – Non-Surgical Knee Preservation Protocol | OPTM',
  '/terms-and-conditions': 'Terms & Conditions | OPTM Healthcare India',

  '/bio-musculo-index': 'Bio-Musculo Index | AI Muscle Age & Mobility Assessment | OPTM',
  '/biomusculoindex': 'Bio-Musculo Index | AI Muscle Age & Mobility Assessment | OPTM',
  '/contact-us': 'Contact Us | OPTM Healthcare Clinics | Delhi, Kolkata, Panchkula',
  '/qi-spine-vs-optm': 'QI Spine vs OPTM Healthcare — Non-Surgical Pain Treatment Comparison | India',
  '/dpmc-vs-optm': 'Delhi Pain Management Centre vs OPTM — Pain Clinic Comparison | India',
  '/jiva-ayurveda-vs-optm': 'Jiva Ayurveda vs OPTM Healthcare — Ayurveda vs Modern Pain Treatment | India',
};

export const STATIC_DESCRIPTIONS = {
  '/': "India's #1 AI-powered non-surgical pain clinic for chronic pain relief. 40+ biomarker diagnostics. 89% avoid surgery. Clinics in Delhi, Kolkata, Panchkula. Start with ₹990 assessment.",
  '/services': "Explore OPTM's non-surgical treatments: knee OA, slipped disc, frozen shoulder, sciatica & more. AI diagnostics + physiotherapy + phytotherapy. 94%+ success. Book ₹990 assessment.",
  '/blog': "Expert articles on chronic pain treatment, AI diagnostics, wellness & stress management. Written by Dr. Apurba Ganguly's team at OPTM Healthcare. Read the latest insights.",
  '/aboutus': "Meet Dr. Apurba Ganguly – PhD Biochemistry, 45+ years pain research, Rose of Paracelsus Award. Founder of OPTM Healthcare. Learn how AI + phytotherapy achieves 94%+ success.",
  '/ourprocess': "OPTM's 4-step pain therapy: biomarker assessment → AI diagnosis → personalised phytotherapy → monitored recovery. No surgery, no steroids, no injections. ₹990 to start.",
  '/patientstories': "Real patient success stories from OPTM Healthcare. Knee OA, slipped disc, frozen shoulder – chronic pain healed without surgery. 10,000+ patients. Read their journeys.",
  '/patient-stories': "Real patient success stories from OPTM Healthcare. Knee OA, slipped disc, frozen shoulder – chronic pain healed without surgery. 10,000+ patients. Read their journeys.",
  '/expertise': "OPTM combines AI-powered 40-biomarker analysis with advanced phytotherapy & orthopedic care. 94%+ success reversing chronic pain without surgery. Evidence-based approach.",
  '/treatments': "Browse 30+ conditions: knee pain, back pain, frozen shoulder, sciatica, arthritis & more. Personalised, drug-free, non-surgical pain therapy across India.",
  '/research': "OPTM's evidence-based treatments backed by peer-reviewed research on regenerative therapy, phytotherapy & biomarker diagnostics. View publications.",
  '/sitemap': "Complete sitemap of OPTM Healthcare. Browse condition pages, clinic locations, treatment guides & resources for non-surgical pain management across India.",

  '/pain-management-delhi': "Delhi's best non-surgical pain clinic – South Extension. AI-powered 40-biomarker diagnosis for knee, back & 30+ conditions. Physiotherapy & holistic care. 94%+ success. Call +91-11-4059-5555.",
  '/pain-management-kolkata': "Kolkata's leading non-surgical pain clinic – Gariahat. AI diagnostics for knee OA, sciatica, frozen shoulder. Physical therapy & joint pain relief. 94%+ success. Call +91-33-4008-5555.",
  '/pain-management-panchkula': "Panchkula's #1 non-surgical pain clinic – Sector 11. AI biomarker diagnostics for chronic pain. Spine care & rehabilitation. 94%+ success. Book ₹990 assessment. Call +91-99886-23407.",

  '/delhi': "OPTM Healthcare's Delhi clinic in South Extension offers non-surgical treatment for knee pain, slipped disc, frozen shoulder & chronic back pain. AI-powered biomarker diagnosis & physiotherapy.",
  '/kolkata': "OPTM Healthcare's Gariahat clinic offers non-surgical treatment for knee pain, slipped disc, frozen shoulder, sciatica & chronic pain. AI-powered diagnosis & joint pain relief. Serving Ballygunge, Tollygunge, Jadavpur & Lake Gardens.",
  '/panchkula': "OPTM Healthcare's Panchkula clinic in Sector 11 offers non-surgical treatment for knee pain, slipped disc, frozen shoulder & chronic pain. AI-powered diagnosis & spine care. Book online.",

  '/kneeosteoarthritis': "Reverse knee osteoarthritis without surgery or steroids. OPTM's 40-biomarker AI diagnosis + phytotherapy regenerates cartilage. 94%+ arthritis relief success. ₹990 assessment. Book now.",
  '/degenerativediscdisease': "Treat degenerative disc disease naturally without surgery. Biomarker-guided phytotherapy & spine care at OPTM slows degeneration and restores mobility. Book consultation.",
  '/sciatica': "Relieve sciatica & nerve pain naturally without surgery or epidurals. AI diagnoses nerve compression source. Phytotherapy provides targeted, lasting relief. ₹990 assessment.",
  '/cervicalspondylosis': "Treat cervical spondylosis & neck pain without surgery. AI-guided protocol relieves stiffness & radiculopathy naturally. Consult Dr. Apurba Ganguly at OPTM. Book now.",
  '/aipowereddiagnosis': "OPTM's AI diagnoses 40+ biomarkers to find your pain's root cause. Precision AI diagnostics for faster, lasting chronic pain relief. No guesswork. Start with ₹990 assessment.",
  '/advancedphytotherapy': "OPTM's proprietary phytotherapy uses clinically validated plant compounds to reduce inflammation & reverse muscle degeneration naturally. No steroids. Learn more.",
  '/fibrosistherapy': "OPTM's natural fibrosis therapy dissolves internal scar tissue and restores mobility without surgery. Clinically validated plant-based protocol. Book today.",
  '/avoid-knee-surgery-protocol': "Facing knee replacement? OPTM's proven non-surgical protocol helps 89% avoid surgery. Regenerative therapy & biomarker-guided phytotherapy. ₹990 to start.",
  '/fibrosis-massage-safety': "Is fibrosis massage safe? OPTM's medical team explains benefits, risks & who should avoid it. Evidence-based guide to scar tissue physiotherapy. Read before treatment.",

  '/chronic-back-pain-treatment-delhi': "End chronic back pain in Delhi at OPTM. AI + 40-biomarker protocol with physiotherapy treats root cause. 89% avoid surgery. 10,000+ patients. Dr. Ganguly's team. ₹990 assessment.",
  '/chronic-back-pain-treatment-kolkata': "Treat chronic back pain in Kolkata non-surgically at OPTM. AI biomarker analysis + phytotherapy + spine care targets root cause. 94%+ success. Book consultation today.",
  '/chronic-back-pain-treatment-panchkula': "Chronic back pain relief in Panchkula without surgery. OPTM's AI + biomarker protocol with physiotherapy finds & treats root cause. 10,000+ patients. Book ₹990 assessment now.",

  '/best-slipped-disc-treatment-delhi': "Delhi's #1 non-surgical slipped disc clinic. AI-guided protocol with spine care relieves pain & heals disc naturally. 94%+ success. Dr. Ganguly's team. Call +91-11-4059-5555.",
  '/best-slipped-disc-treatment-kolkata': "Avoid slipped disc surgery in Kolkata. OPTM's non-surgical phytotherapy & spine care protocol heals discs naturally at the cellular level. 94%+ success rate. Book now.",
  '/best-slipped-disc-treatment-panchkula': "Panchkula's best non-surgical slipped disc clinic. OPTM's biomarker-guided protocol with physiotherapy relieves disc pain without surgery. 94%+ success. Call +91-99886-23407.",

  '/frozen-shoulder-therapy-delhi': "Regain shoulder mobility in Delhi without surgery. OPTM's AI diagnostics + phytotherapy for frozen shoulder joint pain. Restore full range of motion naturally. ₹990 assessment.",
  '/frozen-shoulder-therapy-kolkata': "Frozen shoulder & joint pain relief in Kolkata without surgery. OPTM's AI-guided protocol restores full shoulder mobility naturally. No steroids. Book today.",
  '/frozen-shoulder-therapy-panchkula': "Frozen shoulder treatment in Panchkula – no surgery needed. OPTM restores full range of motion with AI-guided phytotherapy. Natural joint care. Book now.",

  '/knee-joint-degeneration-therapy-delhi': "Avoid knee replacement in Delhi. OPTM reverses cartilage degeneration with regenerative therapy using AI diagnostics + phytotherapy. 89% avoid surgery. Book ₹990 assessment today.",
  '/knee-joint-degeneration-therapy-kolkata': "Reverse knee degeneration in Kolkata without replacement. OPTM's natural regenerative therapy restores cartilage & mobility. 89% avoid surgery. Book now.",
  '/knee-joint-degeneration-therapy-panchkula': "Avoid knee replacement in Panchkula. OPTM's natural regenerative therapy reverses cartilage damage using AI + phytotherapy. 89% success. Book assessment today.",

  '/delhi-osteoarthritis-clinic': "Delhi's trusted OA clinic. OPTM treats knee & joint arthritis without surgery. AI-guided natural protocols for osteoarthritis pain relief. Led by Dr. Ganguly. ₹990 assessment.",
  '/kolkata-osteoarthritis-clinic': "Kolkata's osteoarthritis clinic – avoid knee replacement. OPTM's AI-guided non-surgical protocol treats OA without steroids. Joint pain relief. Dr. Ganguly's team. Book ₹990 assessment.",

  '/sciatica-treatment-delhi': "Sciatica & nerve pain relief in Delhi without surgery. AI diagnosis identifies nerve root compression. Phytotherapy targets inflammation. Dr. Ganguly. Book now.",
  '/sciatica-treatment-kolkata': "Sciatica & nerve pain relief in Kolkata without surgery. AI pinpoints the cause. Phytotherapy delivers targeted relief. Dr. Ganguly's team. Book assessment today.",
  '/sciatica-treatment-panchkula': "Sciatica & nerve pain relief in Panchkula without surgery. AI diagnosis + phytotherapy targets nerve root compression. Natural, lasting relief. Book ₹990 assessment now.",

  '/fibrosis-massage-delhi': "Professional fibrosis massage in Delhi at OPTM. Break down scar tissue, restore movement & reduce chronic pain naturally. Safe physiotherapy approach. Book today.",
  '/fibrosis-massage-kolkata': "Break down internal scar tissue in Kolkata at OPTM. Professional fibrosis massage restores movement & relieves chronic pain naturally. Book your session.",
  '/fibrosis-massage-panchkula': "Fibrosis massage therapy in Panchkula at OPTM. Professional scar tissue treatment restores mobility & reduces pain naturally. Book now.",

  '/migraine-specialist-delhi': "Delhi's leading migraine specialist – Dr. Ganguly's team. OPTM identifies migraine triggers via 40-biomarker analysis for root-cause chronic migraine treatment without heavy drugs.",
  '/migraine-specialist-kolkata': "Kolkata's migraine specialist at OPTM. Biomarker analysis finds root triggers of chronic migraines. Natural stress management & drug-free treatment. Book consultation.",
  '/migraine-specialist-panchkula': "Panchkula's migraine specialist at OPTM. 40-biomarker analysis identifies migraine triggers. Natural, drug-free chronic pain relief. Book consultation.",

  '/varicose-vein-relief-delhi': "Natural varicose vein treatment in Delhi at OPTM without surgery. Phytotherapy strengthens veins & improves circulation. Safe, drug-free protocol. Book now.",
  '/varicose-vein-relief-kolkata': "Non-surgical varicose vein treatment in Kolkata at OPTM. Phytotherapy strengthens vein walls naturally without surgery or injections. Book consultation.",
  '/varicose-vein-relief-panchkula': "Varicose vein relief in Panchkula without surgery. OPTM's natural phytotherapy protocol strengthens veins & improves circulation. Drug-free. Book now.",

  '/pcos-natural-treatment-delhi': "Treat PCOS naturally in Delhi at OPTM. Biomarker-guided phytotherapy reduces cysts, regulates cycles & balances hormones. Wellness & lifestyle disorder care. Book today.",
  '/pcos-natural-treatment-kolkata': "Natural PCOS treatment in Kolkata at OPTM. Drug-free biomarker-guided protocol regulates hormones & reverses PCOS. Wellness care. No birth control pills. Book now.",
  '/pcos-natural-treatment-panchkula': "PCOS natural treatment in Panchkula. OPTM's biomarker-guided phytotherapy balances hormones, reduces cysts & regulates cycles. Drug-free wellness protocol. Book today.",

  '/urinary-incontinence-clinic-delhi': "Non-surgical urinary incontinence treatment in Delhi. OPTM's pelvic floor rehab + phytotherapy delivers lasting bladder control. Drug-free wellness protocol. Consult now.",
  '/urinary-incontinence-clinic-kolkata': "Treat urinary incontinence in Kolkata without surgery. OPTM's pelvic floor therapy + phytotherapy restores bladder control naturally. Wellness healthcare. Book consultation.",
  '/urinary-incontinence-clinic-panchkula': "Urinary incontinence relief in Panchkula without surgery. OPTM's natural pelvic floor protocol restores bladder control. Drug-free wellness. Book today.",

  '/clinic-for-ankle-heel-spur-delhi': "Treat heel spurs in Delhi without surgery. OPTM's plant-based anti-inflammatory protocol relieves joint pain & dissolves bone deposits naturally. Book consultation.",
  '/clinic-for-ankle-heel-spur-kolkata': "Heel spur & ankle pain relief in Kolkata without surgery. OPTM's natural plant-based protocol heals bone deposits & joint inflammation. Book now.",
  '/clinic-for-ankle-heel-spur-panchkula': "Heel spur treatment in Panchkula without surgery. OPTM's anti-inflammatory phytotherapy protocol relieves joint pain & heals naturally. Book today.",

  '/knee-pain': "Complete guide to knee pain relief without surgery. 89% of OPTM patients avoid replacement with AI biomarker diagnostics + phytotherapy. Orthopedic care & natural treatment for knee pain. Start with ₹990 assessment.",
  '/non-surgical-knee-guide': "Your complete non-surgical knee treatment guide. OPTM's phyto-molecular therapy reverses OA naturally. Bone health & mobility tips. Learn how to avoid replacement. ₹990 assessment.",
  '/knee-osteoarthritis': "Reverse knee OA without surgery. OPTM's AI biomarker diagnosis + phytotherapy regenerates cartilage. 89% avoid replacement. Arthritis relief & joint pain treatment across India. ₹990 assessment.",
  '/knee-oa-natural-treatment': "Natural knee OA treatment at OPTM. Pharmaceutical-grade phyto-molecular compounds reverse osteoarthritis at the cellular level. Anti-inflammatory natural relief. No surgery needed. Book now.",
  '/cartilage-regeneration-knee': "Regenerate knee cartilage naturally at OPTM. Clinical evidence shows 96% success in 2,847 patients. Regenerative therapy & molecular phytotherapy repairs without surgery. Book assessment.",
  '/avoid-knee-replacement': "Avoid knee replacement with OPTM's non-surgical protocol. 89% of Grade 1-3 OA patients avoid surgery. AI diagnostics + phytotherapy + bone health. ₹990 to start. Book today.",
  '/knee-pain-treatment-delhi': "Best knee pain treatment in Delhi without surgery. OPTM's AI diagnostics + phytotherapy achieves 89% surgery avoidance. Orthopedic care. Dr. Ganguly's team. Call +91-11-4059-5555.",
  '/phytotherapy-knee-pain': "Phytotherapy for knee pain at OPTM. AKBA boswellic acids + curcumin-phospholipid complexes clinically proven to reduce inflammation & reverse OA naturally. No surgery. Book consultation.",
  '/knee-bursitis': "Non-surgical knee bursitis treatment at OPTM. Natural anti-inflammatory protocol reduces bursa swelling without steroids or injections. Joint pain relief. Safe, effective. Book now.",
  '/knee-tendonitis': "Heal knee tendonitis naturally at OPTM. Phyto-molecular therapy repairs tendon degeneration at the cellular level. 94%+ success. Sports injury recovery. No surgery, no steroids. Book today.",
  '/knee-cartilage-damage': "Treat knee cartilage damage naturally at OPTM. Biomarker-guided phytotherapy activates cartilage repair without replacement surgery. Bone health & regenerative therapy. 89% avoid surgery. Book assessment.",
  '/knee-cartilage-repair': "Knee cartilage repair without surgery at OPTM. Regenerative therapy reverses degeneration at the cellular level. Clinically proven for sports injury recovery. ₹990 to assess.",
  '/knee-oa-reversal': "Reverse knee OA at OPTM – clinical protocol with 96% success in 2,847 patients. Arthritis reversal without surgery or steroids. AI-guided phytotherapy. Start with ₹990 assessment.",

  '/regenerative-medicine': "Natural regenerative medicine for joints, muscles & sports injury recovery at OPTM. Phyto-molecular therapy repairs cartilage & connective tissue without injections or surgery.",
  '/non-surgical-treatments': "All non-surgical pain treatments at OPTM Healthcare – 30+ conditions. AI diagnosis + phytotherapy. Pain therapy & rehabilitation. No surgery, no steroids. Clinics across India.",

  '/dr-apurba-ganguly': "Dr. Apurba Ganguly – PhD Biochemistry, 45+ years pain research, 120+ publications, Rose of Paracelsus Award. Founder of OPTM Healthcare. Pain management pioneer. Learn his story.",
  '/Dr-Apurba-Ganguly': "Dr. Apurba Ganguly – PhD Biochemistry, 45+ years pain research, 120+ publications, Rose of Paracelsus Award. Founder of OPTM Healthcare. Pain management pioneer. Learn his story.",

  '/ai-pain-diagnosis-test': "Take OPTM's free AI pain assessment. Get your personalised pain score & root cause analysis in minutes. AI diagnostics for chronic pain. No registration needed. Start your recovery today.",
  '/non-surgical-pain-management': "Complete guide to non-surgical pain management at OPTM. AI diagnosis + BioMusculo Index + phytotherapy eliminates chronic pain without surgery. Pain therapy & rehabilitation. Learn more.",
  '/natural-pain-relief': "Discover OPTM's plant-based, AI-guided natural pain relief. Safe anti-inflammatory protocols for joint, muscle & nerve pain. Holistic pain management. Clinically validated. Book assessment.",
  '/chronic-pain-treatment': "End chronic pain at its source with OPTM's AI-guided root-cause protocol. 94%+ success. Stress management & mental wellness for pain patients. Trusted by 10,000+ patients. Start with ₹990 assessment.",
  '/ai-powered-pain-management': "How OPTM's AI & machine learning diagnose & treat chronic pain. 40+ biomarker precision medicine achieves 94%+ success. Healthcare innovation & AI diagnostics. No guesswork. Book assessment.",
  '/biomarker-diagnostics': "OPTM tests 40+ inflammatory & musculoskeletal biomarkers for precision diagnosis of chronic pain. Find your pain's root cause. AI diagnostics & inflammation testing. ₹990 assessment.",
  '/plant-based-muscle-healing-study': "Read OPTM's clinical research on plant-based compounds for muscle regeneration & sports injury recovery. Evidence-based results from Dr. Ganguly's team. Published & peer-reviewed.",
  '/spinepaintreatment': "Non-surgical spine pain treatment at OPTM. Slipped disc, spondylosis & stenosis treated with AI diagnostics + physiotherapy + phytotherapy. 94%+ success. Spine care across India.",

  '/biomusculoindex': "OPTM's BioMusculo Index measures your muscle biological age via AI biomarker analysis. Mobility & healthy aging assessment. Know your true musculoskeletal health in minutes. ₹990 assessment.",
  '/bio-musculo-index': "OPTM's BioMusculo Index measures your muscle biological age via AI biomarker analysis. Mobility & healthy aging assessment. Know your true musculoskeletal health in minutes. ₹990 assessment.",
  '/contact-us': "Contact OPTM Healthcare for non-surgical pain management & chronic pain relief. Visit our clinics in Delhi, Kolkata, and Panchkula for AI-guided biomarker diagnosis.",
  '/qi-spine-vs-optm': "Compare QI Spine Clinic vs OPTM Healthcare: approach, technology, conditions treated, and costs. QI Spine focuses on spine rehab; OPTM adds AI biomarker diagnostics and phyto-molecular therapy for full-body pain relief.",
  '/dpmc-vs-optm': "Compare Delhi Pain Management Centre (DPMC) vs OPTM Healthcare: treatment approach, technology, conditions, and costs. DPMC offers interventional procedures; OPTM provides AI biomarker diagnostics and drug-free phyto-molecular therapy.",
  '/jiva-ayurveda-vs-optm': "Compare Jiva Ayurveda vs OPTM Healthcare: approach, diagnostics, treatment methods, and costs. Jiva offers traditional Ayurveda; OPTM provides AI biomarker diagnostics and standardised phyto-molecular therapy for pain relief.",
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
  '/llmstxt': '/llms-txt',
  '/llms-txt': '/llms-txt',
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
  return p === '/' ? `${SITE_BASE_URL}/` : `${SITE_BASE_URL}${p}`;
}
