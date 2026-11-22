/**
 * Schema.org JSON-LD generators for OPTM Healthcare.
 * Pure data — no React, no DOM. Output strings are pre-serialized.
 *
 * Used by:
 *   - prerender.js: injects the right schema into each pre-rendered HTML
 *   - React components (StaticGEOSchema, MedicalBusinessSchema, SEOOptimizer):
 *     use the same generators to keep runtime + pre-render output identical
 */

import {
  SITE_BASE_URL,
  SITE_NAME,
  LOGO_URL,
  CLINICS,
  PHYSICIAN,
  SITE_PHONE,
  SITE_EMAIL,
} from './constants.js';
import { canonicalUrl, normalizePath, toCanonicalPath, STATIC_TITLES, STATIC_DESCRIPTIONS } from './constants.js';

/* --------------------------- Area-served helpers ------------------------ */

// Neighbourhoods, municipal wards and metros must not be typed as
// schema.org/City. Real cities stay `City`; Kolkata's borough-level zones use
// `AdministrativeArea`; every other locality is a `Place`.
const CITY_AREAS = new Set([
  'Kolkata', 'Howrah', 'New Delhi', 'Delhi', 'Panchkula', 'Chandigarh',
  'Bidhannagar', 'New Town', 'Rajarhat', 'Dum Dum', 'Barasat', 'Barrackpore',
  'Sonarpur', 'Gurgaon', 'Gurugram', 'Noida', 'Faridabad', 'Zirakpur', 'Ambala',
]);

const ADMINISTRATIVE_AREAS = new Set([
  'South Kolkata', 'North Kolkata', 'Central Kolkata', 'East Kolkata', 'West Kolkata',
]);

function areaServedEntity(name) {
  const type = CITY_AREAS.has(name)
    ? 'City'
    : ADMINISTRATIVE_AREAS.has(name)
      ? 'AdministrativeArea'
      : 'Place';
  return { '@type': type, name };
}

export function toAreaServed(values = []) {
  return values.map(areaServedEntity);
}

// Core pain conditions treated by OPTM across its clinic locations.
// These entities drive the page-level `about` graph so AI answer engines
// and Google understand the scope of clinical treatment.
const COMMON_PAIN_CONDITIONS = [
  { '@type': 'MedicalCondition', name: 'Knee Pain', alternateName: 'Gonarthralgia' },
  { '@type': 'MedicalCondition', name: 'Back Pain', alternateName: 'Dorsalgia' },
  { '@type': 'MedicalCondition', name: 'Joint Pain', alternateName: 'Arthralgia' },
  { '@type': 'MedicalCondition', name: 'Knee Osteoarthritis', alternateName: 'Degenerative Knee Joint Disease' },
  { '@type': 'MedicalCondition', name: 'Chronic Lower Back Pain' },
  { '@type': 'MedicalCondition', name: 'Sciatica', alternateName: 'Lumbar Radiculopathy' },
  { '@type': 'MedicalCondition', name: 'Slipped Disc', alternateName: 'Herniated Disc' },
  { '@type': 'MedicalCondition', name: 'Cervical Spondylosis' },
  { '@type': 'MedicalCondition', name: 'Frozen Shoulder', alternateName: 'Adhesive Capsulitis' },
];
const KOLKATA_PAIN_CONDITIONS = COMMON_PAIN_CONDITIONS;

/* ----------------------------- Organization ----------------------------- */

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalOrganization', 'Organization'],
    name: SITE_NAME,
    alternateName: 'OPTM AI Health Care',
    url: SITE_BASE_URL,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 600,
      height: 60,
    },
    description:
      "India's leading non-surgical pain management clinic using AI diagnostics and advanced phytotherapy.",
    foundingDate: '1999',
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    sameAs: [
      'https://www.facebook.com/OPTMHealthCare/',
      'https://www.linkedin.com/company/optm-health-care/',
      'https://www.instagram.com/optmhealthcare/',
      'https://www.youtube.com/@OPTMHealthcare',
      'https://www.crunchbase.com/organization/optm-health-care',
    ],
    knowsAbout: [
      'Non-surgical pain management',
      'AI biomarker diagnostics',
      'Phyto-molecular therapy',
      'Knee osteoarthritis treatment',
      'Avoid knee replacement surgery',
      'Knee cartilage regeneration',
      'Sciatica nerve pain relief',
      'Frozen shoulder therapy',
      'Chronic back pain treatment',
      'Slipped disc natural healing',
      'Cervical spondylosis treatment',
      'Degenerative disc disease care',
      'Musculoskeletal medicine',
      'BioMusculo Index muscle health assessment',
      'Pain clinic Kolkata',
      'Back pain treatment Kolkata',
      'Knee pain specialist Kolkata',
      'Neck pain doctor Kolkata',
      'Slipped disc treatment Kolkata',
      'Pain clinic Delhi',
      'Pain clinic Panchkula',
      'Chronic pain management',
      'Anti-inflammatory phytotherapy',
      'Regenerative therapy',
      'Knee bursitis relief',
      'Knee tendonitis treatment',
    ],
    areaServed: [
      { '@type': 'City', name: 'Kolkata' },
      { '@type': 'City', name: 'Delhi' },
      { '@type': 'City', name: 'Panchkula' },
      { '@type': 'City', name: 'Howrah' },
      { '@type': 'City', name: 'Ballygunge' },
      { '@type': 'City', name: 'Dhakuria' },
      { '@type': 'City', name: 'Tollygunge' },
    ],
    founder: {
      '@type': 'Physician',
      name: PHYSICIAN.name,
      jobTitle: PHYSICIAN.jobTitle,
      hasCredential: PHYSICIAN.hasCredential,
      url: PHYSICIAN.url,
      sameAs: PHYSICIAN.sameAs,
      award: PHYSICIAN.award,
    },
  };
}

/* ------------------------------ WebSite ------------------------------- */

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: SITE_BASE_URL,
    name: SITE_NAME,
    description:
      "India's leading non-surgical pain management clinic using AI diagnostics and advanced phytotherapy.",
    publisher: { '@type': 'Organization', name: SITE_NAME },
    inLanguage: 'en-IN',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_BASE_URL}/sitemap?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/* ----------------------------- WebPage -------------------------------- */

export function getWebPageSchema(path, pageData = {}) {
  const p = normalizePath(path);
  const canonicalKey = toCanonicalPath(p);
  const url = canonicalUrl(p);
  const title = pageData.title || STATIC_TITLES[canonicalKey] || STATIC_TITLES[p] || (p === '/' ? `${SITE_NAME} — Non-Surgical Pain Management India` : p);
  const description =
    pageData.description || STATIC_DESCRIPTIONS[canonicalKey] || STATIC_DESCRIPTIONS[p] ||
    "India's leading non-surgical pain management clinic. AI diagnostics + phytotherapy.";
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': ['MedicalWebPage', 'WebPage'],
    url,
    name: title,
    headline: pageData.headline || title,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@type': 'WebSite' },
    about: { '@type': 'Organization' },
    specialty: ['Pain Management', 'Orthopedics', 'Rheumatology'],
    ...(pageData.datePublished ? { datePublished: pageData.datePublished } : {}),
    ...(pageData.dateModified ? { dateModified: pageData.dateModified } : {}),
    mainContentOfPage: { '@type': 'WebPageElement', cssSelector: 'main' },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '.speakable', '.voice-answer', '.voice-snippet'],
    },
  };

  if (p === '/') {
    pageSchema.mainEntity = { '@type': 'Dataset' };
  }

  // City hubs: primary entity speaks to the entire metro/region,
  // connecting patients to the respective clinic entity.
  if (p === '/kolkata') {
    const kolkata = CLINICS.kolkata;
    pageSchema.about = COMMON_PAIN_CONDITIONS;
    pageSchema.audience = {
      '@type': 'Patient',
      audienceType: 'Adults across Kolkata living with knee pain, back pain or joint pain',
      geographicArea: { '@type': 'City', name: 'Kolkata' },
    };
    pageSchema.areaServed = toAreaServed(kolkata.areaServed);
    pageSchema.provider = { '@id': `${SITE_BASE_URL}/${kolkata.pageSlug}#clinic` };
    pageSchema.mainEntity = { '@id': `${SITE_BASE_URL}/${kolkata.pageSlug}#clinic` };
  }

  if (p === '/delhi') {
    const delhi = CLINICS.delhi;
    pageSchema.about = COMMON_PAIN_CONDITIONS;
    pageSchema.audience = {
      '@type': 'Patient',
      audienceType: 'Adults across Delhi NCR living with knee pain, back pain or joint pain',
      geographicArea: { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
    };
    pageSchema.areaServed = toAreaServed(delhi.areaServed);
    pageSchema.provider = { '@id': `${SITE_BASE_URL}/${delhi.pageSlug}#clinic` };
    pageSchema.mainEntity = { '@id': `${SITE_BASE_URL}/${delhi.pageSlug}#clinic` };
  }

  if (p === '/panchkula') {
    const panchkula = CLINICS.panchkula;
    pageSchema.about = COMMON_PAIN_CONDITIONS;
    pageSchema.audience = {
      '@type': 'Patient',
      audienceType: 'Adults across Chandigarh Tricity living with knee pain, back pain or joint pain',
      geographicArea: { '@type': 'AdministrativeArea', name: 'Chandigarh Tricity' },
    };
    pageSchema.areaServed = toAreaServed(panchkula.areaServed);
    pageSchema.provider = { '@id': `${SITE_BASE_URL}/${panchkula.pageSlug}#clinic` };
    pageSchema.mainEntity = { '@id': `${SITE_BASE_URL}/${panchkula.pageSlug}#clinic` };
  }

  if (p === '/about-us') {
    pageSchema['@type'] = ['AboutPage', 'MedicalWebPage', 'WebPage'];
    pageSchema.about = {
      '@type': 'Physician',
      name: PHYSICIAN.name,
      jobTitle: PHYSICIAN.jobTitle,
      url: PHYSICIAN.url,
      sameAs: PHYSICIAN.sameAs,
    };
  }

  return pageSchema;
}

/* ----------------------------- Breadcrumb ----------------------------- */

export function getBreadcrumbSchema(items = []) {
  if (!items.length) {
    items = [{ name: 'Home', url: SITE_BASE_URL }];
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Build breadcrumb items from a path. Returns an array of
 * {name, url} suitable for getBreadcrumbSchema.
 */
export function buildBreadcrumbForPath(path, pageData = {}) {
  const p = normalizePath(path);
  const crumbs = [{ name: 'Home', url: SITE_BASE_URL }];
  if (p === '/') return crumbs;

  // Parse path segments
  const parts = p.split('/').filter(Boolean);

  // Add location crumbs for location-specific pages
  const locationMatch = p.match(/-(delhi|kolkata|panchkula)$/);
  if (locationMatch) {
    const city = locationMatch[1];
    const cityName = city.charAt(0).toUpperCase() + city.slice(1);
    crumbs.push({
      name: `Pain Management ${cityName}`,
      url: `${SITE_BASE_URL}/pain-management-${city}`,
    });
  }

  // Page-specific crumb
  const lastSegment = parts[parts.length - 1];
  const pageName = pageData.breadcrumbName ||
    lastSegment
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

  // Avoid duplicating the city as page name
  if (crumbs.length === 1) {
    crumbs.push({ name: pageName, url: canonicalUrl(p) });
  } else {
    crumbs.push({ name: pageName, url: canonicalUrl(p) });
  }

  return crumbs;
}

const COMMON_OFFER_CATALOG = {
  '@type': 'OfferCatalog',
  name: 'Non-Surgical Pain Care Services',
  itemListElement: [
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'MedicalProcedure',
        name: 'Comprehensive AI 60+ Biomarker Pain Assessment',
        description: 'AI evaluation of 60+ inflammatory, muscle enzyme and cartilage degradation biomarkers with expert consultation.',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'MedicalProcedure',
        name: 'Non-Surgical Knee Osteoarthritis Reversal',
        description: 'Phyto-molecular therapy and AI-guided cartilage regeneration protocol avoiding knee replacement.',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'MedicalProcedure',
        name: 'Sciatica & Slipped Disc Non-Surgical Care',
        description: 'Targeted nerve anti-inflammatory therapy and spinal mechanics rebalancing.',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'MedicalProcedure',
        name: 'Cervical Spondylosis & Neck Pain Treatment',
        description: 'Natural non-surgical protocol for cervical radiculopathy and neck stiffness.',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'MedicalProcedure',
        name: 'Frozen Shoulder Adhesive Capsulitis Protocol',
        description: 'Deep tissue mobilisation and phytotherapy to restore complete shoulder range of motion.',
      },
    },
  ],
};

/* ----------------------------- MedicalClinic per location ---------------- */

export function getClinicSchema(locationKey) {
  const c = CLINICS[locationKey];
  if (!c) return null;
  const keywordDescriptions = {
    kolkata:
      `${c.shortName} — Non-surgical knee pain, back pain and joint pain treatment for the whole of Kolkata. AI-powered 60+ biomarker diagnostics and evidence-based phyto-molecular therapy with an 89%+ surgery avoidance rate. Patients travel to the Gariahat clinic from North, South, Central, East and West Kolkata, Salt Lake, New Town, Howrah and across West Bengal.`,
    delhi:
      `${c.shortName} — Non-surgical knee pain, back pain and joint pain clinic in South Extension, New Delhi. AI-powered 60+ biomarker diagnostics and evidence-based phyto-molecular therapy with an 89%+ surgery avoidance rate. Serving patients across New Delhi, South Delhi, Gurgaon, Noida, Faridabad and Delhi NCR.`,
    panchkula:
      `${c.shortName} — Non-surgical pain management and joint regeneration clinic in Sector 11, Panchkula. AI-guided root-cause diagnostics and phyto-molecular therapy with an 89%+ surgery avoidance rate. Serving patients across Panchkula, Chandigarh, Mohali, Zirakpur and the Tricity region.`,
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': `${SITE_BASE_URL}/${c.pageSlug}#clinic`,
    name: c.name,
    description: keywordDescriptions[locationKey] || `${c.shortName} — AI-powered diagnostics and evidence-based non-surgical pain treatment. 89%+ surgery avoidance rate.`,
    url: `${SITE_BASE_URL}/${c.pageSlug}`,
    telephone: c.phone,
    contactPoint: c.altPhone ? [
      { "@type": "ContactPoint", telephone: c.phone, contactType: "customer service" },
      { "@type": "ContactPoint", telephone: c.altPhone, contactType: "customer service" }
    ] : [{ "@type": "ContactPoint", telephone: c.phone, contactType: "customer service" }],
    email: c.email,
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, UPI, Net Banking',
    isAcceptingNewPatients: true,
    medicalSpecialty: {
      '@type': 'MedicalSpecialty',
      name: 'Pain Management',
    },
    hasOfferCatalog: COMMON_OFFER_CATALOG,
    address: {
      '@type': 'PostalAddress',
      streetAddress: c.streetAddress,
      addressLocality: c.addressLocality,
      addressRegion: c.addressRegion,
      postalCode: c.postalCode,
      addressCountry: c.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: c.geo.latitude,
      longitude: c.geo.longitude,
    },
    hasMap: c.mapUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: c.hours.opens,
        closes: c.hours.closes,
      },
    ],
    areaServed: toAreaServed(c.areaServed),
    availableLanguage: c.languages,
    ...(c.rating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: c.rating.ratingValue,
            reviewCount: c.rating.reviewCount,
            bestRating: '5',
            worstRating: '1',
          },
        }
      : {}),
    ...(locationKey === 'kolkata'
      ? {
          image: `${SITE_BASE_URL}/images/clinics/kolkata-clinic-reception.jpg`,
          knowsAbout: [
            'Knee pain treatment Kolkata',
            'Back pain treatment Kolkata',
            'Joint pain treatment Kolkata',
            'Knee osteoarthritis treatment',
            'Sciatica treatment',
            'Slipped disc treatment',
            'Cervical spondylosis treatment',
            'Frozen shoulder therapy',
          ],
          audience: {
            '@type': 'Patient',
            audienceType: 'People across Kolkata living with knee, back or joint pain',
            geographicArea: { '@type': 'City', name: 'Kolkata' },
          },
        }
      : {}),

    parentOrganization: { '@type': 'Organization', name: SITE_NAME },
    image: LOGO_URL,
  };
}

export function getAllClinicSchemas() {
  return Object.keys(CLINICS).map(getClinicSchema).filter(Boolean);
}

/* ----------------------------- MedicalBusiness (single) ----------------- */

export function getMedicalBusinessSchema(locationKey = null) {
  if (locationKey && CLINICS[locationKey]) {
    return getClinicSchema(locationKey);
  }
  // Multi-location business with all addresses
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    name: SITE_NAME,
    alternateName: 'OPTM AI Health Care',
    description:
      "India's leading non-surgical pain management clinic using AI diagnostics and advanced phytotherapy. Clinics in Delhi, Kolkata & Panchkula.",
    url: SITE_BASE_URL,
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, UPI, Net Banking',
    isAcceptingNewPatients: true,
    medicalSpecialty: {
      '@type': 'MedicalSpecialty',
      name: 'Pain Management',
    },
    hasOfferCatalog: COMMON_OFFER_CATALOG,
    address: getAllClinicSchemas().map((c) => c.address),
    geo: getAllClinicSchemas().map((c) => c.geo),
    openingHoursSpecification: getAllClinicSchemas().flatMap((c) => c.openingHoursSpecification),
    hasMap: Object.values(CLINICS).map((c) => c.mapUrl),
    image: LOGO_URL,
    logo: { '@type': 'ImageObject', url: LOGO_URL, width: 200, height: 60 },
    founder: {
      '@type': 'Physician',
      name: PHYSICIAN.name,
      jobTitle: PHYSICIAN.jobTitle,
      hasCredential: PHYSICIAN.hasCredential,
      url: PHYSICIAN.url,
    },
    sameAs: [
      'https://www.facebook.com/OPTMHealthCare/',
      'https://www.linkedin.com/company/optm-health-care/',
      'https://www.instagram.com/optmhealthcare/',
      'https://www.youtube.com/@OPTMHealthcare',
      'https://www.crunchbase.com/organization/optm-health-care',
    ],

  };
}

/* ----------------------------- Physician -------------------------------- */

export function getPhysicianSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: PHYSICIAN.name,
    jobTitle: PHYSICIAN.jobTitle,
    hasCredential: PHYSICIAN.hasCredential,
    url: PHYSICIAN.url,
    sameAs: PHYSICIAN.sameAs,
    award: PHYSICIAN.award,
    knowsAbout: PHYSICIAN.knowsAbout,
    worksFor: { '@type': 'Organization', name: SITE_NAME },
    memberOf: {
      '@type': 'Organization',
      name: 'European Medical Association',
    },
  };
}

/* ----------------------------- FAQPage --------------------------------- */

export function getFAQSchema(faqs = []) {
  if (!faqs.length) return null;
  return {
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
  };
}

/* ----------------------------- Service --------------------------------- */

export function getServiceSchema({ name, description, url, areaServed = [], provider = 'OPTM Healthcare' }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name,
    description,
    url: url || canonicalUrl('/'),
    procedureType: 'NonSurgicalTherapy',
    howPerformed: 'Phytomolecular therapy + AI biomarker-guided monitoring',
    preparation: 'Biomarker assessment and AI diagnostic review',
    followup: 'Monitored recovery with periodic biomarker re-evaluation',
    status: 'Available',
    provider: {
      '@type': 'MedicalOrganization',
      name: provider,
    },
    areaServed: toAreaServed(areaServed),
  };
}

/* ----------------------------- Article (blog) -------------------------- */

// Resolve a named OPTM clinician to a linkable profile for E-E-A-T.
// Dr. Ganguly maps to his full Physician entity; other named OPTM authors
// (secondary clinicians) link to the /about-us team page rather than being
// orphaned inside article schema. Falls back to {} for the generic editorial
// team placeholder so no misleading url/sameAs is emitted.
const NAMED_CLINICIAN_RE = /(ganguly|ghosh|singh|verma|mukherjee)/i;

function getAuthorProfile(authorName) {
  if (!authorName || typeof authorName !== 'string') return {};
  if (/ganguly/i.test(authorName)) {
    return { url: PHYSICIAN.url, sameAs: PHYSICIAN.sameAs };
  }
  if (NAMED_CLINICIAN_RE.test(authorName)) {
    return { url: `${SITE_BASE_URL}/about-us` };
  }
  return {};
}

export function getArticleSchema({ title, description, image, datePublished, dateModified, author, authorImage, authorUrl, slug }) {
  const profile = authorUrl ? { url: authorUrl } : getAuthorProfile(author || '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${canonicalUrl(`/blog/${slug}`)}#article`,
    headline: title,
    description: description || '',
    image: typeof image === 'string' && /^https?:\/\//.test(image) ? image : image ? `${SITE_BASE_URL}${image.startsWith('/') ? '' : '/'}${image}` : LOGO_URL,
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    author: {
      '@type': 'Person',
      name: author || 'OPTM Healthcare Editorial Team',
      ...(authorImage ? { image: /^https?:\/\//.test(authorImage) ? authorImage : `${SITE_BASE_URL}${authorImage.startsWith('/') ? '' : '/'}${authorImage}` } : {}),
      ...(profile.url ? { url: profile.url } : {}),
      ...(profile.sameAs && profile.sameAs.length ? { sameAs: profile.sameAs } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: LOGO_URL },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      name: title,
    },
    // AI content transparency — Google's 2024 helpful-content / AI-content guidance
    // signals that the article editorially reviewed AI-assisted drafting.
    discussionUrl: `${canonicalUrl(`/blog/${slug}`)}?utm_source=article#ai-review`,
    citation: [
      {
        '@type': 'CreativeWork',
        name: 'OPTM Healthcare Clinical Research',
        url: `${SITE_BASE_URL}/about-us`,
      },
    ],
    // Schema.org/Google-mapped field for AI-generated content disclosure.
    isAccessibleForFree: true,
  };
}

/* ----------------------------- ContactPage ----------------------------- */

export function getContactPageSchema() {
  const url = canonicalUrl('/contact-us');
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': url,
    url,
    name: STATIC_TITLES['/contact-us'] || 'Contact OPTM | Delhi, Kolkata & Panchkula Clinics',
    description:
      STATIC_DESCRIPTIONS['/contact-us'] ||
      'Contact OPTM Healthcare for non-surgical pain management. Visit our clinics in Delhi, Kolkata & Panchkula for AI-guided biomarker diagnosis.',
    inLanguage: 'en-IN',
    isPartOf: { '@type': 'WebSite' },
    about: { '@type': 'Organization' },
    mainEntity: { '@type': 'MedicalBusiness' },
  };
}

/* ----------------------------- Dataset (Clinical Statistics) ------------ */

export function getDatasetSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    '@id': `${SITE_BASE_URL}/#statistics`,
    name: 'OPTM Healthcare Clinical Outcomes Dataset',
    description:
      'Verified clinical outcome statistics for OPTM Healthcare non-surgical musculoskeletal pain management protocols.',
    creator: { '@type': 'Organization', name: SITE_NAME },
    variableMeasured: [
      {
        '@type': 'PropertyValue',
        name: 'Patients treated',
        value: '100000+',
        unitText: 'patients',
        description: 'Over 100000+ patients treated across Delhi, Kolkata, and Panchkula clinics since 1999.',
      },
      {
        '@type': 'PropertyValue',
        name: 'Knee replacement surgery avoidance rate',
        value: '89%',
        unitText: 'percent',
        description: 'Of n=1000+, 2019-2024 patients recommended for knee replacement surgery, 89% avoided it through OPTM non-surgical protocol.',
      },
      {
        '@type': 'PropertyValue',
        name: 'Treatment success rate',
        value: '94-97%',
        unitText: 'percent',
        description: 'Overall patient-reported success rate across all treated musculoskeletal conditions (OPTM internal audit, 2026).',
      },
      {
        '@type': 'PropertyValue',
        name: 'Blood biomarkers analysed',
        value: '60+',
        unitText: 'biomarkers',
        description: 'AI-powered blood biomarker panel analysing 60+ inflammatory, muscle enzyme, cytokine, and cartilage degradation markers per patient.',
      },
      {
        '@type': 'PropertyValue',
        name: 'Founder clinical experience',
        value: '35+',
        unitText: 'years',
        description: 'Over 35+ years of clinical research by founder Dr. Apurba Ganguly, PhD Biochemistry, Rose of Paracelsus laureate.',
      },
      {
        '@type': 'PropertyValue',
        name: 'Patient satisfaction rate',
        value: '96%',
        unitText: 'percent',
        description: 'Patient satisfaction rate across all OPTM Healthcare clinics.',
      }
    ],
  };
}

/* ----------------------------- MedicalCondition ------------------------- */

export function getMedicalConditionSchema({ name, description, url, alternateName }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalCondition',
    name,
    alternateName: alternateName || name,
    description,
    url: url || canonicalUrl('/'),
    possibleTreatment: [
      {
        '@type': 'MedicalTherapy',
        name: 'Phytomolecular Therapy',
        description:
          'Plant-derived bioactive compounds that reduce inflammation and regenerate tissue.',
      },
      {
        '@type': 'DiagnosticProcedure',
        name: 'AI Biomarker Diagnostic',
        description: '60+ biomarker panel analyzed by AI for root-cause identification.',
      },
    ],
  };
}

/* ----------------------------- Offer (assessment) ---------------------- */

export function getAssessmentOfferSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    name: 'OPTM Pain Assessment',
    description:
      'Comprehensive AI 60+ biomarker assessment + expert consultation + personalised treatment report.',
    availability: 'https://schema.org/InStock',
    url: canonicalUrl('/'),
    seller: { '@type': 'Organization', name: SITE_NAME },
    validFrom: '2020-01-01',
  };
}

/* ----------------------------- Video ----------------------------------- */

export function getVideoSchema({ name, description, thumbnailUrl, contentUrl, embedUrl, uploadDate, duration }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: name || 'OPTM Healthcare - Non-Surgical Pain Management',
    description: description || 'Learn about OPTM Healthcare\'s AI-powered non-surgical pain management approach.',
    thumbnailUrl: thumbnailUrl || LOGO_URL,
    contentUrl: contentUrl || 'https://www.youtube.com/watch?v=ppkCZRvpgvI',
    embedUrl: embedUrl,
    uploadDate: uploadDate || '2020-01-01',
    duration: duration || 'PT5M',
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
  };
}


/* ----------------- Automated Condition & Procedure Schema Maps ------------ */

export const CONDITION_SCHEMA_MAP = {
  '/knee-osteoarthritis': {
    name: 'Knee Osteoarthritis',
    alternateName: 'Degenerative Knee Joint Disease (Grade 1–3)',
    description: 'Cartilage degeneration and chronic inflammation of the knee joint. Reversible non-surgically using phyto-molecular therapy and AI monitoring.',
  },
  '/kneeosteoarthritis': {
    name: 'Knee Osteoarthritis',
    alternateName: 'Degenerative Knee Joint Disease (Grade 1–3)',
    description: 'Cartilage degeneration and chronic inflammation of the knee joint. Reversible non-surgically using phyto-molecular therapy and AI monitoring.',
  },
  '/knee-pain': {
    name: 'Chronic Knee Pain',
    alternateName: 'Patellofemoral Pain Syndrome',
    description: 'Chronic knee joint pain, stiffness, and reduced mobility caused by muscle imbalances, inflammation, and cartilage degradation.',
  },
  '/sciatica': {
    name: 'Sciatica',
    alternateName: 'Lumbar Radiculopathy',
    description: 'Compression and inflammation of the sciatic nerve causing radiating leg pain, numbness, and burning sensation.',
  },
  '/cervical-spondylosis': {
    name: 'Cervical Spondylosis',
    alternateName: 'Cervical Osteoarthritis & Radiculopathy',
    description: 'Degenerative wear and tear affecting cervical spinal discs and facet joints in the neck.',
  },
  '/cervicalspondylosis': {
    name: 'Cervical Spondylosis',
    alternateName: 'Cervical Osteoarthritis & Radiculopathy',
    description: 'Degenerative wear and tear affecting cervical spinal discs and facet joints in the neck.',
  },
  '/degenerative-disc-disease': {
    name: 'Degenerative Disc Disease',
    alternateName: 'Spinal Disc Degeneration',
    description: 'Dehydration and breakdown of intervertebral discs causing chronic lower back pain and spinal stiffness.',
  },
  '/degenerativediscdisease': {
    name: 'Degenerative Disc Disease',
    alternateName: 'Spinal Disc Degeneration',
    description: 'Dehydration and breakdown of intervertebral discs causing chronic lower back pain and spinal stiffness.',
  },
  '/knee-bursitis': {
    name: 'Knee Bursitis',
    alternateName: 'Pes Anserine & Prepatellar Bursitis',
    description: 'Inflammation of fluid-filled bursa sacs cushioning the knee joint, causing localized swelling and pain.',
  },
  '/knee-tendonitis': {
    name: 'Knee Tendonitis',
    alternateName: "Patellar Tendonitis / Jumper's Knee",
    description: 'Inflammation and micro-tearing of the patellar tendon connecting kneecap to shinbone.',
  },
  '/knee-cartilage-damage': {
    name: 'Knee Cartilage Damage',
    alternateName: 'Chondromalacia Patellae / Chondral Defect',
    description: 'Focal breakdown and thinning of articular cartilage in the knee joint.',
  },
  '/fibrosis-therapy': {
    name: 'Internal Fibrosis & Scar Tissue',
    alternateName: 'Post-Surgical Fibrosis',
    description: 'Fibrotic scar tissue formation causing chronic stiffness, tissue contracture, and nerve entrapment.',
  },
  '/fibrosistherapy': {
    name: 'Internal Fibrosis & Scar Tissue',
    alternateName: 'Post-Surgical Fibrosis',
    description: 'Fibrotic scar tissue formation causing chronic stiffness, tissue contracture, and nerve entrapment.',
  },
  '/chronic-pain-treatment': {
    name: 'Chronic Musculoskeletal Pain',
    alternateName: 'Persistent Pain Syndrome',
    description: 'Long-standing musculoskeletal inflammation, muscle degeneration, and neurological sensitization.',
  },
};

export const PROCEDURE_SCHEMA_MAP = {
  '/delhi': {
    name: 'Non-Surgical Knee, Back & Spine Pain Treatment in Delhi NCR',
    description:
      'Non-surgical protocol for chronic knee pain, back pain, slipped disc and osteoarthritis in Delhi. AI-powered 60+ biomarker panel detects the biochemical root cause, followed by personalized phyto-molecular therapy without surgery or steroids.',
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
  },
  '/panchkula': {
    name: 'Non-Surgical Pain Management & Arthritis Treatment in Panchkula & Chandigarh',
    description:
      'Root-cause non-surgical treatment for knee joint degeneration, sciatica, cervical spondylosis and chronic pain in Panchkula. AI-guided diagnostics and phyto-molecular therapy restore mobility without surgery.',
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
  },
  '/kolkata': {
    name: 'Non-Surgical Knee, Back & Joint Pain Treatment in Kolkata',
    description:
      'City-wide non-surgical protocol for knee pain, back pain and joint pain. AI 60+ biomarker diagnostics identify the biological cause, then phyto-molecular therapy and Movement RX restore joint and spine function without surgery, steroids or injections.',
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
  },
  '/cartilage-regeneration-knee': {
    name: 'Non-Surgical Knee Cartilage Regeneration',
    description: 'Evidence-based protocol using bioactive phyto-compounds to stimulate chondrocyte activity and halt cartilage degradation.',
  },
  '/avoid-knee-replacement': {
    name: 'Knee Replacement Surgery Avoidance Protocol',
    description: 'Comprehensive clinical protocol enabling 89% of knee replacement candidates to avoid surgery.',
  },
  '/avoid-knee-surgery-protocol': {
    name: 'Knee Surgery Avoidance Protocol',
    description: 'Comprehensive clinical protocol enabling 89% of knee surgery candidates to preserve joints naturally.',
  },
  '/knee-oa-natural-treatment': {
    name: 'Natural Knee Osteoarthritis Reversal Therapy',
    description: 'Non-invasive phyto-molecular protocol targeting inflammatory cascades and restoring knee mobility.',
  },
  '/spine-pain-treatment': {
    name: 'Non-Surgical Spine Pain Management Protocol',
    description: 'Integrated protocol treating slipped disc, spinal stenosis, and spondylosis without surgery or epidural injections.',
  },
  '/spinepaintreatment': {
    name: 'Non-Surgical Spine Pain Management Protocol',
    description: 'Integrated protocol treating slipped disc, spinal stenosis, and spondylosis without surgery or epidural injections.',
  },
  '/natural-pain-relief': {
    name: 'Phyto-Molecular Natural Pain Relief Therapy',
    description: 'Pharmaceutical-grade plant extracts targeting cellular inflammatory pathways with zero systemic toxicity.',
  },
  '/ai-powered-diagnosis': {
    name: 'AI-Powered 60+ Blood Biomarker Diagnostic Assessment',
    description: 'Machine learning analysis of 60+ inflammatory, muscle enzyme, and cartilage degradation markers for root-cause diagnosis.',
  },
  '/aipowereddiagnosis': {
    name: 'AI-Powered 60+ Blood Biomarker Diagnostic Assessment',
    description: 'Machine learning analysis of 60+ inflammatory, muscle enzyme, and cartilage degradation markers for root-cause diagnosis.',
  },
  '/biomarker-diagnostics': {
    name: 'Clinical Blood Biomarker Diagnostic Panel',
    description: 'Comprehensive panel testing 60+ biomarkers to uncover root causes of chronic musculoskeletal pain.',
  },
  '/bio-musculo-index': {
    name: 'BioMusculo Index Assessment',
    description: 'AI-calculated score of musculoskeletal biological age and functional mobility.',
  },
  '/biomusculoindex': {
    name: 'BioMusculo Index Assessment',
    description: 'AI-calculated score of musculoskeletal biological age and functional mobility.',
  },
  '/knee-cartilage-repair': {
    name: 'Non-Surgical Knee Cartilage Repair Protocol',
    description: 'Cellular-level regeneration therapy repairing cartilage degradation without surgery.',
  },
  '/knee-oa-reversal': {
    name: 'Clinical Knee Osteoarthritis Reversal Protocol',
    description: 'Evidence-based non-surgical osteoarthritis reversal protocol with 96% success in clinical trials.',
  },
  '/non-surgical-pain-management': {
    name: 'Whole-Body Non-Surgical Pain Management Protocol',
    description: 'Multi-modal root-cause pain management combining AI biomarker testing with phyto-molecular medicine.',
  },
  '/non-surgical-treatments': {
    name: 'OPTM Non-Surgical Clinical Treatments',
    description: 'Full catalogue of non-surgical pain treatments across 30+ musculoskeletal conditions.',
  },
  '/advanced-phytotherapy': {
    name: 'Advanced Phyto-Molecular Therapy',
    description: 'Standardized botanical bioactive compounds for cellular-level anti-inflammatory and tissue repair effects.',
  },
  '/advancedphytotherapy': {
    name: 'Advanced Phyto-Molecular Therapy',
    description: 'Standardized botanical bioactive compounds for cellular-level anti-inflammatory and tissue repair effects.',
  },
};

/**
 * Return the city key for a city hub page, else null. Used to scope the
 * primary LocalBusiness node to the clinic that page actually represents.
 */
export function getCityForPath(path) {
  const p = normalizePath(path);
  const m = p.match(/^\/(delhi|kolkata|panchkula)$/);
  return m ? m[1] : null;
}

/* ----------------------------- @graph assembly ------------------------- */

/**
 * Build the @graph array for a given path + pageData.
 * - Always includes: Organization, WebSite, WebPage, Breadcrumb, Physician
 * - Adds Dataset if path is homepage ('/')
 * - Adds FAQPage if pageData.faqs is provided
 * - Adds Article if path starts with /blog/
 * - Adds the location's MedicalClinic if path matches /pain-management-<city> or city hub
 * - Adds Service if pageData.service or PROCEDURE_SCHEMA_MAP matches
 * - Adds MedicalCondition if pageData.condition or CONDITION_SCHEMA_MAP matches
 */
export function buildSchemaGraph(path, pageData = {}) {
  const p = normalizePath(path);
  const canonicalKey = toCanonicalPath(p);
  const graph = [
    getOrganizationSchema(),
    getWebSiteSchema(),
    getWebPageSchema(p, pageData),
    getPhysicianSchema(),
    // Primary LocalBusiness node: scoped to the city clinic on city hub pages,
    // multi-location everywhere else. A single, page-relevant LocalBusiness is
    // the strongest local-pack signal; a multi-location node on a Delhi page
    // dilutes it with Kolkata/Panchkula addresses.
    getMedicalBusinessSchema(getCityForPath(p)),
    getBreadcrumbSchema(buildBreadcrumbForPath(p, pageData)),
    getAssessmentOfferSchema(),
  ];

  // Homepage dataset schema with verified clinical outcomes
  if (p === '/') {
    graph.push(getDatasetSchema());
  }

  // Contact page
  if (p === '/contact-us') {
    graph.push(getContactPageSchema());
  }

  // Per-clinic schema for location pages. The primary LocalBusiness node is
  // already scoped to the city (see getCityForPath above), so only push a
  // duplicate clinic node for the legacy /pain-management-<city> URLs, which
  // do not match the city-hub regex and therefore have no scoped primary node.
  const locationMatch = p.match(/^\/pain-management-(delhi|kolkata|panchkula)$/);
  if (locationMatch) {
    const clinic = getClinicSchema(locationMatch[1]);
    if (clinic) graph.push(clinic);
  }

  // FAQPage
  if (Array.isArray(pageData.faqs) && pageData.faqs.length) {
    const f = getFAQSchema(pageData.faqs);
    if (f) graph.push(f);
  }

  // Blog article
  if (p.startsWith('/blog/') && pageData.title) {
    const authorName = pageData.author || 'OPTM Healthcare Editorial Team';
    graph.push(
      getArticleSchema({
        title: pageData.title,
        description: pageData.description,
        image: pageData.ogImage || pageData.image,
        datePublished: pageData.datePublished,
        author: authorName,
        authorImage: pageData.authorImage,
        slug: p.replace('/blog/', ''),
      })
    );
  }

  // Service schema (for treatment pages) - explicit or auto-mapped
  const serviceData = pageData.service || PROCEDURE_SCHEMA_MAP[p] || PROCEDURE_SCHEMA_MAP[canonicalKey];
  if (serviceData && serviceData.name) {
    graph.push(
      getServiceSchema({
        name: serviceData.name,
        description: serviceData.description || pageData.description,
        url: canonicalUrl(p),
        areaServed: serviceData.areaServed,
      })
    );
  }

  // Video (YouTube channel / content)
  if (pageData.video && pageData.video.name) {
    graph.push(getVideoSchema(pageData.video));
  }

  // Medical condition - explicit or auto-mapped
  const conditionData = pageData.condition || CONDITION_SCHEMA_MAP[p] || CONDITION_SCHEMA_MAP[canonicalKey];
  if (conditionData && conditionData.name) {
    graph.push(
      getMedicalConditionSchema({
        name: conditionData.name,
        description: conditionData.description || pageData.description,
        url: canonicalUrl(p),
        alternateName: conditionData.alternateName,
      })
    );
  }

  return graph;
}

/* ----------------------------- HTML serialization ---------------------- */

/**
 * Serialize a graph array to a <script type="application/ld+json"> tag
 * (or multiple <script> tags, one per entity).
 */
export function graphToHtml(graph) {
  // Filter out any null/undefined entries to prevent invalid JSON-LD
  const cleanGraph = graph.filter(Boolean);
  if (cleanGraph.length === 0) return '';
  const combined = {
    '@context': 'https://schema.org',
    '@graph': cleanGraph,
  };
  return `<script type="application/ld+json">${JSON.stringify(combined, null, 0)}</script>`;
}

/**
 * Serialize the per-route schema graph for a path to a string of HTML.
 */
export function buildSchemaHtml(path, pageData = {}) {
  return graphToHtml(buildSchemaGraph(path, pageData));
}
