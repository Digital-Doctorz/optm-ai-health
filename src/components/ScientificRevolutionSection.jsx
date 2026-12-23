import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from './AppointmentModal';
import { Link } from 'react-router-dom';

export default function ScientificRevolutionSection() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  return (
    <section className="pt-0 pb-24 bg-background relative overflow-hidden">
      {/* SEO Schema for Research & Innovation + Banner Image */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          "name": "OPTM Healthcare Research & Innovation",
          "description": "Pioneering AI-driven biomarker diagnostics and phyto-molecular therapy research for chronic pain management in India",
          "founder": {
            "@type": "Physician",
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
          },
          "image": {
            "@type": "ImageObject",
            "url": "https://optmhealthcare.com/banner-1.jpeg",
            "caption": "OPTM Healthcare — non-surgical knee pain treatment with AI biomarker diagnostics and phyto-molecular therapy by Dr. Apurba Ganguly",
            "width": 1200,
            "height": 630,
            "description": "Banner showing OPTM Healthcare's approach to knee pain treatment using AI-powered diagnostics and natural phyto-molecular therapy"
          }
        })}
      </script>

      {/* Subtle Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234c1d95' fill-opacity='1'%3E%3Ccircle cx='20' cy='20' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Banner Image — responsive, SEO-tagged */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="pt-8 mb-12"
        >
          <picture>
            <source srcSet="/banner-1.jpeg" type="image/jpeg" />
            <img
              src="/banner-1.jpeg"
              alt="OPTM Healthcare — non-surgical knee pain treatment with AI biomarker diagnostics and phyto-molecular therapy by Dr. Apurba Ganguly"
              width="1200"
              height="630"
              decoding="async"
              className="w-full max-w-5xl mx-auto rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-border/50 object-cover"
              loading="lazy"
            />
          </picture>
        </motion.div>

        {/* Header - SEO Optimized */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-2 bg-primary/10 rounded-full text-primary text-sm font-bold tracking-widest uppercase mb-6 shadow-sm border border-primary/20"
          >
            {t('scientificRevolution.badge')}
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-8 leading-tight">
            <span className="block">The Science Sounds Complex.</span>
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-fixed to-secondary">
              The Results Are Simple:
            </span>
            <span className="block mt-2 text-foreground">
              We Give You A{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-600">
                Pain&#8209;Free Life.
              </span>
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Here's the thing about science — it doesn't need to be complicated to be powerful. Over <strong>35+ years of research</strong> into muscle biology, Dr. Apurba Ganguly's team investigated a core link often overlooked in routine orthopaedics: <em>chronic joint pain frequently involves surrounding muscle degeneration and inflammation, not bone structure alone.</em> Their <strong>OPTM Protocol</strong> — recognised by the <strong>Ministry of AYUSH</strong> and published in <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12694810/" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80 transition-colors">NIH-indexed international journals</a> — combines topical plant-derived phytotherapy with structured rehabilitation to support pain reduction and functional recovery without surgery or steroids (outcomes vary by condition and stage).
          </p>
        </motion.div>

        {/* Research Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          <div className="bg-card rounded-[24px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-border text-center hover:shadow-[0_10px_30px_rgba(76,29,149,0.08)] transition-all">
            <div className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4">
              120+
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">{t('scientificRevolution.highlight1Title')}</h3>
            <p className="text-muted-foreground">{t('scientificRevolution.highlight1Desc')}</p>
          </div>
          
          <div className="bg-card rounded-[24px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-border text-center hover:shadow-[0_10px_30px_rgba(76,29,149,0.08)] transition-all">
            <div className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary mb-4">
              60+
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Biomarkers Analysed</h3>
            <p className="text-muted-foreground">Inflammatory, muscle-enzyme, and joint-degradation blood markers evaluated during clinical assessment.</p>
          </div>
          
          <div className="bg-card rounded-[24px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-border text-center hover:shadow-[0_10px_30px_rgba(76,29,149,0.08)] transition-all">
            <div className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4">
              100K+
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">{t('scientificRevolution.highlight3Title')}</h3>
            <p className="text-muted-foreground">{t('scientificRevolution.highlight3Desc')}</p>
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
          <div className="bg-gradient-to-br from-primary via-primary-container to-secondary rounded-[32px] p-8 sm:p-16 text-white shadow-2xl relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full transform translate-x-32 -translate-y-32 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full transform -translate-x-32 translate-y-32 blur-2xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6">
                Skeptical? Good. We'd Rather Prove It Than Pitch It.
              </h3>
              <p className="text-primary-fixed mb-10 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
                We don't ask you to believe us. We ask you to come in for an assessment, let our AI run 60+ biomarker tests on your blood, and see with your own eyes what's actually driving your pain. Then we'll talk. Most patients walk out of that first session understanding their body better than they have in years — and finally feeling hope.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button 
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full sm:w-auto bg-white text-primary px-10 py-5 rounded-[16px] font-bold text-lg hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
                >
                  {t('scientificRevolution.ctaButton1')}
                </button>
                <Link
                  to="/research"
                  className="w-full sm:w-auto border-2 border-white/80 text-white px-10 py-5 rounded-[16px] font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm inline-flex items-center justify-center"
                >
                  {t('scientificRevolution.ctaButton2')}
                </Link>
              </div>

              {/* Trust Keywords */}
              <div className="flex flex-wrap justify-center items-center gap-6 mt-10 text-primary-fixed text-sm font-medium">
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
          <p>Clinical Studies Listed in Indexed Journals (NIH), Honoured with 'Rose of Paracelsus' by EMA, Recognised by the Ministry of AYUSH, Government of India</p>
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