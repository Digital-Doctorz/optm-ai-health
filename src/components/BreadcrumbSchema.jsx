import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * BreadcrumbList Schema Component
 * Provides navigation context for AI systems
 */
export default function BreadcrumbSchema({ 
  currentPage,
  breadcrumbs = []
}) {
  const location = useLocation();

  useEffect(() => {
    // Clear existing breadcrumb schema
    const existingSchema = document.querySelector('script[data-breadcrumb-schema]');
    if (existingSchema) {
      existingSchema.remove();
    }

    // Auto-generate breadcrumbs if not provided
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const autoBreadcrumbs = [
      {
        position: 1,
        name: "Home",
        item: "https://www.optmhealthcare.com/"
      }
    ];

    if (breadcrumbs.length > 0) {
      breadcrumbs.forEach((crumb, index) => {
        autoBreadcrumbs.push({
          position: index + 2,
          name: crumb.name,
          item: `https://www.optmhealthcare.com${crumb.url}`
        });
      });
    } else if (currentPage) {
      autoBreadcrumbs.push({
        position: 2,
        name: currentPage.name,
        item: `https://www.optmhealthcare.com${currentPage.url}`
      });
    }

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `https://www.optmhealthcare.com${location.pathname}#breadcrumb`,
      "itemListElement": autoBreadcrumbs.map(crumb => ({
        "@type": "ListItem",
        "position": crumb.position,
        "name": crumb.name,
        "item": crumb.item
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-breadcrumb-schema', 'true');
    script.textContent = JSON.stringify(breadcrumbSchema);
    document.head.appendChild(script);

    return () => {
      const schema = document.querySelector('script[data-breadcrumb-schema]');
      if (schema) {
        schema.remove();
      }
    };
  }, [location.pathname, currentPage]);

  return null;
}