import { useEffect } from 'react';

export default function LCPOptimizer() {
  useEffect(() => {
    // Preload LCP image
    const lcpImageUrl = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png';
    if (!document.querySelector(`link[rel="preload"][href="${lcpImageUrl}"]`)) {
      const preloadLCP = document.createElement('link');
      preloadLCP.rel = 'preload';
      preloadLCP.as = 'image';
      preloadLCP.href = lcpImageUrl;
      preloadLCP.fetchPriority = 'high';
      document.head.appendChild(preloadLCP);
    }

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