import { useEffect } from 'react';

/**
 * Core Web Vitals Optimizer
 * Targets LCP, CLS, INP, FCP — the four metrics Google measures.
 */
export default function PerformanceOptimizer() {
  useEffect(() => {
    // ── 1. LCP: Decode images asynchronously so main thread isn't blocked ──
    document.querySelectorAll('img').forEach(img => {
      if (!img.hasAttribute('decoding')) img.decoding = 'async';
      // Only hero / above-fold images should be eager; everything else lazy
      if (!img.hasAttribute('loading') && !img.closest('[data-lcp]')) {
        img.loading = 'lazy';
      }
    });

    // ── 2. CLS: Pre-size any dynamic placeholder containers ──
    document.querySelectorAll('[data-reserve-space]').forEach(el => {
      if (!el.style.minHeight) el.style.minHeight = el.dataset.reserveSpace;
    });

    // ── 3. INP: Yield to browser between heavy tasks ──
    // Wrap any deferred work in scheduler.postTask (or setTimeout fallback)
    const yieldToMain = (fn) => {
      if ('scheduler' in window && 'postTask' in window.scheduler) {
        window.scheduler.postTask(fn, { priority: 'background' });
      } else {
        setTimeout(fn, 0);
      }
    };

    // ── 4. Font display: add font-display swap hint if missing ──
    document.querySelectorAll('link[rel="stylesheet"][href*="fonts.googleapis"]').forEach(link => {
      if (!link.href.includes('display=swap')) {
        link.href = link.href + (link.href.includes('?') ? '&' : '?') + 'display=swap';
      }
    });

    // ── 5. Defer non-critical third-party scripts ──
    const deferThirdParty = () => {
      document.querySelectorAll('script[data-defer]').forEach(script => {
        if (!script.defer) script.defer = true;
      });
    };

    if (document.readyState === 'complete') {
      yieldToMain(deferThirdParty);
    } else {
      window.addEventListener('load', () => yieldToMain(deferThirdParty), { once: true });
    }

    // ── 6. Fonts loaded signal (prevents FOIT/FOUT CLS) ──
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => document.body.classList.add('fonts-loaded'));
    }

    // ── 7. Remove unused/duplicate preconnects injected by sub-components ──
    const seen = new Set();
    document.querySelectorAll('link[rel="preconnect"], link[rel="dns-prefetch"]').forEach(link => {
      const key = `${link.rel}:${link.href}`;
      if (seen.has(key)) {
        link.remove();
      } else {
        seen.add(key);
      }
    });
  }, []);

  return null;
}