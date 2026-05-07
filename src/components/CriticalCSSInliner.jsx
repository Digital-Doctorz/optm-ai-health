import { useEffect } from 'react';

/**
 * Critical CSS Inliner
 * Inlines critical above-the-fold CSS for faster FCP
 */
export default function CriticalCSSInliner() {
  useEffect(() => {
    // Critical CSS for above-the-fold content
    const criticalCSS = `
      /* Critical styles for immediate render */
      *{box-sizing:border-box;margin:0;padding:0}
      body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;line-height:1.6}
      .gpu-accelerated{transform:translateZ(0);will-change:transform;backface-visibility:hidden}
      
      /* Navigation critical styles */
      nav{position:fixed;top:0;width:100%;z-index:40;background:rgba(255,255,255,0.95);backdrop-filter:blur(12px)}
      
      /* Hero section critical styles */
      .hero-section{min-height:400px;display:flex;align-items:center}
      
      /* Prevent layout shift */
      img{max-width:100%;height:auto;display:block}
      
      /* Loading state */
      .loading{opacity:0;transition:opacity 0.3s ease-in}
      .loaded{opacity:1}
    `;

    // Check if critical CSS is already injected
    if (!document.getElementById('critical-css')) {
      const style = document.createElement('style');
      style.id = 'critical-css';
      style.textContent = criticalCSS;
      document.head.insertBefore(style, document.head.firstChild);
    }

    // Mark body as loaded
    document.body.classList.add('loaded');
  }, []);

  return null;
}