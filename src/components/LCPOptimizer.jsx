import { useEffect } from 'react';

export default function LCPOptimizer() {
  useEffect(() => {
    // LCP optimization is managed via component-level priority props
    // Global manual preloads removed to prevent redundant network requests and console warnings

    // Add supabase preconnect
    const hints = [
      { rel: 'dns-prefetch', href: 'https://fonts.googleapis.com' },
      { rel: 'dns-prefetch', href: 'https://fonts.gstatic.com' },
      { rel: 'preconnect', href: 'https://qtrypzzcjebvfcihiynt.supabase.co', crossOrigin: 'anonymous' }
    ];

    hints.forEach(hint => {
      const existing = document.querySelector(`link[href="${hint.href}"][rel="${hint.rel}"]`);
      if (!existing) {
        const link = document.createElement('link');
        link.rel = hint.rel;
        link.href = hint.href;
        if (hint.crossOrigin) link.crossOrigin = hint.crossOrigin;
        document.head.appendChild(link);
      }
    });
  }, []);

  return null;
}