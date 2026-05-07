import { useEffect } from 'react';

/**
 * Resource Hints Component
 * Adds preload, prefetch, and preconnect hints for critical resources
 */
export default function ResourceHints() {
  useEffect(() => {
    const hints = [
      // Preconnect to critical domains only
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'dns-prefetch', href: 'https://www.google-analytics.com' },
      { rel: 'dns-prefetch', href: 'https://www.googletagmanager.com' },
    ];

    hints.forEach(hint => {
      // Check if hint already exists
      const existingHint = document.querySelector(`link[href="${hint.href}"]`);
      if (!existingHint) {
        const link = document.createElement('link');
        Object.entries(hint).forEach(([key, value]) => {
          if (key === 'crossOrigin') {
            link.crossOrigin = value;
          } else {
            link.setAttribute(key, value);
          }
        });
        document.head.appendChild(link);
      }
    });
  }, []);

  return null;
}