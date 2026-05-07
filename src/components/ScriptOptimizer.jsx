import { useEffect } from 'react';

/**
 * Script Optimizer
 * Defers non-critical scripts and optimizes third-party loading
 */
export default function ScriptOptimizer() {
  useEffect(() => {
    let timeoutId;

    const loadDeferredScripts = () => {
      // Load non-critical scripts after page load
      const deferredScripts = [
        // Add any third-party scripts here that can be deferred
      ];

      deferredScripts.forEach(({ src, id, async = true }) => {
        if (!document.getElementById(id)) {
          const script = document.createElement('script');
          script.id = id;
          script.src = src;
          script.async = async;
          script.defer = true;
          document.body.appendChild(script);
        }
      });
    };

    // Delay script loading until after critical rendering
    timeoutId = setTimeout(() => {
      if (document.readyState === 'complete') {
        loadDeferredScripts();
      } else {
        window.addEventListener('load', loadDeferredScripts, { once: true });
      }
    }, 2000);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('load', loadDeferredScripts);
    };
  }, []);

  return null;
}