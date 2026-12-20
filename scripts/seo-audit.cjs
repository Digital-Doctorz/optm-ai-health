// SEO audit script for optm-ai-health/dist/
// Expected: run from repo root (G:\\Personal Folder\\OPTM -Website\\optm-ai-health)

const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const xml2js = require('xml2js');

const DIST_DIR = path.join(__dirname, '..', 'dist');
const SITEMAP_PATH = path.join(DIST_DIR, 'sitemap.xml');
const PUBLIC_ROBOTS = path.join(__dirname, '..', 'public', 'robots.txt');
const PUBLIC_LLMS = path.join(__dirname, '..', 'public', 'llms.txt');
const PUBLIC_REDIRECTS = path.join(DIST_DIR, '_redirects');
const UTILITY_ROUTES = new Set([
  '/', '/sitemap', '/terms-and-conditions', '/contact-us', '/404',
  '/llms-txt', '/dashboard',
]);
const MIN_COMMERCIAL_WORDS = 500;

// Canonical path mapping — MUST match src/seo/constants.js CANONICAL_PATHS exactly
// This is used to normalize internal links the same way the site's canonical URLs are generated.
const CANONICAL_PATHS = {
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

/**
 * Normalize a path the same way the site's toCanonicalPath() does:
 * lowercase, strip trailing slash, then apply canonical mapping.
 */
function toCanonicalPath(path) {
  if (!path) return '/';
  const lower = path.toLowerCase();
  if (lower === '/') return '/';
  const noTrailing = lower.endsWith('/') ? lower.slice(0, -1) : lower;
  return CANONICAL_PATHS[noTrailing] || noTrailing;
}

function readFile(filepath) {
  try { return fs.readFileSync(filepath, 'utf8'); } catch (e) { return null; }
}

function extractTitle(html) {
  const $ = cheerio.load(html);
  return $('title').text().trim();
}
function extractDescription(html) {
  const $ = cheerio.load(html);
  const content = $('meta[name="description"]').attr('content') || '';
  return content.trim();
}
function extractCanonical(html) {
  const $ = cheerio.load(html);
  return $('link[rel="canonical"]').attr('href') || '';
}
function countH1(html) {
  const $ = cheerio.load(html);
  return $('h1').length;
}
function countJsonLd(html) {
  const $ = cheerio.load(html);
  return $('script[type="application/ld+json"]').length;
}
function extractOgTags(html) {
  const $ = cheerio.load(html);
  const og = {};
  $('meta[property^="og:"]').each((_, el) => {
    const prop = $(el).attr('property');
    const content = $(el).attr('content');
    if (prop && content) og[prop] = content;
  });
  return og;
}
function extractTwitterTags(html) {
  const $ = cheerio.load(html);
  const twitter = {};
  $('meta[name^="twitter:"]').each((_, el) => {
    const name = $(el).attr('name');
    const content = $(el).attr('content');
    if (name && content) twitter[name] = content;
  });
  return twitter;
}
function extractRobots(html) {
  const $ = cheerio.load(html);
  const content = $('meta[name="robots"]').attr('content') || '';
  return content.trim();
}
function extractHreflang(html) {
  const $ = cheerio.load(html);
  const langs = [];
  $('link[rel="alternate"][hreflang]').each((_, el) => {
    langs.push({
      hreflang: $(el).attr('hreflang'),
      href: $(el).attr('href'),
    });
  });
  return langs;
}
function extractJsonLd(html) {
  const $ = cheerio.load(html);
  const entries = [];
  $('script[type="application/ld+json"]').each((index, el) => {
    const raw = $(el).contents().text().trim();
    try {
      entries.push({ index, valid: true, data: JSON.parse(raw) });
    } catch (error) {
      entries.push({ index, valid: false, error: error.message });
    }
  });
  return entries;
}
function collectJsonLdIds(value, ids = []) {
  if (Array.isArray(value)) {
    value.forEach(item => collectJsonLdIds(item, ids));
    return ids;
  }
  if (!value || typeof value !== 'object') return ids;
  // `{"@id": "..."}` is a JSON-LD *reference* to a node defined elsewhere, not
  // a second definition of it. Only node definitions count for duplicate checks.
  const keys = Object.keys(value).filter(key => key !== '@context');
  const isReference = keys.length === 1 && keys[0] === '@id';
  if (!isReference && typeof value['@id'] === 'string' && value['@id']) ids.push(value['@id']);
  Object.values(value).forEach(item => collectJsonLdIds(item, ids));
  return ids;
}
function visibleMainText(html) {
  const $ = cheerio.load(html);
  const root = $('main').first();
  const node = root.length ? root : $('body');
  return (node.text() || '').replace(/\s+/g, ' ').trim();
}

// Google's FAQPage guidelines require every marked-up question to be visible
// on the page. Prerendered FAQ schema is generated from src/seo/faq-data.js
// while the visible accordion is often a separate local list, so drift is
// possible. Compare the two in a normalised form.
function normalizeQuestionText(value) {
  return (value || '')
    .toLowerCase()
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&rsquo;|&lsquo;|\u2019|\u2018/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;|\u201c|\u201d/g, '"')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function pageVisibleText(html) {
  const $ = cheerio.load(html);
  $('script, style, noscript, template').remove();
  return normalizeQuestionText($('body').text());
}

function faqQuestionsFromJsonLd(entries) {
  const questions = [];
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
    if (types.includes('FAQPage') && Array.isArray(node.mainEntity)) {
      node.mainEntity.forEach(item => {
        const q = item && (item.name || (item.acceptedAnswer && item.acceptedAnswer.name));
        if (typeof q === 'string' && q.trim()) questions.push(q.trim());
      });
    }
    Object.values(node).forEach(walk);
  };
  entries.filter(e => e.valid).forEach(e => walk(e.data));
  return [...new Set(questions)];
}
function parseSitemap(xml) {
  const parser = new xml2js.Parser({ explicitArray: false });
  return new Promise((resolve, reject) => {
    parser.parseString(xml, (err, result) => {
      if (err) reject(err);
      else resolve(result.urlset.url || []);
    });
  });
}

function normalizeUrl(url) {
  // First do basic cleanup: strip domain, .html, trailing slash
  let clean = url.replace(/^https?:\/\/(www\.)?optmhealthcare\.com/, '')
    .replace(/\/index\.html$/, '/')
    .replace(/\.html$/, '')
    .replace(/\/$/, '');
  // Then apply the same canonical path mapping the site uses
  return toCanonicalPath(clean);
}

async function main() {
  console.log('=== OPTM Healthcare dist/ SEO Audit ===');

  const allHtmlFiles = fs.readdirSync(DIST_DIR, { recursive: true })
    .filter(f => f.endsWith('.html'))
    .filter(f => !f.startsWith('franchise'))
    .map(relPath => ({
      relPath,
      path: path.join(DIST_DIR, relPath),
    }));
  console.log(`Found ${allHtmlFiles.length} HTML files`);

  const auditResults = [];
  const errors = [];
  const warningsOnly = [];
  const ok = [];

  const sitemapXml = readFile(SITEMAP_PATH);
  let sitemapUrls = [];
  if (sitemapXml) {
    const parsed = await parseSitemap(sitemapXml);
    if (Array.isArray(parsed)) sitemapUrls = parsed.map(u => (typeof u === 'object' && u.loc ? u.loc : u)).filter(Boolean);
    console.log(`Sitemap contains ${sitemapUrls.length} URLs`);
  }

  const robotsTxt = readFile(PUBLIC_ROBOTS) || '';
  const llmsTxt = readFile(PUBLIC_LLMS) || '';
  const redirectsTxt = readFile(PUBLIC_REDIRECTS) || '';

  const canonicalUrlMap = new Set();

  for (const fileInfo of allHtmlFiles) {
    const html = readFile(fileInfo.path);
    if (!html) continue;

    const $ = cheerio.load(html);
    const filename = path.basename(fileInfo.path);
    const relPath = fileInfo.relPath;
    const rawPath = path.parse(fileInfo.path).name;

    const relForUrl = relPath.startsWith('/') ? relPath : `/${relPath}`;
    let canonical = extractCanonical(html);
    if (!canonical && filename === 'index.html') canonical = `https://optmhealthcare.com/`;
    else if (!canonical) canonical = `https://optmhealthcare.com${relForUrl}`;
    const url = canonical.startsWith('http') ? canonical : `https://optmhealthcare.com${canonical}`;
    canonicalUrlMap.add(url);

    const result = {
      relPath,
      filename,
      url,
      title: extractTitle(html),
      description: extractDescription(html),
      canonical,
      h1Count: countH1(html),
      jsonLdCount: countJsonLd(html),
      ogTags: extractOgTags(html),
      twitterTags: extractTwitterTags(html),
      robotsMeta: extractRobots(html),
      hreflangs: extractHreflang(html),
      internalLinks: [],
    };

    const pageIssues = [];
    const pageWarnings = [];

    const isNoindex = /noindex/i.test(result.robotsMeta || '');
    result.noindex = isNoindex;

    // Sitemap presence
    const sitemapMatch = sitemapUrls.find(su => su === url || su === url.replace(/\/$/, ''));

    if (isNoindex) {
      // noindex utility pages (404.html, /llms-txt, dashboard, …): their
      // content is intentionally not indexable — only enforce sitemap absence.
      if (sitemapMatch) pageIssues.push('noindex page is listed in sitemap');
    } else {
      // Title length <=65
      if (!result.title || result.title.length === 0) pageIssues.push('Missing title');
      else if (result.title.length > 65) pageIssues.push(`Title length ${result.title.length} >65`);

      // Description length <=160
      if (!result.description || result.description.length === 0) pageIssues.push('Missing meta description');
      else if (result.description.length > 160) pageIssues.push(`Description length ${result.description.length} >160`);

      // Canonical must equal the page's own URL — compare as paths, since
      // `canonical` is a full URL while `url` may be built from relPath.
      const canonPath = normalizeUrl(canonical || '');
      const expectedPath = normalizeUrl(url);
      if (!canonical || !canonical.trim()) pageIssues.push('Missing canonical');
      else if (canonPath !== expectedPath) pageWarnings.push(`Canonical mismatch: ${canonPath} (expected ${expectedPath})`);

      // Exactly one H1
      if (result.h1Count !== 1) pageIssues.push(`H1 count ${result.h1Count}`);

      // Soft 404: the prerendered file actually contains the NotFound route
      const h1Text = (($('h1').first().text()) || '').trim();
      if (/^(404|page not found|oops|not found)\b/i.test(h1Text)) pageIssues.push(`Soft 404 (H1 = "${h1Text}")`);

      // At least one JSON-LD
      if (result.jsonLdCount === 0) pageIssues.push('No JSON-LD script');

      // JSON-LD must parse, and @id values must be unique within the page.
      const jsonLdEntries = extractJsonLd(html);
      jsonLdEntries.filter(entry => !entry.valid).forEach(entry => {
        pageIssues.push(`Invalid JSON-LD: ${entry.error}`);
      });
      const jsonLdIds = jsonLdEntries
        .filter(entry => entry.valid)
        .flatMap(entry => collectJsonLdIds(entry.data));
      const duplicateIds = [...new Set(jsonLdIds.filter((id, index) => jsonLdIds.indexOf(id) !== index))];
      if (duplicateIds.length) {
        pageIssues.push(`Duplicate JSON-LD @id: ${duplicateIds.slice(0, 3).join(', ')}`);
      }

      // Hreflang is valid only when alternate URLs are distinct crawlable URLs.
      if (result.hreflangs.length) {
        const hrefs = result.hreflangs.map(item => item.href).filter(Boolean);
        if (new Set(hrefs).size !== hrefs.length) {
          pageIssues.push('Hreflang alternates point to duplicate URLs');
        }
      }

      const missingAlt = $('img:not([alt])').length;
      if (missingAlt) pageIssues.push(`${missingAlt} image(s) missing alt attribute`);

      if (/tel:\+913363|Call\s\+91\s33\s63/i.test($('body').text())) {
        pageIssues.push('Placeholder contact data found');
      }

      // Commercial pages need enough useful copy to answer the core intent.
      const routePath = normalizeUrl(url) || '/';
      if (!UTILITY_ROUTES.has(routePath) && !routePath.startsWith('/blog/')) {
        const words = visibleMainText(html).split(/\s+/).filter(Boolean).length;
        if (words < MIN_COMMERCIAL_WORDS) {
          pageIssues.push(`Thin commercial content: ${words} main-content words (<${MIN_COMMERCIAL_WORDS})`);
        }
      }

      // OG tags presence (for most pages)
      if (Object.keys(result.ogTags).length === 0) pageWarnings.push('Missing OG tags');

      if (!sitemapMatch) pageWarnings.push('Page not found in sitemap');
    }

    // Extract internal links (relative)
    const internalLinks = [];
    $('a[href]').each((_, el) => {
      const href = $(el).attr('href') || '';
      if (href.startsWith('/') || /^https?:\/\/(www\.)?optmhealthcare\.com\//i.test(href)) {
        internalLinks.push(href);
      }
    });
    result.internalLinks = internalLinks;

    if (pageIssues.length) errors.push({ file: result.relPath, issues: pageIssues, warnings: pageWarnings, result });
    else {
      ok.push(result);
      if (pageWarnings.length) warningsOnly.push({ file: result.relPath, warnings: pageWarnings });
    }

    auditResults.push(result);
  }

  // Dead / redirect-hop internal link detection.
  // Links are validated against: rendered canonicals, real files on disk in
  // dist/, and _redirects (a 301 source is not dead, but it IS a hop that
  // should be fixed at the source).
  // Store ORIGINAL redirect sources (not normalized) to avoid false positives
  // where a redirect source normalizes to the same path as its target.
  const redirectSources = new Set();
  for (const line of redirectsTxt.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const parts = t.split(/\s+/);
    if (parts.length >= 3 && (parts[2] === '301' || parts[2] === '301!')) {
      // Store the original source path (lowercased, no domain)
      const sourcePath = parts[0]
        .replace(/^https?:\/\/(www\.)?optmhealthcare\.com/i, '')
        .replace(/\/index\.html$/, '/')
        .replace(/\.html$/, '')
        .replace(/\/$/, '')
        .toLowerCase();
      redirectSources.add(sourcePath);
    }
  }

  let deadLinkCount = 0;
  let hopLinkCount = 0;
  const firstSeenDead = new Map();
  const inboundSources = new Map();

  for (const fileInfo of allHtmlFiles) {
    const html = readFile(fileInfo.path);
    if (!html) continue;
    const $ = cheerio.load(html);
    const relForUrl = fileInfo.relPath.startsWith('/') ? fileInfo.relPath : `/${fileInfo.relPath}`;
    const sourcePath = normalizeUrl(relForUrl) || '/';
    const internalLinks = $('a[href]')
      .map((_, el) => $(el).attr('href'))
      .get()
      .filter(href => href && (
        href.startsWith('/') ||
        /^https?:\/\/(www\.)?optmhealthcare\.com\//i.test(href)
      ));
    for (const link of internalLinks) {
      const clean = link
        .split(/[?#]/)[0]
        .replace(/^https?:\/\/(www\.)?optmhealthcare\.com/i, '');
      if (!clean || clean === '/') continue;
      const normalized = normalizeUrl(clean);
      if (normalized !== sourcePath) {
        if (!inboundSources.has(normalized)) inboundSources.set(normalized, new Set());
        inboundSources.get(normalized).add(sourcePath);
      }
      const hitCanonical =
        canonicalUrlMap.has(`https://optmhealthcare.com${normalized}`) ||
        canonicalUrlMap.has(`https://optmhealthcare.com${normalized}/`);
      if (hitCanonical) continue;
      const rel = normalized.replace(/^\//, '');
      const onDisk =
        fs.existsSync(path.join(DIST_DIR, rel)) ||
        fs.existsSync(path.join(DIST_DIR, `${rel}.html`)) ||
        fs.existsSync(path.join(DIST_DIR, rel, 'index.html'));
      if (onDisk) continue;

      const key = `${fileInfo.relPath} -> ${link}`;
      if (firstSeenDead.has(key)) continue;
      firstSeenDead.set(key, true);

      // Check redirect-hop using ORIGINAL source paths (not canonicalized)
      // This avoids false positives like /LlmsTxt -> /llms-txt where both
      // canonicalize to /llms-txt
      const originalClean = clean
        .replace(/\/index\.html$/, '/')
        .replace(/\.html$/, '')
        .replace(/\/$/, '')
        .toLowerCase();
      if (redirectSources.has(originalClean)) {
        hopLinkCount++;
        errors.push({ file: fileInfo.relPath, issues: [`Redirect-hop link: ${link}`], warnings: [], result: null, isLink: true });
      } else {
        deadLinkCount++;
        errors.push({ file: fileInfo.relPath, issues: [`Dead internal link: ${link}`], warnings: [], result: null, isLink: true });
      }
    }
  }

  const pageErrors = errors.filter(e => !e.isLink);
  const linkErrors = errors.filter(e => e.isLink);
  const totalPageIssues = pageErrors.reduce((n, e) => n + (e.issues ? e.issues.length : 0), 0);
  const totalPageWarnings = warningsOnly.reduce((n, w) => n + w.warnings.length, 0) +
    pageErrors.reduce((n, e) => n + (e.warnings ? e.warnings.length : 0), 0);

  console.log('\n=== Summary ===');
  console.log(`Total HTML files: ${allHtmlFiles.length}`);
  console.log(`Pages audited: ${auditResults.length}`);
  console.log(`Clean pages (no issues, no warnings): ${ok.length - warningsOnly.length}`);
  console.log(`Pages with warnings only: ${warningsOnly.length}`);
  console.log(`Pages with errors: ${pageErrors.length}`);
  console.log(`Total page issues: ${totalPageIssues}`);
  console.log(`Total page warnings: ${totalPageWarnings}`);
  console.log(`Dead internal links: ${deadLinkCount}`);
  console.log(`Redirect-hop links (should be rewritten at source): ${hopLinkCount}`);

  // Print errors and warnings
  if (pageErrors.length) {
    console.log('\n--- Page Errors / Issues ---');
    pageErrors.forEach(e => {
      const text = `${e.file}:\n  Issues: ${(e.issues || []).join(', ')}\n  Warnings: ${(e.warnings || []).join(', ')}`;
      console.log(text);
    });
  }
  if (warningsOnly.length) {
    console.log('\n--- Warnings Only ---');
    warningsOnly.forEach(w => console.log(`${w.file}:\n  ${w.warnings.join('\n  ')}`));
  }
  if (linkErrors.length) {
    console.log('\n--- Link Problems ---');
    const byLink = new Map();
    linkErrors.forEach(e => {
      const issue = e.issues[0];
      if (!byLink.has(issue)) byLink.set(issue, new Set());
      byLink.get(issue).add(e.file);
    });
    [...byLink.entries()].forEach(([issue, files]) => {
      const list = [...files];
      console.log(`${issue} — ${list.length} page(s): ${list.slice(0, 3).join(', ')}${list.length > 3 ? ', …' : ''}`);
    });
  }

  // Save JSON for further analysis
  fs.writeFileSync(path.join(path.resolve(__dirname, '..'), 'scripts', 'seo-audit-report.json'), JSON.stringify(auditResults, null, 2));
  console.log('\nReport saved to scripts/seo-audit-report.json');

  // Additional checks for technical SEO files
  console.log('\n=== Technical SEO Files Check ===');
  const techIssues = [];

  // sitemap.xml exists and non-empty
  if (fs.existsSync(SITEMAP_PATH)) {
    const size = fs.statSync(SITEMAP_PATH).size;
    console.log(`Sitemap.xml: exists, size ${size} bytes`);
    if (size < 1000) techIssues.push('sitemap.xml suspiciously small');
  } else {
    console.log('Sitemap.xml: MISSING');
    techIssues.push('sitemap.xml missing');
  }

  // robots.txt: declare sitemaps, block internal areas, permit AI crawlers
  if (fs.existsSync(PUBLIC_ROBOTS)) {
    const content = fs.readFileSync(PUBLIC_ROBOTS, 'utf8');
    const hasSitemap = /^Sitemap:\s+https:\/\/optmhealthcare\.com\/sitemap\.xml\s*$/m.test(content);
    const hasDisallow = /^Disallow: \/dashboard\s*$/m.test(content);
    const aiBots = ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'Applebot'];
    const missingBots = aiBots.filter(b => !content.includes(b));
    console.log(`robots.txt: Sitemap line ${hasSitemap ? 'OK' : 'MISSING'}, internal Disallow ${hasDisallow ? 'OK' : 'MISSING'}, AI crawler groups ${missingBots.length ? `MISSING ${missingBots.join(', ')}` : 'OK'}`);
    if (!hasSitemap) techIssues.push('robots.txt missing Sitemap line');
    if (!hasDisallow) techIssues.push('robots.txt missing Disallow: /dashboard');
    if (missingBots.length) techIssues.push(`robots.txt missing AI crawler groups: ${missingBots.join(', ')}`);
  } else {
    console.log('robots.txt: MISSING');
    techIssues.push('robots.txt missing');
  }

  // llms.txt: must be a real AI-readable document (title, sections, self-reference)
  if (fs.existsSync(PUBLIC_LLMS)) {
    const content = fs.readFileSync(PUBLIC_LLMS, 'utf8');
    const hasTitle = /^#\s+\S/m.test(content);
    const hasSections = /^##\s+\S/m.test(content);
    const hasDomain = content.includes('https://optmhealthcare.com');
    console.log(`llms.txt: size ${Buffer.byteLength(content)} bytes, H1 ${hasTitle ? 'OK' : 'MISSING'}, sections ${hasSections ? 'OK' : 'MISSING'}, self-reference ${hasDomain ? 'OK' : 'MISSING'}`);
    if (!hasTitle) techIssues.push('llms.txt missing H1 title');
    if (!hasSections) techIssues.push('llms.txt missing ## sections');
    if (!hasDomain) techIssues.push('llms.txt missing self-referencing URL');
  } else {
    console.log('llms.txt: MISSING');
    techIssues.push('llms.txt missing');
  }

  // _redirects exists (should be present in dist after build)
  if (fs.existsSync(PUBLIC_REDIRECTS)) {
    const content = fs.readFileSync(PUBLIC_REDIRECTS, 'utf8');
    const lineCount = content.split(/\r?\n/).length;
    const hasCatchAll = content.split(/\r?\n/).some(l => /^\/\*\s+\/404\.html\s+404/.test(l.trim()));
    console.log(`_redirects: exists, ${lineCount} lines, catch-all 404 ${hasCatchAll ? 'OK' : 'MISSING'}`);
    if (!hasCatchAll) techIssues.push('_redirects missing catch-all 404');

    // Netlify normalises a source pattern's trailing slash away before matching,
    // so "/foo/ -> /foo" also matches a request for "/foo" and redirects to
    // itself (infinite loop). Flag both exact and normalised self-redirects.
    const normalizeRedirectTarget = (value) => {
      let v = value.replace(/^https?:\/\/[^/]+/i, '').split('?')[0];
      if (v.length > 1) v = v.replace(/\/+$/, '');
      return v || '/';
    };
    const selfRedirects = [];
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const parts = trimmed.split(/\s+/);
      if (parts.length < 3 || !/^\d{3}!?$/.test(parts[2])) continue;
      if (normalizeRedirectTarget(parts[0]) === normalizeRedirectTarget(parts[1])) {
        selfRedirects.push(trimmed);
      }
    }
    if (selfRedirects.length) {
      console.log(`_redirects: ${selfRedirects.length} raw self-redirect rule(s): ${selfRedirects.join(' | ')}`);
    } else {
      console.log('_redirects: no self-redirect rules OK');
    }

    // Distinguish intentional trailing-slash canonicalization ("/foo/ -> /foo",
    // strip the slash) from true self-loops ("/foo -> /foo"). Only the latter
    // is a real problem; the former is standard SEO and is deliberately kept.
    const trueSelfRedirects = [];
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const parts = trimmed.split(/\s+/);
      if (parts.length < 3 || !/^\d{3}!?$/.test(parts[2])) continue;
      const src = parts[0].replace(/^https?:\/\/[^/]+/i, '').split('?')[0];
      const dst = parts[1].replace(/^https?:\/\/[^/]+/i, '').split('?')[0];
      const normSrc = src.length > 1 ? src.replace(/\/+$/, '') : src;
      const normDst = dst.length > 1 ? dst.replace(/\/+$/, '') : dst;
      if (normSrc === normDst) {
        // Pure trailing-slash stripping (source ends with /, target is source
        // minus the slash) is intentional canonicalization, not a loop.
        const isTrailingSlashCanonicalization = src.endsWith('/') && dst === src.replace(/\/+$/, '');
        if (!isTrailingSlashCanonicalization) {
          trueSelfRedirects.push(trimmed);
        }
      }
    }
    if (trueSelfRedirects.length) {
      console.log(`_redirects: ${trueSelfRedirects.length} TRUE self-redirect rule(s): ${trueSelfRedirects.join(' | ')}`);
      techIssues.push(`_redirects has ${trueSelfRedirects.length} true self-redirect rule(s)`);
    } else {
      console.log('_redirects: no true self-redirect rules OK');
    }
  } else {
    console.log('_redirects: MISSING');
    techIssues.push('_redirects missing');
  }

  // Every sitemap URL must resolve to a real file in dist/ (else it 404s live)
  if (sitemapUrls.length) {
    const missingSitemapFiles = [];
    for (const su of sitemapUrls) {
      const p = su.replace(/^https?:\/\/(www\.)?optmhealthcare\.com/, '').replace(/^\//, '');
      if (!p) continue; // homepage -> dist/index.html
      const okFile = /\.(txt|xml|json)$/.test(p)
        ? fs.existsSync(path.join(DIST_DIR, p))
        : fs.existsSync(path.join(DIST_DIR, `${p}.html`)) || fs.existsSync(path.join(DIST_DIR, p, 'index.html'));
      if (!okFile) missingSitemapFiles.push(su);
    }
    console.log(`Sitemap URLs without a file in dist/: ${missingSitemapFiles.length}`);
    missingSitemapFiles.forEach(u => console.log(`  - ${u}`));
    if (missingSitemapFiles.length) techIssues.push(`${missingSitemapFiles.length} sitemap URL(s) have no file in dist/`);
  }

  // --- Advisory checks (reported, do not fail the gate) -------------------
  console.log('\n=== Advisory Checks ===');

  // 1. FAQPage schema questions that are not visible on the page.
  let faqTotal = 0;
  let faqInvisible = 0;
  const faqOffenders = [];
  for (const fileInfo of allHtmlFiles) {
    const html = readFile(fileInfo.path);
    if (!html) continue;
    const questions = faqQuestionsFromJsonLd(extractJsonLd(html));
    if (!questions.length) continue;
    const text = pageVisibleText(html);
    const missing = questions.filter(q => !text.includes(normalizeQuestionText(q)));
    faqTotal += questions.length;
    faqInvisible += missing.length;
    if (missing.length) faqOffenders.push({ file: fileInfo.relPath, total: questions.length, missing });
  }
  console.log(`FAQPage questions: ${faqTotal} · not visible on their page: ${faqInvisible} · routes affected: ${faqOffenders.length}`);
  faqOffenders
    .sort((a, b) => b.missing.length - a.missing.length)
    .slice(0, 12)
    .forEach(o => console.log(`  - ${o.file}: ${o.missing.length}/${o.total} not visible (e.g. "${o.missing[0].slice(0, 70)}")`));
  if (faqOffenders.length > 12) console.log(`  … and ${faqOffenders.length - 12} more route(s)`);

  // 2. Orphan pages: no inbound internal link from any other page.
  const orphans = auditResults
    .map(r => ({ route: normalizeUrl(r.url) || '/', noindex: r.noindex }))
    .filter(r => r.route !== '/' && r.route !== '/404' && !r.noindex)
    .filter(r => !inboundSources.has(r.route) || inboundSources.get(r.route).size === 0)
    .map(r => r.route)
    .sort();
  console.log(`Orphan pages (0 inbound internal links): ${orphans.length}`);
  orphans.forEach(r => console.log(`  - ${r}`));

  // 3. Thin inbound linking (1-2 distinct source pages) on non-blog routes.
  const thinInbound = auditResults
    .map(r => ({ route: normalizeUrl(r.url) || '/', noindex: r.noindex }))
    .filter(r => r.route !== '/' && !r.noindex && !r.route.startsWith('/blog/'))
    .map(r => ({ route: r.route, sources: inboundSources.has(r.route) ? inboundSources.get(r.route).size : 0 }))
    .filter(r => r.sources > 0 && r.sources <= 2)
    .sort((a, b) => a.sources - b.sources);
  console.log(`Thinly linked non-blog pages (1-2 inbound sources): ${thinInbound.length}`);
  thinInbound.forEach(r => console.log(`  - ${r.route} (${r.sources})`));

  const passed = pageErrors.length === 0 && deadLinkCount === 0 && hopLinkCount === 0 && techIssues.length === 0;
  console.log(`Technical issues: ${techIssues.length}`);
  techIssues.forEach(t => console.log(`  - ${t}`));
  console.log(`\nRESULT: ${passed ? 'PASS' : 'FAIL'}`);
  if (!passed) process.exitCode = 1;
}

main().catch(err => {
  console.error('Audit failed:', err);
  process.exit(1);
});
