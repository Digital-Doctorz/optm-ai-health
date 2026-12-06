import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getTitle as getPageTitle, getDescription as getPageDescription, getKeywords as getPageKeywords } from '@/seo/metadata';
import { shouldIndexPage, normalizePath, canonicalUrl as canonicalUrlFor } from '@/seo/constants';

/**
 * Keywords lookup — titles, descriptions and keywords resolve through
 * src/seo/metadata.js so the client-side tags always match the pre-rendered
 * ones. This map only covers routes whose canonical keyword set differs from
 * the shared KEYWORDS_BY_PATH / PAGE_KEYWORD_MAP sources.
 */
const pageKeywords = {
  '/': { keywords: 'ai pain management, chronic pain treatment india, natural pain relief, biomarker diagnostics, non surgical pain management, back pain treatment, knee pain specialist' },

  '/degenerative-disc-disease': { keywords: 'degenerative disc disease treatment, slipped disc treatment india, herniated disc non surgical, disc disease specialist india' },
  '/sciatica': { keywords: 'sciatica treatment india, sciatic nerve pain relief, non surgical sciatica, leg pain numbness treatment' },
  '/cervical-spondylosis': { keywords: 'cervical spondylosis treatment, neck pain treatment india, cervical disc disease, non surgical neck treatment' },
  '/fibrosis-therapy': { keywords: 'fibrosis therapy, soft tissue fibrosis treatment, scar tissue treatment india' },
  '/avoid-knee-surgery-protocol': { keywords: 'avoid knee surgery, knee replacement alternative, non surgical knee protocol, knee pain without surgery india' },
  '/ai-powered-diagnosis': { keywords: 'ai pain diagnosis, machine learning musculoskeletal, ai medical diagnosis india, smart pain diagnosis' },
  '/advanced-phytotherapy': { keywords: 'advanced phytotherapy, plant based pain treatment, phytotherapy india, natural anti inflammatory therapy' },
  '/biomarker-diagnostics': { keywords: 'biomarker diagnostics pain, precision medicine pain, inflammatory biomarkers, pain blood tests india' },
  '/plant-based-muscle-healing-study': { keywords: 'plant based muscle healing, phytotherapy clinical study, natural muscle healing research, optm research' },
  '/our-process': { keywords: 'optm treatment process, non surgical treatment steps, ai guided pain treatment, how optm works' },
  '/patient-stories': { keywords: 'optm patient stories, pain treatment success stories, avoid surgery testimonials india' },
  '/about-us': { keywords: 'dr apurba ganguly, about optm healthcare, pain management expert india, optm founder' },
  '/expertise': { keywords: 'optm expertise, pain management specialists india, non surgical orthopaedics' },
  '/blog': { keywords: 'pain management blog, non surgical pain articles, chronic pain tips india, optm healthcare blog' },
  '/treatments': { keywords: 'pain treatment india, conditions treated optm, non surgical pain conditions, chronic pain specialist india' },
  '/spine-pain-treatment': { keywords: 'spine pain treatment india, spinal pain specialist, non surgical spine treatment, back pain doctor india' },
  '/research': { keywords: 'pain management research india, optm clinical studies, phytotherapy research, musculoskeletal outcomes' },
  '/services': { keywords: 'optm healthcare services, pain treatment services india, ai diagnosis, phytotherapy services' },
  '/non-surgical-pain-management': { keywords: 'non surgical pain management, pain management without surgery, alternative to pain surgery india' },
  '/natural-pain-relief': { keywords: 'natural pain relief india, evidence based natural pain treatment, non drug pain management' },
  '/chronic-pain-treatment': { keywords: 'chronic pain treatment india, chronic pain specialist, end chronic pain india, long term pain relief' },
  '/ai-powered-pain-management': { keywords: 'ai powered pain management, machine learning pain treatment, smart pain diagnosis india' },
  '/ai-pain-diagnosis-test': { keywords: 'free pain diagnosis test, ai pain test, identify pain cause, online pain assessment india' },
  '/sitemap': { keywords: 'optm healthcare sitemap, all pages optm' },
  '/bio-musculo-index': { keywords: 'biomusculo index, bmi optm, ai musculoskeletal diagnosis' },

  // Knee cluster
  '/knee-pain': { keywords: 'knee pain treatment india, knee pain without surgery, knee pain specialist, knee pain doctor india' },
  '/non-surgical-knee-guide': { keywords: 'non surgical knee guide, avoid knee surgery india, knee replacement alternative, knee treatment guide' },
  '/knee-osteoarthritis': { keywords: 'knee osteoarthritis treatment, knee oa natural treatment, reverse knee oa, cartilage regeneration knee, knee osteoarthritis treatment india, non surgical knee treatment, knee replacement alternative, knee pain relief india' },
  '/knee-oa-natural-treatment': { keywords: 'natural knee oa treatment, knee osteoarthritis natural, reverse knee arthritis naturally, phytotherapy knee oa' },
  '/cartilage-regeneration-knee': { keywords: 'cartilage regeneration knee, knee cartilage repair natural, rebuild knee cartilage, non surgical cartilage repair' },
  '/avoid-knee-replacement': { keywords: 'avoid knee replacement, knee replacement alternative, how to avoid knee surgery, non surgical knee replacement' },
  '/knee-pain-treatment': { keywords: 'knee pain treatment delhi, knee specialist delhi, non surgical knee delhi, avoid knee surgery delhi' },
  '/phytotherapy-knee-pain': { keywords: 'phytotherapy knee pain, boswellia knee pain, curcumin knee pain, plant based knee treatment' },
  '/knee-bursitis': { keywords: 'knee bursitis treatment, bursitis without surgery, prepatellar bursitis treatment india' },
  '/knee-tendonitis': { keywords: 'knee tendonitis treatment, patellar tendonitis non surgical, tendon pain knee india' },
  '/knee-cartilage-damage': { keywords: 'knee cartilage damage treatment, chondromalacia patella non surgical, cartilage injury treatment india' },
  '/knee-cartilage-repair': { keywords: 'knee cartilage repair india, non surgical cartilage repair, regenerate knee cartilage naturally' },
  '/knee-oa-reversal': { keywords: 'knee oa reversal protocol, reverse knee osteoarthritis, clinical knee oa treatment, avoid knee surgery' },
  '/regenerative-medicine': { keywords: 'regenerative medicine pain, natural tissue regeneration, non surgical regenerative treatment india' },
  '/non-surgical-treatments': { keywords: 'non surgical pain treatments india, all pain treatment options, pain treatment without surgery india' },
  '/dr-apurba-ganguly': { keywords: 'dr apurba ganguly, optm founder, pain management specialist india, rose of paracelsus' },

  // Internal tool pages — no keywords, noindex
  '/directory-submission': { keywords: '' },
  '/google-business-setup': { keywords: '' },
  '/language-test': { keywords: '' },
  '/llms-txt': { keywords: '' },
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

    // Blog posts carry their own title/description/canonical/OG from
    // src/data/blog-posts.json. Those values live ONLY in the pre-rendered
    // HTML: this component has no post data, so running the generic lookup
    // here would overwrite every blog post with the site-wide default title
    // after hydration. Leave the static values untouched.
    if (currentPath.startsWith('/blog/')) {
      let robotsMeta = document.getElementById('global-robots-meta');
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.id = 'global-robots-meta';
        robotsMeta.name = 'robots';
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.content = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
      return;
    }

    const title = getPageTitle(currentPath);
    const description = getPageDescription(currentPath);
    const keywords = (pageKeywords[location.pathname] || pageKeywords[currentPath] || {}).keywords
      || getPageKeywords(currentPath);
    const canonicalUrl = canonicalUrlFor(currentPath);
    const indexable = shouldIndexPage(currentPath);

    // Per-page OG images — each diagnostic/condition page gets a relevant visual
    const ogImageMap = {
      '/': 'https://optmhealthcare.com/images/brand/386566375_image.png',
      '/aipowereddiagnosis': '/images/brand/386566375_image.pngphoto-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&h=630&q=80',
      '/biomarker-diagnostics': '/images/brand/386566375_image.pngphoto-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&h=630&q=80',
      '/ai-powered-pain-management': '/images/brand/386566375_image.pngphoto-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&h=630&q=80',
      '/ai-pain-diagnosis-test': '/images/brand/386566375_image.pngphoto-1559757175-5700dde675bc?auto=format&fit=crop&w=1200&h=630&q=80',
      '/kneeosteoarthritis': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/avoid-knee-surgery-protocol': '/images/brand/386566375_image.pngphoto-1579154235602-3c4676f1837c?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-joint-degeneration-therapy-delhi': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-joint-degeneration-therapy-kolkata': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-joint-degeneration-therapy-panchkula': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/delhi-osteoarthritis-clinic': '/images/brand/386566375_image.pngphoto-1512428559083-a40ea9013be0?auto=format&fit=crop&w=1200&h=630&q=80',
      '/kolkata-osteoarthritis-clinic': '/images/brand/386566375_image.pngphoto-1512428559083-a40ea9013be0?auto=format&fit=crop&w=1200&h=630&q=80',
      '/sciatica': '/images/brand/386566375_image.pngphoto-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/sciatica-treatment-panchkula': '/images/brand/386566375_image.pngphoto-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/degenerativediscdisease': '/images/brand/386566375_image.pngphoto-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/best-slipped-disc-treatment-delhi': '/images/brand/386566375_image.pngphoto-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/best-slipped-disc-treatment-kolkata': '/images/brand/386566375_image.pngphoto-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/best-slipped-disc-treatment-panchkula': '/images/brand/386566375_image.pngphoto-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&h=630&q=80',
      '/cervicalspondylosis': '/images/brand/386566375_image.pngphoto-1594824476967-48c8b964273f?auto=format&fit=crop&w=1200&h=630&q=80',
      '/frozen-shoulder-therapy-delhi': '/images/brand/386566375_image.pngphoto-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&h=630&q=80',
      '/frozen-shoulder-therapy-kolkata': '/images/brand/386566375_image.pngphoto-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&h=630&q=80',
      '/frozen-shoulder-therapy-panchkula': '/images/brand/386566375_image.pngphoto-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&h=630&q=80',
      '/advancedphytotherapy': '/images/brand/386566375_image.pngphoto-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      '/plant-based-muscle-healing-study': '/images/brand/386566375_image.pngphoto-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      '/natural-pain-relief': '/images/brand/386566375_image.pngphoto-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      '/fibrosistherapy': '/images/brand/386566375_image.pngphoto-1559839734-2b71ef159950?auto=format&fit=crop&w=1200&h=630&q=80',
      '/fibrosis-massage-delhi': '/images/brand/386566375_image.pngphoto-1559839734-2b71ef159950?auto=format&fit=crop&w=1200&h=630&q=80',
      '/fibrosis-massage-kolkata': '/images/brand/386566375_image.pngphoto-1559839734-2b71ef159950?auto=format&fit=crop&w=1200&h=630&q=80',
      '/fibrosis-massage-safety': '/images/brand/386566375_image.pngphoto-1559839734-2b71ef159950?auto=format&fit=crop&w=1200&h=630&q=80',
      '/spinepaintreatment': '/images/brand/386566375_image.pngphoto-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/non-surgical-pain-management': '/images/brand/386566375_image.pngphoto-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&h=630&q=80',
      '/chronic-pain-treatment': '/images/brand/386566375_image.pngphoto-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&h=630&q=80',
      '/chronic-back-pain-treatment-delhi': '/images/brand/386566375_image.pngphoto-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/chronic-back-pain-treatment-kolkata': '/images/brand/386566375_image.pngphoto-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/chronic-back-pain-treatment-panchkula': '/images/brand/386566375_image.pngphoto-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&h=630&q=80',
      '/varicose-vein-relief-delhi': '/images/brand/386566375_image.pngphoto-1571772996211-2f02c9727629?auto=format&fit=crop&w=1200&h=630&q=80',
      '/varicose-vein-relief-kolkata': '/images/brand/386566375_image.pngphoto-1571772996211-2f02c9727629?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pcos-natural-treatment-delhi': '/images/brand/386566375_image.pngphoto-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pcos-natural-treatment-kolkata': '/images/brand/386566375_image.pngphoto-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pain-management-delhi': '/images/brand/386566375_image.pngphoto-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pain-management-kolkata': '/images/brand/386566375_image.pngphoto-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&h=630&q=80',
      '/pain-management-panchkula': '/images/brand/386566375_image.pngphoto-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&h=630&q=80',
      '/patientstories': '/images/brand/386566375_image.pngphoto-1581056344415-3daa10398644?auto=format&fit=crop&w=1200&h=630&q=80',
      '/aboutus': '/images/brand/386566375_image.pngphoto-1582750433449-648ed127bb54?auto=format&fit=crop&w=1200&h=630&q=80',
      '/ourprocess': '/images/brand/386566375_image.pngphoto-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=1200&h=630&q=80',
      '/blog': '/images/brand/386566375_image.pngphoto-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&h=630&q=80',
      '/research': '/images/brand/386566375_image.pngphoto-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      // Knee cluster
      '/knee-pain': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/non-surgical-knee-guide': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-osteoarthritis': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-oa-natural-treatment': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/cartilage-regeneration-knee': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/avoid-knee-replacement': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-pain-treatment': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/phytotherapy-knee-pain': '/images/brand/386566375_image.pngphoto-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-bursitis': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-tendonitis': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-cartilage-damage': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-cartilage-repair': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/knee-oa-reversal': '/images/brand/386566375_image.pngphoto-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&h=630&q=80',
      '/regenerative-medicine': '/images/brand/386566375_image.pngphoto-1532187863486-abf9d39d6618?auto=format&fit=crop&w=1200&h=630&q=80',
      '/non-surgical-treatments': '/images/brand/386566375_image.pngphoto-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&h=630&q=80',
      '/Dr-Apurba-Ganguly': '/images/brand/386566375_image.pngphoto-1582750433449-648ed127bb54?auto=format&fit=crop&w=1200&h=630&q=80',
      '/dr-apurba-ganguly': '/images/brand/386566375_image.pngphoto-1582750433449-648ed127bb54?auto=format&fit=crop&w=1200&h=630&q=80',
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
        "isPartOf": { "@id": "https://optmhealthcare.com/#website" },
        "about": { "@id": "https://optmhealthcare.com/#organization" },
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