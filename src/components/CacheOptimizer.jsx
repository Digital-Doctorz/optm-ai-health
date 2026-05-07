import { useEffect } from 'react';

/**
 * Cache Policy Optimizer
 * Fixes: Serve static assets with efficient cache policy
 */
export default function CacheOptimizer() {
  useEffect(() => {
    // Add cache control headers via meta tags
    const cacheHeaders = [
      { httpEquiv: 'Cache-Control', content: 'public, max-age=31536000, immutable' },
      { httpEquiv: 'Pragma', content: 'no-cache' },
      { httpEquiv: 'Expires', content: '0' }
    ];

    cacheHeaders.forEach(header => {
      const existing = document.querySelector(`meta[http-equiv="${header.httpEquiv}"]`);
      if (!existing) {
        const meta = document.createElement('meta');
        meta.httpEquiv = header.httpEquiv;
        meta.content = header.content;
        document.head.appendChild(meta);
      }
    });

    // Preload critical resources
    const criticalResources = [
      { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap', as: 'style' },
      { href: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png', as: 'image' }
    ];

    criticalResources.forEach(resource => {
      const existing = document.querySelector(`link[href="${resource.href}"]`);
      if (!existing) {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource.href;
        link.as = resource.as;
        if (resource.as === 'style') {
          link.onload = function() { this.rel = 'stylesheet'; };
        }
        document.head.appendChild(link);
      }
    });

  }, []);

  return null;
}