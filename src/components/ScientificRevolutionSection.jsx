import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from './AppointmentModal';
import { Link } from 'react-router-dom';

export default function ScientificRevolutionSection() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 via-white to-green-50 relative overflow-hidden">
      {/* SEO Schema for Research & Innovation */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          "name": "OPTM Healthcare Research & Innovation",
          "description": "Pioneering AI-driven biomarker diagnostics and phyto-molecular therapy research for chronic pain management in India",
          "founder": {
            "@type": "Person",
            "name": "Dr. Apurba Ganguly",
            "description": "Leading researcher in biomarker diagnostics and natural pain management solutions",
            "award": ["Rose of Paracelsus by EMA", "Ministry of AYUSH Recognition"],
            "alumniOf": "Advanced Biochemistry Research"
          },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Revolutionary Pain Management Research",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "MedicalProcedure", 
                  "name": "AI Biomarker Diagnostics",
                  "description": "Advanced muscle aging and pain root cause analysis"
                }
              }
            ]
          }
        })}
      </script>

      {/* Subtle Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-green-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.1'%3E%3Ccircle cx='20' cy='20' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header - SEO Optimized */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100/80 to-green-100/80 backdrop-blur-sm rounded-full text-blue-800 text-sm font-bold mb-6 border border-blue-200/50"
          >
            {t('scientificRevolution.badge')}
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="block">The Science Sounds Complex.</span>
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600">
              The Results Are Simple:
            </span>
            <span className="block mt-1 text-gray-900">
              We Give You A{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">
                Pain&#8209;Free Life.
              </span>
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Here's the thing about science — it doesn't need to be complicated to be powerful. Over <strong>35+ years of research</strong> into muscle biology, Dr. Apurba Ganguly's team cracked a code that mainstream medicine was too busy to look for: <em>chronic pain almost always starts in your muscles, not your joints.</em> Their breakthrough <strong>OPTM Protocol</strong> — recognised by the <strong>Ministry of AYUSH</strong> and published in <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12694810/" target="_blank" rel="noopener noreferrer" className="text-green-700 underline hover:text-green-800">NIH-indexed international journals</a> — uses plant-derived molecules to literally rebuild what your body has been losing. No scalpels. No steroids. Just biology doing what it was always meant to do.
          </p>
        </motion.div>

        {/* Research Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 mb-3">
              120+
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{t('scientificRevolution.highlight1Title')}</h3>
            <p className="text-gray-600 text-sm">{t('scientificRevolution.highlight1Desc')}</p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 mb-3">
              97%
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{t('scientificRevolution.highlight2Title')}</h3>
            <p className="text-gray-600 text-sm">{t('scientificRevolution.highlight2Desc')}</p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 mb-3">
              100K+
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{t('scientificRevolution.highlight3Title')}</h3>
            <p className="text-gray-600 text-sm">{t('scientificRevolution.highlight3Desc')}</p>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-blue-700 via-green-700 to-emerald-700 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 sm:w-64 sm:h-64 bg-white/10 rounded-full transform translate-x-16 sm:translate-x-32 -translate-y-16 sm:-translate-y-32"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-48 sm:h-48 bg-white/10 rounded-full transform -translate-x-12 sm:-translate-x-24 translate-y-12 sm:translate-y-24"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
                Skeptical? Good. We'd Rather Prove It Than Pitch It.
              </h3>
              <p className="text-blue-100 mb-8 text-lg max-w-3xl mx-auto">
                We don't ask you to believe us. We ask you to come in for ₹990, let our AI run 40+ biomarker tests on your blood, and see with your own eyes what's actually driving your pain. Then we'll talk. Most patients walk out of that first session understanding their body better than they have in years — and finally feeling hope.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
                >
                  {t('scientificRevolution.ctaButton1')}
                </button>
                <Link
                  to="/Research"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm inline-flex items-center justify-center"
                >
                  {t('scientificRevolution.ctaButton2')}
                </Link>
              </div>

              {/* Trust Keywords */}
              <div className="flex flex-wrap justify-center items-center gap-6 mt-8 text-blue-100 text-sm">
                <span>✅ {t('scientificRevolution.trust1')}</span>
                <span>✅ {t('scientificRevolution.trust2')}</span>
                <span>✅ {t('scientificRevolution.trust3')}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hidden SEO Content for Keywords */}
        <div className="sr-only">
          <h3>Advanced Pain Management Research in India</h3>
          <p>Dr. Apurba Ganguly's breakthrough research focuses on:</p>
          <ul>
            <li>AI-powered biomarker diagnostics for chronic pain</li>
            <li>Development of novel phytoactive-molecules for natural pain relief</li>
            <li>Cartilage biology with emphasis on regeneration pathways</li>
            <li>Non-surgical treatment protocols for musculoskeletal disorders</li>
            <li>Advanced muscle aging analysis and regenerative therapy</li>
          </ul>
          <h3>International Recognition and Accolades</h3>
          <p>Clinical Studies Listed in Indexed Journals (NIH), Honoured with 'Rose of Paracelsus' by EMA, Accredited by Ministry of AYUSH Government of India</p>
          <h3>Research Team Excellence</h3>
          <p>Dr. Apurba Ganguly PhD Biochemistry, Dr. Dipti R. Kamath MBES MROEM, Dr. Chirag Dilal MS ORTHD leading India's most advanced pain management research</p>
        </div>
      </div>

      <React.Suspense fallback={null}>
        <AppointmentModal 
          isOpen={isBookingModalOpen} 
          onClose={() => setIsBookingModalOpen(false)} 
        />
      </React.Suspense>
    </section>
  );
}