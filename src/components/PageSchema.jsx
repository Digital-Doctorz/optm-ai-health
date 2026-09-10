import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_BASE_URL, normalizePath } from '@/seo/constants';
import { STATIC_TITLES, STATIC_DESCRIPTIONS } from '@/seo/constants';

/**
 * PageSchema — Injects per-page structured data (MedicalWebPage, FAQPage, BreadcrumbList)
 * Usage:
 *   <PageSchema
 *     type="MedicalWebPage"          // or "FAQPage" | "Article" | "WebPage"
 *     datePublished="2024-01-01"
 *     dateModified="2026-05-18"
 *     faqs={[{q, a}, ...]}            // optional — emits FAQPage mainEntity
 *     breadcrumbs={[{name, url},...]} // optional — emits BreadcrumbList
 *     extra={{}}                      // optional extra schema fields
 *   />
 */
export default function PageSchema({
  type = 'MedicalWebPage',
  datePublished = '2024-01-01',
  dateModified = '2026-05-18',
  faqs = [],
  breadcrumbs = [],
  extra = {},
}) {
  const location = useLocation();
  const path = normalizePath(location.pathname);
  const canonicalUrl = `${SITE_BASE_URL}${path === '/' ? '' : path}`;
  const title = STATIC_TITLES[path] || document.title || 'OPTM Healthcare';
  const description = STATIC_DESCRIPTIONS[path] || '';

  useEffect(() => {
    const tag = 'page-schema';
    const existing = document.querySelector(`script[data-${tag}]`);
    if (existing) existing.remove();

    // ── BreadcrumbList ──
    const breadcrumbList = [{ name: 'Home', url: SITE_BASE_URL }, ...breadcrumbs].map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      item: b.url.startsWith('http') ? b.url : `${SITE_BASE_URL}${b.url}`,
    }));

    // ── FAQPage mainEntity ──
    const faqEntities = faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    }));

    const schemaTypes = faqEntities.length > 0 ? [type, 'FAQPage'] : [type];

    const schema = {
      '@context': 'https://schema.org',
      '@type': schemaTypes.length === 1 ? schemaTypes[0] : schemaTypes,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      datePublished,
      dateModified,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
      about: { '@id': `${SITE_BASE_URL}/#organization` },
      author: {
        '@type': 'Physician',
        '@id': `${SITE_BASE_URL}/#physician`,
        name: 'Dr. Apurba Ganguly',
        url: `${SITE_BASE_URL}/about-us`,
      },
      publisher: { '@id': `${SITE_BASE_URL}/#organization` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'h2', '.speakable', '.voice-answer', '.voice-snippet'],
      },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbList,
      },
      ...(faqEntities.length > 0 ? { mainEntity: faqEntities } : {}),
      ...extra,
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute(`data-${tag}`, 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.querySelector(`script[data-${tag}]`)?.remove();
    };
  }, [location.pathname]);

  return null;
}