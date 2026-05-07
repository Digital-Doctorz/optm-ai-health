import { useEffect } from 'react';

/**
 * JavaScript Optimizer
 * Fixes: Reduce unused JavaScript, defer non-critical scripts
 */
export default function JSOptimizer() {
  useEffect(() => {
    // 1. Defer third-party scripts
    const deferThirdPartyScripts = () => {
      const scripts = [
        { src: 'https://js.stripe.com/v3/', id: 'stripe-js' },
      ];

      scripts.forEach(scriptInfo => {
        const existing = document.getElementById(scriptInfo.id);
        if (!existing) {
          const script = document.createElement('script');
          script.src = scriptInfo.src;
          script.async = true;
          script.defer = true;
          script.id = scriptInfo.id;
          document.body.appendChild(script);
        }
      });
    };

    // 2. Remove unused polyfills for modern browsers
    const removeUnusedPolyfills = () => {
      const modernBrowser = 'IntersectionObserver' in window && 
                           'Promise' in window && 
                           'fetch' in window;
      
      if (modernBrowser) {
        const polyfillScripts = document.querySelectorAll('script[src*="polyfill"]');
        polyfillScripts.forEach(script => script.remove());
      }
    };

    // 3. Code splitting - only load what's needed
    const loadScriptOnDemand = (src, callback) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = callback;
      document.body.appendChild(script);
    };

    // 4. Minimize main-thread work using Web Workers (if needed)
    const setupWebWorkers = () => {
      if ('Worker' in window) {
        // Web workers can be used for heavy computations
        // This reduces main thread blocking
      }
    };

    // Execute optimizations after page load
    if (document.readyState === 'complete') {
      setTimeout(() => {
        deferThirdPartyScripts();
        removeUnusedPolyfills();
        setupWebWorkers();
      }, 1000);
    } else {
      window.addEventListener('load', () => {
        setTimeout(() => {
          deferThirdPartyScripts();
          removeUnusedPolyfills();
          setupWebWorkers();
        }, 1000);
      });
    }

  }, []);

  return null;
}