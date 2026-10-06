import React from 'react';

const awards = [
  {
    logo: '/Scientist-of-the-year-Dr-Apurba-Ganguly.png',
    quote: '"Best Scientist of the Year"',
    source: 'Scientific Laurels',
    alt: 'Best Scientist of the Year Award by Scientific Laurels for Dr. Apurba Ganguly',
  },
  {
    logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/28221562c_image.png',
    quote: '"Best Medical Practice"',
    source: 'European Medical Association',
    alt: 'European Medical Association Award for Best Medical Practice',
  },
  {
    logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/8f550e0de_image.png',
    quote: '"Outstanding Research in NanoPhyto Medicine"',
    source: 'Ministry Of AYUSH, Govt. of India',
    alt: 'Ministry of AYUSH Award for Outstanding Research in NanoPhyto Medicine',
  },
  {
    logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/673d4ac0e_image.png',
    quote: '"Member & Contributor"',
    source: 'American Academy of Pain Medicine',
    alt: 'American Academy of Pain Medicine Member & Contributor Logo',
  },
  {
    logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/60510be2f_image.png',
    quote: '"Asia\'s Most Promising Brand"',
    source: 'Consumer Choice Award',
    alt: 'Consumer Choice Award for Asia\'s Most Promising Brand',
  }
];

export default function AwardsCarousel() {
  return (
    <section className="py-12 bg-background" aria-labelledby="awards-heading">
      <h2 id="awards-heading" className="sr-only">Awards and Recognitions</h2>
      {/* Desktop View - Static Aligned Grid */}
      <div className="hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-stretch justify-between gap-4 lg:gap-6">
            {awards.map((award, index) => (
              <div key={index} className="flex-1 basis-0 min-w-0 flex flex-col items-center text-center space-y-4 group">
                <img 
                  src={award.logo} 
                  alt={award.alt}
                  width="128"
                  height="64"
                  className="h-16 w-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
                />
                <div>
                  <p className="font-semibold text-foreground text-base leading-tight group-hover:text-primary transition-colors mb-1">
                    {award.quote}
                  </p>
                  <p className="text-sm text-muted-foreground leading-tight">
                    - {award.source}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile/Tablet View - Scrolling Carousel */}
      <div className="lg:hidden">
        <div 
          className="w-full overflow-x-auto scrollbar-hide"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div 
            className="flex animate-scroll-fast space-x-3"
          >
            {/* Duplicate for seamless loop */}
            {[...awards, ...awards].map((award, index) => (
              <div key={index} className="flex-shrink-0 flex flex-col items-center text-center space-y-3 group min-w-0">
                <img 
                  src={award.logo} 
                  alt={award.alt}
                  width="64"
                  height="48"
                  className="h-12 w-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
                />
                <div className="w-full">
                  <p className="font-semibold text-foreground text-sm leading-tight group-hover:text-primary transition-colors">
                    {award.quote}
                  </p>
                  <p className="text-xs text-muted-foreground leading-tight">
                    - {award.source}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll-fast {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-scroll-fast {
          animation: scroll-fast 20s linear infinite;
        }
        .animate-scroll-fast:hover {
          animation-play-state: paused;
        }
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