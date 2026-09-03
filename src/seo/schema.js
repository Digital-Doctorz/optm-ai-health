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
  ASSESSMENT_PRICE,
  ASSESSMENT_CURRENCY,
  SITE_PHONE,
  SITE_EMAIL,
} from './constants.js';
import { canonicalUrl, normalizePath, toCanonicalPath, STATIC_TITLES, STATIC_DESCRIPTIONS } from './constants.js';

/* ----------------------------- Organization ----------------------------- */

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalOrganization', 'Organization'],
    '@id': `${SITE_BASE_URL}/#organization`,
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
    foundingDate: '2011',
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
      'Sciatica treatment',
      'Frozen shoulder therapy',
      'Chronic pain management',
      'Musculoskeletal medicine',
      'Pain clinic Kolkata',
      'Back pain treatment Kolkata',
      'Knee pain specialist Kolkata',
      'Neck pain doctor Kolkata',
      'Slipped disc treatment Kolkata',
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
    '@id': `${SITE_BASE_URL}/#website`,
    url: SITE_BASE_URL,
    name: SITE_NAME,
    description:
      "India's leading non-surgical pain management clinic using AI diagnostics and advanced phytotherapy.",
    publisher: { '@id': `${SITE_BASE_URL}/#organization` },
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
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    headline: pageData.headline || title,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
    about: { '@id': `${SITE_BASE_URL}/#organization` },
    datePublished: pageData.datePublished || '2020-01-01',
    dateModified: pageData.dateModified || new Date().toISOString().split('T')[0],
    mainContentOfPage: { '@type': 'WebPageElement', cssSelector: 'main' },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '.speakable', '.voice-answer', '.voice-snippet'],
    },
  };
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

/* ----------------------------- MedicalClinic per location ---------------- */

export function getClinicSchema(locationKey) {
  const c = CLINICS[locationKey];
  if (!c) return null;
  const keywordDescriptions = {
    kolkata:
      `${c.shortName} — Best pain clinic Kolkata and pain management clinic Kolkata. Non-surgical back pain treatment, knee pain specialist, neck pain doctor and slipped disc treatment in Kolkata. AI-powered diagnostics and evidence-based phyto-molecular therapy. 89%+ surgery avoidance rate.`,
    delhi:
      `${c.shortName} — AI-powered diagnostics and evidence-based non-surgical pain treatment. 89%+ surgery avoidance rate.`,
    panchkula:
      `${c.shortName} — AI-powered diagnostics and evidence-based non-surgical pain treatment. 89%+ surgery avoidance rate.`,
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': `${SITE_BASE_URL}/${c.pageSlug}#clinic`,
    name: c.name,
    description: keywordDescriptions[locationKey] || `${c.shortName} — AI-powered diagnostics and evidence-based non-surgical pain treatment. 89%+ surgery avoidance rate.`,
    url: `${SITE_BASE_URL}/${c.pageSlug}`,
    telephone: c.phone,
    email: c.email,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, UPI, Net Banking',
    medicalSpecialty: {
      '@type': 'MedicalSpecialty',
      name: 'Pain Management',
    },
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
    areaServed: c.areaServed.map((name) => ({ '@type': 'City', name })),
    availableLanguage: c.languages,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: c.rating.ratingValue,
      reviewCount: c.rating.reviewCount,
      bestRating: '5',
      worstRating: '1',
    },
    parentOrganization: { '@id': `${SITE_BASE_URL}/#organization` },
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
    '@id': `${SITE_BASE_URL}/#medicalbusiness`,
    name: SITE_NAME,
    alternateName: 'OPTM AI Health Care',
    description:
      "India's leading non-surgical pain management clinic using AI diagnostics and advanced phytotherapy. Clinics in Delhi, Kolkata & Panchkula.",
    url: SITE_BASE_URL,
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, UPI, Net Banking',
    medicalSpecialty: {
      '@type': 'MedicalSpecialty',
      name: 'Pain Management',
    },
    address: getAllClinicSchemas().map((c) => c.address),
    geo: getAllClinicSchemas().map((c) => c.geo),
    openingHoursSpecification: getAllClinicSchemas().flatMap((c) => c.openingHoursSpecification),
    hasMap: Object.values(CLINICS).map((c) => c.mapUrl),
    image: LOGO_URL,
    logo: { '@type': 'ImageObject', url: LOGO_URL, width: 200, height: 60 },
    founder: {
      '@type': 'Physician',
      '@id': `${SITE_BASE_URL}/#physician`,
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
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '2000',
      bestRating: '5',
      worstRating: '1',
    },
  };
}

/* ----------------------------- Physician -------------------------------- */

export function getPhysicianSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `${SITE_BASE_URL}/#physician`,
    name: PHYSICIAN.name,
    jobTitle: PHYSICIAN.jobTitle,
    hasCredential: PHYSICIAN.hasCredential,
    url: PHYSICIAN.url,
    sameAs: PHYSICIAN.sameAs,
    award: PHYSICIAN.award,
    knowsAbout: PHYSICIAN.knowsAbout,
    worksFor: { '@id': `${SITE_BASE_URL}/#organization` },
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
      '@id': `${SITE_BASE_URL}/#organization`,
    },
    areaServed: areaServed.map((a) => ({ '@type': 'City', name: a })),
  };
}

/* ----------------------------- Article (blog) -------------------------- */

export function getArticleSchema({ title, description, image, datePublished, author, authorImage, authorUrl, slug }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${canonicalUrl(`/blog/${slug}`)}#article`,
    headline: title,
    description: description || '',
    image: image || LOGO_URL,
    datePublished: datePublished || new Date().toISOString(),
    dateModified: datePublished || new Date().toISOString(),
    author: {
      '@type': 'Person',
      name: author || 'OPTM Healthcare Editorial Team',
      ...(authorImage ? { image: authorImage } : {}),
      ...(authorUrl ? { url: authorUrl, sameAs: [authorUrl] } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      '@id': `${SITE_BASE_URL}/#organization`,
      logo: { '@type': 'ImageObject', url: LOGO_URL },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl(`/blog/${slug}`),
    },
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
    isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
    about: { '@id': `${SITE_BASE_URL}/#organization` },
    mainEntity: { '@id': `${SITE_BASE_URL}/#medicalbusiness` },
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
        description: '40+ biomarker panel analyzed by AI for root-cause identification.',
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
      'Comprehensive AI biomarker assessment + expert consultation + personalised treatment report.',
    price: ASSESSMENT_PRICE,
    priceCurrency: ASSESSMENT_CURRENCY,
    availability: 'https://schema.org/InStock',
    url: canonicalUrl('/'),
    seller: { '@id': `${SITE_BASE_URL}/#organization` },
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
      '@id': `${SITE_BASE_URL}/#organization`,
    },
  };
}

/* ----------------------------- @graph assembly ------------------------- */

/**
 * Build the @graph array for a given path + pageData.
 * - Always includes: Organization, WebSite, WebPage, Breadcrumb, Physician
 * - Adds FAQPage if pageData.faqs is provided
 * - Adds Article if path starts with /blog/
 * - Adds the location's MedicalClinic if path matches /pain-management-<city>
 * - Adds Service if pageData.service is provided
 */
export function buildSchemaGraph(path, pageData = {}) {
  const p = normalizePath(path);
  const graph = [
    getOrganizationSchema(),
    getWebSiteSchema(),
    getWebPageSchema(p, pageData),
    getPhysicianSchema(),
    getMedicalBusinessSchema(),
    getBreadcrumbSchema(buildBreadcrumbForPath(p, pageData)),
    getAssessmentOfferSchema(),
  ];

  // Contact page
  if (p === '/contact-us') {
    graph.push(getContactPageSchema());
  }

  // Per-clinic schema for location pages
  const locationMatch = p.match(/^\/pain-management-(delhi|kolkata|panchkula)$/);
  if (locationMatch) {
    graph.push(getClinicSchema(locationMatch[1]));
  }
  // Also for short location pages /delhi, /kolkata etc
  const shortLocMatch = p.match(/^\/(delhi|kolkata|panchkula)$/);
  if (shortLocMatch && CLINICS[shortLocMatch[1]]) {
    graph.push(getClinicSchema(shortLocMatch[1]));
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
        authorUrl: /ganguly/i.test(authorName) ? PHYSICIAN.url : undefined,
        slug: p.replace('/blog/', ''),
      })
    );
  }

  // Service schema (for treatment pages)
  if (pageData.service && pageData.service.name) {
    graph.push(
      getServiceSchema({
        name: pageData.service.name,
        description: pageData.service.description || pageData.description,
        url: canonicalUrl(p),
        areaServed: pageData.service.areaServed,
      })
    );
  }

  // Video (YouTube channel / content)
  if (pageData.video && pageData.video.name) {
    graph.push(getVideoSchema(pageData.video));
  }

  // Medical condition
  if (pageData.condition && pageData.condition.name) {
    graph.push(
      getMedicalConditionSchema({
        name: pageData.condition.name,
        description: pageData.condition.description || pageData.description,
        url: canonicalUrl(p),
        alternateName: pageData.condition.alternateName,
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
  // Wrap as a single @graph
  const combined = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
  return `<script type="application/ld+json">${JSON.stringify(combined, null, 0)}</script>`;
}

/**
 * Serialize the per-route schema graph for a path to a string of HTML.
 */
export function buildSchemaHtml(path, pageData = {}) {
  return graphToHtml(buildSchemaGraph(path, pageData));
}
