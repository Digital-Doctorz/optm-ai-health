import React, { useState, useEffect } from 'react';
import { Phone, Calendar } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function BlogPostStickyCTA({ onBookingClick }) {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 800);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 border-green-600 shadow-2xl py-3 px-4 animate-slide-up">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <span className="text-sm md:text-base font-semibold text-gray-900 hidden sm:block">
            {t('blog.stickyCtaReady')}
          </span>
        <div className="flex items-center gap-2 md:gap-3 w-full sm:w-auto">
          <a 
            href="tel:+911140595555" 
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 md:px-4 py-2 rounded-lg font-semibold text-sm md:text-base transition-colors flex-1 sm:flex-none justify-center"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden md:inline">+91-11-4059-5555</span>
            <span className="md:hidden">{t('common.callNow')}</span>
          </a>
          <button 
            onClick={onBookingClick}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 md:px-4 py-2 rounded-lg font-semibold text-sm md:text-base transition-colors flex-1 sm:flex-none justify-center"
          >
            <Calendar className="w-4 h-4" />
            <span>{t('common.bookAssessment')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}