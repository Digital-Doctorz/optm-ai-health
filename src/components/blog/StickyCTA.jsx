import React, { useState, useEffect } from 'react';
import { Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Sticky CTA Bar Component
 * Appears after user scrolls past hero
 */
export default function StickyCTA({ 
  phoneNumber = "+91-11-4059-5555",
  onBookingClick 
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroHeight = window.innerHeight * 0.5; // Show after 50vh
      
      setIsVisible(scrollPosition > heroHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-green-600 shadow-2xl z-40 transform transition-transform duration-300">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <p className="font-bold text-gray-900 text-sm sm:text-base">
              Ready to avoid surgery?
            </p>
            <p className="text-xs sm:text-sm text-gray-600">
              Start your natural healing journey today
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <a 
              href={`tel:${phoneNumber.replace(/\s/g, '')}`}
              className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </a>
            
            <Button
              onClick={onBookingClick}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center justify-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book Rs. 990 Assessment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}