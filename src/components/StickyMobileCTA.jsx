import React from 'react';
import { useLocation } from 'react-router-dom';
import { getPhoneForPath } from '../seo/constants';

export default function StickyMobileCTA() {
  const { pathname } = useLocation();
  const { phoneHref } = getPhoneForPath(pathname);

  return (
    <div className="fixed bottom-0 left-0 w-full z-40 md:hidden bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] flex border-t border-gray-200">
      <a 
        href={phoneHref}
        className="flex-1 py-3.5 text-center text-primary font-semibold border-r border-gray-200 flex items-center justify-center gap-2 hover:bg-primary/5 transition-colors"
        onClick={() => {
          if (window.gtag) {
            window.gtag('event', 'click', {
              event_category: 'CTA',
              event_label: 'Mobile Call Now'
            });
          }
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        Call Now
      </a>
      <a 
        href={phoneHref}
        className="flex-1 py-3.5 text-center bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-sm"
        onClick={() => {
          if (window.gtag) {
            window.gtag('event', 'click', {
              event_category: 'CTA',
              event_label: 'Mobile Book Consultation'
            });
          }
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Book Consult
      </a>
    </div>
  );
}
