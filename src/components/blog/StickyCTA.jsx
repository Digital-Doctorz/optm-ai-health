import React, { useState, useEffect } from 'react';
import { Phone, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Premium Sticky CTA Component
 * Appears with a slide-up animation and features conversion-optimized elements
 */
export default function StickyCTA({ 
  phoneNumber = "+91-11-4059-5555",
  onBookingClick = () => window.open('https://appointment.optmhealthcare.com', '_blank')
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const triggerHeight = window.innerHeight * 0.4; // Show after 40vh
      setIsVisible(scrollPosition > triggerHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6"
        >
          <div className="max-w-5xl mx-auto">
            <div className="bg-white/90 backdrop-blur-xl border border-white/20 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.3)] rounded-3xl overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-4 px-6 py-4">
                
                {/* Text Content */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2 mb-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
                    <span className="text-[9px] font-bold uppercase tracking-widest text-green-700">Non-Surgical Guarantee</span>
                  </div>
                  <h4 className="text-slate-900 font-extrabold text-base sm:text-lg leading-tight">
                    End Chronic Pain <span className="text-green-600">Without Surgery</span>
                  </h4>
                </div>

                {/* Buttons Container */}
                <div className="flex flex-wrap items-center justify-center gap-3 w-full md:w-auto">
                  {/* Call Button - Secondary */}
                  <a 
                    href={`tel:${phoneNumber.replace(/\s/g, '')}`}
                    className="flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-900 px-5 py-2.5 rounded-xl font-bold text-xs transition-all group border border-slate-200"
                  >
                    <Phone className="w-3.5 h-3.5 mr-2 text-green-600 group-hover:rotate-12 transition-transform" />
                    Talk to Doctor
                  </a>
                  
                  {/* Booking Button - Primary Action */}
                  <a
                    href={`tel:${phoneNumber.replace(/\s/g, '')}`}
                    className="flex-1 sm:flex-none relative group overflow-hidden bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-xl font-black text-xs shadow-lg shadow-green-200 transition-all active:scale-95 text-center"
                  >
                    <div className="relative z-10 flex items-center justify-center">
                      <Phone className="w-3.5 h-3.5 mr-2" />
                      Call to Book (Rs. 990)
                      <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                    {/* Shine effect */}
                    <div className="absolute top-0 -inset-full h-full w-1/2 z-50 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-40 group-hover:animate-shine" />
                  </a>
                </div>

              </div>
              
              {/* Bottom Progress Line */}
              <div className="h-1.5 w-full bg-slate-100/50 overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-green-600 via-green-500 to-blue-500"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}