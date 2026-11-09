/**
 * Query + competitor definitions for the Apify SEO audit.
 *
 * Queries are grouped by intent so the report can show where OPTM is invisible
 * per cluster rather than as one flat list. Every query traces back to a real
 * target in src/seo/keywords.js or a live page on the site — nothing invented.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SHORT_TAIL_KEYWORDS, LONG_TAIL_KEYWORDS } from '../../src/seo/keywords.js';
import { keyToPath } from '../../src/seo/constants.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');

/**
 * Canonical paths that actually exist as routes, derived from pages.config.js.
 * Used to verify that a query's target page is real before the report calls a
 * missing ranking a "content gap".
 */
export const SITE_ROUTES = (() => {
  try {
    const src = fs.readFileSync(path.join(ROOT, 'src', 'pages.config.js'), 'utf8');
    const keys = [...src.matchAll(/^\s*"([A-Za-z0-9-]+)":/gm)].map((m) => m[1]);
    return new Set(keys.map((k) => keyToPath(k)));
  } catch {
    return new Set();
  }
})();

export const OUR_DOMAIN = 'optmhealthcare.com';
export const SITE_URL = 'https://optmhealthcare.com';

/** Grouped commercial + informational queries. Keep this list tight — SERP runs cost money. */
export const SERP_QUERY_GROUPS = [
  {
    id: 'core-commercial',
    label: 'Core commercial (national)',
    queries: [
      'non surgical knee osteoarthritis treatment india',
      'knee pain treatment without surgery',
      'sciatica treatment without surgery india',
      'slipped disc treatment without surgery',
      'frozen shoulder treatment without surgery',
      'chronic back pain treatment india',
      'cervical spondylosis treatment without surgery',
      'pain management clinic india',
    ],
  },
  {
    id: 'ai-differentiator',
    label: 'AI / biomarker differentiator (zero competitor coverage per COMPETITOR-ANALYSIS.md)',
    queries: [
      'ai pain diagnosis india',
      'biomarker test for chronic pain',
      'bio-musculo index',
      'ai blood test for pain root cause',
    ],
  },
  {
    id: 'city-kolkata',
    label: 'Kolkata (Gariahat head-to-head with Samobathi)',
    queries: [
      'pain clinic kolkata',
      'knee pain specialist kolkata',
      'back pain treatment kolkata',
      'slipped disc treatment kolkata',
      'neck pain doctor kolkata',
    ],
  },
  {
    id: 'city-delhi-panchkula',
    label: 'Delhi NCR + Panchkula/Chandigarh (local win targets)',
    queries: [
      'pain clinic delhi',
      'pain management panchkula',
      'knee pain specialist chandigarh',
      'slipped disc treatment panchkula',
    ],
  },
  {
    id: 'long-tail-aeo',
    label: 'Long-tail / answer-engine queries (AEO surface)',
    queries: [
      'can knee osteoarthritis be reversed without surgery',
      'how to avoid knee replacement naturally',
      'is phytotherapy effective for arthritis',
      'best non surgical pain treatment in india',
    ],
  },
];

/** Flattened, de-duplicated query list. */
export const ALL_QUERIES = [
  ...new Set(SERP_QUERY_GROUPS.flatMap((g) => g.queries)),
];

/**
 * Which OPTM page is supposed to win each query. `null` means we have no page
 * for that intent yet — the report labels those differently from "page exists
 * but does not rank".
 */
export const QUERY_TARGETS = {
  'non surgical knee osteoarthritis treatment india': '/knee-osteoarthritis',
  'knee pain treatment without surgery': '/knee-pain',
  'sciatica treatment without surgery india': '/sciatica',
  'slipped disc treatment without surgery': '/best-slipped-disc-treatment',
  'frozen shoulder treatment without surgery': '/frozen-shoulder-therapy',
  'chronic back pain treatment india': '/chronic-back-pain-treatment',
  'cervical spondylosis treatment without surgery': '/cervical-spondylosis',
  'pain management clinic india': '/pain-management',
  'ai pain diagnosis india': '/ai-powered-diagnosis',
  'biomarker test for chronic pain': '/biomarker-diagnostics',
  'bio-musculo index': '/bio-musculo-index',
  'ai blood test for pain root cause': '/ai-pain-diagnosis-test',
  'pain clinic kolkata': '/kolkata',
  'knee pain specialist kolkata': '/kolkata-osteoarthritis-clinic',
  'back pain treatment kolkata': '/kolkata',
  'slipped disc treatment kolkata': '/kolkata',
  'neck pain doctor kolkata': '/kolkata',
  'pain clinic delhi': '/delhi',
  'pain management panchkula': '/panchkula',
  'knee pain specialist chandigarh': '/panchkula',
  'slipped disc treatment panchkula': '/panchkula',
  'can knee osteoarthritis be reversed without surgery': '/knee-oa-reversal',
  'how to avoid knee replacement naturally': '/avoid-knee-replacement',
  'is phytotherapy effective for arthritis': '/advanced-phytotherapy',
  'best non surgical pain treatment in india': '/non-surgical-pain-management',
};

/**
 * Competitors named in docs/seo/COMPETITOR-ANALYSIS.md.
 * `crawl: true` means the content crawler will run against `seedUrls`.
 */
export const COMPETITORS = [
  {
    name: 'Eshna Pain and Palliative Centre',
    domain: 'eshnapaincare.com',
    market: 'Delhi NCR',
    crawl: true,
    seedUrls: ['https://www.eshnapaincare.com/'],
    maxPages: 25,
  },
  {
    name: 'Dr. Amod Manocha (International Pain Centre)',
    domain: 'removemypain.com',
    market: 'Delhi & Gurgaon',
    crawl: true,
    seedUrls: ['https://removemypain.com/'],
    maxPages: 25,
  },
  {
    name: 'Samobathi Pain Clinic',
    domain: 'samobathipain.com',
    market: 'Kolkata',
    crawl: true,
    seedUrls: ['https://samobathipain.com/'],
    maxPages: 25,
  },
  {
    name: 'Pain Medics Clinic',
    domain: 'painmedicsclinic.com',
    market: 'Chandigarh / Panchkula',
    crawl: true,
    seedUrls: ['https://painmedicsclinic.com/'],
    maxPages: 20,
  },
];

/** Keyword inventory straight from the single source of truth. */
export const KEYWORD_INVENTORY = {
  shortTail: SHORT_TAIL_KEYWORDS.length,
  longTail: LONG_TAIL_KEYWORDS.length,
  shortTailSamples: SHORT_TAIL_KEYWORDS.slice(0, 5).map((k) => k.keyword),
};

export const ACTORS = {
  serp: 'apify/google-search-scraper',
  crawl: 'apify/website-content-crawler',
};
