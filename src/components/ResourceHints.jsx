import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Resource Hints — page-aware preloads & preconnects
 * Adds hints that were missing: Unsplash (used for page OG images),
 * and per-page critical image preloads.
 */

const PAGE_HERO_IMAGES = {
  '/AdvancedPhytotherapy': 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=800&q=80',
  '/KneeOsteoarthritis': 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=800&q=80',
  '/pain-management-delhi': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
  '/pain-management-kolkata': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
  '/pain-management-panchkula': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
  '/pain-management-mohali': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
};

export default function ResourceHints() {
  const location = useLocation();

  useEffect(() => {
    // Static preconnects (only added once, deduplicated)
    const staticHints = [
      { rel: 'preconnect', href: 'https://images.unsplash.com', crossOrigin: 'anonymous' },
      { rel: 'dns-prefetch', href: 'https://www.google-analytics.com' },
      { rel: 'dns-prefetch', href: 'https://www.googletagmanager.com' },
    ];

    staticHints.forEach(({ rel, href, crossOrigin }) => {
      if (!document.querySelector(`link[rel="${rel}"][href="${href}"]`)) {
        const link = document.createElement('link');
        link.rel = rel;
        link.href = href;
        if (crossOrigin) link.crossOrigin = crossOrigin;
        document.head.appendChild(link);
      }
    });
  }, []);

  useEffect(() => {
    // Per-page hero image preload — remove previous, add new
    const prev = document.querySelector('link[data-page-hero-preload]');
    if (prev) prev.remove();

    const heroImg = PAGE_HERO_IMAGES[location.pathname];
    if (heroImg) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = heroImg;
      link.fetchPriority = 'high';
      link.setAttribute('data-page-hero-preload', '1');
      document.head.appendChild(link);
    }
  }, [location.pathname]);

  return null;
}