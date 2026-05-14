import React, { useRef, useState, useEffect } from 'react';

/**
 * Optimized Image Component
 * - priority=true: eager load, no lazy wrapper, fetchpriority="high" for LCP
 * - priority=false: IntersectionObserver-based lazy load
 * - No inline size overrides — className controls layout
 */
export default function ImageOptimizer({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
}) {
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(priority);

  useEffect(() => {
    if (priority) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [priority]);

  if (priority) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="eager"
        decoding="async"
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority="high"
        className={className}
      />
    );
  }

  return (
    <div ref={containerRef} className={className}>
      {isInView && (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-inherit"
        />
      )}
    </div>
  );
}