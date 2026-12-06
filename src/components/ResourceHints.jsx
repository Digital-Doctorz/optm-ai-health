import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Resource Hints — page-aware preloads & preconnects
 * Static preconnects only; external image dependencies removed.
 */

export default function ResourceHints() {
  useEffect(() => {
    // Static preconnects (only added once, deduplicated)
    const staticHints = [
      { rel: 'dns-prefetch', href: 'https://www.google-analytics.com' },
      { rel: 'dns-prefetch', href: 'https://www.googletagmanager.com' },
    ];

    staticHints.forEach(({ rel, href }) => {
      if (!document.querySelector(`link[rel="${rel}"][href="${href}"]`)) {
        const link = document.createElement('link');
        link.rel = rel;
        link.href = href;
        document.head.appendChild(link);
      }
    });
  }, []);

  return null;
}