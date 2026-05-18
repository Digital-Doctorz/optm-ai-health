import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageTitle, getPageDescription, shouldIndexPage, normalizePath, SITE_BASE_URL } from '@/utils/seoConfig';

// Keywords lookup — titles & descriptions come from seoConfig.js
const pageKeywords = {
  '/': { keywords: 'ai pain management, chronic pain treatment india, natural pain relief, biomarker diagnostics, non surgical pain management, back pain treatment, knee pain specialist' },

  '/pain-management-delhi': { keywords: 'pain management delhi, pain clinic safdarjung, non surgical treatment delhi, knee pain delhi, slipped disc delhi' },
  '/pain-management-kolkata': { keywords: 'pain management kolkata, pain clinic gariahat, non surgical treatment kolkata, knee pain kolkata, slipped disc kolkata' },
  '/pain-management-panchkula': { keywords: 'pain management panchkula, pain clinic panchkula, chronic pain treatment panchkula, knee pain specialist panchkula, chandigarh pain clinic' },
  '/KneeOsteoarthritis': { keywords: 'knee osteoarthritis treatment india, non surgical knee treatment, knee replacement alternative, knee pain relief india' },
  '/DegenerativeDiscDisease': { keywords: 'degenerative disc disease treatment, slipped disc treatment india, herniated disc non surgical, disc disease specialist india' },
  '/Sciatica': { keywords: 'sciatica treatment india, sciatic nerve pain relief, non surgical sciatica, leg pain numbness treatment' },
  '/CervicalSpondylosis': { keywords: 'cervical spondylosis treatment, neck pain treatment india, cervical disc disease, non surgical neck treatment' },
  '/chronic-back-pain-treatment-delhi': { keywords: 'chronic back pain treatment delhi, back pain specialist delhi, lower back pain delhi, non surgical back treatment delhi' },
  '/FibrosisTherapy': { keywords: 'fibrosis therapy, soft tissue fibrosis treatment, scar tissue treatment india' },
  '/best-slipped-disc-treatment-delhi': { keywords: 'slipped disc treatment delhi, herniated disc delhi, best disc treatment delhi, non surgical disc delhi' },
  '/best-slipped-disc-treatment-kolkata': { keywords: 'slipped disc treatment kolkata, herniated disc kolkata, disc treatment gariahat, non surgical spine kolkata' },
  '/best-slipped-disc-treatment-panchkula': { keywords: 'slipped disc treatment panchkula, herniated disc panchkula, back pain specialist panchkula, non surgical disc treatment' },
  '/best-slipped-disc-treatment-mohali': { keywords: 'slipped disc treatment mohali, herniated disc mohali, spine specialist mohali, non surgical disc mohali' },
  '/knee-joint-degeneration-therapy-delhi': { keywords: 'knee degeneration therapy delhi, knee osteoarthritis delhi, avoid knee replacement delhi, knee pain specialist delhi' },
  '/knee-joint-degeneration-therapy-kolkata': { keywords: 'knee degeneration therapy kolkata, knee osteoarthritis kolkata, knee pain treatment kolkata, avoid knee surgery kolkata' },
  '/knee-joint-degeneration-therapy-panchkula': { keywords: 'knee treatment panchkula, knee osteoarthritis panchkula, joint pain panchkula, knee specialist panchkula' },
  '/knee-joint-degeneration-therapy-mohali': { keywords: 'knee degeneration therapy mohali, knee pain mohali, knee osteoarthritis mohali, non surgical knee mohali' },
  '/delhi-osteoarthritis-clinic': { keywords: 'osteoarthritis clinic delhi, knee oa treatment delhi, best osteoarthritis specialist delhi, non surgical oa delhi' },
  '/kolkata-osteoarthritis-clinic': { keywords: 'osteoarthritis clinic kolkata, knee oa treatment kolkata, best osteoarthritis specialist kolkata' },
  '/mohali-osteoarthritis-clinic': { keywords: 'osteoarthritis clinic mohali, knee oa treatment mohali, joint pain specialist mohali' },
  '/avoid-knee-surgery-protocol': { keywords: 'avoid knee surgery, knee replacement alternative, non surgical knee protocol, knee pain without surgery india' },
  '/frozen-shoulder-therapy-delhi': { keywords: 'frozen shoulder therapy delhi, adhesive capsulitis delhi, shoulder pain treatment delhi, shoulder mobility delhi' },
  '/frozen-shoulder-therapy-kolkata': { keywords: 'frozen shoulder therapy kolkata, adhesive capsulitis kolkata, shoulder pain kolkata, shoulder specialist kolkata' },
  '/frozen-shoulder-therapy-panchkula': { keywords: 'frozen shoulder panchkula, adhesive capsulitis panchkula, shoulder pain panchkula' },
  '/frozen-shoulder-therapy-mohali': { keywords: 'frozen shoulder mohali, adhesive capsulitis mohali, shoulder pain treatment mohali' },
  '/adhesive-capsulitis-treatment-mohali': { keywords: 'adhesive capsulitis mohali, frozen shoulder mohali, shoulder stiffness treatment mohali' },
  '/chronic-back-pain-treatment-kolkata': { keywords: 'chronic back pain treatment kolkata, back pain specialist kolkata, lower back pain kolkata' },
  '/chronic-back-pain-treatment-panchkula': { keywords: 'back pain treatment panchkula, chronic back pain panchkula, spine specialist panchkula' },
  '/chronic-back-pain-treatment-mohali': { keywords: 'chronic back pain treatment mohali, back pain specialist mohali, lower back pain mohali' },
  '/sciatica-treatment-panchkula': { keywords: 'sciatica treatment panchkula, sciatic nerve pain panchkula, leg pain panchkula' },
  '/rheumatoid-arthritis-relief-panchkula': { keywords: 'rheumatoid arthritis panchkula, ra treatment panchkula, arthritis specialist panchkula' },
  '/rheumatoid-arthritis-relief-kolkata': { keywords: 'rheumatoid arthritis kolkata, ra treatment kolkata, arthritis specialist kolkata, natural ra relief kolkata' },
  '/rheumatoid-arthritis-relief-mohali': { keywords: 'rheumatoid arthritis mohali, ra treatment mohali, natural arthritis treatment mohali' },
  '/fibrosis-massage-delhi': { keywords: 'fibrosis massage delhi, scar tissue treatment delhi, fibrosis therapy delhi' },
  '/fibrosis-massage-kolkata': { keywords: 'fibrosis massage kolkata, scar tissue treatment kolkata, fibrosis therapy kolkata' },
  '/fibrosis-massage-mohali': { keywords: 'fibrosis massage mohali, scar tissue treatment mohali, fibrosis therapy mohali' },
  '/fibrosis-massage-safety': { keywords: 'fibrosis massage safety, fibrosis therapy guide, scar tissue massage safety' },
  '/migraine-specialist-delhi': { keywords: 'migraine specialist delhi, chronic migraine treatment delhi, non drug migraine relief delhi' },
  '/migraine-specialist-kolkata': { keywords: 'migraine specialist kolkata, chronic migraine treatment kolkata, migraine doctor kolkata' },
  '/migraine-specialist-mohali': { keywords: 'migraine specialist mohali, chronic migraine treatment mohali, migraine doctor mohali' },
  '/varicose-vein-relief-delhi': { keywords: 'varicose vein treatment delhi, non surgical vein treatment delhi, vein specialist delhi' },
  '/varicose-vein-relief-kolkata': { keywords: 'varicose vein treatment kolkata, non surgical vein treatment kolkata, vein specialist kolkata' },
  '/varicose-vein-relief-mohali': { keywords: 'varicose vein treatment mohali, non surgical vein mohali, vein specialist mohali' },
  '/pcos-natural-treatment-delhi': { keywords: 'pcos natural treatment delhi, pcos specialist delhi, hormone free pcos relief delhi, polycystic ovary delhi' },
  '/pcos-natural-treatment-kolkata': { keywords: 'pcos natural treatment kolkata, pcos specialist kolkata, hormone free pcos kolkata' },
  '/pcos-natural-treatment-mohali': { keywords: 'pcos natural treatment mohali, pcos specialist mohali, hormone free pcos mohali' },
  '/urinary-incontinence-clinic-delhi': { keywords: 'urinary incontinence delhi, bladder control treatment delhi, pelvic floor therapy delhi' },
  '/urinary-incontinence-clinic-kolkata': { keywords: 'urinary incontinence kolkata, bladder control treatment kolkata, pelvic floor therapy kolkata' },
  '/urinary-incontinence-clinic-mohali': { keywords: 'urinary incontinence mohali, bladder control mohali, pelvic floor therapy mohali' },
  '/pelvic-floor-clinic-mohali': { keywords: 'pelvic floor clinic mohali, pelvic floor therapy mohali, pelvic dysfunction treatment mohali' },
  '/natural-gout-treatment-mohali': { keywords: 'natural gout treatment mohali, gout specialist mohali, uric acid treatment mohali' },
  '/neck-spondylosis-doctor-mohali': { keywords: 'neck spondylosis doctor mohali, cervical spondylosis mohali, neck pain specialist mohali' },
  '/joints-health-clinic-mohali': { keywords: 'joints health clinic mohali, joint pain treatment mohali, joint specialist mohali' },
  '/holistic-spinal-degeneration-care-mohali': { keywords: 'spinal degeneration treatment mohali, holistic spine care mohali, non surgical spine mohali' },
  '/psychosomatic-pain-therapist-mohali': { keywords: 'psychosomatic pain therapist mohali, mind body pain treatment mohali, chronic pain specialist mohali' },
  '/failed-back-surgery-syndrome-expert-mohali': { keywords: 'failed back surgery syndrome mohali, fbss treatment mohali, post surgery back pain mohali' },
  '/best-sports-injury-treatment-mohali': { keywords: 'sports injury treatment mohali, sports medicine mohali, ligament injury treatment mohali' },
  '/clinic-for-ankle-heel-spur-kolkata': { keywords: 'heel spur treatment kolkata, ankle pain kolkata, plantar fasciitis kolkata, heel spur clinic kolkata' },
  '/clinic-for-ankle-heel-spur-mohali': { keywords: 'heel spur treatment mohali, ankle pain mohali, plantar fasciitis mohali, heel spur clinic mohali' },
  '/AIPoweredDiagnosis': { keywords: 'ai pain diagnosis, machine learning musculoskeletal, ai medical diagnosis india, smart pain diagnosis' },
  '/AdvancedPhytotherapy': { keywords: 'advanced phytotherapy, plant based pain treatment, phytotherapy india, natural anti-inflammatory therapy' },
  '/biomarker-diagnostics': { keywords: 'biomarker diagnostics pain, precision medicine pain, inflammatory biomarkers, pain blood tests india' },
  '/plant-based-muscle-healing-study': { keywords: 'plant based muscle healing, phytotherapy clinical study, natural muscle healing research, optm research' },
  '/OurProcess': { keywords: 'optm treatment process, non surgical treatment steps, ai guided pain treatment, how optm works' },
  '/PatientStories': { keywords: 'optm patient stories, pain treatment success stories, avoid surgery testimonials india' },
  '/AboutUs': { keywords: 'dr apurba ganguly, about optm healthcare, pain management expert india, optm founder' },
  '/Expertise': { keywords: 'optm expertise, pain management specialists india, non surgical orthopaedics' },
  '/blog': { keywords: 'pain management blog, non surgical pain articles, chronic pain tips india, optm healthcare blog' },
  '/treatments': { keywords: 'pain treatment india, conditions treated optm, non surgical pain conditions, chronic pain specialist india' },
  '/SpinePainTreatment': { keywords: 'spine pain treatment india, spinal pain specialist, non surgical spine treatment, back pain doctor india' },
  '/Research': { keywords: 'pain management research india, optm clinical studies, phytotherapy research, musculoskeletal outcomes' },
  '/Services': { keywords: 'optm healthcare services, pain treatment services india, ai diagnosis, phytotherapy services' },
  '/non-surgical-pain-management': { keywords: 'non surgical pain management, pain management without surgery, alternative to pain surgery india' },
  '/natural-pain-relief': { keywords: 'natural pain relief india, evidence based natural pain treatment, non drug pain management' },
  '/chronic-pain-treatment': { keywords: 'chronic pain treatment india, chronic pain specialist, end chronic pain india, long term pain relief' },
  '/ai-powered-pain-management': { keywords: 'ai powered pain management, machine learning pain treatment, smart pain diagnosis india' },
  '/ai-pain-diagnosis-test': { keywords: 'free pain diagnosis test, ai pain test, identify pain cause, online pain assessment india' },
  '/sitemap': { keywords: 'optm healthcare sitemap, all pages optm' },
  '/local-seo-dashboard': { keywords: '' },
  '/AppointmentDashboard': { keywords: '' },
  '/LanguageTest': { keywords: '' },
  '/LlmsTxt': { keywords: '' },
  '/directory-submission': { keywords: '' },
  '/google-business-setup': { keywords: '' },
  '/SymptomChecker': { keywords: 'pain symptom checker, musculoskeletal symptom checker' },
  '/BioMusculoIndex': { keywords: 'biomusculo index, bmi optm, ai musculoskeletal diagnosis' },
  // Knee cluster
  '/knee-pain': { keywords: 'knee pain treatment india, knee pain without surgery, knee pain specialist, knee pain doctor india' },
  '/non-surgical-knee-guide': { keywords: 'non surgical knee guide, avoid knee surgery india, knee replacement alternative, knee treatment guide' },
  '/knee-osteoarthritis': { keywords: 'knee osteoarthritis treatment, knee oa natural treatment, reverse knee oa, cartilage regeneration knee' },
  '/knee-oa-natural-treatment': { keywords: 'natural knee oa treatment, knee osteoarthritis natural, reverse knee arthritis naturally, phytotherapy knee oa' },
  '/cartilage-regeneration-knee': { keywords: 'cartilage regeneration knee, knee cartilage repair natural, rebuild knee cartilage, non surgical cartilage repair' },
  '/avoid-knee-replacement': { keywords: 'avoid knee replacement, knee replacement alternative, how to avoid knee surgery, non surgical knee replacement' },
  '/knee-pain-treatment-delhi': { keywords: 'knee pain treatment delhi, knee specialist delhi, non surgical knee delhi, avoid knee surgery delhi' },
  '/phytotherapy-knee-pain': { keywords: 'phytotherapy knee pain, boswellia knee pain, curcumin knee pain, plant based knee treatment' },
  '/knee-bursitis': { keywords: 'knee bursitis treatment, bursitis without surgery, prepatellar bursitis treatment india' },
  '/knee-tendonitis': { keywords: 'knee tendonitis treatment, patellar tendonitis non surgical, tendon pain knee india' },
  '/knee-cartilage-damage': { keywords: 'knee cartilage damage treatment, chondromalacia patella non surgical, cartilage injury treatment india' },
  '/knee-cartilage-repair': { keywords: 'knee cartilage repair india, non surgical cartilage repair, regenerate knee cartilage naturally' },
  '/knee-oa-reversal': { keywords: 'knee oa reversal protocol, reverse knee osteoarthritis, clinical knee oa treatment, avoid knee surgery' },
  '/regenerative-medicine': { keywords: 'regenerative medicine pain, natural tissue regeneration, non surgical regenerative treatment india' },
  '/non-surgical-treatments': { keywords: 'non surgical pain treatments india, all pain treatment options, pain treatment without surgery india' },
  '/Dr-Apurba-Ganguly': { keywords: 'dr apurba ganguly, optm founder, pain management specialist india, rose of paracelsus' },
  '/dr-apurba-ganguly': { keywords: 'dr apurba ganguly, optm founder, pain management specialist india, rose of paracelsus' },
};

export default function MetaTagsManager() {
  const location = useLocation();

  // Inject once-on-mount head tags for AI crawlers
  useEffect(() => {
    const gptBotId = 'gptbot-meta';
    if (!document.getElementById(gptBotId)) {
      const gptMeta = document.createElement('meta');
      gptMeta.id = gptBotId;
      gptMeta.name = 'GPTBot';
      gptMeta.content = 'index, follow';
      document.head.appendChild(gptMeta);
    }
    const chatGptId = 'chatgpt-user-meta';
    if (!document.getElementById(chatGptId)) {
      const chatMeta = document.createElement('meta');
      chatMeta.id = chatGptId;
      chatMeta.name = 'ChatGPT-User';
      chatMeta.content = 'index, follow';
      document.head.appendChild(chatMeta);
    }
  }, []);

  useEffect(() => {
    const currentPath = normalizePath(location.pathname);
    const title = getPageTitle(currentPath);
    const description = getPageDescription(currentPath);
    const keywords = (pageKeywords[location.pathname] || pageKeywords[currentPath] || {}).keywords || '';
    const canonicalUrl = `${SITE_BASE_URL}${currentPath === '/' ? '' : currentPath}`;
    const indexable = shouldIndexPage(location.pathname);

    // Per-page OG images — each diagnostic/condition page gets a relevant visual
    const ogImageMap = {
      '/': 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png',
      '/aipowereddiagnosis': 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&h=630&q=80',
      '/biomarker-diagnostics': 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&h=630&q=80',
      '/ai-powered-pain-management': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&h=630&q=80',
      '/ai-pain-diagnosis-test': 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1200&h=630&q=80',
      '/kneeosteoarthritis': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/avoid-knee-surgery-protocol': 'https://images.unsplash.com/photo-1579154235602-3c4676f1837c?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-joint-degeneration-therapy-delhi': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-joint-degeneration-therapy-kolkata': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-joint-degeneration-therapy-panchkula': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-joint-degeneration-therapy-mohali': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/delhi-osteoarthritis-clinic': 'https://images.unsplash.com/photo-1512428559083-a40ea9013be0?auto=format&fit=crop&w=1200&h=630&q=80',
      '/kolkata-osteoarthritis-clinic': 'https://images.unsplash.com/photo-1512428559083-a40ea9013be0?auto=format&fit=crop&w=1200&h=630&q=80',
      '/mohali-osteoarthritis-clinic': 'https://images.unsplash.com/photo-1512428559083-a40ea9013be0?auto=format&fit=crop&w=1200&h=630&q=80',
      '/sciatica': 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/sciatica-treatment-panchkula': 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/degenerativediscdisease': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/best-slipped-disc-treatment-delhi': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/best-slipped-disc-treatment-kolkata': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/best-slipped-disc-treatment-panchkula': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/best-slipped-disc-treatment-mohali': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/cervicalspondylosis': 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=1200&h=630&q=80',
      '/neck-spondylosis-doctor-mohali': 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=1200&h=630&q=80',
      '/frozen-shoulder-therapy-delhi': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&h=630&q=80',
      '/frozen-shoulder-therapy-kolkata': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&h=630&q=80',
      '/frozen-shoulder-therapy-panchkula': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&h=630&q=80',
      '/frozen-shoulder-therapy-mohali': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&h=630&q=80',
      '/adhesive-capsulitis-treatment-mohali': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&h=630&q=80',
      '/advancedphytotherapy': 'https://images.unsplash.com/photo-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      '/plant-based-muscle-healing-study': 'https://images.unsplash.com/photo-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      '/natural-pain-relief': 'https://images.unsplash.com/photo-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      '/fibrosistherapy': 'https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&w=1200&h=630&q=80',
      '/fibrosis-massage-delhi': 'https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&w=1200&h=630&q=80',
      '/fibrosis-massage-kolkata': 'https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&w=1200&h=630&q=80',
      '/fibrosis-massage-mohali': 'https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&w=1200&h=630&q=80',
      '/fibrosis-massage-safety': 'https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&w=1200&h=630&q=80',
      '/spinepaintreatment': 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/non-surgical-pain-management': 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&h=630&q=80',
      '/chronic-pain-treatment': 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&h=630&q=80',
      '/chronic-back-pain-treatment-delhi': 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/chronic-back-pain-treatment-kolkata': 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/chronic-back-pain-treatment-panchkula': 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/chronic-back-pain-treatment-mohali': 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/rheumatoid-arthritis-relief-panchkula': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/rheumatoid-arthritis-relief-kolkata': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/rheumatoid-arthritis-relief-mohali': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/migraine-specialist-delhi': 'https://images.unsplash.com/photo-1541199249251-f713e6145474?auto=format&fit=crop&w=1200&h=630&q=80',
      '/migraine-specialist-kolkata': 'https://images.unsplash.com/photo-1541199249251-f713e6145474?auto=format&fit=crop&w=1200&h=630&q=80',
      '/migraine-specialist-mohali': 'https://images.unsplash.com/photo-1541199249251-f713e6145474?auto=format&fit=crop&w=1200&h=630&q=80',
      '/varicose-vein-relief-delhi': 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=1200&h=630&q=80',
      '/varicose-vein-relief-kolkata': 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=1200&h=630&q=80',
      '/varicose-vein-relief-mohali': 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pcos-natural-treatment-delhi': 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pcos-natural-treatment-kolkata': 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pcos-natural-treatment-mohali': 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pain-management-delhi': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pain-management-kolkata': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pain-management-panchkula': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pain-management-mohali': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&h=630&q=80',
      '/patientstories': 'https://images.unsplash.com/photo-1581056344415-3daa10398644?auto=format&fit=crop&w=1200&h=630&q=80',
      '/aboutus': 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=1200&h=630&q=80',
      '/ourprocess': 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=1200&h=630&q=80',
      '/blog': 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&h=630&q=80',
      '/research': 'https://images.unsplash.com/photo-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      // Knee cluster
      '/knee-pain': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/non-surgical-knee-guide': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-osteoarthritis': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-oa-natural-treatment': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/cartilage-regeneration-knee': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/avoid-knee-replacement': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-pain-treatment-delhi': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/phytotherapy-knee-pain': 'https://images.unsplash.com/photo-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-bursitis': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-tendonitis': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-cartilage-damage': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-cartilage-repair': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-oa-reversal': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/regenerative-medicine': 'https://images.unsplash.com/photo-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      '/non-surgical-treatments': 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&h=630&q=80',
      '/Dr-Apurba-Ganguly': 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=1200&h=630&q=80',
      '/dr-apurba-ganguly': 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=1200&h=630&q=80',
    };

    // Per-page OG image alt text for accessibility & Twitter card
    const ogImageAltMap = {
      '/aipowereddiagnosis': 'AI biomarker testing for chronic pain diagnosis at OPTM Healthcare',
      '/kneeosteoarthritis': 'Knee osteoarthritis natural treatment without surgery at OPTM Healthcare',
      '/sciatica': 'Sciatica nerve pain relief without surgery at OPTM Healthcare',
      '/degenerativediscdisease': 'Degenerative disc disease treatment at OPTM Healthcare',
      '/cervicalspondylosis': 'Cervical spondylosis neck pain treatment at OPTM Healthcare',
      '/frozen-shoulder-therapy-delhi': 'Frozen shoulder treatment in Delhi at OPTM Healthcare',
      '/advancedphytotherapy': 'Advanced plant-based phytotherapy for pain at OPTM Healthcare',
      '/fibrosistherapy': 'Fibrosis therapy and scar tissue treatment at OPTM Healthcare',
      '/patientstories': 'Real patient success stories from OPTM Healthcare',
      '/aboutus': 'Dr. Apurba Ganguly — Founder of OPTM Healthcare',
      '/blog': 'Pain management blog by OPTM Healthcare experts',
    };

    const ogImage = ogImageMap[currentPath] || ogImageMap[location.pathname] || ogImageMap['/'];
    const ogImageAlt = ogImageAltMap[currentPath] || ogImageAltMap[location.pathname] || `${title} — OPTM Healthcare`;

    document.title = title;

    // Robots meta — noindex for internal tool pages
    let robotsMeta = document.getElementById('global-robots-meta');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.id = 'global-robots-meta';
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = indexable
      ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      : 'noindex, nofollow';

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) { metaDesc = document.createElement('meta'); metaDesc.name = 'description'; document.head.appendChild(metaDesc); }
    metaDesc.content = description;

    // Meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) { metaKeywords = document.createElement('meta'); metaKeywords.name = 'keywords'; document.head.appendChild(metaKeywords); }
    metaKeywords.content = keywords;

    // Canonical link (self-referencing, normalized, no trailing slash)
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = canonicalUrl;

    // OG tags — use 'article' type for blog posts
    const isBlogPost = location.pathname.startsWith('/blog/');
    const ogTags = [
      { property: 'og:type', content: isBlogPost ? 'article' : 'website' },
      { property: 'og:site_name', content: 'OPTM Healthcare' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonicalUrl },
      { property: 'og:image', content: ogImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: ogImageAlt },
      { property: 'og:locale', content: 'en_IN' },
    ];
    ogTags.forEach(tag => {
      let el = document.querySelector(`meta[property="${tag.property}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute('property', tag.property); document.head.appendChild(el); }
      el.content = tag.content;
    });

    // Twitter tags
    const twitterTags = [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: '@OPTMHealthcare' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage },
      { name: 'twitter:image:alt', content: ogImageAlt },
      { name: 'twitter:url', content: canonicalUrl },
    ];
    twitterTags.forEach(tag => {
      let el = document.querySelector(`meta[name="${tag.name}"]`);
      if (!el) { el = document.createElement('meta'); el.name = tag.name; document.head.appendChild(el); }
      el.content = tag.content;
    });

    // Blog-specific Open Graph article tags
    if (isBlogPost) {
      const articleTags = [
        { property: 'article:publisher', content: 'https://www.facebook.com/OPTMHealthCare/' },
        { property: 'article:section', content: 'Pain Management' },
        { property: 'article:tag', content: 'pain management, non-surgical, AI diagnosis, phytotherapy' },
      ];
      articleTags.forEach(tag => {
        let el = document.querySelector(`meta[property="${tag.property}"]`);
        if (!el) { el = document.createElement('meta'); el.setAttribute('property', tag.property); document.head.appendChild(el); }
        el.content = tag.content;
      });
    }

    // Author tags for AIO trust signals
    const authorTags = [
      { name: 'author', content: 'OPTM Healthcare - Dr. Apurba Ganguly' },
      { name: 'publisher', content: 'OPTM Healthcare' },
      { property: 'article:author', content: 'Dr. Apurba Ganguly' },
    ];
    authorTags.forEach(tag => {
      const attr = tag.property ? 'property' : 'name';
      const val = tag.property || tag.name;
      let el = document.querySelector(`meta[${attr}="${val}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, val); document.head.appendChild(el); }
      el.content = tag.content;
    });

    // Speakable schema for Google AI Overviews (skip for noindex pages)
    const existingSpeakable = document.querySelector('script[data-speakable]');
    if (existingSpeakable) existingSpeakable.remove();
    if (indexable) {
      const speakableSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        "url": canonicalUrl,
        "name": title,
        "description": description,
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": ["h1", "h2", ".speakable", "[data-speakable]", ".hero-headline"]
        },
        "isPartOf": { "@id": "https://www.optmhealthcare.com/#website" },
        "about": { "@id": "https://www.optmhealthcare.com/#organization" },
        "inLanguage": "en-IN"
      };
      const speakableScript = document.createElement('script');
      speakableScript.type = 'application/ld+json';
      speakableScript.setAttribute('data-speakable', 'true');
      speakableScript.textContent = JSON.stringify(speakableSchema);
      document.head.appendChild(speakableScript);
    }

  }, [location]);

  return null;
}