import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, TrendingUp, Shield, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import AppointmentModal from '@/components/AppointmentModal';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';
import { useLanguage } from '../components/hooks/useLanguage';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '../components/MedicalAuthorByline';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import SEOOptimizer from '../components/SEOOptimizer';

export default function CervicalSpondylosisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const { t, language } = useLanguage();

  const pageTitle = "Cervical Spondylosis Treatment Without Surgery | OPTM Healthcare";
  const metaDescription = "Non-surgical cervical spondylosis treatment with AI-guided diagnostics. 93% success rate. Relief from neck pain, stiffness, and numbness without surgery.";
  const keywords = "cervical spondylosis treatment, neck pain relief, non-surgical spine treatment, cervical spondylosis reversal, avoid neck surgery";

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Cervical Spondylosis Treatment",
    "description": "Non-surgical treatment for cervical spondylosis using AI diagnostics and natural phytotherapy.",
    "medicalAudience": {
      "@type": "MedicalAudience",
      "audienceType": "Patient"
    }
  };

  const faqData = [
    { question: "Can cervical spondylosis be reversed without surgery?", answer: "Yes. With our AI-guided approach, 93% of cervical spondylosis patients experience significant improvement without surgery. Early intervention yields the best outcomes." },
    { question: "How long does non-surgical cervical spondylosis treatment take?", answer: "Most patients notice pain relief within 2-3 weeks of starting treatment. Full restoration of neck function typically takes 8-12 weeks." },
    { question: "What causes cervical spondylosis?", answer: "Cervical spondylosis is caused by age-related wear and tear of the cervical spine, but muscle imbalances, poor posture, and repetitive strain accelerate the condition significantly." },
    { question: "Is cervical spondylosis treatment safe for older adults?", answer: "Yes. Our natural, non-invasive protocol is particularly suitable for older adults who may not be candidates for surgery. We always conduct a full biomarker assessment first." },
  ];

  useEffect(() => {
    document.title = `${t('cervicalSpondylosis.name')} | OPTM Healthcare`;const metaDescription = document.querySelector('meta[name="description"]');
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
    <>
      <SEOPageOptimizer title={pageTitle} description={metaDescription} keywords={keywords} />
      <SEOOptimizer 
        page={{ name: "Cervical Spondylosis", url: "/CervicalSpondylosis" }}
        customSchema={pageSchema}
        faqData={faqData}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Spine Pain", url: "/SpinePainTreatment" },
        { name: "Cervical Spondylosis", url: "/CervicalSpondylosis" }
      ]} />
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">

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
              {t('cervicalSpondylosis.heroTitle')}
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              {t('cervicalSpondylosis.heroSubtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = 'tel:+919555955595'}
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
                {t('cervicalSpondylosis.sectionTitle')}
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed" dangerouslySetInnerHTML={{ __html: t('cervicalSpondylosis.sectionDesc') }} />
              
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
              {t('cervicalSpondylosis.ctaTitle')}
            </h2>
            <p className="text-purple-100 text-lg mb-6 max-w-2xl mx-auto">
              {t('cervicalSpondylosis.ctaDesc')}
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              {t('common.bookAssessment')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.question}
                  <span className="text-purple-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Related conditions</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/SpinePainTreatment", "Spine Pain Treatment"], ["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/non-surgical-pain-management", "Non-Surgical Pain Management"], ["/FibrosisTherapy", "Fibrosis Therapy"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-100 border border-purple-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Author Byline */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalAuthorByline
          lastUpdated="2026-05-01"
          nextReviewDue="2026-08-01"
          readTime="5 min"
        />
      </div>
    </>
  );
}