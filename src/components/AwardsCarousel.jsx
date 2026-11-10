import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Award } from 'lucide-react';

const awards = [
  {
    logo: '/Scientist-of-the-year-Dr-Apurba-Ganguly.png',
    quote: '"Best Scientist of the Year"',
    source: 'Scientific Laurels',
    alt: 'Best Scientist of the Year Award by Scientific Laurels for Dr. Apurba Ganguly',
  },
  {
    logo: '/images/brand/28221562c_image.png',
    quote: '"Best Medical Practice"',
    source: 'European Medical Association',
    alt: 'European Medical Association Award for Best Medical Practice',
  },
  {
    logo: '/images/brand/8f550e0de_image.png',
    quote: '"Outstanding Research in NanoPhyto Medicine"',
    source: 'Ministry Of AYUSH, Govt. of India',
    alt: 'Ministry of AYUSH Award for Outstanding Research in NanoPhyto Medicine',
  },
  {
    logo: '/images/brand/673d4ac0e_image.png',
    quote: '"Member & Contributor"',
    source: 'American Academy of Pain Medicine',
    alt: 'American Academy of Pain Medicine Member & Contributor Logo',
  },
  {
    logo: '/images/brand/60510be2f_image.png',
    quote: '"Asia\'s Most Promising Brand"',
    source: 'Consumer Choice Award',
    alt: 'Consumer Choice Award for Asia\'s Most Promising Brand',
  }
];

export default function AwardsCarousel({
  variant = 'default',
  eyebrow = 'Recognised Medical & Research Excellence',
  showEyebrow = true,
  className = '',
  id = 'awards-and-accreditations',
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const scrollRef = useRef(null);
  const touchTimeoutRef = useRef(null);

  const scrollToSlide = useCallback((index) => {
    setActiveSlide(index);
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const card = container.children[index];
    if (card) {
      const containerWidth = container.offsetWidth;
      const cardLeft = card.offsetLeft;
      const cardWidth = card.offsetWidth;
      container.scrollTo({
        left: cardLeft - (containerWidth - cardWidth) / 2,
        behavior: 'smooth',
      });
    }
  }, []);

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollLeft = container.scrollLeft;
    const containerCenter = scrollLeft + container.offsetWidth / 2;

    let closestIdx = 0;
    let minDistance = Infinity;

    Array.from(container.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const distance = Math.abs(containerCenter - childCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    setActiveSlide(closestIdx);
  }, []);

  // Subtle auto-advance on mobile when user is not actively interacting
  useEffect(() => {
    if (isInteracting) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => {
        const next = (prev + 1) % awards.length;
        if (scrollRef.current) {
          const container = scrollRef.current;
          const card = container.children[next];
          if (card) {
            const containerWidth = container.offsetWidth;
            const cardLeft = card.offsetLeft;
            const cardWidth = card.offsetWidth;
            container.scrollTo({
              left: cardLeft - (containerWidth - cardWidth) / 2,
              behavior: 'smooth',
            });
          }
        }
        return next;
      });
    }, 4500);

    return () => clearInterval(timer);
  }, [isInteracting]);

  const handleTouchStart = () => {
    setIsInteracting(true);
    if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
  };

  const handleTouchEnd = () => {
    if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
    touchTimeoutRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 4000);
  };

  const isKolkata = variant === 'kolkata';

  return (
    <section
      id={id}
      className={`relative z-10 bg-white border-b border-gray-100 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.04)] py-8 sm:py-10 lg:py-12 ${className}`}
      aria-labelledby="awards-heading"
    >
      {/* Eyebrow badge */}
      {showEyebrow && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-purple-50 text-purple-800 border border-purple-200/70 shadow-xs">
            <Award className="w-3.5 h-3.5 text-purple-600 flex-shrink-0" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h2 id="awards-heading" className="sr-only">
            Awards and Clinical Recognitions
          </h2>
        </div>
      )}

      {/* Desktop & Tablet View - Aligned 5-Column Grid */}
      <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-5 gap-3 lg:gap-6 items-stretch">
          {awards.map((award, index) => (
            <div
              key={index}
              className={`group relative flex flex-col items-center text-center p-3 sm:p-4 rounded-xl border border-transparent transition-all duration-300 ${
                isKolkata
                  ? 'hover:border-purple-200 hover:bg-gradient-to-b hover:from-purple-50/40 hover:to-white hover:shadow-sm'
                  : 'hover:border-gray-200 hover:bg-gray-50/60 hover:shadow-sm'
              }`}
            >
              {/* Logo Container with optical centering & uniform height */}
              <div className="h-16 w-full flex items-center justify-center mb-3">
                <img
                  src={award.logo}
                  alt={award.alt}
                  width="130"
                  height="56"
                  className="max-h-12 sm:max-h-14 max-w-[120px] sm:max-w-[135px] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              {/* Text Container with consistent vertical baseline */}
              <div className="flex-1 flex flex-col justify-between items-center w-full">
                <p className="font-bold text-gray-900 text-sm lg:text-[15px] xl:text-base leading-snug group-hover:text-purple-900 transition-colors mb-1.5 min-h-[2.6rem] flex items-center justify-center text-center">
                  {award.quote}
                </p>
                <p className="text-xs sm:text-[13px] text-gray-500 font-medium leading-tight text-center">
                  - {award.source}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View - Touch-Friendly Swipeable Carousel with Snap & Dots */}
      <div className="md:hidden">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3 px-4 pb-2 scrollbar-hide"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {awards.map((award, index) => (
            <div
              key={index}
              className="w-[220px] flex-shrink-0 snap-center bg-gray-50/70 border border-gray-150 rounded-xl p-4 flex flex-col items-center text-center transition-all duration-200"
            >
              <div className="h-14 w-full flex items-center justify-center mb-3">
                <img
                  src={award.logo}
                  alt={award.alt}
                  width="120"
                  height="48"
                  className="max-h-12 max-w-[120px] w-auto h-auto object-contain"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <p className="font-bold text-gray-900 text-sm leading-snug mb-1 min-h-[2.6rem] flex items-center justify-center text-center">
                {award.quote}
              </p>
              <p className="text-xs text-gray-500 font-medium leading-tight text-center">
                - {award.source}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Pagination Indicator Dots */}
        <div className="flex justify-center items-center gap-1.5 mt-3" aria-hidden="true">
          {awards.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => scrollToSlide(index)}
              aria-label={`Go to credential ${index + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? 'w-5 bg-purple-600'
                  : 'w-1.5 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>

      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}