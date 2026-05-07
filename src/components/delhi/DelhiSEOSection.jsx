import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Stethoscope, Heart, Shield } from 'lucide-react';
import { useLanguage } from '@/components/hooks/useLanguage';
import { createPageUrl } from '@/utils';

const seoKeywords = [
  { keyword: "Delhi osteoarthritis clinic", page: "delhi-osteoarthritis-clinic", icon: Heart },
  { keyword: "best slipped disc treatment Delhi", page: "best-slipped-disc-treatment-delhi", icon: Shield },
  { keyword: "knee joint degeneration therapy Delhi", page: "knee-joint-degeneration-therapy-delhi", icon: Stethoscope },
  { keyword: "PCOS natural treatment Delhi", page: "pcos-natural-treatment-delhi", icon: Target },
  { keyword: "varicose vein relief South Extension", page: "varicose-vein-relief-delhi", icon: Heart },
  { keyword: "urinary incontinence clinic Delhi", page: "urinary-incontinence-clinic-delhi", icon: Shield },
  { keyword: "frozen shoulder therapy South Delhi", page: "frozen-shoulder-therapy-delhi", icon: Stethoscope },
  { keyword: "fibrosis treatment Delhi", page: "fibrosis-treatment-delhi", icon: Target },
  { keyword: "migraine specialist Delhi", page: "migraine-specialist-delhi", icon: Heart },
  { keyword: "chronic back pain treatment Delhi", page: "chronic-back-pain-treatment-delhi", icon: Shield },
  { keyword: "clinic for ankle heel spur Delhi", page: "clinic-for-ankle-heel-spur-delhi", icon: Stethoscope },
  { keyword: "rheumatoid arthritis relief Delhi", page: "rheumatoid-arthritis-relief-delhi", icon: Target }
];

const half = Math.ceil(seoKeywords.length / 2);
const topRowKeywords = [...seoKeywords.slice(0, half), ...seoKeywords.slice(0, half)];
const bottomRowKeywords = [...seoKeywords.slice(half), ...seoKeywords.slice(half)];

export default function DelhiSEOSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            {t('pageContent.specializedTreatmentsDelhi')}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            {t('pageContent.specializedSubtitleDelhi')}
          </p>
        </motion.div>

        <div className="group space-y-4 md:space-y-6">
          {/* Top Row - Scrolls Right with Manual Scroll */}
          <div 
            className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            <div className="flex animate-scroll-right-fast group-hover:pause space-x-4 md:space-x-6 min-w-max">
              {topRowKeywords.map((item, index) => (
                <motion.div
                  key={`top-${item.page}-${index}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: (index % (seoKeywords.length / 2)) * 0.1 }}
                  className="w-[45vw] sm:w-[30vw] md:w-[22vw] lg:w-[18vw] flex-shrink-0"
                >
                  <Link
                    to={createPageUrl(item.page)}
                    className="group/card block bg-slate-50 rounded-xl p-4 h-full shadow-md hover:shadow-xl border border-slate-100 hover:border-orange-300 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-lg p-3 group-hover/card:scale-110 transition-transform">
                        <item.icon className="w-6 h-6 text-orange-600" />
                      </div>
                      <h3 className="text-sm md:text-base font-bold text-gray-800 leading-tight group-hover/card:text-orange-700 line-clamp-2">
                        {item.keyword.replace(/Delhi|South Extension|South Delhi/gi, '').trim()}
                      </h3>
                    </div>
                    <div className="flex items-center justify-center text-sm font-semibold text-orange-600 group-hover/card:text-orange-700 transition-colors mt-3">
                      {t('pageContent.learnMore')}
                      <ArrowRight className="w-4 h-4 ml-2 transform group-hover/card:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Row - Scrolls Left with Manual Scroll */}
          <div 
            className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            <div className="flex animate-scroll-left-fast group-hover:pause space-x-4 md:space-x-6 min-w-max">
              {bottomRowKeywords.map((item, index) => (
                <motion.div
                  key={`bottom-${item.page}-${index}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: (index % (seoKeywords.length / 2)) * 0.1 }}
                  className="w-[45vw] sm:w-[30vw] md:w-[22vw] lg:w-[18vw] flex-shrink-0"
                >
                  <Link
                    to={createPageUrl(item.page)}
                    className="group/card block bg-slate-50 rounded-xl p-4 h-full shadow-md hover:shadow-xl border border-slate-100 hover:border-orange-300 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-lg p-3 group-hover/card:scale-110 transition-transform">
                        <item.icon className="w-6 h-6 text-orange-600" />
                      </div>
                      <h3 className="text-sm md:text-base font-bold text-gray-800 leading-tight group-hover/card:text-orange-700 line-clamp-2">
                        {item.keyword.replace(/Delhi|South Extension|South Delhi/gi, '').trim()}
                      </h3>
                    </div>
                    <div className="flex items-center justify-center text-sm font-semibold text-orange-600 group-hover/card:text-orange-700 transition-colors mt-3">
                      {t('pageContent.learnMore')}
                      <ArrowRight className="w-4 h-4 ml-2 transform group-hover/card:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-scroll-left-fast {
          animation: scroll 60s linear infinite;
        }
        .animate-scroll-right-fast {
          animation: scroll 60s linear infinite reverse;
        }
        .group:hover .animate-scroll-left-fast,
        .group:hover .animate-scroll-right-fast {
          animation-play-state: paused;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .cursor-grab {
          cursor: grab;
        }
        .cursor-grab:active {
          cursor: grabbing;
        }
      `}</style>
    </section>
  );
}