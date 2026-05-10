import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, TrendingUp, Shield, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import AppointmentModal from '@/components/AppointmentModal';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';
import { useLanguage } from '../components/hooks/useLanguage';

export default function CervicalSpondylosisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = `${t('cervicalSpondylosis.name')} | OPTM Healthcare`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t('cervicalSpondylosis.metaTitle'));
    }
  }, [language, t]);

  const successMetrics = [
    { icon: TrendingUp, label: t('cervicalSpondylosis.metrics.successRate.label'), value: "93%", description: t('cervicalSpondylosis.metrics.successRate.desc') },
    { icon: Users, label: t('cervicalSpondylosis.metrics.patients.label'), value: "8,500+", description: t('cervicalSpondylosis.metrics.patients.desc') },
    { icon: Activity, label: t('cervicalSpondylosis.metrics.relief.label'), value: `2-3 ${t('common.weeks')}`, description: t('cervicalSpondylosis.metrics.relief.desc') },
    { icon: Shield, label: t('cervicalSpondylosis.metrics.sideEffects.label'), value: t('common.zero'), description: t('cervicalSpondylosis.metrics.sideEffects.desc') }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Hero Section */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center px-6 py-3 bg-purple-100 rounded-full text-purple-800 text-sm font-bold mb-6">
              <Award className="w-5 h-5 mr-2" />
              {t('cervicalSpondylosis.badge')}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              That Neck Pain, Headache, and Tingling in Your Arms? It's Not "Just Stress." And It Won't Go Away on Its Own.
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Cervical spondylosis affects 85% of people over 60 — but increasingly hits people in their 30s and 40s who sit at desks for hours. The standard advice? "Rest, take ibuprofen, do some stretching." That's why you're still in pain months later. We go deeper — 40+ biomarkers, muscle-age analysis, and phytomolecular therapy that actually repairs the tissue. 93% of our patients avoid surgery entirely.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-gradient-to-r from-purple-700 to-pink-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-800 hover:to-pink-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                {t('common.bookAssessment')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <Link
                to={createPageUrl("OurProcess")}
                className="border-2 border-purple-700 text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all duration-300 flex items-center justify-center"
              >
                {t('common.learnMore')}
              </Link>
            </div>

            {/* Success Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {successMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <metric.icon className="w-6 h-6 text-purple-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-purple-700 mb-1">{metric.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{metric.label}</div>
                  <div className="text-xs text-gray-600">{metric.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Patient Reality Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                "It's Just Wear and Tear." The Most Expensive Lie Your Doctor Tells You.
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Here's the thing — yes, some degeneration happens with age. But "wear and tear" isn't a treatment plan, it's a dismissal. What nobody investigates is <em>why</em> your cervical spine is degenerating faster than it should, why the muscles supporting it are weakening, and why the inflammation is so persistent. Until you answer those questions, you're just managing symptoms forever.
              </p>

              <div className="space-y-4 mb-8">
                {Array.isArray(t('cervicalSpondylosis.strugglePoints.items')) && t('cervicalSpondylosis.strugglePoints.items').map((pain, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <p className="text-gray-700">{pain}</p>
                  </div>
                ))}
              </div>

              <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
                <p className="text-purple-900 font-semibold">
                  {t('cervicalSpondylosis.strugglePoints.truth')}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80"
                alt="Patient suffering from cervical spondylosis"
                className="rounded-2xl shadow-2xl"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEO Content Block */}
      <ConditionPageSEOContent condition="cervicalSpondylosis" />

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-700 to-pink-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Your Neck Was Built to Last 100 Years. Let's Help It Do That.
            </h2>
            <p className="text-purple-100 text-lg mb-6 max-w-2xl mx-auto">
              One AI biomarker session reveals the exact cellular drivers of your cervical pain — inflammation markers, muscle enzyme levels, cartilage degradation signals. Then we build a treatment plan around your biology. Not a generic protocol. Your plan. For ₹990.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              {t('common.bookAssessment')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}