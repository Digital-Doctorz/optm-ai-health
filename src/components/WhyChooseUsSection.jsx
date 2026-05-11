import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Target, Shield, Zap, Award, XCircle, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from './AppointmentModal';

export default function WhyChooseUsSection() {
  const { t } = useLanguage();
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const problemSolutions = [
    {
      problem: "You've seen 3 doctors. Done physio. Tried every supplement. And you're still waking up at 3am in pain, wondering if this is just your life now.",
      solution: "We run 40+ biomarker tests that most doctors have never heard of. In one visit, we know more about your muscle biology than years of X-rays and MRIs told you. That's where real treatment starts.",
      icon: Target
    },
    {
      problem: "Your MRI said 'mild degeneration.' Your doctor shrugged. But your pain is a 8 out of 10. Something doesn't add up — and nobody's explaining it to you.",
      solution: "Our AI cross-references your biomarkers against a database of 100,000+ cases to pinpoint exactly what's causing your pain — with 97% diagnostic accuracy. No more guessing. No more 'come back in 6 weeks.'",
      icon: Shield
    },
    {
      problem: "You're terrified of surgery. You've heard the stories — 6 months recovery, complications, revision surgeries. But you're also scared the pain will never go away.",
      solution: "89% of our patients who were told surgery was their only option avoided it completely. Our phytomolecular therapy works at the cellular level — rebuilding tissue, reducing inflammation, and restoring strength. Naturally.",
      icon: Zap
    },
    {
      problem: "You've spent a small fortune on treatments that gave you 2 good weeks, then nothing. You're exhausted and you don't know who to trust anymore.",
      solution: "OPTM's protocol is recognised by the Ministry of AYUSH, published in NIH-indexed journals, and has earned the Rose of Paracelsus — Europe's highest medical honour. This isn't alternative medicine. This is evidence-based science.",
      icon: Award
    },
  ];

  // Auto-scroll functionality
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId;
    const scroll = () => {
      if (!isDragging && !isHovered) {
        scrollContainer.scrollLeft += 0.5;

        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isDragging, isHovered]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    if (scrollRef.current) {
      setStartX(e.pageX - scrollRef.current.offsetLeft);
      setScrollLeft(scrollRef.current.scrollLeft);
      scrollRef.current.style.cursor = 'grabbing';
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 via-white to-green-50 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-green-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse gpu-accelerated"></div>
        <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-emerald-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse gpu-accelerated" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05, duration: 0.3 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full text-green-800 text-xs sm:text-sm font-bold mb-4 sm:mb-6 shadow-lg will-change-transform"
          >
            Real Talk: What Makes Us Different
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight px-2"
          >
            We Don't Treat Pain.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">
              We Eliminate Its Root Cause.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-2"
          >
            Think of your pain like a fire alarm going off. Most treatments throw water on the alarm — they silence the noise. We find where the fire actually started. That's why our results last. Available at our clinics in{' '}
            <Link to="/pain-management-delhi" className="text-green-700 hover:underline font-semibold will-change-transform">Delhi - South Extension</Link>,{' '}
            <Link to="/pain-management-kolkata" className="text-green-700 hover:underline font-semibold will-change-transform">Kolkata - Gariahat</Link>, and{' '}
            <Link to="/pain-management-panchkula" className="text-green-700 hover:underline font-semibold will-change-transform">Panchkula - Sector 11</Link>.
          </motion.p>
        </motion.div>

        <div
          className="relative w-full"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            ref={scrollRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide pb-4 cursor-grab active:cursor-grabbing gpu-accelerated"
            style={{
              scrollBehavior: 'auto',
              WebkitOverflowScrolling: 'touch'
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {[...problemSolutions, ...problemSolutions].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (index % 4) * 0.05, duration: 0.3 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-80 sm:w-96 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200 will-change-transform gpu-accelerated"
              >
                <div className="mb-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <h4 className="font-bold text-gray-600 text-sm">The Problem</h4>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.problem}</p>
                </div>

                <div className="border-t-2 border-dashed border-gray-200 my-4"></div>

                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <item.icon className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <h4 className="font-bold text-green-700 text-sm">The OPTM Solution</h4>
                  </div>
                  <p className="text-green-800 text-sm font-semibold leading-relaxed">{item.solution}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-6">
            <div className="text-sm text-gray-500 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              ← Scroll to explore solutions →
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button
            onClick={() => setIsBookingModalOpen(true)}
            className="inline-flex items-center bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-700 hover:to-emerald-700 transition-all shadow-xl transform hover:scale-105"
          >
            Book Your ₹990 Assessment — Stop Guessing, Start Healing
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
          
          <p className="mt-4 text-sm text-gray-600">
            <CheckCircle className="w-4 h-4 inline text-green-600 mr-1" />
            Includes AI Biomarker Test + Expert Consultation + Personalised Report — All for ₹990
          </p>
        </motion.div>
      </div>

      <React.Suspense fallback={null}>
        <AppointmentModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
        />
      </React.Suspense>

      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .gpu-accelerated {
          transform: translateZ(0);
          backface-visibility: hidden;
          perspective: 1000;
        }
      `}</style>
    </section>
  );
}