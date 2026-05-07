import { useEffect } from 'react';

/**
 * Critical CSS Inliner
 * Fixes: Eliminate render-blocking resources, reduce unused CSS
 */
export default function CriticalCSS() {
  useEffect(() => {
    // Inline critical above-the-fold CSS
    const criticalStyles = `
      /* Critical Reset & Base */
      *, *::before, *::after { box-sizing: border-box; }
      body { margin: 0; font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif; -webkit-font-smoothing: antialiased; }
      
      /* Critical Layout */
      .nav-bar { position: fixed; top: 0; width: 100%; z-index: 40; background: rgba(255,255,255,0.95); backdrop-filter: blur(12px); }
      .hero-section { min-height: 100vh; display: flex; align-items: center; }
      
      /* Prevent Layout Shifts */
      img { display: block; max-width: 100%; height: auto; }
      
      /* Loading Skeleton */
      .skeleton { 
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%); 
        background-size: 200% 100%;
        animation: shimmer 2s infinite;
      }
      @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
      
      /* Critical Typography */
      h1, h2, h3 { margin: 0; font-weight: 700; line-height: 1.2; }
      
      /* Critical Buttons */
      button { cursor: pointer; border: none; outline: none; font-family: inherit; }
      
      /* Optimize Paint */
      .gpu-accelerated { transform: translateZ(0); backface-visibility: hidden; perspective: 1000px; }
      
      /* Reduce CLS */
      .aspect-video { aspect-ratio: 16/9; }
      .aspect-square { aspect-ratio: 1/1; }
    `;

    const style = document.createElement('style');
    style.innerHTML = criticalStyles;
    style.setAttribute('data-critical', 'true');
    document.head.insertBefore(style, document.head.firstChild);

  }, []);

  return null;
}