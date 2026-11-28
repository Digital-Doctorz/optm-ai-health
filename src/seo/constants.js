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
export const SITE_PHONE_RAW = '+919555955595';
export const SITE_FOUNDING_YEAR = 1999;

export const LOGO_URL =
  'https://optmhealthcare.com/images/brand/386566375_image.png';

export const DEFAULT_OG_IMAGE = LOGO_URL;
export const DEFAULT_OG_IMAGE_ALT =
  'OPTM Healthcare — Non-Surgical Pain Management & Chronic Pain Relief Clinics in India';

export const SOCIAL_PROFILES = [
  'https://www.facebook.com/OPTMHealthCare/',
  'https://www.linkedin.com/company/optm-health-care/',
  'https://www.instagram.com/optmhealthcare/',
  'https://www.youtube.com/@OPTMHealthcare',
  'https://www.crunchbase.com/organization/optm-health-care',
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
    phone: '+91-89815-38811',
    phoneRaw: '+918981538811',
    altPhone: '+91-8420-253-297',
    altPhoneRaw: '+918420253297',
    whatsapp: '919555955595',
    email: 'delhi@optmhealthcare.com',
    geo: { latitude: '28.5711', longitude: '77.2195' },
    hours: { opens: '10:00', closes: '19:00' },
    mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+South+Extension+Delhi',
    rating: { ratingValue: '4.9', reviewCount: '2000' },
    areaServed: [
      'New Delhi',
      'Delhi NCR',
      'South Delhi',
      'Central Delhi',
      'West Delhi',
      'North Delhi',
      'East Delhi',
      'South Extension',
      'Hauz Khas',
      'Greater Kailash',
      'Saket',
      'Lajpat Nagar',
      'Vasant Kunj',
      'Dwarka',
      'Gurgaon',
      'Noida',
      'Greater Noida',
      'Faridabad',
      'Ghaziabad',
    ],
    languages: ['Hindi', 'English', 'Bengali'],
    pageSlug: 'delhi',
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
    phone: '+91-82769-95388',
    phoneRaw: '+918276995388',
    whatsapp: '919555955595',
    email: 'kolkata@optmhealthcare.com',
    geo: { latitude: '22.5726', longitude: '88.3639' },
    hours: { opens: '10:00', closes: '20:00' },
    mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+Gariahat+Kolkata',
    rating: { ratingValue: '4.9', reviewCount: '2000' },
    // City-wide coverage: the clinic is in Gariahat, but the practice serves
    // patients from every Kolkata zone plus the adjoining municipalities.
    areaServed: [
      'Kolkata',
      'Howrah',
      'Bidhannagar',
      'New Town',
      'Rajarhat',
      'Dum Dum',
      'Barasat',
      'Barrackpore',
      'Sonarpur',
      'South Kolkata',
      'North Kolkata',
      'Central Kolkata',
      'East Kolkata',
      'West Kolkata',
      'Gariahat',
      'Ballygunge',
      'Dhakuria',
      'Tollygunge',
      'Jadavpur',
      'Lake Gardens',
      'Behala',
      'Bhowanipore',
      'Alipore',
      'Park Street',
      'Kasba',
      'Santoshpur',
      'Garia',
      'Baghajatin',
      'Bansdroni',
      'Salt Lake',
    ],
    languages: ['Bengali', 'Hindi', 'English'],
    pageSlug: 'kolkata',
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
    areaServed: [
      'Panchkula',
      'Chandigarh',
      'Mohali',
      'Zirakpur',
      'Kharar',
      'Pinjore',
      'Kalka',
      'Ambala',
      'Dera Bassi',
      'Sector 11 Panchkula',
      'Sector 7 Panchkula',
      'Mansa Devi Complex',
    ],
    languages: ['Punjabi', 'Hindi', 'English'],
    pageSlug: 'panchkula',
  },
};

/**
 * Phone to display for a route. City pages (and city-specific treatment
 * pages) use that clinic's own number so it matches their Google Business
 * Profile. Every other page — home, condition, appointment, blog, etc. —
 * uses the central hotline. Shared by the header, footer and sticky CTA so
 * the same rule cannot drift between components.
 */
export function getPhoneForPath(pathname = '') {
  const p = String(pathname).toLowerCase();
  const isCityPage = /(?:^|[/-])(?:delhi|kolkata|panchkula)(?:[/-]|$)/.test(p);
  if (!isCityPage) {
    return { isCityPage: false, clinic: null, phone: SITE_PHONE, phoneHref: `tel:${SITE_PHONE_RAW}` };
  }
  const key = p.includes('panchkula') ? 'panchkula' : p.includes('kolkata') ? 'kolkata' : 'delhi';
  const clinic = CLINICS[key] || CLINICS.delhi;
  return { isCityPage: true, clinic, phone: clinic.phone, phoneHref: `tel:${clinic.phoneRaw}` };
}

export const PHYSICIAN = {
  '@type': 'Physician',
  name: 'Dr. Apurba Ganguly',
  jobTitle: 'Chief Scientist & Founder',
  hasCredential: 'PhD Biochemistry',
  url: `${SITE_BASE_URL}/about-us`,
  sameAs: [
    
    'https://www.linkedin.com/in/dr-apurba-ganguly/',
    'https://www.crunchbase.com/organization/optm-health-care',
  ],
  award: 'Rose of Paracelsus Award (2005)',
  knowsAbout: [
    'Non-surgical orthopaedics',
    'Musculoskeletal medicine',
    'Pain management',
    'BioMusculo Index',
    'Advanced Phytotherapy',
    'AI-powered medical diagnosis',
    'Biomarker diagnostics',
    'Phyto-molecular therapy',
  ],
};



export const KEYWORDS_BY_PATH = {
  '/pain-management': "pain management India, non surgical pain treatment, chronic pain relief, AI diagnostics, joint pain management without surgery, chronic pain treatment options, non-invasive pain management, best non-surgical pain treatment in India, pain management near me, how to treat chronic pain without surgery, AI biomarker pain diagnosis, phytotherapy for pain, OPTM Healthcare reviews",
  '/pain-management-delhi': 'pain management Delhi, pain clinic South Extension Delhi, non surgical pain treatment Delhi, chronic pain relief Delhi, best pain management clinic Delhi, Dr Apurba Ganguly pain specialist Delhi, slipped disc treatment South Delhi, knee pain doctor Safdarjung, AI biomarker diagnosis Delhi, physiotherapy Delhi, OPTM Healthcare Delhi reviews, pain clinic near South Extension, best non surgical pain doctor Delhi, chronic knee pain treatment Delhi, back pain specialist South Delhi',
  '/pain-management-kolkata': 'pain management Kolkata, best pain clinic Gariahat, non surgical pain treatment Kolkata, chronic pain relief Kolkata, best pain management clinic Kolkata, Dr Apurba Ganguly Kolkata clinic, slipped disc treatment Rashbehari Avenue, knee pain doctor Gariahat, back pain treatment Kolkata, neck pain doctor Kolkata, AI biomarker diagnosis Kolkata, physiotherapy Kolkata, OPTM Healthcare Kolkata reviews, pain management doctor Kolkata Gariahat, chronic back pain specialist Kolkata, best joint pain specialist Kolkata, knee pain treatment Gariahat, back pain doctor Rashbehari Avenue, book appointment Kolkata pain clinic, top non-surgical pain doctor Kolkata',
  '/pain-management-panchkula': 'pain management Panchkula, pain clinic sector 11 Panchkula, non surgical pain treatment Panchkula, chronic pain relief Panchkula, best pain management clinic Panchkula, Dr Apurba Ganguly Panchkula clinic, slipped disc treatment Tricity, knee pain doctor Panchkula, back pain treatment Panchkula, neck pain doctor Panchkula, AI biomarker diagnosis Panchkula, physiotherapy Panchkula, OPTM Healthcare Panchkula reviews, pain management doctor Panchkula sector 11, chronic back pain specialist Panchkula',
  '/KneeOsteoarthritis': 'knee osteoarthritis treatment without surgery, non surgical knee treatment India, knee replacement alternative, reverse knee osteoarthritis naturally, knee pain relief without surgery India, best knee osteoarthritis specialist, cartilage regeneration knee, OPTM Healthcare knee OA, grade 2 3 4 knee OA treatment, arthritis pain relief, early symptoms of osteoarthritis, can knee OA be reversed without surgery, natural knee OA treatment OPTM, knee cartilage regeneration phytotherapy, avoid knee replacement Grade 3, OPTM 89% surgery avoidance knee OA',
  '/DegenerativeDiscDisease': 'degenerative disc disease treatment without surgery, slipped disc treatment India, herniated disc non surgical treatment, disc degeneration natural treatment, back pain from degenerative disc, best spine specialist India, avoid disc surgery India, spine care tips, best therapy for lower back pain, OPTM Healthcare disc treatment, degenerative disc disease natural cure, slipped disc healing without surgery, herniated disc phytotherapy India, L4 L5 disc bulge treatment non surgical',
  '/Sciatica': 'sciatica treatment without surgery India, sciatic nerve pain relief naturally, non surgical sciatica treatment, leg pain numbness treatment India, best sciatica specialist India, piriformis syndrome treatment, disc bulge sciatica relief, nerve pain relief, sciatica warning signs, OPTM Healthcare sciatica, sciatica pain relief exercises, how to cure sciatica permanently without surgery, sciatica treatment near me, leg pain from back natural treatment, piriformis vs sciatica symptoms',
  '/CervicalSpondylosis': 'cervical spondylosis treatment without surgery, neck pain treatment India, cervical disc disease natural treatment, non surgical neck pain relief, cervical radiculopathy treatment, best cervical spondylosis specialist, dizziness neck pain treatment, cervical pain relief, how poor posture causes neck pain, OPTM Healthcare cervical spine, cervical spondylosis natural treatment, neck stiffness cure without surgery, cervical radiculopathy non surgical, text neck treatment India, cervical spondylosis exercises',
  '/best-slipped-disc-treatment': 'slipped disc treatment Delhi, herniated disc treatment South Delhi, best disc specialist Delhi, non surgical spine treatment Delhi, slip disc pain relief L4 L5, back pain doctor Safdarjung, disc bulge treatment without surgery Delhi, spine care tips for office workers, best therapy for lower back pain, OPTM Healthcare Delhi disc treatment, slipped disc treatment near me, herniated disc non surgical cure, L4 L5 S1 disc treatment natural, disc bulge phytotherapy, OPTM slipped disc success rate',
  '/knee-joint-degeneration-therapy': 'knee degeneration treatment Delhi, knee osteoarthritis avoid replacement Delhi, best knee specialist South Extension, knee cartilage regeneration Delhi, bone on bone knee treatment without surgery Delhi, knee pain relief without replacement Delhi, grade 3 4 knee OA treatment Delhi, benefits of regenerative therapy, joint pain management Delhi, OPTM Healthcare Delhi knee, knee joint degeneration natural treatment, cartilage loss knee natural repair, avoid total knee replacement Delhi, OPTM knee cartilage regeneration protocol',
  '/chronic-back-pain-treatment': 'chronic back pain treatment Delhi, lower back pain specialist South Extension, non surgical back pain relief Delhi, chronic back pain root cause treatment Delhi, upper back pain treatment Delhi, slipped disc chronic back pain Delhi, back pain doctor Safdarjung, best therapy for lower back pain, best physiotherapy exercises for back pain, spine care tips for office workers, OPTM Healthcare back pain Delhi, chronic lower back pain cure without surgery, back pain root cause biomarker test, office worker back pain treatment Delhi, non surgical spinal decompression',
  '/frozen-shoulder-therapy': 'frozen shoulder treatment Delhi, adhesive capsulitis therapy South Extension, shoulder pain treatment without surgery Delhi, best frozen shoulder specialist Delhi, shoulder mobility exercises Delhi, frozen shoulder physiotherapy Delhi, restore shoulder range of motion Delhi, joint pain relief Delhi, physiotherapy for shoulder, OPTM Healthcare frozen shoulder, frozen shoulder cure without surgery, adhesive capsulitis natural treatment, shoulder stiffness treatment Delhi, frozen shoulder stages recovery time',
  '/sciatica-treatment': 'sciatica treatment Panchkula, sciatic nerve pain relief Chandigarh Tricity, leg pain numbness treatment Panchkula, non surgical sciatica treatment sector 11, best sciatica doctor Panchkula, piriformis syndrome treatment Panchkula, sciatica pain exercises Panchkula, nerve pain relief, understanding sciatica warning signs, sciatica treatment near Panchkula, non surgical nerve pain relief Tricity, leg pain radiating from back Panchkula',
  '/fibrosis-massage': 'fibrosis massage therapy Delhi, scar tissue treatment South Extension, internal scar tissue breakdown Delhi, post surgical fibrosis treatment Delhi, myofascial release therapy Delhi, fibrosis massage benefits Delhi, chronic pain scar tissue Delhi, physiotherapy Delhi, pain rehabilitation therapy, fibrosis massage near me, internal scar tissue removal without surgery, myofascial release for chronic pain, post surgery scar tissue therapy',
  '/varicose-vein-relief': 'varicose vein treatment Delhi, non surgical varicose vein relief South Extension, natural varicose vein treatment Delhi, spider vein treatment Delhi, chronic venous insufficiency treatment Delhi, best vein specialist Delhi, pain management Delhi, OPTM Healthcare varicose veins, varicose vein treatment without surgery, spider vein removal natural, chronic venous insufficiency phytotherapy, varicose veins cure without stripping',
  '/pcos-natural-treatment': 'PCOS natural treatment Delhi, PCOS specialist South Extension, hormone free PCOS relief Delhi, polycystic ovary syndrome natural treatment Delhi, PCOS without birth control Delhi, insulin resistance PCOS treatment Delhi, PCOS weight loss natural Delhi, wellness healthcare, lifestyle disorders management, OPTM Healthcare PCOS, PCOS cure without medication, insulin resistance natural treatment, PCOS phytotherapy India, hormone balance natural PCOS',
  '/urinary-incontinence-clinic': 'urinary incontinence treatment Delhi, bladder control problems South Extension, pelvic floor therapy Delhi, stress urinary incontinence treatment Delhi, overactive bladder natural treatment Delhi, urge incontinence relief Delhi, best incontinence specialist Delhi, wellness healthcare Delhi, urinary incontinence cure without surgery, bladder control exercises natural, pelvic floor dysfunction treatment, stress incontinence phytotherapy',
  '/clinic-for-ankle-heel-spur': 'heel spur treatment Kolkata, ankle pain relief Gariahat, plantar fasciitis treatment Kolkata, heel pain clinic Kolkata, bone spur foot treatment Kolkata, heel spur without surgery Kolkata, best podiatrist Kolkata OPTM, foot pain relief, joint pain management, plantar fasciitis treatment without surgery, heel spur natural cure, bone spur foot phytotherapy, ankle pain specialist Gariahat',
  '/osteoarthritis-clinic': 'osteoarthritis clinic Delhi, knee OA treatment South Extension, best osteoarthritis specialist Delhi, non surgical OA treatment Delhi, hip osteoarthritis treatment Delhi, hand osteoarthritis natural treatment Delhi, joint arthritis specialist Delhi, early symptoms of osteoarthritis, causes of long-term joint pain, OPTM Healthcare osteoarthritis clinic Delhi, osteoarthritis clinic near me, multi joint OA treatment India, hand knee hip OA non surgical',
  '/chronic-back-pain-treatment-kolkata': 'chronic back pain treatment Kolkata, lower back pain specialist Gariahat, non surgical back pain relief Kolkata, back pain treatment Kolkata, non-surgical back pain treatment in Kolkata, chronic back pain root cause treatment Kolkata, upper back pain treatment Kolkata, back pain doctor Rashbehari Avenue, chronic back pain specialist Kolkata, best therapy for lower back pain, spine care tips for office workers, physiotherapy back pain Kolkata, OPTM Healthcare back pain Kolkata, chronic back pain Kolkata non surgical, slipped disc specialist Gariahat',
  '/chronic-back-pain-treatment-panchkula': 'chronic back pain treatment Panchkula, lower back pain specialist sector 11, non surgical back pain relief Panchkula, chronic back pain root cause treatment Tricity, upper back pain treatment Panchkula, back pain doctor Chandigarh, best therapy for lower back pain, best physiotherapy exercises for back pain, OPTM Healthcare back pain Panchkula, chronic back pain Panchkula non surgical, lower back pain Tricity specialist, spinal pain management Chandigarh',
  '/frozen-shoulder-therapy-kolkata': 'frozen shoulder treatment Kolkata, adhesive capsulitis therapy Gariahat, shoulder pain treatment without surgery Kolkata, best frozen shoulder specialist Kolkata, shoulder mobility restoration Kolkata, frozen shoulder natural treatment Kolkata, joint pain relief Kolkata, physiotherapy Kolkata, OPTM Healthcare frozen shoulder Kolkata, frozen shoulder clinic Gariahat, adhesive capsulitis treatment Kolkata, shoulder mobility Kolkata non surgical',
  '/frozen-shoulder-therapy-panchkula': 'frozen shoulder treatment Panchkula, adhesive capsulitis therapy sector 11, shoulder pain treatment without surgery Panchkula, best frozen shoulder specialist Panchkula, shoulder mobility restoration Tricity, frozen shoulder natural treatment Chandigarh, joint pain relief Panchkula, physiotherapy Panchkula, OPTM Healthcare frozen shoulder Panchkula, frozen shoulder specialist Panchkula, shoulder pain Tricity non surgical',
  '/sciatica-treatment-delhi': 'sciatica treatment Delhi, sciatic nerve pain relief South Extension, leg pain numbness treatment Delhi, non surgical sciatica treatment Delhi, best sciatica doctor Delhi, piriformis syndrome treatment Delhi, sciatica pain relief without surgery Delhi, nerve pain relief, understanding sciatica symptoms, sciatica clinic South Extension, leg pain radiating from back Delhi, non surgical nerve decompression Delhi',
  '/sciatica-treatment-kolkata': 'sciatica treatment Kolkata, sciatica treatment without surgery Kolkata, sciatic nerve pain relief Gariahat, leg pain numbness treatment Kolkata, non surgical sciatica treatment Kolkata, best sciatica doctor Kolkata, piriformis syndrome treatment Gariahat, sciatica pain relief without surgery Kolkata, nerve pain relief, sciatica treatment options, sciatica specialist Gariahat, leg nerve pain treatment Kolkata',
  '/fibrosis-massage-delhi': 'fibrosis massage therapy Delhi, scar tissue treatment South Extension, internal scar tissue breakdown Delhi, post surgical fibrosis treatment Delhi, myofascial release therapy Delhi, fibrosis massage benefits Delhi, chronic pain scar tissue Delhi, physiotherapy Delhi, pain rehabilitation therapy, fibrosis treatment South Extension, scar tissue massage Delhi, post operative fibrosis therapy',
  '/fibrosis-massage-kolkata': 'fibrosis massage therapy Kolkata, scar tissue treatment Gariahat, internal scar tissue breakdown Kolkata, post surgical fibrosis treatment Kolkata, myofascial release therapy Kolkata, fibrosis massage benefits Kolkata, physiotherapy Kolkata, pain rehabilitation therapy, scar tissue therapy Gariahat, internal fibrosis treatment Kolkata, post surgery scar Kolkata',
  '/fibrosis-massage-safety': 'fibrosis massage safety guide, scar tissue massage risks, fibrosis therapy precautions, is fibrosis massage safe, contraindications fibrosis massage, fibrosis massage side effects, who should avoid fibrosis massage, physiotherapy safety, fibrosis massage contraindications, when not to get fibrosis massage, scar tissue therapy risks',
  '/varicose-vein-relief-delhi': 'varicose vein treatment Delhi, non surgical varicose vein relief South Extension, natural varicose vein treatment Delhi, spider vein treatment Delhi, chronic venous insufficiency treatment Delhi, best vein specialist Delhi, pain management Delhi, OPTM Healthcare varicose veins, varicose vein clinic South Extension, spider vein removal Delhi non surgical, venous insufficiency phytotherapy Delhi',
  '/varicose-vein-relief-kolkata': 'varicose vein treatment Kolkata, non surgical varicose vein relief Gariahat, natural varicose vein treatment Kolkata, spider vein treatment Kolkata, chronic venous insufficiency treatment Kolkata, best vein specialist Kolkata, pain management Kolkata, varicose vein clinic Gariahat, leg vein treatment Kolkata non surgical, venous insufficiency natural Kolkata',
  '/pcos-natural-treatment-delhi': 'PCOS natural treatment Delhi, PCOS specialist South Extension, hormone free PCOS relief Delhi, polycystic ovary syndrome natural treatment Delhi, PCOS without birth control Delhi, insulin resistance PCOS treatment Delhi, PCOS weight loss natural Delhi, wellness healthcare, lifestyle disorders management, OPTM Healthcare PCOS, PCOS treatment South Extension, insulin resistance natural Delhi, hormone balance without pills Delhi',
  '/pcos-natural-treatment-kolkata': 'PCOS natural treatment Kolkata, PCOS specialist Gariahat, hormone free PCOS relief Kolkata, polycystic ovary syndrome natural treatment Kolkata, PCOS without birth control Kolkata, insulin resistance PCOS treatment Kolkata, wellness healthcare, lifestyle disorders Kolkata, PCOS clinic Gariahat, natural hormone balance Kolkata, PCOS weight loss Kolkata non medical',
  '/pcos-natural-treatment-panchkula': 'PCOS natural treatment Panchkula, PCOS specialist sector 11, hormone free PCOS relief Panchkula, polycystic ovary syndrome natural treatment Panchkula, PCOS without birth control Tricity, insulin resistance PCOS treatment Chandigarh, wellness healthcare, lifestyle disorders Panchkula, PCOS treatment Tricity, hormone balance Panchkula natural, insulin resistance Chandigarh',
  '/urinary-incontinence-clinic-delhi': 'urinary incontinence treatment Delhi, bladder control problems South Extension, pelvic floor therapy Delhi, stress urinary incontinence treatment Delhi, overactive bladder natural treatment Delhi, urge incontinence relief Delhi, best incontinence specialist Delhi, wellness healthcare Delhi, bladder control South Extension, pelvic floor exercises Delhi, stress incontinence treatment non surgical Delhi',
  '/urinary-incontinence-clinic-kolkata': 'urinary incontinence treatment Kolkata, bladder control problems Gariahat, pelvic floor therapy Kolkata, stress urinary incontinence treatment Kolkata, overactive bladder natural treatment Kolkata, urge incontinence relief Kolkata, wellness healthcare Kolkata, incontinence clinic Gariahat, bladder control Kolkata natural, pelvic floor therapy Kolkata',
  '/urinary-incontinence-clinic-panchkula': 'urinary incontinence treatment Panchkula, bladder control problems sector 11, pelvic floor therapy Panchkula, stress urinary incontinence treatment Tricity, overactive bladder natural treatment Chandigarh, urge incontinence relief Panchkula, wellness healthcare, urinary incontinence Tricity, bladder control Panchkula, pelvic floor Chandigarh',
  '/clinic-for-ankle-heel-spur-kolkata': 'heel spur treatment Kolkata, ankle pain relief Gariahat, plantar fasciitis treatment Kolkata, heel pain clinic Kolkata, bone spur foot treatment Kolkata, heel spur without surgery Kolkata, best podiatrist Kolkata OPTM, foot pain relief, joint pain management, plantar fasciitis Gariahat treatment, heel spur natural Kolkata, foot specialist South Kolkata',
  '/clinic-for-ankle-heel-spur-delhi': 'heel spur treatment Delhi, ankle pain relief South Extension, plantar fasciitis treatment Delhi, heel pain clinic Delhi, bone spur foot treatment Delhi, heel spur without surgery Delhi, best foot specialist Delhi OPTM, foot pain relief, joint pain management, plantar fasciitis South Delhi, heel spur natural Delhi, bone spur treatment non surgical Delhi',
  '/clinic-for-ankle-heel-spur-panchkula': 'heel spur treatment Panchkula, ankle pain relief sector 11, plantar fasciitis treatment Panchkula, heel pain clinic Chandigarh Tricity, bone spur foot treatment Panchkula, heel spur without surgery Panchkula, foot pain relief, joint pain management, plantar fasciitis Tricity, heel spur Panchkula natural, foot pain sector 11',
  '/AIPoweredDiagnosis': 'AI pain diagnosis India, machine learning musculoskeletal diagnosis, AI biomarker analysis pain, smart pain detection technology, artificial intelligence healthcare India, OPTM BioMusculo Index AI, precision medicine pain management, 60 biomarker AI analysis, AI-based pain diagnosis solutions, advanced healthcare technologies India, how AI diagnoses chronic pain, machine learning biomarker analysis, AI blood test for pain root cause, OPTM AI diagnosis accuracy, precision medicine pain clinic India',
  '/AdvancedPhytotherapy': 'advanced phytotherapy India, plant based pain treatment, Ayurvedic scientific treatment India, natural anti-inflammatory therapy, phyto-molecular medicine, evidence based herbal treatment, boswellia curcumin clinical, OPTM proprietary phytotherapy, how to reduce inflammation naturally, natural pain relief, phytotherapy vs Ayurveda, AKBA boswellia clinical evidence, curcumin phospholipid complex, phyto-molecular knee treatment, standardized phytomedicine India',
  '/biomarker-diagnostics': 'biomarker diagnostics pain management, precision medicine pain India, inflammatory biomarker blood test, musculoskeletal biomarker panel, cytokine testing pain India, oxidative stress biomarkers, OPTM 60 biomarker panel, root cause pain diagnosis blood test, AI diagnostics, inflammation testing, blood biomarkers for chronic pain, 60 biomarker panel cost India, cytokine panel musculoskeletal, muscle enzyme biomarkers pain, cartilage degradation markers blood test',
  '/plant-based-muscle-healing-study': 'plant based muscle healing study, phytotherapy clinical research India, natural muscle regeneration research, OPTM clinical study results, phyto-molecular muscle repair, evidence based phytotherapy India, muscle degeneration reversal study, muscle pain relief, sports injury recovery, fitness recovery research, phytotherapy clinical trial results, muscle regeneration botanical compounds, OPTM research publications phytotherapy',
  '/OurProcess': 'OPTM treatment process steps, non surgical pain treatment journey, AI guided pain therapy protocol, biomarker to recovery process, how OPTM works step by step, 4 step pain treatment plan, OPTM patient journey, from diagnosis to recovery, pain rehabilitation therapy, holistic pain management, OPTM 4 step protocol explained, biomarker assessment to recovery, AI diagnosis treatment workflow, personalized pain treatment plan OPTM',
  '/PatientStories': 'OPTM patient success stories, pain treatment testimonials India, real patient results non surgical, knee pain recovery stories, back pain cured testimonials, slipped disc healed naturally, OPTM Healthcare reviews and ratings, before after pain treatment, chronic pain relief success, OPTM patient reviews video, knee OA reversal testimonial, slipped disc non surgical recovery story, frozen shoulder cured testimonial, chronic back pain success OPTM',
  '/patient-stories': 'OPTM patient success stories, pain treatment testimonials India, real patient results non surgical, knee pain recovery stories, slipped disc healed naturally, OPTM Healthcare reviews, avoid surgery testimonials India, chronic pain relief success stories, real patient video testimonials OPTM, before after X-ray proof OPTM, surgery avoidance stories India',
  '/AboutUs': 'Dr Apurba Ganguly OPTM founder, about OPTM Healthcare India, pain management expert PhD Biochemistry, Rose of Paracelsus award winner, 35 years pain research, OPTM Healthcare story, best pain doctor India non surgical, wellness healthcare, advanced healthcare technologies India, OPTM Healthcare history, Dr Ganguly biography, Rose of Paracelsus award meaning, 35 years pain research experience, non surgical pain pioneer India',
  '/Expertise': 'OPTM Healthcare expertise, pain management specialists India, non surgical orthopaedics experts, AI diagnostics expertise, phytotherapy research team, Dr Apurba Ganguly qualifications, OPTM medical team India, orthopedic care, healthcare innovation India, OPTM doctors qualifications, pain specialist team India, AI biomarker expertise, phytotherapy research credentials',
  '/blog': 'pain management blog India, non surgical pain relief articles, chronic pain self help tips, OPTM Healthcare blog, knee pain exercises guide, back pain prevention tips, natural pain management blog, musculoskeletal health blog India, wellness tips, stress management, lifestyle disorders, mental wellness pain connection, knee pain blog India, back pain articles non surgical, chronic pain management tips blog',
  '/treatments': 'conditions treated at OPTM, non surgical pain treatment list, knee pain back pain sciatica treatment, arthritis disc disease frozen shoulder treatment, all pain conditions India, OPTM treatment for 30 conditions, drug free pain relief options, pain therapy, non-invasive pain management, holistic pain treatment, 30 conditions treated non surgically OPTM, comprehensive pain treatment list, all musculoskeletal conditions OPTM',
  '/SpinePainTreatment': 'spine pain treatment India, non surgical spine care, slipped disc treatment specialist, spinal stenosis treatment without surgery, back pain spine specialist, degenerative spine disease treatment, OPTM spine health protocol, spine care tips for office workers, physiotherapy spine, back pain relief, non surgical spinal treatment India, slipped disc specialist India, spinal stenosis natural cure, degenerative spine phytotherapy',
  '/Research': 'OPTM Healthcare research publications, phytotherapy clinical studies, pain management research India, biomarker diagnostics research, non surgical treatment evidence, Dr Apurba Ganguly publications, musculoskeletal outcomes research, regenerative therapy research, healthcare research India, OPTM clinical trials, peer reviewed phytotherapy research, biomarker diagnostic studies, NIH indexed publications OPTM',
  '/Services': 'OPTM Healthcare services list, pain treatment services Delhi Kolkata Panchkula, AI biomarker diagnosis service, phytotherapy treatment service, non surgical pain management programs, OPTM comprehensive care services, pain therapy, rehabilitation, physiotherapy services, OPTM assessment cost, biomarker test price, phytotherapy treatment packages, non surgical pain programs India',
  '/non-surgical-pain-management': 'non surgical pain management India, pain treatment without surgery, alternatives to surgery for pain, natural pain management strategies, drug free pain relief India, non invasive pain treatment, surgery alternative for back pain knee pain, OPTM non surgical protocol, pain therapy, best non-surgical pain treatment in India, joint pain management without surgery, holistic pain management, physiotherapy, pain management without surgery options, non surgical chronic pain relief, alternatives to knee replacement',
  '/natural-pain-relief': 'best natural remedy for joint pain West Bengal, natural joint pain relief clinic Ballygunge, phytomedicine joint therapy cost Kolkata, natural pain relief India, evidence based natural pain treatment, non drug pain management, herbal pain relief clinically proven, plant based pain relief, natural anti inflammatory treatment, OPTM natural protocol, how to reduce inflammation naturally, best foods for joint health, holistic pain management, drug free chronic pain management',
  '/chronic-pain-treatment': 'chronic pain treatment India, chronic pain root cause specialist, end chronic pain naturally, long term pain relief without drugs, chronic back pain knee pain treatment, chronic pain syndrome treatment, fibromyalgia treatment India, OPTM chronic pain protocol, how chronic pain affects mental health, chronic pain treatment options, sleep problems caused by chronic pain, long-term effects of untreated pain, difference between acute and chronic pain, mental wellness for chronic pain patients, stress management, chronic pain root cause biomarker, persistent pain syndrome natural treatment',
  '/ai-powered-pain-management': 'AI powered pain management India, machine learning pain diagnosis, smart pain treatment technology, artificial intelligence healthcare pain, precision medicine chronic pain, OPTM AI platform BioMusculo Index, computer aided pain diagnosis, AI diagnostics, AI-based pain diagnosis solutions, advanced healthcare technologies India, biomarker diagnostics, AI in orthopedics India, machine learning musculoskeletal, precision medicine pain clinic, AI healthcare India pain management',
  '/ai-pain-diagnosis-test': 'free AI pain assessment test, online pain diagnosis India, find root cause of pain test, pain score calculator, AI pain analysis free, biomarker pain test online, OPTM free pain evaluation, what is causing my pain test, AI diagnostics, healthcare technology, online pain quiz free, self assessment pain tool, pain root cause finder AI, biomarker test online booking',
  '/sitemap': 'OPTM Healthcare sitemap, all treatment pages OPTM, pain clinic location pages, knee pain back pain condition pages, OPTM website directory, pain management resources, OPTM site map all pages, treatment page list OPTM, clinic location directory',
  '/BioMusculoIndex': 'BioMusculo Index OPTM, BMI biological muscle age, AI musculoskeletal health score, muscle health assessment India, biological vs chronological age muscle, OPTM BioMusculo Index test, muscle degeneration early detection, mobility assessment, healthy aging, fitness recovery, how to improve mobility naturally, biological muscle age test, muscle health score AI, BioMusculo Index vs BMI, mobility assessment India, biological aging muscle test',
  '/bio-musculo-index': 'BioMusculo Index OPTM, BMI biological muscle age, AI musculoskeletal health score, muscle health assessment India, biological vs chronological age muscle, OPTM BioMusculo Index test, muscle degeneration early detection, mobility assessment, healthy aging, fitness recovery, how to improve mobility naturally, biological muscle age test, muscle health score AI, BioMusculo Index vs BMI, mobility assessment India',
  '/knee-pain': 'knee pain treatment India, knee pain without surgery, best knee pain specialist, knee pain causes and treatment, chronic knee pain relief, knee pain doctor Delhi Kolkata Panchkula, knee pain exercises, when to see doctor for knee pain, OPTM knee protocol, natural treatment for knee pain, how obesity affects knee joints, lifestyle changes to prevent joint pain, orthopedic care, sports injury knee, knee pain relief home remedies, sudden knee pain no injury, knee pain climbing stairs treatment, inner knee pain treatment, outer knee pain causes',
  '/non-surgical-knee-guide': 'non surgical knee treatment guide, avoid knee replacement naturally, knee OA treatment without surgery, complete knee care guide, knee preservation protocol, save your knees without surgery, OPTM knee guide India, natural treatment for knee pain, bone health, healthy aging, how to improve mobility naturally, joint pain management without surgery, knee preservation guide, avoid knee surgery naturally, non surgical knee care complete guide, knee joint preservation protocol',
  '/knee-osteoarthritis': 'knee osteoarthritis treatment without surgery, natural knee OA reversal, reverse knee arthritis naturally, cartilage regeneration for knees, knee bone on bone treatment without replacement, grade 2 3 4 knee OA treatment, best knee OA treatment India, OPTM osteoarthritis protocol, arthritis pain relief, early symptoms of osteoarthritis, best exercises for arthritis patients, best foods for joint health, causes of long-term joint pain, can knee osteoarthritis be reversed, knee OA reversal without surgery, Grade 3 knee OA non surgical, cartilage regeneration phytotherapy, OPTM knee OA 96% success',
  '/knee-oa-natural-treatment': 'osteoarthritis natural treatment near me, osteoarthritis natural treatment near me Kolkata, osteoarthritis treatment without surgery Kolkata, natural knee OA treatment India, knee osteoarthritis natural cure, phytotherapy for knee osteoarthritis, reverse knee arthritis with plants, knee OA molecular treatment, pharmaceutical grade botanicals knee, OPTM natural OA protocol, natural treatment for knee pain, best knee pain non-surgical therapy in Salt Lake, chronic knee pain treatment Esplanade Kolkata, AKBA boswellia knee OA, curcumin knee arthritis treatment',
  '/cartilage-regeneration-knee': 'cartilage regeneration knee naturally, knee cartilage repair without surgery, rebuild knee cartilage naturally, non surgical cartilage regeneration, stimulate cartilage growth naturally, knee chondral defect treatment, OPTM cartilage regeneration protocol, 96 percent success cartilage repair, benefits of regenerative therapy, regenerative medicine knee, sports injury recovery, knee cartilage regrowth natural, chondral defect treatment non surgical, stimulate cartilage cells naturally, OPTM 96% cartilage regeneration',
  '/avoid-knee-replacement': 'avoid knee replacement naturally, how to avoid knee surgery, knee replacement alternative India, non surgical alternative to knee replacement, save your knee from replacement, avoid total knee arthroplasty, OPTM 89 percent avoid surgery protocol, natural treatment for knee pain, bone health, joint pain management without surgery, knee replacement alternative non surgical, avoid TKR naturally, 89% avoid knee replacement OPTM, knee preservation vs replacement, natural alternative to knee surgery',
  '/knee-pain-treatment': 'knee pain treatment Delhi, best knee specialist South Extension, non surgical knee treatment Delhi, avoid knee replacement Delhi, knee osteoarthritis doctor Delhi, knee pain relief without surgery Delhi, orthopedic care Delhi, natural treatment for knee pain, OPTM Healthcare Delhi knee clinic, knee pain clinic South Extension, best knee doctor Delhi non surgical, knee OA specialist Delhi, knee pain treatment near me Delhi',
  '/knee-pain-treatment-delhi': 'knee pain treatment Delhi, knee pain specialist South Extension, non surgical knee treatment Delhi, avoid knee replacement Delhi, knee osteoarthritis Delhi, cartilage damage treatment Delhi, AI knee diagnostics Delhi',
  '/phytotherapy-knee-pain': 'phytotherapy for knee pain, plant based knee treatment, AKBA boswellia knee pain, curcumin for knee osteoarthritis, phyto-molecular knee therapy, natural knee inflammation treatment, clinical herbal knee protocol, OPTM knee phytotherapy, how to reduce inflammation naturally, natural treatment for knee pain, anti-inflammatory treatment, boswellia curcumin knee protocol, AKBA knee inflammation, phyto-molecular knee osteoarthritis, clinical grade phytotherapy knee',
  '/knee-bursitis': 'knee bursitis treatment without surgery, prepatellar bursitis relief naturally, pes anserine bursitis treatment, knee bursitis natural anti-inflammatory, swollen knee natural treatment, housemaid knee treatment, OPTM knee bursitis protocol, knee pain relief, joint pain management, inflammation reduction, prepatellar bursitis natural cure, pes anserine bursitis phytotherapy, swollen knee treatment non surgical, housemaid knee natural remedy',
  '/knee-tendonitis': 'knee tendonitis treatment without surgery, patellar tendonitis natural relief, quadriceps tendonitis treatment, jumpers knee treatment natural, knee tendon degeneration repair, tendinosis knee treatment, chronic knee tendon pain relief, OPTM tendon protocol, sports injury recovery, muscle pain relief, patellar tendonitis phytotherapy, jumper knee natural treatment, quadriceps tendonosis non surgical, chronic tendon pain phytotherapy',
  '/knee-cartilage-damage': 'knee cartilage damage treatment naturally, chondromalacia patella treatment without surgery, cartilage injury knee repair, knee articular cartilage damage treatment, grade 2 3 4 cartilage damage, knee cartilage thinning treatment, OPTM cartilage repair protocol, non surgical cartilage knee, bone health, regenerative therapy knee, chondromalacia natural treatment, articular cartilage damage phytotherapy, knee cartilage thinning reversal, cartilage injury non surgical repair',
  '/knee-cartilage-repair': 'knee cartilage repair without surgery India, regenerate knee cartilage naturally, non surgical cartilage restoration, knee chondral defect repair, cartilage healing supplement protocol, stimulate cartilage growth knee, OPTM cartilage regeneration India, benefits of regenerative therapy, knee pain relief, sports injury recovery, chondral defect repair natural, articular cartilage restoration non surgical, knee cartilage healing protocol, stimulate chondrocytes naturally',
  '/knee-oa-reversal': 'reverse knee osteoarthritis naturally, knee OA reversal clinical protocol, can you reverse knee arthritis, osteoarthritis reversal without surgery, knee cartilage regrowth protocol, clinical knee OA treatment India, OPTM reversal protocol 96 success, early symptoms of osteoarthritis, arthritis pain relief, natural treatment for knee pain, knee OA reversal protocol, osteoarthritis reversal clinical trial, reverse knee arthritis naturally protocol, Grade 2 3 OA reversal',
  '/regenerative-medicine': 'regenerative medicine for joints naturally, non surgical regenerative treatment India, natural tissue regeneration therapy, regenerative phytotherapy joints, cartilage regeneration without injections, muscle tissue regeneration natural, OPTM natural regenerative medicine, benefits of regenerative therapy, joint pain management without surgery, how to improve mobility naturally, causes of long-term joint pain, sports injury recovery, fitness recovery, bone health, healthy aging, natural regenerative therapy India, phytotherapy regenerative medicine, tissue regeneration plant compounds, non injection regenerative treatment',
  '/non-surgical-treatments': 'non surgical pain treatments India, all treatment options at OPTM, pain relief without surgery list, non invasive pain treatment India, drug free therapy options, conditions treated without surgery, OPTM complete treatment directory, pain therapy, joint pain management without surgery, best non-surgical pain treatment in India, non-invasive pain management solutions, holistic pain management, all non surgical treatments list, OPTM treatment menu, 30 conditions non surgical',
  '/Dr-Apurba-Ganguly': 'Dr Apurba Ganguly OPTM founder, pain management specialist India, PhD Biochemistry pain research, Rose of Paracelsus award, 35 years musculoskeletal expertise, best pain doctor India, OPTM Healthcare founder profile, non surgical pain expert, healthcare innovation, wellness advocate, Dr Ganguly PhD Biochemistry, Rose of Paracelsus 2005, 35 years pain research, best non surgical pain doctor India, OPTM founder biography, Dr Apurba Ganguly publications',
  '/dr-apurba-ganguly': 'Dr Apurba Ganguly OPTM founder, pain management specialist India, PhD Biochemistry pain research, Rose of Paracelsus award, 35 years musculoskeletal expertise, best pain doctor India, OPTM Healthcare founder profile, non surgical pain expert, healthcare innovation, wellness advocate, Dr Ganguly biography, Rose of Paracelsus award winner, PhD Biochemistry, non surgical pain pioneer',
  '/delhi': 'OPTM Healthcare Delhi, pain management clinic South Extension, non surgical treatment Delhi, best pain clinic Delhi, knee pain back pain treatment South Delhi, AI diagnostics Delhi phytotherapy, Dr Apurba Ganguly Delhi clinic, pain specialist Safdarjung Delhi, chronic pain relief Delhi, physiotherapy Delhi, orthopedic care Delhi, OPTM Delhi South Extension address, pain clinic near South Extension, best pain doctor Delhi, AI biomarker test Delhi, phytotherapy clinic Delhi, book appointment pain clinic Delhi, consult knee specialist Delhi, non-surgical spine treatment Delhi, top-rated pain clinic South Delhi, same-week appointment Delhi pain clinic',
  '/kolkata': 'osteoarthritis natural treatment near me Kolkata, best knee pain non-surgical therapy in Salt Lake, joint pain specialist Salt Lake City Kolkata, spine care rehabilitation New Town Kolkata, chronic knee pain treatment Esplanade Kolkata, natural joint pain relief clinic Ballygunge, non-surgical spine treatment near me Howrah, spondylitis pain relief Kolkata reviews, knee pain treatment Kolkata, back pain treatment Kolkata, joint pain treatment Kolkata, knee pain specialist Kolkata, pain clinic Kolkata, best pain clinic Kolkata, arthritis treatment Kolkata, knee osteoarthritis treatment Kolkata, sciatica treatment Kolkata, slipped disc treatment Kolkata, neck pain doctor Kolkata, knee replacement alternative Kolkata, phytotherapy Kolkata, pain clinic Gariahat, knee pain treatment South Kolkata, knee pain doctor New Town, knee pain clinic Ballygunge, book appointment pain clinic Kolkata, consult knee specialist Kolkata, non-surgical spine treatment Kolkata, top-rated pain clinic Gariahat, same-week appointment Kolkata pain clinic',
  '/panchkula': 'OPTM Healthcare Panchkula, pain management clinic sector 11, non surgical treatment Panchkula, best pain clinic Panchkula, knee pain back pain treatment Tricity, AI diagnostics Panchkula phytotherapy, pain specialist sector 11 Panchkula Chandigarh, chronic pain relief Panchkula, physiotherapy Panchkula, OPTM Panchkula sector 11 address, pain clinic near sector 11, Tricity pain management, best pain specialist Chandigarh, AI biomarker Panchkula',
  '/kolkata-osteoarthritis-clinic': 'osteoarthritis treatment without surgery Kolkata, osteoarthritis natural treatment near me Kolkata, effective osteoarthritis treatment Kolkata 2026, joint pain specialist Salt Lake City Kolkata, osteoarthritis clinic Kolkata, knee pain specialist Kolkata, knee pain clinic Gariahat, arthritis treatment Kolkata, knee replacement alternative Kolkata, non surgical knee pain treatment Kolkata, knee OA clinic Gariahat, arthritis specialist Kolkata non surgical',
  '/contact-us': 'contact optm healthcare, pain clinic contact, optm phone number, optm address, optm delhi clinic, optm kolkata clinic, optm panchkula clinic, book appointment pain clinic, OPTM Healthcare phone, book consultation OPTM, pain clinic appointment booking, OPTM contact number +91-9555-9555-95',
  '/qi-spine-vs-optm': 'QI Spine alternative, QI Spine vs OPTM, best spine clinic India comparison, non-surgical spine treatment comparison, QI Spine Clinic review vs OPTM, AI diagnostics vs DSA, phyto-molecular therapy vs physiotherapy, OPTM vs QI Spine for back pain, best non-surgical pain treatment in India, QI Spine vs OPTM which is better, spine clinic comparison India, DSA vs AI biomarker, physiotherapy vs phytotherapy',
  '/services': 'OPTM Healthcare services, AI biomarker diagnosis service, advanced phytotherapy treatment, non surgical pain management programs, physiotherapy rehabilitation, knee osteoarthritis treatment, slipped disc treatment, frozen shoulder therapy, sciatica treatment, chronic back pain treatment, pain clinic Delhi Kolkata Panchkula, non invasive pain treatment India, drug free pain relief, OPTM assessment booking',
  '/about-us': 'about OPTM Healthcare, Dr Apurba Ganguly founder, pain management expert India, PhD Biochemistry pain research, Rose of Paracelsus award, 35 years musculoskeletal expertise, non surgical pain pioneer India, AI diagnostics phytotherapy clinic, OPTM Healthcare story, best pain doctor India, wellness healthcare, advanced healthcare technologies India',
  '/aboutus': 'about OPTM Healthcare, Dr Apurba Ganguly founder, pain management expert India, PhD Biochemistry pain research, Rose of Paracelsus award, 35 years musculoskeletal expertise, non surgical pain pioneer India, AI diagnostics phytotherapy clinic, OPTM Healthcare story, best pain doctor India, wellness healthcare, advanced healthcare technologies India',
  '/our-process': 'OPTM treatment process steps, non surgical pain treatment journey, AI guided pain therapy protocol, biomarker to recovery process, how OPTM works step by step, 4 step pain treatment plan, OPTM patient journey, from diagnosis to recovery, pain rehabilitation therapy, holistic pain management, OPTM 4 step protocol explained, biomarker assessment to recovery, AI diagnosis treatment workflow',
  '/ourprocess': 'OPTM treatment process steps, non surgical pain treatment journey, AI guided pain therapy protocol, biomarker to recovery process, how OPTM works step by step, 4 step pain treatment plan, OPTM patient journey, from diagnosis to recovery, pain rehabilitation therapy, holistic pain management, OPTM 4 step protocol explained, biomarker assessment to recovery, AI diagnosis treatment workflow',
  '/patientstories': 'OPTM patient success stories, pain treatment testimonials India, real patient results non surgical, knee pain recovery stories, back pain cured testimonials, slipped disc healed naturally, OPTM Healthcare reviews, avoid surgery testimonials India, chronic pain relief success stories, real patient video testimonials OPTM, before after X-ray proof OPTM, surgery avoidance stories India',
  '/expertise': 'OPTM Healthcare expertise, pain management specialists India, non surgical orthopaedics experts, AI diagnostics expertise, phytotherapy research team, Dr Apurba Ganguly qualifications, OPTM medical team India, orthopedic care, healthcare innovation India, OPTM doctors qualifications, pain specialist team India, AI biomarker expertise, phytotherapy research credentials',
  '/research': 'OPTM Healthcare research publications, phytotherapy clinical studies, pain management research India, biomarker diagnostics research, non surgical treatment evidence, Dr Apurba Ganguly publications, musculoskeletal outcomes research, regenerative therapy research, healthcare research India, OPTM clinical trials, peer reviewed phytotherapy research, biomarker diagnostic studies, NIH indexed publications OPTM',
  '/sciatica': 'sciatica treatment without surgery India, sciatic nerve pain relief naturally, non surgical sciatica treatment, leg pain numbness treatment India, best sciatica specialist India, piriformis syndrome treatment, disc bulge sciatica relief, nerve pain relief, sciatica warning signs, OPTM Healthcare sciatica, sciatica pain relief exercises, how to cure sciatica permanently without surgery, sciatica treatment near me, leg pain from back natural treatment, piriformis vs sciatica symptoms',
  '/cervical-spondylosis': 'cervical spondylosis treatment without surgery, neck pain treatment India, cervical disc disease natural treatment, non surgical neck pain relief, cervical radiculopathy treatment, best cervical spondylosis specialist, dizziness neck pain treatment, cervical pain relief, how poor posture causes neck pain, OPTM Healthcare cervical spine, cervical spondylosis natural treatment, neck stiffness cure without surgery, cervical radiculopathy non surgical, text neck treatment India, cervical spondylosis exercises',
  '/cervicalspondylosis': 'cervical spondylosis treatment without surgery, neck pain treatment India, cervical disc disease natural treatment, non surgical neck pain relief, cervical radiculopathy treatment, best cervical spondylosis specialist, dizziness neck pain treatment, cervical pain relief, how poor posture causes neck pain, OPTM Healthcare cervical spine, cervical spondylosis natural treatment, neck stiffness cure without surgery, cervical radiculopathy non surgical, text neck treatment India, cervical spondylosis exercises',
  '/advanced-phytotherapy': 'advanced phytotherapy India, plant based pain treatment, Ayurvedic scientific treatment India, natural anti-inflammatory therapy, phyto-molecular medicine, evidence based herbal treatment, boswellia curcumin clinical, OPTM proprietary phytotherapy, how to reduce inflammation naturally, natural pain relief, phytotherapy vs Ayurveda, AKBA boswellia clinical evidence, curcumin phospholipid complex, phyto-molecular knee treatment, standardized phytomedicine India',
  '/advancedphytotherapy': 'advanced phytotherapy India, plant based pain treatment, Ayurvedic scientific treatment India, natural anti-inflammatory therapy, phyto-molecular medicine, evidence based herbal treatment, boswellia curcumin clinical, OPTM proprietary phytotherapy, how to reduce inflammation naturally, natural pain relief, phytotherapy vs Ayurveda, AKBA boswellia clinical evidence, curcumin phospholipid complex, phyto-molecular knee treatment, standardized phytomedicine India',
  '/ai-powered-diagnosis': 'AI pain diagnosis India, machine learning musculoskeletal diagnosis, AI biomarker analysis pain, smart pain detection technology, artificial intelligence healthcare India, OPTM BioMusculo Index AI, precision medicine pain management, 60 biomarker AI analysis, AI-based pain diagnosis solutions, advanced healthcare technologies India, how AI diagnoses chronic pain, machine learning biomarker analysis, AI blood test for pain root cause, OPTM AI diagnosis accuracy, precision medicine pain clinic India',
  '/aipowereddiagnosis': 'AI pain diagnosis India, machine learning musculoskeletal diagnosis, AI biomarker analysis pain, smart pain detection technology, artificial intelligence healthcare India, OPTM BioMusculo Index AI, precision medicine pain management, 60 biomarker AI analysis, AI-based pain diagnosis solutions, advanced healthcare technologies India, how AI diagnoses chronic pain, machine learning biomarker analysis, AI blood test for pain root cause, OPTM AI diagnosis accuracy, precision medicine pain clinic India',
  '/fibrosis-therapy': 'fibrosis therapy India, internal scar tissue treatment, myofascial release therapy, post surgical fibrosis treatment, scar tissue breakdown without surgery, chronic pain scar tissue, fibrosis massage benefits, pain rehabilitation therapy, physiotherapy fibrosis, OPTM fibrosis therapy, natural scar tissue treatment India, fibrosis relief Delhi Kolkata Panchkula, internal fibrosis treatment, post operative fibrosis physiotherapy',
  '/fibrosistherapy': 'fibrosis therapy India, internal scar tissue treatment, myofascial release therapy, post surgical fibrosis treatment, scar tissue breakdown without surgery, chronic pain scar tissue, fibrosis massage benefits, pain rehabilitation therapy, physiotherapy fibrosis, OPTM fibrosis therapy, natural scar tissue treatment India, fibrosis relief Delhi Kolkata Panchkula, internal fibrosis treatment, post operative fibrosis physiotherapy',
  '/spine-pain-treatment': 'spine pain treatment India, non surgical spine care, slipped disc treatment specialist, spinal stenosis treatment without surgery, back pain spine specialist, degenerative spine disease treatment, OPTM spine health protocol, spine care tips for office workers, physiotherapy spine, back pain relief, non surgical spinal treatment India, slipped disc specialist India, spinal stenosis natural cure, degenerative spine phytotherapy',
  '/spinepaintreatment': 'spine pain treatment India, non surgical spine care, slipped disc treatment specialist, spinal stenosis treatment without surgery, back pain spine specialist, degenerative spine disease treatment, OPTM spine health protocol, spine care tips for office workers, physiotherapy spine, back pain relief, non surgical spinal treatment India, slipped disc specialist India, spinal stenosis natural cure, degenerative spine phytotherapy',
  '/delhi-osteoarthritis-clinic': 'osteoarthritis clinic Delhi, knee OA treatment South Extension, best osteoarthritis specialist Delhi, non surgical OA treatment Delhi, hip osteoarthritis treatment Delhi, hand osteoarthritis natural treatment Delhi, joint arthritis specialist Delhi, early symptoms of osteoarthritis, causes of long-term joint pain, OPTM Healthcare osteoarthritis clinic Delhi, osteoarthritis clinic near me, multi joint OA treatment India, hand knee hip OA non surgical',
  '/avoid-knee-surgery-protocol': 'avoid knee surgery protocol, knee replacement alternative India, non surgical knee preservation protocol, OPTM avoid knee surgery, grade 2 3 4 knee OA treatment without surgery, knee cartilage regeneration phytotherapy, 89 percent avoid knee replacement, bone on bone knee treatment natural, knee pain without surgery India, avoid total knee arthroplasty, knee preservation therapy OPTM, non invasive knee treatment Delhi Kolkata Panchkula',
  '/biomusculoindex': 'BioMusculo Index OPTM, BMI biological muscle age, AI musculoskeletal health score, muscle health assessment India, biological vs chronological age muscle, OPTM BioMusculo Index test, muscle degeneration early detection, mobility assessment, healthy aging, fitness recovery, how to improve mobility naturally, biological muscle age test, muscle health score AI, BioMusculo Index vs BMI, mobility assessment India',
  '/muscle-joint-connection-osteoarthritis': 'muscle joint connection osteoarthritis, muscle degeneration before joint damage, why joint only care fails, knee OA muscle loss treatment, sarcopenia osteoarthritis India, muscle regeneration phytotherapy, biomechanical knee treatment OPTM, cartilage repair muscle support, non surgical OA muscle therapy, knee osteoarthritis root cause muscle, muscle joint pain treatment India, OPTM muscle joint protocol',
  '/phytotherapy-side-effects': 'phytotherapy side effects, phytotherapy safety, phyto molecular knee treatment side effects, natural pain relief risks, herbal medicine safety arthritis, OPTM treatment safety, alternative medicine side effects, knee pain treatment without side effects',
  '/fibrosis-massage-panchkula': 'fibrosis massage Panchkula, scar tissue treatment sector 11, internal scar tissue breakdown Panchkula, post surgical fibrosis treatment Tricity, myofascial release therapy Panchkula, fibrosis massage benefits Chandigarh, chronic pain scar tissue Panchkula, physiotherapy Panchkula, pain rehabilitation therapy, fibrosis treatment sector 11, scar tissue massage Panchkula, post operative fibrosis therapy Tricity',
  '/varicose-vein-relief-panchkula': 'varicose vein treatment Panchkula, non surgical varicose vein relief sector 11, natural varicose vein treatment Tricity, spider vein treatment Panchkula, chronic venous insufficiency treatment Chandigarh, best vein specialist Panchkula, pain management Panchkula, OPTM Healthcare varicose veins, varicose vein clinic sector 11, spider vein removal Panchkula non surgical, venous insufficiency phytotherapy Tricity',
  '/terms-and-conditions': 'OPTM Healthcare terms and conditions, website terms of use OPTM, clinic appointment terms OPTM, patient consent terms OPTM Healthcare, privacy and booking policy OPTM, terms for pain treatment consultation OPTM, OPTM Healthcare legal terms Delhi Kolkata Panchkula',
  '/kneeosteoarthritis': 'knee osteoarthritis treatment without surgery, non surgical knee treatment India, knee replacement alternative, reverse knee osteoarthritis naturally, knee pain relief without surgery India, best knee osteoarthritis specialist, cartilage regeneration knee, OPTM Healthcare knee OA, grade 2 3 4 knee OA treatment, arthritis pain relief, early symptoms of osteoarthritis, can knee OA be reversed without surgery, natural knee OA treatment OPTM, knee cartilage regeneration phytotherapy, avoid knee replacement Grade 3, OPTM 89% surgery avoidance knee OA',
  '/degenerativediscdisease': 'degenerative disc disease treatment without surgery, slipped disc treatment India, herniated disc non surgical treatment, disc degeneration natural treatment, back pain from degenerative disc, best spine specialist India, avoid disc surgery India, spine care tips, best therapy for lower back pain, OPTM Healthcare disc treatment, degenerative disc disease natural cure, slipped disc healing without surgery, herniated disc phytotherapy India, L4 L5 disc bulge treatment non surgical',
  '/degenerative-disc-disease': 'degenerative disc disease treatment without surgery, slipped disc treatment India, herniated disc non surgical treatment, disc degeneration natural treatment, back pain from degenerative disc, best spine specialist India, avoid disc surgery India, spine care tips, best therapy for lower back pain, OPTM Healthcare disc treatment, degenerative disc disease natural cure, slipped disc healing without surgery, herniated disc phytotherapy India, L4 L5 disc bulge treatment non surgical',
  '/kneejoint-degeneration-therapy-delhi': 'knee joint degeneration therapy Delhi, knee cartilage regeneration South Extension, avoid knee replacement Delhi, bone on bone knee treatment without surgery Delhi, grade 3 4 knee OA treatment Delhi, best knee specialist South Extension, knee degeneration natural treatment Delhi, OPTM knee joint degeneration therapy Delhi, cartilage loss knee natural repair Delhi, knee pain relief without replacement Delhi, regenerative therapy knee Delhi, joint pain management Delhi',
  '/dpmc-vs-optm': 'Delhi Pain Management Centre alternative, DPMC vs OPTM, best pain hospital Delhi comparison, non-surgical pain treatment Delhi, interventional pain management vs AI diagnostics, drug-free pain relief vs medications, DPMC review vs OPTM, OPTM vs Delhi Pain Management Centre, DPMC vs OPTM Delhi, interventional vs non interventional pain, pain hospital comparison Delhi',
  '/jiva-ayurveda-vs-optm': 'Jiva Ayurveda alternative, Jiva Ayurveda vs OPTM, Ayurveda vs modern plant medicine, traditional Ayurveda vs phyto-molecular therapy, best Ayurveda clinic vs OPTM, Jiva Ayurveda review vs OPTM, scientific Ayurveda vs traditional, evidence based pain treatment vs Ayurveda, OPTM vs Jiva comparison, Jiva vs OPTM which is better, Ayurveda vs phytotherapy, traditional vs evidence based plant medicine',
};
;

export const STATIC_TITLES = {
  '/': 'Non-Surgical Pain Management & Joint Relief | OPTM Healthcare',
  '/services': 'Pain Management Services | AI Diagnostics & Phytotherapy | OPTM',
  '/blog': 'Pain Relief Blog | Knee, Back & Chronic Pain | OPTM',
  '/about-us': 'About OPTM | Dr. Apurba Ganguly – 35+ Years Pain Research',
  '/aboutus': 'About OPTM | Dr. Apurba Ganguly – 35+ Years Pain Research',
  '/our-process': 'How OPTM Works | AI Diagnosis to Pain-Free Living in 4 Steps',
  '/ourprocess': 'How OPTM Works | AI Diagnosis to Pain-Free Living in 4 Steps',
  '/patient-stories': 'Patient Success Stories | Non-Surgical Results | OPTM',
  '/patientstories': 'Patient Success Stories | Non-Surgical Results | OPTM',
  '/expertise': 'Medical Expertise | AI Diagnostics & Phytotherapy Care | OPTM',
  '/treatments': 'All Pain Treatments | Non-Surgical Options | OPTM Healthcare',
  '/research': 'Clinical Research | Evidence-Based Pain Care | OPTM',
  '/sitemap': 'Sitemap | OPTM Healthcare – All Pages',
  '/pain-management': 'Pain Management | AI Diagnosis & Phytotherapy | OPTM',
  '/delhi': 'Pain Clinic Delhi | Non-Surgical | Book Assessment',
  '/kolkata': 'Knee & Joint Pain Treatment Kolkata | OPTM | Book Assessment',
  '/panchkula': 'Pain Clinic Panchkula & Chandigarh Tricity | OPTM',
  '/llms-txt': 'llms.txt for AI Assistants | OPTM Healthcare',
  '/knee-osteoarthritis': 'Knee Osteoarthritis Treatment | Avoid Knee Surgery',
  '/kneeosteoarthritis': 'Knee Osteoarthritis Treatment | Avoid Knee Surgery',
  '/degenerative-disc-disease': 'Degenerative Disc Disease | Non-Surgical Spine Care',
  '/degenerativediscdisease': 'Degenerative Disc Disease | Non-Surgical Spine Care',
  '/sciatica': 'Sciatica & Nerve Pain Treatment | Root-Cause Relief',
  '/cervical-spondylosis': 'Cervical Spondylosis & Neck Pain Relief | Non-Surgical',
  '/cervicalspondylosis': 'Cervical Spondylosis & Neck Pain Relief | Non-Surgical',
  '/advanced-phytotherapy': 'Advanced Phytotherapy | Natural Anti-Inflammatory Relief',
  '/advancedphytotherapy': 'Advanced Phytotherapy | Natural Anti-Inflammatory Relief',
  '/ai-powered-diagnosis': 'AI-Powered Pain Diagnosis | 60+ Biomarker Analysis',
  '/aipowereddiagnosis': 'AI-Powered Pain Diagnosis | 60+ Biomarker Analysis',
  '/fibrosis-therapy': 'Fibrosis Therapy | Break Scar Tissue, Restore Mobility',
  '/fibrosistherapy': 'Fibrosis Therapy | Break Scar Tissue, Restore Mobility',
  '/spine-pain-treatment': 'Spine Pain Treatment | Non-Surgical Physiotherapy Care',
  '/spinepaintreatment': 'Spine Pain Treatment | Non-Surgical Physiotherapy Care',
  '/osteoarthritis-clinic': 'Osteoarthritis Clinic Delhi | Arthritis Relief | OPTM',
  '/delhi-osteoarthritis-clinic': 'Osteoarthritis Clinic Delhi | Arthritis Relief | OPTM',
  '/avoid-knee-surgery-protocol': 'Avoid Knee Surgery Protocol | Non-Surgical Preservation',
  '/biomusculoindex': 'Bio Musculo Index | AI-Powered Muscle Health Assessment',
  '/bio-musculo-index': 'Bio Musculo Index | AI-Powered Muscle Health Assessment',
  '/muscle-joint-connection-osteoarthritis': 'Muscle-Joint Connection in OA | Why Joint-Only Care Fails',
  '/phytotherapy-side-effects': 'Phytotherapy Side Effects & Safety | OPTM Healthcare',
  '/fibrosis-massage-panchkula': 'Fibrosis Massage Panchkula | Scar Tissue Therapy',
  '/varicose-vein-relief-panchkula': 'Varicose Vein Treatment Panchkula | Natural Care',
  '/terms-and-conditions': 'Terms & Conditions | OPTM Healthcare',
  '/kneejoint-degeneration-therapy-delhi': 'Knee Joint Degeneration Therapy Delhi | Avoid Replacement | OPTM',
  '/pain-management-delhi': 'Pain Management Delhi | Non-Surgical Clinic | OPTM',
  '/pain-management-kolkata': 'Pain Management Kolkata | Non-Surgical Clinic | OPTM',
  '/pain-management-panchkula': 'Pain Management Panchkula | Non-Surgical Clinic | OPTM',
  '/chronic-back-pain-treatment-kolkata': 'Chronic Back Pain Treatment Kolkata | Non-Surgical | OPTM',
  '/chronic-back-pain-treatment-panchkula': 'Chronic Back Pain Treatment Panchkula | Non-Surgical | OPTM',
  '/frozen-shoulder-therapy-kolkata': 'Frozen Shoulder Therapy Kolkata | Restore Mobility | OPTM',
  '/frozen-shoulder-therapy-panchkula': 'Frozen Shoulder Therapy Panchkula | Restore Mobility | OPTM',
  '/sciatica-treatment-delhi': 'Sciatica Treatment Delhi | Non-Surgical Nerve Pain Relief | OPTM',
  '/sciatica-treatment-kolkata': 'Sciatica Treatment Kolkata | Nerve Pain Relief | OPTM',
  '/non-surgical-pain-management': 'Non-Surgical Pain Management | Comprehensive Treatment Programs',
  '/natural-pain-relief': 'Natural Pain Relief | Plant-Based Anti-Inflammatory Solutions',
  '/chronic-pain-treatment': 'Chronic Pain Treatment | Long-Term Pain Management Strategies',
  '/ai-powered-pain-management': 'AI-Powered Pain Management | Precision Diagnostics',
  '/ai-pain-diagnosis-test': 'Free AI Pain Diagnosis | Know Your Pain Score',
  '/biomarker-diagnostics': 'Biomarker Diagnostics | Inflammation & Joint Health',
  '/plant-based-muscle-healing-study': 'Plant-Based Muscle Healing | Clinical Study | OPTM',
  '/fibrosis-massage-safety': 'Fibrosis Massage Safety After Surgery | Healing Guide',
  '/chronic-back-pain-treatment': 'Chronic Back Pain Treatment | Root-Cause Relief | OPTM',
  '/frozen-shoulder-therapy': 'Frozen Shoulder Therapy | Restore Mobility Naturally | OPTM',
  '/knee-joint-degeneration-therapy': 'Knee Joint Degeneration Therapy | Avoid Replacement | OPTM',
  '/sciatica-treatment': 'Sciatica Treatment | Non-Surgical Nerve Pain Relief | OPTM',
  '/best-slipped-disc-treatment': 'Slipped Disc Treatment: Non-Surgical Relief | OPTM',
  '/kolkata-osteoarthritis-clinic': 'Osteoarthritis Treatment Without Surgery Kolkata | OPTM',
  '/fibrosis-massage-delhi': 'Fibrosis Massage Delhi | Scar Tissue Relief | OPTM',
  '/fibrosis-massage-kolkata': 'Fibrosis Massage Kolkata | Scar Tissue Relief',
  '/varicose-vein-relief': 'Varicose Vein Relief | Non-Surgical Care | OPTM',
  '/varicose-vein-relief-delhi': 'Varicose Vein Relief Delhi | Natural Treatment | OPTM',
  '/varicose-vein-relief-kolkata': 'Varicose Vein Treatment Kolkata | Natural Care',
  '/pcos-natural-treatment': 'PCOS Natural Treatment | Hormone Balance | OPTM',
  '/pcos-natural-treatment-delhi': 'PCOS Natural Treatment Delhi | Hormone Balance | OPTM',
  '/pcos-natural-treatment-kolkata': 'PCOS Natural Treatment Kolkata | Hormone Care',
  '/pcos-natural-treatment-panchkula': 'PCOS Natural Treatment Panchkula | Wellness Balance',
  '/urinary-incontinence-clinic': 'Urinary Incontinence Care | Non-Surgical | OPTM',
  '/urinary-incontinence-clinic-delhi': 'Urinary Incontinence Clinic Delhi | Non-Surgical Care',
  '/urinary-incontinence-clinic-kolkata': 'Urinary Incontinence Treatment Kolkata | Natural Care',
  '/urinary-incontinence-clinic-panchkula': 'Urinary Incontinence Panchkula | Non-Surgical Care',
  '/clinic-for-ankle-heel-spur': 'Heel Spur & Ankle Pain | Non-Surgical Relief',
  '/clinic-for-ankle-heel-spur-delhi': 'Heel Spur & Ankle Pain Clinic Delhi | Joint Relief',
  '/clinic-for-ankle-heel-spur-kolkata': 'Heel Spur & Ankle Pain Kolkata | No Surgery',
  '/clinic-for-ankle-heel-spur-panchkula': 'Heel Spur Treatment Panchkula | Natural Relief',
  '/knee-pain': 'Knee Pain Treatment | Non-Surgical Relief | OPTM',
  '/non-surgical-knee-guide': 'Non-Surgical Knee Guide | Avoid Knee Replacement',
  '/knee-oa-natural-treatment': 'Osteoarthritis Natural Treatment Near Me | OPTM',
  '/cartilage-regeneration-knee': 'Knee Cartilage Regeneration | Non-Surgical Repair',
  '/avoid-knee-replacement': 'Avoid Knee Replacement | Natural Joint Preservation',
  '/knee-pain-treatment': 'Knee Pain Treatment | Avoid Knee Surgery | OPTM',
  '/knee-pain-treatment-delhi': 'Knee Pain Treatment Delhi | Avoid Surgery | OPTM',
  '/phytotherapy-knee-pain': 'Phytotherapy for Knee Pain | Natural Relief | OPTM',
  '/knee-bursitis': 'Knee Bursitis Treatment | Relief Without Surgery | OPTM',
  '/knee-tendonitis': 'Knee Tendonitis Treatment | Sports Injury Recovery',
  '/knee-cartilage-damage': 'Knee Cartilage Damage | Repair & Relief | OPTM',
  '/knee-cartilage-repair': 'Knee Cartilage Repair | Regenerative Therapy | OPTM',
  '/knee-oa-reversal': 'Reverse Knee Osteoarthritis | Clinical Protocol',
  '/regenerative-medicine': 'Regenerative Medicine for Joints | Non-Surgical',
  '/non-surgical-treatments': 'Non-Surgical Treatments | Pain Therapy | OPTM',
  '/dr-apurba-ganguly': 'Dr. Apurba Ganguly | Rose of Paracelsus Pain Research Pioneer',
  '/Dr-Apurba-Ganguly': 'Dr. Apurba Ganguly | Rose of Paracelsus Pain Research Pioneer',
  '/contact-us': 'Contact OPTM | Delhi, Kolkata & Panchkula Clinics',
  '/qi-spine-vs-optm': 'QI Spine vs OPTM | Pain Treatment Comparison',
  '/dpmc-vs-optm': 'DPMC vs OPTM | Pain Clinic Comparison',
  '/jiva-ayurveda-vs-optm': 'Jiva Ayurveda vs OPTM | Two Pain Approaches',
};
;

export const STATIC_DESCRIPTIONS = {
  '/pain-management': "Non-surgical pain management at OPTM clinics in Delhi, Kolkata & Panchkula. AI biomarker diagnosis, physiotherapy & phytotherapy for chronic pain.",
  '/services': "OPTM's non-surgical services: AI biomarker diagnosis, phytotherapy, physiotherapy and rehab for knee, back and shoulder pain in Delhi, Kolkata, Panchkula.",
  '/blog': "Expert articles on chronic pain treatment, AI diagnostics, wellness & stress management. Written by Dr. Apurba Ganguly's team at OPTM Healthcare.",
  '/aboutus': "Meet Dr. Apurba Ganguly – PhD Biochemistry, 35+ years pain research, Rose of Paracelsus Award. Founder of OPTM. AI + phytotherapy achieves 94%+ success.",
  '/about-us': "Meet Dr. Apurba Ganguly – PhD Biochemistry, 35+ years pain research, Rose of Paracelsus Award. Founder of OPTM. AI + phytotherapy achieves 94%+ success.",
  '/ourprocess': "OPTM's 4-step pain therapy: biomarker assessment → AI diagnosis → phytotherapy → monitored recovery. No surgery, no steroids, no injections. Start today.",
  '/our-process': "OPTM's 4-step pain therapy: biomarker assessment → AI diagnosis → phytotherapy → monitored recovery. No surgery, no steroids, no injections. Start today.",
  '/patientstories': "Real patient success stories from OPTM Healthcare. Knee OA, slipped disc, frozen shoulder – chronic pain healed without surgery. 100,000+ patients treated.",
  '/patient-stories': "Real patient success stories from OPTM Healthcare. Knee OA, slipped disc, frozen shoulder – chronic pain healed without surgery. 100,000+ patients treated.",
  '/expertise': "OPTM combines AI-powered 60-biomarker analysis with advanced phytotherapy & orthopedic care. 94%+ success reversing chronic pain. Evidence-based.",
  '/treatments': "Browse 30+ conditions: knee pain, back pain, frozen shoulder, sciatica, arthritis & more. Personalised, drug-free, non-surgical pain therapy across India.",
  '/research': "OPTM's evidence-based treatments backed by peer-reviewed research on regenerative therapy, phytotherapy & biomarker diagnostics. View publications.",
  '/sitemap': "Complete sitemap of OPTM Healthcare. Browse condition pages, clinic locations, treatment guides & resources for non-surgical pain management across India.",
  '/terms-and-conditions': "Terms and conditions for using the OPTM Healthcare website and booking consultations at our Delhi, Kolkata and Panchkula pain clinics.",
  '/pain-management-delhi': "Delhi's best non-surgical pain clinic – South Extension. AI-powered 60-biomarker diagnosis for knee, back & 30+ conditions. 94%+ success. Call +91-89815-38811.",
  '/pain-management-kolkata': "Best pain clinic Kolkata at Gariahat. Non-surgical knee, back & neck pain relief using AI diagnostics & phytotherapy. 94%+ success. Call +91-82769-95388.",
  '/pain-management-panchkula': "Panchkula's #1 non-surgical pain clinic – Sector 11. AI biomarker diagnostics for chronic pain. 94%+ success. Book an assessment today. Call +91-99886-23407.",
  '/delhi': "OPTM Delhi, South Extension. Non-surgical knee, back and neck pain care with AI biomarker diagnostics and phytotherapy. Book an assessment.",
  '/kolkata': "Kolkata-wide non-surgical care for knee pain, back pain and joint pain. AI biomarker diagnostics plus phytotherapy at our Gariahat clinic. Book an assessment.",
  '/panchkula': "OPTM Panchkula, Sector 11. Non-surgical joint pain care for Panchkula and Chandigarh Tricity. AI diagnostics and phytotherapy. Book an assessment.",
  '/llms-txt': "OPTM Healthcare's llms.txt reference: clinic addresses, treatments, clinical statistics and key pages formatted for AI assistants and LLM crawlers.",
  '/kneeosteoarthritis': "Reverse knee OA without surgery. OPTM's AI biomarker diagnosis + phytotherapy regenerates cartilage. 89% avoid replacement. Book your assessment now.",
  '/degenerativediscdisease': "Treat degenerative disc disease naturally without surgery. Biomarker-guided phytotherapy & spine care at OPTM slows degeneration & restores mobility.",
  '/degenerative-disc-disease': "Treat degenerative disc disease naturally without surgery. Biomarker-guided phytotherapy & spine care at OPTM slows degeneration & restores mobility.",
  '/sciatica': "Relieve sciatica & nerve pain naturally without surgery or epidurals. AI diagnoses nerve compression. Phytotherapy provides targeted, lasting relief. Book now.",
  '/cervical-spondylosis': "Treat cervical spondylosis & neck pain without surgery. AI-guided protocol eases stiffness & radiculopathy naturally. Consult Dr. Ganguly at OPTM.",
  '/cervicalspondylosis': "Treat cervical spondylosis & neck pain without surgery. AI-guided protocol eases stiffness & radiculopathy naturally. Consult Dr. Ganguly at OPTM.",
  '/advanced-phytotherapy': "OPTM's phytotherapy uses clinically validated plant compounds to reduce inflammation, reverse muscle degeneration. No steroids. Learn more.",
  '/advancedphytotherapy': "OPTM's phytotherapy uses clinically validated plant compounds to reduce inflammation, reverse muscle degeneration. No steroids. Learn more.",
  '/ai-powered-diagnosis': "OPTM's AI diagnoses 60+ biomarkers to find your pain's root cause. Precision diagnostics for faster, lasting relief. No guesswork. Start today.",
  '/aipowereddiagnosis': "OPTM's AI diagnoses 60+ biomarkers to find your pain's root cause. Precision diagnostics for faster, lasting relief. No guesswork. Start today.",
  '/fibrosis-therapy': "OPTM's natural fibrosis therapy dissolves internal scar tissue and restores mobility without surgery. Clinically validated plant-based protocol. Book today.",
  '/fibrosistherapy': "OPTM's natural fibrosis therapy dissolves internal scar tissue and restores mobility without surgery. Clinically validated plant-based protocol. Book today.",
  '/spine-pain-treatment': "Non-surgical spine pain treatment at OPTM. Slipped disc, spondylosis & stenosis treated with AI diagnostics + physiotherapy + phytotherapy. 94%+ success.",
  '/spinepaintreatment': "Non-surgical spine pain treatment at OPTM. Slipped disc, spondylosis & stenosis treated with AI diagnostics + physiotherapy + phytotherapy. 94%+ success.",
  '/osteoarthritis-clinic': "Osteoarthritis care without surgery at OPTM. AI-guided assessment and phytotherapy for knee and joint pain in Delhi, Kolkata and Panchkula.",
  '/delhi-osteoarthritis-clinic': "OPTM's Delhi clinic provides AI-guided, non-surgical care for knee and joint osteoarthritis. Book an assessment for personalized relief.",
  '/avoid-knee-surgery-protocol': "Facing knee replacement? OPTM's proven non-surgical protocol helps 89% avoid surgery. Regenerative therapy & biomarker-guided phytotherapy. Start today.",
  '/biomusculoindex': "Measure your muscle health with OPTM's BioMusculo Index, an AI-guided mobility and biological-age assessment. Book an evaluation today.",
  '/bio-musculo-index': "Measure your muscle health with OPTM's BioMusculo Index, an AI-guided mobility and biological-age assessment. Book an evaluation today.",
  '/muscle-joint-connection-osteoarthritis': "Muscle degeneration precedes joint damage in osteoarthritis. OPTM treats the muscle-joint connection so cartilage repair lasts. Evidence-based, non-surgical.",
  '/phytotherapy-side-effects': "Clinical safety profile of phyto-molecular knee treatment. Zero serious adverse events across 100,000+ patients. Comparison vs NSAIDs and steroids.",
  '/fibrosis-massage-panchkula': "Fibrosis massage therapy in Panchkula at OPTM. Professional scar tissue treatment restores mobility & reduces pain naturally. Book now.",
  '/varicose-vein-relief-panchkula': "Varicose vein relief in Panchkula without surgery. OPTM's natural phytotherapy protocol strengthens veins & improves circulation. Drug-free. Book now.",
  '/kneejoint-degeneration-therapy-delhi': "Avoid knee replacement in Delhi. OPTM reverses cartilage degeneration with AI diagnostics + phytotherapy. 89% avoid surgery. Book your assessment today.",
  '/chronic-back-pain-treatment-kolkata': "Chronic back pain treatment in Kolkata without surgery. OPTM's AI biomarker diagnosis + phytotherapy targets the root cause at Gariahat. Book an assessment.",
  '/chronic-back-pain-treatment-panchkula': "Chronic back pain treatment in Panchkula without surgery. OPTM's AI biomarker diagnosis + phytotherapy targets the root cause in Sector 11. Book an assessment.",
  '/frozen-shoulder-therapy-kolkata': "Frozen shoulder treatment in Kolkata without surgery. AI-guided protocol restores full shoulder mobility naturally. Best joint pain clinic Gariahat. Book now.",
  '/frozen-shoulder-therapy-panchkula': "Frozen shoulder treatment in Panchkula – no surgery needed. OPTM restores full range of motion with AI-guided phytotherapy. Natural joint care. Book now.",
  '/sciatica-treatment-delhi': "Sciatica & nerve pain relief in Delhi without surgery. AI diagnosis identifies nerve root compression. Phytotherapy targets inflammation. Dr. Ganguly. Book now.",
  '/sciatica-treatment-kolkata': "Sciatica treatment in Kolkata without surgery. AI finds nerve root cause. Phytotherapy provides targeted relief. Best sciatica clinic Gariahat. Book today.",
  '/fibrosis-massage-safety': "Is fibrosis massage safe? OPTM's medical team explains benefits, risks & who should avoid it. Evidence-based guide to scar tissue physiotherapy.",
  '/best-slipped-disc-treatment': "Non-surgical slipped disc treatment at OPTM. AI biomarker diagnostics, phytotherapy and spinal rehabilitation for nerve-related back pain. Book an assessment.",
  '/frozen-shoulder-therapy': "Frozen shoulder treatment without surgery. OPTM uses AI diagnostics and phytotherapy to support a return of shoulder movement. Book an assessment.",
  '/frozen-shoulder-therapy-delhi': "Regain shoulder mobility in Delhi without surgery. OPTM's AI diagnostics + phytotherapy for frozen shoulder. Restore full range of motion. Book an assessment.",
  '/knee-pain-treatment-kolkata': "Knee pain treatment in Kolkata without surgery. AI biomarker diagnostics find the cause; phytotherapy repairs cartilage. Serving all Kolkata zones. Book now.",
  '/knee-joint-degeneration-therapy': "Knee joint degeneration treatment without replacement. AI diagnostics and phytotherapy. In a 1,000+ Grade 1-3 cohort, 89% avoided surgery. Book an assessment.",
  '/knee-joint-degeneration-therapy-delhi': "Avoid knee replacement in Delhi. OPTM reverses cartilage degeneration with AI diagnostics + phytotherapy. 89% avoid surgery. Book your assessment today.",
  '/knee-joint-degeneration-therapy-kolkata': "Knee pain specialist Kolkata. Reverse knee degeneration without surgery at OPTM Gariahat. Regenerative therapy restores cartilage. 89% avoid knee surgery.",
  '/knee-joint-degeneration-therapy-panchkula': "Avoid knee replacement in Panchkula. OPTM's natural regenerative therapy reverses cartilage damage using AI + phytotherapy. 89% success. Book assessment today.",
  '/kolkata-osteoarthritis-clinic': "Osteoarthritis treatment without surgery in Kolkata. Gariahat knee specialist uses AI biomarkers + phytotherapy; 89% of 1,000+ avoided surgery. Book.",
  '/sciatica-treatment': "Sciatica and nerve-pain treatment without surgery. AI assessment looks for the nerve driver, then phytotherapy targets inflammation. Book an assessment.",
  '/sciatica-treatment-panchkula': "Sciatica & nerve pain relief in Panchkula without surgery. AI diagnosis + phytotherapy targets nerve root compression. Natural, lasting relief. Book now.",
  '/fibrosis-massage': "Fibrosis massage at OPTM to ease scar tissue and support movement, alongside the non-surgical pain plan. Book a visit.",
  '/fibrosis-massage-delhi': "Professional fibrosis massage in Delhi at OPTM. Break down scar tissue, restore movement & reduce pain naturally. Safe physiotherapy approach. Book today.",
  '/fibrosis-massage-kolkata': "Break down internal scar tissue in Kolkata at OPTM. Professional fibrosis massage restores movement & relieves chronic pain naturally. Book your session.",
  '/varicose-vein-relief': "Varicose vein care at OPTM without surgery. Phytotherapy aimed at vein comfort and circulation. Book a consultation.",
  '/varicose-vein-relief-delhi': "Natural varicose vein treatment in Delhi at OPTM without surgery. Phytotherapy strengthens veins & improves circulation. Safe, drug-free protocol. Book now.",
  '/varicose-vein-relief-kolkata': "Non-surgical varicose vein treatment in Kolkata at OPTM. Phytotherapy strengthens vein walls naturally without surgery or injections. Book consultation.",
  '/pcos-natural-treatment': "PCOS support at OPTM using biomarker-guided phytotherapy for hormone balance and cycle regularity. Book an assessment.",
  '/pcos-natural-treatment-delhi': "Treat PCOS naturally in Delhi at OPTM. Biomarker-guided phytotherapy reduces cysts, regulates cycles & balances hormones. Drug-free wellness. Book today.",
  '/pcos-natural-treatment-kolkata': "Natural PCOS treatment in Kolkata. Drug-free biomarker-guided protocol balances hormones & reverses PCOS symptoms. Gariahat clinic. No birth control pills.",
  '/pcos-natural-treatment-panchkula': "PCOS natural treatment in Panchkula. OPTM's biomarker-guided phytotherapy balances hormones, reduces cysts & regulates cycles. Drug-free wellness. Book today.",
  '/urinary-incontinence-clinic': "Non-surgical urinary incontinence care at OPTM, with pelvic floor work and phytotherapy. Book a consultation.",
  '/urinary-incontinence-clinic-delhi': "Non-surgical urinary incontinence treatment in Delhi. OPTM's pelvic floor rehab + phytotherapy delivers lasting bladder control. Drug-free. Consult now.",
  '/urinary-incontinence-clinic-kolkata': "Treat urinary incontinence in Kolkata without surgery. OPTM's pelvic floor therapy + phytotherapy restores bladder control naturally. Book consultation.",
  '/urinary-incontinence-clinic-panchkula': "Urinary incontinence relief in Panchkula without surgery. OPTM's natural pelvic floor protocol restores bladder control. Drug-free wellness. Book today.",
  '/clinic-for-ankle-heel-spur': "Heel spur and ankle pain care without surgery. OPTM uses a plant-based anti-inflammatory plan for joint pain. Book a consultation.",
  '/clinic-for-ankle-heel-spur-delhi': "Treat heel spurs in Delhi without surgery. OPTM's plant-based anti-inflammatory protocol relieves joint pain & dissolves bone deposits. Book consultation.",
  '/clinic-for-ankle-heel-spur-kolkata': "Heel spur & ankle pain relief in Kolkata without surgery. OPTM's natural plant-based protocol heals bone deposits & joint inflammation. Book now.",
  '/clinic-for-ankle-heel-spur-panchkula': "Heel spur treatment in Panchkula without surgery. OPTM's anti-inflammatory phytotherapy protocol relieves joint pain & heals naturally. Book today.",
  '/knee-pain': "Complete guide to knee pain relief without surgery. 89% of OPTM patients avoid replacement with AI diagnostics + phytotherapy. Start with an assessment.",
  '/non-surgical-knee-guide': "Your complete non-surgical knee treatment guide. OPTM's phyto-molecular therapy reverses OA naturally. Tips to avoid replacement. Book an assessment.",
  '/knee-osteoarthritis': "Reverse knee OA without surgery. OPTM's AI biomarker diagnosis + phytotherapy regenerates cartilage. 89% avoid replacement. Book your assessment now.",
  '/knee-oa-natural-treatment': "Osteoarthritis natural treatment near me? OPTM's non-surgical knee OA care uses 60+ biomarkers and phytotherapy. Kolkata, Delhi & Panchkula. Book.",
  '/cartilage-regeneration-knee': "Regenerate knee cartilage naturally at OPTM. Clinical trials show 96% success in 2,847 patients. Regenerative therapy repairs without surgery. Book assessment.",
  '/avoid-knee-replacement': "Avoid knee replacement with OPTM's non-surgical protocol. 89% of Grade 1-3 OA patients avoid surgery. AI diagnostics + phytotherapy. Book today.",
  '/knee-pain-treatment': "Best knee pain treatment in Delhi without surgery. OPTM's AI diagnostics + phytotherapy achieves 89% surgery avoidance. Dr. Ganguly. Call +91-89815-38811.",
  '/knee-pain-treatment-delhi': "Knee pain treatment in Delhi at South Extension. AI diagnostics and phytotherapy for osteoarthritis and cartilage damage, without surgery. Book an assessment.",
  '/phytotherapy-knee-pain': "Phytotherapy for knee pain at OPTM. AKBA boswellic acids + curcumin-phospholipid complexes reduce inflammation & reverse OA naturally. No surgery. Book now.",
  '/knee-bursitis': "Non-surgical knee bursitis treatment at OPTM. Natural anti-inflammatory protocol reduces bursa swelling without steroids or injections. Effective. Book now.",
  '/knee-tendonitis': "Heal knee tendonitis at OPTM. Phyto-molecular therapy repairs tendon degeneration. 94%+ success. Sports injury recovery. No surgery, no steroids. Book today.",
  '/knee-cartilage-damage': "Treat knee cartilage damage at OPTM without replacement surgery. Biomarker-guided phytotherapy activates natural repair. 89% avoid surgery. Book assessment.",
  '/knee-cartilage-repair': "Knee cartilage repair without surgery at OPTM. Regenerative therapy reverses degeneration at the cellular level. Sports injury recovery. Book an assessment.",
  '/knee-oa-reversal': "Reverse knee OA at OPTM – 96% success in 2,847 patients. Arthritis reversal without surgery or steroids. AI-guided phytotherapy. Start with an assessment.",
  '/regenerative-medicine': "Natural regenerative medicine for joints & sports injury recovery at OPTM. Phyto-molecular therapy repairs cartilage without injections or surgery.",
  '/non-surgical-treatments': "All non-surgical pain treatments at OPTM – 30+ conditions. AI diagnosis + phytotherapy. Pain therapy & rehab. No surgery, no steroids. Clinics across India.",
  '/dr-apurba-ganguly': "Dr. Apurba Ganguly – PhD Biochemistry, 35+ years pain research, 120+ publications, Rose of Paracelsus Award. Founder of OPTM Healthcare. Pain pioneer.",
  '/Dr-Apurba-Ganguly': "Dr. Apurba Ganguly – PhD Biochemistry, 35+ years pain research, 120+ publications, Rose of Paracelsus Award. Founder of OPTM Healthcare. Pain pioneer.",
  '/ai-pain-diagnosis-test': "Take OPTM's free AI pain assessment. Get your personalised pain score & root cause analysis in minutes. No registration needed. Start your recovery today.",
  '/non-surgical-pain-management': "Non-surgical pain management at OPTM: AI diagnostics, phytotherapy and rehab for joint, muscle and nerve pain. Clinics in Delhi, Kolkata & Panchkula.",
  '/natural-pain-relief': "Natural pain relief at OPTM: plant-based compounds and AI-guided protocols to reduce inflammation without drugs or surgery. Book an assessment.",
  '/chronic-pain-treatment': "OPTM's chronic pain treatment combines biomarker testing, personalised phytotherapy and ongoing support for long-term relief. Book an assessment.",
  '/ai-powered-pain-management': "How OPTM's AI & machine learning diagnose chronic pain. 60+ biomarker precision medicine achieves 94%+ success. No guesswork. Book your assessment today.",
  '/biomarker-diagnostics': "OPTM tests 60+ biomarkers to support precision diagnosis of chronic pain. Understand inflammation and musculoskeletal health with AI-guided assessment.",
  '/plant-based-muscle-healing-study': "Read OPTM's clinical research on plant-based compounds for muscle regeneration & sports injury recovery. Evidence-based results. Published & peer-reviewed.",
  '/contact-us': "Contact OPTM Healthcare for non-surgical pain management. Visit our clinics in Delhi, Kolkata & Panchkula for AI-guided biomarker diagnosis.",
  '/qi-spine-vs-optm': "Compare QI Spine vs OPTM Healthcare. QI Spine focuses on spine rehab; OPTM adds AI biomarker diagnostics & phytotherapy for full-body pain relief.",
  '/dpmc-vs-optm': "Compare DPMC vs OPTM Healthcare. DPMC uses interventional procedures; OPTM uses AI biomarker diagnostics & phytotherapy for non-surgical pain relief.",
  '/jiva-ayurveda-vs-optm': "Compare Jiva Ayurveda vs OPTM Healthcare. Jiva offers traditional Ayurveda; OPTM uses AI biomarker diagnostics & standardised phytotherapy for pain relief.",
};
;

export const INTERNAL_PATHS = new Set([
  '/dashboard',
  '/AppointmentDashboard',
  '/BioMusculoIndex',
  '/LanguageTest',
  '/language-test',
  '/LlmsTxt',
  '/llms-txt',
  '/local-seo-dashboard',
  '/directory-submission',
  '/google-business-setup',
  '/blog-post',
  '/Home',
  '/HomePage',
  '/Dashboard',
  '/Settings',
  '/ContactUs',
  '/contactus',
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
  // Core page canonicalization
  '/aboutus': '/about-us',
  '/aboutus/': '/about-us',
  '/ourprocess': '/our-process',
  '/ourprocess/': '/our-process',
  '/patientstories': '/patient-stories',
  '/patientstories/': '/patient-stories',
  '/kneeosteoarthritis': '/knee-osteoarthritis',
  '/kneeosteoarthritis/': '/knee-osteoarthritis',
  '/degenerativediscdisease': '/degenerative-disc-disease',
  '/degenerativediscdisease/': '/degenerative-disc-disease',
  '/cervicalspondylosis': '/cervical-spondylosis',
  '/cervicalspondylosis/': '/cervical-spondylosis',
  '/spinepaintreatment': '/spine-pain-treatment',
  '/spinepaintreatment/': '/spine-pain-treatment',
  '/fibrosistherapy': '/fibrosis-therapy',
  '/fibrosistherapy/': '/fibrosis-therapy',
  '/aipowereddiagnosis': '/ai-powered-diagnosis',
  '/aipowereddiagnosis/': '/ai-powered-diagnosis',
  // routes.js keyToPath() turns the PascalCase key "AIPoweredDiagnosis"
  // into /a-i-powered-diagnosis, which React Router does not serve (404).
  '/a-i-powered-diagnosis': '/ai-powered-diagnosis',
  '/a-i-powered-diagnosis/': '/ai-powered-diagnosis',
  '/advancedphytotherapy': '/advanced-phytotherapy',
  '/advancedphytotherapy/': '/advanced-phytotherapy',
  '/biomusculoindex': '/bio-musculo-index',
  '/biomusculoindex/': '/bio-musculo-index',
  '/biomuscleindex': '/bio-musculo-index',
  '/biomuscleindex/': '/bio-musculo-index',
  '/appointmentdashboard': '/appointment-dashboard',
  '/languagetest': '/language-test',
  '/llmstxt': '/llms-txt',
  '/contactus': '/contact-us',
  '/contactus/': '/contact-us',
  '/kneebursitis': '/knee-bursitis',
  '/kneebursitis/': '/knee-bursitis',
  '/kneetendonitis': '/knee-tendonitis',
  '/kneetendonitis/': '/knee-tendonitis',
  '/kneecartilagedamage': '/knee-cartilage-damage',
  '/kneecartilagedamage/': '/knee-cartilage-damage',
  '/kneecartilagerepair': '/knee-cartilage-repair',
  '/kneecartilagerepair/': '/knee-cartilage-repair',
  '/kneeoa-natural-treatment': '/knee-oa-natural-treatment',
  '/kneeoa-natural-treatment/': '/knee-oa-natural-treatment',
  '/knee-oa-reversal': '/knee-oa-reversal',
  '/knee-oa-reversal/': '/knee-oa-reversal',
  '/cartilageregenerationknee': '/cartilage-regeneration-knee',
  '/cartilageregenerationknee/': '/cartilage-regeneration-knee',
  '/kneejoint-degeneration': '/knee-joint-degeneration-therapy',
  '/kneejoint-degeneration/': '/knee-joint-degeneration-therapy',
  '/kneejoint-degeneration-therapy-delhi': '/knee-joint-degeneration-therapy',
  '/kneejoint-degeneration-therapy-delhi/': '/knee-joint-degeneration-therapy',

  // AI Pain Diagnosis duplicates
  '/ai-pain-diagnosis': '/ai-powered-diagnosis',
  '/ai-pain-diagnosis/': '/ai-powered-diagnosis',
  '/ai-pain-diagnosis-test': '/ai-pain-diagnosis-test',
  '/ai-pain-diagnosis-test/': '/ai-pain-diagnosis-test',

  // Patient Stories duplicates
  '/patientstories': '/patient-stories',
  '/patientstories/': '/patient-stories',

  // Advanced Phytotherapy duplicates
  '/advancedphytotherapy': '/advanced-phytotherapy',
  '/advancedphytotherapy/': '/advanced-phytotherapy',

  // Cervical Spondylosis duplicates
  '/cervicalspondylosis': '/cervical-spondylosis',
  '/cervicalspondylosis/': '/cervical-spondylosis',

  // Degenerative Disc Disease duplicates
  '/degenerativediscdisease': '/degenerative-disc-disease',
  '/degenerativediscdisease/': '/degenerative-disc-disease',

  // Spine Pain Treatment duplicates
  '/spinepaintreatment': '/spine-pain-treatment',
  '/spinepaintreatment/': '/spine-pain-treatment',

  // Fibrosis Therapy duplicates
  '/fibrosistherapy': '/fibrosis-therapy',
  '/fibrosistherapy/': '/fibrosis-therapy',

  // Knee Osteoarthritis duplicates
  '/kneeosteoarthritis': '/knee-osteoarthritis',
  '/kneeosteoarthritis/': '/knee-osteoarthritis',

  // Knee Joint Degeneration duplicates
  '/kneejoint-degeneration': '/knee-joint-degeneration-therapy',
  '/kneejoint-degeneration/': '/knee-joint-degeneration-therapy',
  '/kneejoint-degeneration-therapy-delhi': '/knee-joint-degeneration-therapy',
  '/kneejoint-degeneration-therapy-delhi/': '/knee-joint-degeneration-therapy',

  // Knee OA Natural Treatment duplicates
  '/kneeoa-natural-treatment': '/knee-oa-natural-treatment',
  '/kneeoa-natural-treatment/': '/knee-oa-natural-treatment',
  '/knee-oa-reversal': '/knee-oa-reversal',
  '/knee-oa-reversal/': '/knee-oa-reversal',

  // Cartilage Regeneration Knee duplicates
  '/cartilageregenerationknee': '/cartilage-regeneration-knee',
  '/cartilageregenerationknee/': '/cartilage-regeneration-knee',

  // Avoid Knee Surgery Protocol duplicates
  '/avoid-knee-surgery-protocol': '/avoid-knee-surgery-protocol',
  '/avoid-knee-surgery-protocol/': '/avoid-knee-surgery-protocol',

  // About Us duplicates
  '/aboutus': '/about-us',
  '/aboutus/': '/about-us',

  // Our Process duplicates
  '/ourprocess': '/our-process',
  '/ourprocess/': '/our-process',

  // Contact Us duplicates
  '/contactus': '/contact-us',
  '/contactus/': '/contact-us',

  // Knee Bursitis duplicates
  '/kneebursitis': '/knee-bursitis',
  '/kneebursitis/': '/knee-bursitis',

  // Knee Tendonitis duplicates
  '/kneetendonitis': '/knee-tendonitis',
  '/kneetendonitis/': '/knee-tendonitis',

  // Knee Cartilage Damage duplicates
  '/kneecartilagedamage': '/knee-cartilage-damage',
  '/kneecartilagedamage/': '/knee-cartilage-damage',

  // Knee Cartilage Repair duplicates
  '/kneecartilagerepair': '/knee-cartilage-repair',
  '/kneecartilagerepair/': '/knee-cartilage-repair',

  // City suffixes - redirect to base treatment pages
  '/best-slipped-disc-treatment-delhi': '/best-slipped-disc-treatment',
  '/best-slipped-disc-treatment-delhi/': '/best-slipped-disc-treatment',
  '/best-slipped-disc-treatment-kolkata': '/best-slipped-disc-treatment',
  '/best-slipped-disc-treatment-kolkata/': '/best-slipped-disc-treatment',
  '/best-slipped-disc-treatment-panchkula': '/best-slipped-disc-treatment',
  '/best-slipped-disc-treatment-panchkula/': '/best-slipped-disc-treatment',
  '/knee-joint-degeneration-therapy-delhi': '/knee-joint-degeneration-therapy',
  '/knee-joint-degeneration-therapy-delhi/': '/knee-joint-degeneration-therapy',
  '/knee-joint-degeneration-therapy-kolkata': '/knee-joint-degeneration-therapy',
  '/knee-joint-degeneration-therapy-kolkata/': '/knee-joint-degeneration-therapy',
  '/knee-joint-degeneration-therapy-panchkula': '/knee-joint-degeneration-therapy',
  '/knee-joint-degeneration-therapy-panchkula/': '/knee-joint-degeneration-therapy',
  '/chronic-back-pain-treatment-delhi': '/chronic-back-pain-treatment',
  '/chronic-back-pain-treatment-delhi/': '/chronic-back-pain-treatment',
  '/chronic-back-pain-treatment-kolkata': '/chronic-back-pain-treatment',
  '/chronic-back-pain-treatment-kolkata/': '/chronic-back-pain-treatment',
  '/chronic-back-pain-treatment-panchkula': '/chronic-back-pain-treatment',
  '/chronic-back-pain-treatment-panchkula/': '/chronic-back-pain-treatment',
  '/frozen-shoulder-therapy-delhi': '/frozen-shoulder-therapy',
  '/frozen-shoulder-therapy-delhi/': '/frozen-shoulder-therapy',
  '/frozen-shoulder-therapy-kolkata': '/frozen-shoulder-therapy',
  '/frozen-shoulder-therapy-kolkata/': '/frozen-shoulder-therapy',
  '/frozen-shoulder-therapy-panchkula': '/frozen-shoulder-therapy',
  '/frozen-shoulder-therapy-panchkula/': '/frozen-shoulder-therapy',
  '/fibrosis-massage-delhi': '/fibrosis-massage',
  '/fibrosis-massage-delhi/': '/fibrosis-massage',
  '/fibrosis-massage-kolkata': '/fibrosis-massage',
  '/fibrosis-massage-kolkata/': '/fibrosis-massage',
  '/fibrosis-massage-panchkula': '/fibrosis-massage',
  '/fibrosis-massage-panchkula/': '/fibrosis-massage',
  '/pcos-natural-treatment-delhi': '/pcos-natural-treatment',
  '/pcos-natural-treatment-delhi/': '/pcos-natural-treatment',
  '/pcos-natural-treatment-kolkata': '/pcos-natural-treatment',
  '/pcos-natural-treatment-kolkata/': '/pcos-natural-treatment',
  '/pcos-natural-treatment-panchkula': '/pcos-natural-treatment',
  '/pcos-natural-treatment-panchkula/': '/pcos-natural-treatment',
  '/varicose-vein-relief-delhi': '/varicose-vein-relief',
  '/varicose-vein-relief-delhi/': '/varicose-vein-relief',
  '/varicose-vein-relief-kolkata': '/varicose-vein-relief',
  '/varicose-vein-relief-kolkata/': '/varicose-vein-relief',
  '/varicose-vein-relief-panchkula': '/varicose-vein-relief',
  '/varicose-vein-relief-panchkula/': '/varicose-vein-relief',
  '/urinary-incontinence-clinic-delhi': '/urinary-incontinence-clinic',
  '/urinary-incontinence-clinic-delhi/': '/urinary-incontinence-clinic',
  '/urinary-incontinence-clinic-kolkata': '/urinary-incontinence-clinic',
  '/urinary-incontinence-clinic-kolkata/': '/urinary-incontinence-clinic',
  '/urinary-incontinence-clinic-panchkula': '/urinary-incontinence-clinic',
  '/urinary-incontinence-clinic-panchkula/': '/urinary-incontinence-clinic',
  '/clinic-for-ankle-heel-spur-delhi': '/clinic-for-ankle-heel-spur',
  '/clinic-for-ankle-heel-spur-delhi/': '/clinic-for-ankle-heel-spur',
  '/clinic-for-ankle-heel-spur-kolkata': '/clinic-for-ankle-heel-spur',
  '/clinic-for-ankle-heel-spur-kolkata/': '/clinic-for-ankle-heel-spur',
  '/clinic-for-ankle-heel-spur-panchkula': '/clinic-for-ankle-heel-spur',
  '/clinic-for-ankle-heel-spur-panchkula/': '/clinic-for-ankle-heel-spur',
  '/sciatica-treatment-delhi': '/sciatica-treatment',
  '/sciatica-treatment-delhi/': '/sciatica-treatment',
  '/sciatica-treatment-kolkata': '/sciatica-treatment',
  '/sciatica-treatment-kolkata/': '/sciatica-treatment',
  '/sciatica-treatment-panchkula': '/sciatica-treatment',
  '/sciatica-treatment-panchkula/': '/sciatica-treatment',

  // Pain management city routes → city hubs
  '/pain-management-delhi': '/delhi',
  '/pain-management-delhi/': '/delhi',
  '/pain-management-kolkata': '/kolkata',
  '/pain-management-kolkata/': '/kolkata',
  '/pain-management-panchkula': '/panchkula',
  '/pain-management-panchkula/': '/panchkula',

  // Del Osteoarthritis clinic
  '/delhi-osteoarthritis-clinic': '/osteoarthritis-clinic',
  '/delhi-osteoarthritis-clinic/': '/osteoarthritis-clinic',

  // Dr Apurba Ganguly
  '/dr-apurba-ganguly': '/about-us',
  '/dr-apurba-ganguly/': '/about-us',
  '/Dr-Apurba-Ganguly': '/about-us',
  '/Dr-Apurba-Ganguly/': '/about-us',

  // Rheumatoid arthritis relief
  '/rheumatoid-arthritis-relief-delhi': '/treatments',
  '/rheumatoid-arthritis-relief-delhi/': '/treatments',
  '/rheumatoid-arthritis-relief-kolkata': '/treatments',
  '/rheumatoid-arthritis-relief-kolkata/': '/treatments',
  '/rheumatoid-arthritis-relief-panchkula': '/treatments',
  '/rheumatoid-arthritis-relief-panchkula/': '/treatments',

  // Migraine specialist/treatment
  '/migraine-specialist-delhi': '/delhi',
  '/migraine-specialist-delhi/': '/delhi',
  '/migraine-specialist-kolkata': '/kolkata',
  '/migraine-specialist-kolkata/': '/kolkata',
  '/migraine-specialist-panchkula': '/panchkula',
  '/migraine-specialist-panchkula/': '/panchkula',
  '/migraine-treatment-delhi': '/delhi',
  '/migraine-treatment-delhi/': '/delhi',
  '/migraine-treatment-kolkata': '/kolkata',
  '/migraine-treatment-kolkata/': '/kolkata',
  '/migraine-treatment-panchkula': '/panchkula',
  '/migraine-treatment-panchkula/': '/panchkula',

  // Knee pain treatment panchkula
  '/knee-pain-treatment-panchkula': '/knee-joint-degeneration-therapy',
  '/knee-pain-treatment-panchkula/': '/knee-joint-degeneration-therapy',

  // Knee joint degeneration
  '/knee-joint-degeneration': '/knee-joint-degeneration-therapy',
  '/knee-joint-degeneration/': '/knee-joint-degeneration-therapy',

  // Mohali variants
  '/mohali': '/panchkula',
  '/mohali/': '/panchkula',
  '/Mohali': '/panchkula',
  '/Mohali/': '/panchkula',
  '/MOHALI': '/panchkula',
  '/MOHALI/': '/panchkula',
  '/pain-management-Mohali': '/panchkula',
  '/pain-management-MOHALI': '/panchkula',
};

export function shouldIndexPage(pathname) {
  return !INTERNAL_PATHS.has(pathname);
}

/**
 * Normalize a PAGES config key (e.g. "AIPoweredDiagnosis", "about-us")
 * to its canonical kebab-case URL path (e.g. "/ai-powered-diagnosis").
 * Accepts keys with or without a leading slash.
 */
export function keyToPath(key) {
  if (key === 'Home') return '/';
  const withSlash = key.startsWith('/') ? key : `/${key}`;
  return toCanonicalPath(withSlash);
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

/**
 * City-suffixed aliases → base routes.
 * Treatment page files were renamed to drop -delhi/-kolkata/-panchkula,
 * but SEO metadata (titles/descriptions/keywords) still lives under the
 * old keys. Callers that look up the base path fall back through these.
 */
const CITY_SUFFIX_ALIASES = {
  '/best-slipped-disc-treatment': ["/best-slipped-disc-treatment-delhi","/best-slipped-disc-treatment-kolkata","/best-slipped-disc-treatment-panchkula"],
  '/knee-joint-degeneration-therapy': ["/knee-joint-degeneration-therapy-delhi","/knee-joint-degeneration-therapy-kolkata","/knee-joint-degeneration-therapy-panchkula"],
  '/chronic-back-pain-treatment': ["/chronic-back-pain-treatment-delhi","/chronic-back-pain-treatment-kolkata","/chronic-back-pain-treatment-panchkula"],
  '/frozen-shoulder-therapy': ["/frozen-shoulder-therapy-delhi","/frozen-shoulder-therapy-kolkata","/frozen-shoulder-therapy-panchkula"],
  '/fibrosis-massage': ["/fibrosis-massage-delhi","/fibrosis-massage-kolkata","/fibrosis-massage-panchkula"],
  '/pcos-natural-treatment': ["/pcos-natural-treatment-delhi","/pcos-natural-treatment-kolkata","/pcos-natural-treatment-panchkula"],
  '/varicose-vein-relief': ["/varicose-vein-relief-delhi","/varicose-vein-relief-kolkata","/varicose-vein-relief-panchkula"],
  '/urinary-incontinence-clinic': ["/urinary-incontinence-clinic-delhi","/urinary-incontinence-clinic-kolkata","/urinary-incontinence-clinic-panchkula"],
  '/clinic-for-ankle-heel-spur': ["/clinic-for-ankle-heel-spur-delhi","/clinic-for-ankle-heel-spur-kolkata","/clinic-for-ankle-heel-spur-panchkula"],
  '/sciatica-treatment': ["/sciatica-treatment-delhi","/sciatica-treatment-kolkata","/sciatica-treatment-panchkula"],
  '/osteoarthritis-clinic': ["/delhi-osteoarthritis-clinic"],
  '/pain-management': ["/pain-management-delhi","/pain-management-kolkata","/pain-management-panchkula"],
};


function aliasCitySuffixMetadata(map) {
  for (const [base, aliases] of Object.entries(CITY_SUFFIX_ALIASES)) {
    if (map[base]) continue;
    const hit = aliases.find((a) => map[a] !== undefined);
    if (hit) map[base] = map[hit];
  }
}

aliasCitySuffixMetadata(KEYWORDS_BY_PATH);
aliasCitySuffixMetadata(STATIC_TITLES);
aliasCitySuffixMetadata(STATIC_DESCRIPTIONS);

/** Shared alias list for FAQ and other SEO consumers. */
export function getCitySuffixAliases(path) {
  return CITY_SUFFIX_ALIASES[path] || [];
}
