import { useEffect } from 'react';

/**
 * Performance Optimizer Component
 * Implements critical performance enhancements without changing design
 */
export default function PerformanceOptimizer() {
  useEffect(() => {
    // Preconnect to external domains for faster resource loading
    const preconnectDomains = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com',
    ];

    preconnectDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = domain;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });

    // Lazy load images below the fold
    if ('loading' in HTMLImageElement.prototype) {
      const images = document.querySelectorAll('img[data-src]');
      images.forEach(img => {
        img.src = img.dataset.src;
      });
    } else {
      // Fallback for browsers that don't support lazy loading
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
      document.body.appendChild(script);
    }

    // Optimize third-party scripts
    const optimizeThirdPartyScripts = () => {
      // Defer non-critical scripts
      const scripts = document.querySelectorAll('script[data-defer]');
      scripts.forEach(script => {
        if (!script.hasAttribute('defer')) {
          script.defer = true;
        }
      });
    };

    // Run optimization after page load
    if (document.readyState === 'complete') {
      optimizeThirdPartyScripts();
    } else {
      window.addEventListener('load', optimizeThirdPartyScripts);
    }

    // Optimize web fonts loading
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        document.body.classList.add('fonts-loaded');
      });
    }

    // Reduce CLS by reserving space for dynamic content
    const reserveSpace = () => {
      const dynamicElements = document.querySelectorAll('[data-reserve-space]');
      dynamicElements.forEach(element => {
        const height = element.dataset.reserveSpace;
        if (height && !element.style.minHeight) {
          element.style.minHeight = height;
        }
      });
    };

    reserveSpace();

    // Cleanup
    return () => {
      window.removeEventListener('load', optimizeThirdPartyScripts);
    };
  }, []);

  return null;
}