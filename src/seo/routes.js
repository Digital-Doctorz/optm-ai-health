/**
 * Route registry — derives the canonical list of indexable routes for
 * pre-rendering, sitemap generation, and link-graph construction.
 *
 * The master list comes from src/pages.config.js (auto-generated from
 * src/pages/) PLUS dynamic /blog/<slug> entries from src/data/blog-posts.json.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { shouldIndexPage, normalizePath, toCanonicalPath } from './constants.js';
import { getFaqsForPath } from './faq-data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Walk up to the project root (src/seo/ -> src/ -> root)
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');

/**
 * Parse pages.config.js to extract route keys. Avoids importing the file
 * (which depends on React components and would break in pure Node).
 */
function extractRoutesFromPagesConfig() {
  const configPath = path.resolve(PROJECT_ROOT, 'src', 'pages.config.js');
  const content = fs.readFileSync(configPath, 'utf8');
  // Find the PAGES object: "Key": ComponentRef
  const match = content.match(/export\s+const\s+PAGES\s*=\s*\{([\s\S]*?)\n\}/);
  if (!match) return [];
  const body = match[1];
  const routes = [];
  const lines = body.split('\n');
  for (const line of lines) {
    const m = line.match(/^\s*"([^"]+)"\s*:/);
    if (m && m[1]) {
      routes.push(m[1]);
    }
  }
  return routes;
}

/**
 * Read blog-posts.json and return an array of {id, slug} objects.
 */
function extractBlogPosts() {
  const blogPath = path.resolve(PROJECT_ROOT, 'src', 'data', 'blog-posts.json');
  if (!fs.existsSync(blogPath)) return [];
  try {
    const posts = JSON.parse(fs.readFileSync(blogPath, 'utf8'));
    return posts
      .map((p) => ({ id: p.id || p.slug, slug: p.slug || p.id, ...p }))
      .filter((p) => p.id);
  } catch (e) {
    console.warn('[seo/routes] Failed to read blog-posts.json:', e.message);
    return [];
  }
}

/**
 * Convert a PAGES key to a URL pathname.
 * Lowercase kebab keys pass through unchanged; PascalCase keys (which only
 * survive as legacy components) are converted to kebab-case so they resolve
 * through the same canonical URLs as the current keys.
 */
function keyToPath(key) {
  if (key === 'Home') return '/';
  const kebab = `/${key.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^[-]/, '')}`;
  // PascalCase conversion is naive (AIPoweredDiagnosis -> /a-i-powered-diagnosis).
  // Resolve through CANONICAL_PATHS so the prerender path always matches a
  // route that React Router actually serves (otherwise the prerendered file
  // would contain the 404 page).
  return toCanonicalPath(kebab);
}

/**
 * Return all routes defined in pages.config.js.
 * PascalCase keys preserved so React Router matches the route.
 */
/** Per-route custom pageData overrides (video, service, condition, etc.) */
const PER_ROUTE_PAGE_DATA = {
  '/': {
    video: {
      name: 'OPTM Healthcare — Non-Surgical Pain Management',
      description: 'Learn about OPTM Healthcare\'s AI-powered non-surgical pain management approach. 100,000+ patients treated.',
      contentUrl: 'https://www.youtube.com/watch?v=ppkCZRvpgvI',
      embedUrl: 'https://www.youtube.com/embed/ppkCZRvpgvI',
      uploadDate: '2020-01-01T00:00:00Z',
      duration: 'PT5M',
      thumbnailUrl: 'https://optmhealthcare.com/images/brand/386566375_image.png',
    },
  },
  '/patient-stories': {
    video: {
      name: 'OPTM Patient Success Stories — Real Results',
      description: 'Watch real patient video testimonials from OPTM Healthcare. Patients who avoided surgery and found lasting pain relief.',
      contentUrl: 'https://www.youtube.com/playlist?list=PL6eN-OPTM',
      embedUrl: 'https://www.youtube.com/embed/ppkCZRvpgvI',
      uploadDate: '2024-01-01T00:00:00Z',
      duration: 'PT3M',
      thumbnailUrl: 'https://optmhealthcare.com/images/brand/386566375_image.png',
    },
  },
  '/patientstories': {
    video: {
      name: 'OPTM Patient Success Stories — Real Results',
      description: 'Watch real patient video testimonials from OPTM Healthcare. Patients who avoided surgery and found lasting pain relief.',
      contentUrl: 'https://www.youtube.com/playlist?list=PL6eN-OPTM',
      embedUrl: 'https://www.youtube.com/embed/ppkCZRvpgvI',
      uploadDate: '2024-01-01T00:00:00Z',
      duration: 'PT3M',
      thumbnailUrl: 'https://optmhealthcare.com/images/brand/386566375_image.png',
    },
  },
  '/our-process': {
    },
  '/ourprocess': {
    },
  '/about-us': {
    },
  '/aboutus': {
    },
  '/services': {
    },
  '/contact-us': {
    },
  '/contactus': {
    },
  '/knee-osteoarthritis': {
    },
  '/kneeosteoarthritis': {
    },
  '/sciatica': {
    },
  '/cervical-spondylosis': {
    },
  '/cervicalspondylosis': {
    },
  '/degenerative-disc-disease': {
    },
  '/degenerativediscdisease': {
    },
  '/frozen-shoulder-therapy': {
    },
  '/chronic-back-pain-treatment': {
    },
  '/knee-pain': {
    },
  '/avoid-knee-replacement': {
    },
  '/cartilage-regeneration-knee': {
    },
  '/knee-oa-natural-treatment': {
    },
  '/knee-pain-treatment': {
    },
  '/best-slipped-disc-treatment': {
    },
  '/delhi': {
    },
  '/kolkata': {
    },
  '/panchkula': {
    },
  '/pain-management': {
    },
  '/non-surgical-pain-management': {
    },
  '/natural-pain-relief': {
    },
  '/chronic-pain-treatment': {
    },
  '/ai-powered-diagnosis': {
    },
  '/biomarker-diagnostics': {
    },
  '/advanced-phytotherapy': {
    },
  '/spine-pain-treatment': {
    },
  '/fibrosis-therapy': {
    },
  '/treatments': {
    },
  '/research': {
    },
  '/sitemap': {
    },
  '/expertise': {
    },
  '/regenerative-medicine': {
    },
  '/non-surgical-treatments': {
    },
  '/non-surgical-knee-guide': {
    },
  '/knee-bursitis': {
    },
  '/knee-tendonitis': {
    },
  '/knee-cartilage-damage': {
    },
  '/knee-cartilage-repair': {
    },
  '/knee-oa-reversal': {
    },
  '/phytotherapy-knee-pain': {
    },
  '/avoid-knee-surgery-protocol': {
    },
  '/fibrosis-massage': {
    },
  '/fibrosis-massage-safety': {
    },
  '/varicose-vein-relief': {
    },
  '/pcos-natural-treatment': {
    },
  '/urinary-incontinence-clinic': {
    },
  '/clinic-for-ankle-heel-spur': {
    },
  '/kolkata-osteoarthritis-clinic': {
    },
  '/ai-powered-pain-management': {
    },
  '/ai-pain-diagnosis-test': {
    },
  '/bio-musculo-index': {
    },
  '/biomusculoindex': {
    },
  '/plant-based-muscle-healing-study': {
    },
  '/qi-spine-vs-optm': {
    },
  '/dpmc-vs-optm': {
    },
  '/jiva-ayurveda-vs-optm': {
    },
  '/muscle-joint-connection-osteoarthritis': {
    },
};

export function getAllStaticRoutes() {
  const keys = extractRoutesFromPagesConfig();
  // Deduplicate by canonical path: several PAGES keys historically mapped to
  // the same URL (PascalCase + kebab duplicates, city suffixes), which produced
  // redundant pre-renders of the same file.
  const seen = new Set();
  const routes = [];
  for (const key of keys) {
    const path = keyToPath(key);
    const canon = toCanonicalPath(path);
    if (seen.has(canon)) continue;
    seen.add(canon);

    const faqs = getFaqsForPath(canon);
    const perRoute = PER_ROUTE_PAGE_DATA[path] || PER_ROUTE_PAGE_DATA[canon] || {};
    const pageData = { ...perRoute };
    if (faqs.length) {
      pageData.faqs = faqs;
    }
    routes.push({
      key,
      path: canon,
      source: 'pages',
      pageData,
    });
  }
  return routes;
}

/**
 * Robust date parser — handles ISO (YYYY-MM-DD), RFC2822, and
 * "Month DD, YYYY" formats reliably in Node.js without timezone shifts.
 */
function parseToISO(dateStr) {
  if (!dateStr) return null;
  const s = String(dateStr).trim();
  // Already ISO (YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss)
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.split('T')[0];
  // "Month DD, YYYY" or "Month DD YYYY"
  const m = s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (m) {
    const monthNames = ['january','february','march','april','may','june','july','august','september','october','november','december'];
    const monthIdx = monthNames.findIndex(x => x.startsWith(m[1].toLowerCase()));
    if (monthIdx >= 0) {
      const day = String(m[2]).padStart(2, '0');
      return `${m[3]}-${String(monthIdx + 1).padStart(2, '0')}-${day}`;
    }
  }
  // Fallback: try native Date (may have timezone issues but better than nothing)
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d.toISOString().split('T')[0];
}

/**
 * Return blog post routes.
 */
export function getBlogRoutes() {
  return extractBlogPosts().map((p) => {
    const pageData = {
      title: p.metaTitle || p.title,
      description: p.metaDescription || p.description || p.excerpt,
      author: p.authorName || p.author || 'OPTM Healthcare Editorial Team',
      authorBio: p.authorBio || '',
      authorTitle: p.authorTitle || '',
      authorImage: p.authorImage || '',
      ...(p.publicationDate || p.date
        ? { datePublished: parseToISO(p.publicationDate || p.date) }
        : {}),
      ...(p.dateModified ? { dateModified: parseToISO(p.dateModified) } : {}),
      image: p.image || p.featuredImage,
      slug: p.id,
    };
    if (Array.isArray(p.faqs) && p.faqs.length) {
      pageData.faqs = p.faqs.map((f) => ({
        question: f.question,
        answer: f.answer,
      }));
    }
    return {
      key: p.id,
      path: `/blog/${p.id}`,
      source: 'blog',
      pageData,
    };
  });
}

/**
 * Return all indexable routes (static + blog) for pre-rendering.
 * Excludes /dashboard, /settings, etc. (INTERNAL_PATHS).
 */
export function getAllIndexableRoutes() {
  const all = [...getAllStaticRoutes(), ...getBlogRoutes()];
  return all.filter((r) => shouldIndexPage(r.path));
}

/**
 * noindex (INTERNAL_PATHS) routes that are still linked from the UI and
 * therefore must exist as real static files — otherwise Netlify's catch-all
 * 404 rule turns them into hard 404s. They keep their `noindex` robots meta;
 * they are intentionally NOT added to sitemap.xml.
 */
const PRERENDER_ONLY_PATHS = ['/llms-txt'];

/**
 * Full pre-render target list: every indexable route plus the noindex routes
 * that need a physical file (see PRERENDER_ONLY_PATHS).
 */
export function getAllPrerenderRoutes() {
  const indexable = getAllIndexableRoutes();
  const have = new Set(indexable.map((r) => toCanonicalPath(r.path)));
  const extra = PRERENDER_ONLY_PATHS.filter((p) => !have.has(toCanonicalPath(p))).map((p) => ({
    key: p.replace(/^\//, ''),
    path: p,
    source: 'pages',
    pageData: {},
  }));
  return [...indexable, ...extra];
}

/**
 * Return routes to include in sitemap.xml.
 * Same as indexable but with priority/changefreq hints.
 */
export function getSitemapRoutes() {
  const routes = getAllIndexableRoutes();
  // Deduplicate by canonical URL — routes like /AboutUs and /about-us both
  // canonicalize to /about-us, so only keep the first occurrence.
  const seen = new Set();
  const unique = routes.filter((r) => {
    const canon = toCanonicalPath(r.path);
    if (seen.has(canon)) return false;
    seen.add(canon);
    return true;
  });
  return unique.map((r) => {
    let priority = 0.7;
    let changefreq = 'monthly';
    if (r.path === '/') {
      priority = 1.0;
      changefreq = 'weekly';
    } else if (/^\/pain-management$/.test(r.path) || /^\/(delhi|kolkata|panchkula)$/.test(r.path)) {
      priority = 0.9;
      changefreq = 'weekly';
    } else if (r.path.startsWith('/blog/')) {
      priority = 0.6;
      changefreq = 'monthly';
    } else if (/knee|sciatica|slipped|disc|osteoarthritis|frozen-shoulder/.test(r.path)) {
      priority = 0.8;
      changefreq = 'monthly';
    }
    return { ...r, priority, changefreq };
  });
}

/**
 * Get total count of routes — for build logging.
 */
export function summarize() {
  const staticRoutes = getAllStaticRoutes();
  const blogRoutes = getBlogRoutes();
  const indexable = getAllIndexableRoutes();
  const nonIndexable = staticRoutes.filter((r) => !shouldIndexPage(r.path)).length;
  return {
    static: staticRoutes.length,
    blog: blogRoutes.length,
    indexable: indexable.length,
    nonIndexable,
  };
}
