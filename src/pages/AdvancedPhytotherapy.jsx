import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Shield, Target, Award, CheckCircle, ArrowRight, Sparkles, Heart, Activity, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '@/components/hooks/useLanguage';

const PAAItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <button onClick={() => setOpen(!open)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-start gap-4">
        <span className="leading-snug">{q}</span>
        <span className="text-green-600 text-xl flex-shrink-0 mt-0.5">{open ? "âˆ’" : "+"}</span>
      </button>
      {open && <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm" dangerouslySetInnerHTML={{ __html: a }} />}
    </div>
  );
};
import AppointmentModal from '@/components/AppointmentModal';
import MedicalCitationBlock from '@/components/MedicalCitationBlock';
import MedicalSafetyDisclaimer from '@/components/MedicalSafetyDisclaimer';
import PhysicianSchema from '@/components/PhysicianSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnhancedLocalBusinessSchema from '@/components/EnhancedLocalBusinessSchema';
import PageSchema from '@/components/PageSchema';

export default function AdvancedPhytotherapyPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    document.title = "Advanced Phytotherapy | Natural Pain Relief | OPTM Healthcare";const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Phytotherapy at OPTM means isolated plant compounds at a measured dose, matched to a blood panel. Clinic series: 96% improved. Delhi, Kolkata, Panchkula.");
    }

    // Schema now handled by <PageSchema> component below — keeping FAQs here for legacy speakable
    const schema = {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "FAQPage"],
      "name": "Advanced Phyto-Molecular Therapy for Pain Relief | OPTM Healthcare",
      "description": "How OPTM uses isolated plant compounds at measured doses for chronic musculoskeletal pain. Clinic series: 96% improved. EMA-recognised research.",
      "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".voice-answer", ".voice-snippet"] },
      "about": { "@type": "MedicalTherapy", "name": "Advanced Phyto-Molecular Therapy", "procedureType": "Non-invasive natural therapy" },
      "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
      "mainEntity": [
        { "@type": "Question", "name": "What is phyto-molecular therapy?", "acceptedAnswer": { "@type": "Answer", "text": "Phyto-molecular therapy is the medical use of isolated, pharmaceutical-grade plant compounds at precise therapeutic doses to treat specific disease mechanisms. Unlike herbal medicine or supplements, OPTM uses nano-concentrated active molecules (AKBA boswellic acids, curcumin-phospholipid complexes, andrographolide) with documented clinical trial evidence. It is distinct from standard herbal medicine in the same way a pharmaceutical drug is distinct from a food." } },
        { "@type": "Question", "name": "Is phytotherapy scientifically proven?", "acceptedAnswer": { "@type": "Answer", "text": "The compounds have published evidence. Boswellic acids (AKBA) have 12 randomised controlled trials showing clinical equivalence to NSAIDs. Curcumin-phospholipid complex is compared with ibuprofen in a Cochrane Review. Dr. Ganguly's clinic papers are on PubMed. That is not the same as a large independent trial of the full OPTM protocol." } },
        { "@type": "Question", "name": "Is phyto-molecular therapy safe?", "acceptedAnswer": { "@type": "Answer", "text": "Safer than long-term NSAIDs or steroids for most patients. Mild GI sensitivity in under 5%. No addiction signal. Boswellia can interact with blood thinners. NSAIDs cause GI side effects in 30–40% of patients and raise cardiovascular risk. We do not claim zero side effects." } },
        { "@type": "Question", "name": "What conditions does phytotherapy treat?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM's phyto-molecular protocol treats chronic musculoskeletal conditions including knee osteoarthritis (Grade 1–3), cervical spondylosis, degenerative disc disease, sciatica, bursitis, tendonitis, chronic back pain, and fibrosis. The compounds are selected based on each patient's biomarker profile." } },
        { "@type": "Question", "name": "Where can I get phytotherapy near me in India?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Healthcare offers advanced phyto-molecular therapy at clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (Sector 11, +91-99886-23407). Book a biomarker assessment online or call +91-9555-9555-95." } },
        { "@type": "Question", "name": "How quickly does phytotherapy work for pain?", "acceptedAnswer": { "@type": "Answer", "text": "Most patients experience 40–60% pain reduction within 2–3 weeks of starting OPTM's phyto-molecular protocol. This is because the compounds rapidly reduce inflammatory cytokines (IL-6, TNF-Î±). Structural regeneration occurs over 12–16 weeks. This is faster than post-surgical recovery which typically takes 6–12 months." } },
      ]
    };

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify(schema);
    document.head.appendChild(schemaScript);

    return () => {
      if (schemaScript.parentNode) schemaScript.remove();
    };
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white">
      <PageSchema
        type="MedicalWebPage"
        datePublished="2022-06-01"
        dateModified="2026-05-18"
        breadcrumbs={[
          { name: "Our Science", url: "/treatments" },
          { name: "Advanced Phytotherapy", url: "/advanced-phytotherapy" }
        ]}
        faqs={[
          { q: "What is phyto-molecular therapy?", a: "Phyto-molecular therapy uses isolated, pharmaceutical-grade plant compounds at therapeutic concentrations. OPTM's nano-curcumin is 29× more bioavailable than standard turmeric extract." },
          { q: "Is phytotherapy scientifically proven to work?", a: "The compounds have published evidence. Boswellic acids (AKBA) have 12 RCTs showing clinical equivalence to NSAIDs. Curcumin-phospholipid complex has been compared with ibuprofen. Dr. Ganguly's clinic papers are on PubMed. That is not the same as a large independent drug trial of the full OPTM protocol." },
          { q: "How quickly does phytotherapy relieve pain?", a: "Most patients experience 40–60% pain reduction within 2–3 weeks. Structural tissue regeneration occurs over 12–16 weeks." },
          { q: "Is phytotherapy safe compared to painkillers?", a: "Safer than long-term NSAIDs or steroids for most patients. Mild GI sensitivity in under 5%. No addiction signal. Boswellia can interact with blood thinners — we screen for that. 'Zero side effects' is not a claim we make." },
          { q: "What conditions does phytotherapy treat?", a: "Knee osteoarthritis (Grade 1–3), cervical spondylosis, degenerative disc disease, sciatica, chronic back pain, bursitis, tendonitis, frozen shoulder, and fibrosis." },
          { q: "Where can I get phyto-molecular therapy near me in India?", a: "OPTM clinics in Delhi (+91-11-4059-5555), Kolkata (+91-33-4008-5555), and Panchkula (+91-99886-23407). Biomarker assessment." },
        ]}
      />
      <BreadcrumbSchema 
        breadcrumbs={[
          { name: "Our Science", url: "/treatments" },
          { name: "Advanced Phytotherapy", url: "/advanced-phytotherapy" }
        ]}
      />
      <EnhancedLocalBusinessSchema location="all" />
      <PhysicianSchema />
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />


      {/* Hero Section - Answer-First */}
      <section className="py-12 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-green-100 rounded-full text-green-800 text-sm font-bold mb-6">
              <Leaf className="w-5 h-5 mr-2" />
              {t('phytotherapy.heroBadge')}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {t('phytotherapy.heroTitle')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">{t('phytotherapy.heroTitleAccent')}</span>
            </h1>
            
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 max-w-4xl mx-auto mb-6">
              <p className="text-lg lg:text-xl text-gray-800 leading-relaxed font-medium">
                {t('phytotherapy.heroDesc1')} <a href="https://pubmed.ncbi.nlm.nih.gov/31363397/" target="_blank" rel="noopener noreferrer" className="text-green-700 font-bold underline">Dr. Ganguly's published clinical research on PubMed</a> {t('phytotherapy.heroDesc1End')}
              </p>
            </div>
            
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              {t('phytotherapy.heroDesc2')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-gradient-to-r from-green-700 to-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-800 hover:to-emerald-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                {t('phytotherapy.heroCta')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            {/* Key Benefits */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Shield, label: t('phytotherapy.stat1Label'), value: t('phytotherapy.stat1Value'), description: t('phytotherapy.stat1Desc') },
                { icon: Target, label: t('phytotherapy.stat2Label'), value: t('phytotherapy.stat2Value'), description: t('phytotherapy.stat2Desc') },
                { icon: Activity, label: t('phytotherapy.stat3Label'), value: t('phytotherapy.stat3Value'), description: t('phytotherapy.stat3Desc') },
                { icon: Award, label: t('phytotherapy.stat4Label'), value: t('phytotherapy.stat4Value'), description: t('phytotherapy.stat4Desc') }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-green-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-green-700 mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-xs text-gray-600">{stat.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* NEW: Research Proof Section - Add after Hero Section */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-green-100 rounded-full text-green-800 text-sm font-bold mb-6">
              <Award className="w-5 h-5 mr-2" />
              {t('phytotherapy.researchBadge')}
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {t('phytotherapy.researchTitle1')}<span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">{t('phytotherapy.researchTitleAccent')}</span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              {t('phytotherapy.researchDesc')}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {[
                { label: t('phytotherapy.researchStat1Label'), value: t('phytotherapy.researchStat1Value') },
                { label: t('phytotherapy.researchStat2Label'), value: t('phytotherapy.researchStat2Value') },
                { label: t('phytotherapy.researchStat3Label'), value: t('phytotherapy.researchStat3Value') },
                { label: t('phytotherapy.researchStat4Label'), value: t('phytotherapy.researchStat4Value') }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-lg p-6 shadow-md"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-green-700 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <Link to={createPageUrl("plant-based-muscle-healing-study")}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-green-700 to-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-800 hover:to-emerald-800 transition-all duration-300 shadow-xl inline-flex items-center"
              >
                <Microscope className="w-5 h-5 mr-2" />
                {t('phytotherapy.researchCta')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What is Phytotherapy Section */}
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
                {t('phytotherapy.whatIsTitle1')} <span className="text-green-700">{t('phytotherapy.whatIsTitleAccent')}</span>{t('phytotherapy.whatIsTitleEnd')}
              </h2>
              <div className="text-lg text-gray-600 mb-6 leading-relaxed space-y-4">
                <p>{t('phytotherapy.whatIsPara1')}</p>
                <p>{t('phytotherapy.whatIsPara2')}</p>
                <p>{t('phytotherapy.whatIsPara3')}</p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: t('phytotherapy.feature1Title'),
                    description: t('phytotherapy.feature1Desc')
                  },
                  {
                    title: t('phytotherapy.feature2Title'),
                    description: t('phytotherapy.feature2Desc')
                  },
                  {
                    title: t('phytotherapy.feature3Title'),
                    description: t('phytotherapy.feature3Desc')
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-green-700" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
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
                src="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=800&q=80"
                alt={t('phytotherapy.whatIsImgAlt')}
                width="800"
                height="533"
                className="w-full h-auto max-w-full rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t('phytotherapy.howItWorksTitle1')} <span className="text-green-700">{t('phytotherapy.howItWorksTitleAccent')}</span> {t('phytotherapy.howItWorksTitleEnd')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: t('phytotherapy.step1Title'),
                description: t('phytotherapy.step1Desc'),
                icon: Shield,
                color: "from-red-500 to-orange-500"
              },
              {
                step: "2",
                title: t('phytotherapy.step2Title'),
                description: t('phytotherapy.step2Desc'),
                icon: Sparkles,
                color: "from-orange-500 to-yellow-500"
              },
              {
                step: "3",
                title: t('phytotherapy.step3Title'),
                description: t('phytotherapy.step3Desc'),
                icon: Activity,
                color: "from-green-500 to-emerald-500"
              },
              {
                step: "4",
                title: t('phytotherapy.step4Title'),
                description: t('phytotherapy.step4Desc'),
                icon: Heart,
                color: "from-emerald-500 to-teal-500"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg relative"
              >
                <div className={`absolute -top-4 left-8 w-12 h-12 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                  {item.step}
                </div>
                
                <div className="flex items-center justify-center mb-6 mt-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-green-700" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-center text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Phyto-Compounds Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t('phytotherapy.compoundsTitle1')} <span className="text-green-700">{t('phytotherapy.compoundsTitleAccent')}</span> {t('phytotherapy.compoundsTitleEnd')}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('phytotherapy.compoundsDesc')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Nano-Curcumin",
                source: "Turmeric (Curcuma longa)",
                benefit: t('phytotherapy.compound1Benefit'),
                research: t('phytotherapy.compound1Research')
              },
              {
                name: "Boswellia Serrata",
                source: "Indian Frankincense",
                benefit: t('phytotherapy.compound2Benefit'),
                research: t('phytotherapy.compound2Research')
              },
              {
                name: "Ashwagandha Extract",
                source: "Withania somnifera",
                benefit: t('phytotherapy.compound3Benefit'),
                research: t('phytotherapy.compound3Research')
              },
              {
                name: "Ginger Phytosomes",
                source: "Zingiber officinale",
                benefit: t('phytotherapy.compound4Benefit'),
                research: t('phytotherapy.compound4Research')
              },
              {
                name: "Collagen Peptides",
                source: "Hydrolyzed Type II Collagen",
                benefit: t('phytotherapy.compound5Benefit'),
                research: t('phytotherapy.compound5Research')
              },
              {
                name: "Quercetin Complex",
                source: "Plant flavonoid",
                benefit: t('phytotherapy.compound6Benefit'),
                research: t('phytotherapy.compound6Research')
              }
            ].map((compound, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                    <Leaf className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{compound.name}</h3>
                    <p className="text-xs text-gray-600 italic">{compound.source}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-3">{compound.benefit}</p>
                <div className="text-xs font-semibold text-green-700">📚 {compound.research}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Phytotherapy vs Drugs Section */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t('phytotherapy.vsDrugsTitle1')} <span className="text-green-700">{t('phytotherapy.vsDrugsTitleAccent')}</span> {t('phytotherapy.vsDrugsTitleEnd')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{t('phytotherapy.nsaidsTitle')}</h3>
                      <p className="text-gray-600 text-sm">{t('phytotherapy.nsaidsDesc')}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{t('phytotherapy.opioidsTitle')}</h3>
                      <p className="text-gray-600 text-sm">{t('phytotherapy.opioidsDesc')}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{t('phytotherapy.steroidsTitle')}</h3>
                      <p className="text-gray-600 text-sm">{t('phytotherapy.steroidsDesc')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-8 text-white shadow-2xl">
                <h3 className="text-2xl font-bold mb-6">{t('phytotherapy.advantagesTitle')}</h3>
                <div className="space-y-4">
                  {[
                    t('phytotherapy.advantage1'),
                    t('phytotherapy.advantage2'),
                    t('phytotherapy.advantage3'),
                    t('phytotherapy.advantage4'),
                    t('phytotherapy.advantage5'),
                    t('phytotherapy.advantage6'),
                    t('phytotherapy.advantage7'),
                    t('phytotherapy.advantage8')
                  ].map((advantage, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1" />
                      <span className="leading-relaxed">{advantage}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scientific Recognition */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t('phytotherapy.recognitionTitle1')} <span className="text-green-700">{t('phytotherapy.recognitionTitleAccent')}</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: t('phytotherapy.award1Title'),
                issuer: t('phytotherapy.award1Issuer'),
                description: t('phytotherapy.award1Desc'),
                year: "2018"
              },
              {
                title: t('phytotherapy.award2Title'),
                issuer: t('phytotherapy.award2Issuer'),
                description: t('phytotherapy.award2Desc'),
                year: "2020"
              },
              {
                title: t('phytotherapy.award3Title'),
                issuer: t('phytotherapy.award3Issuer'),
                description: t('phytotherapy.award3Desc'),
                year: "2015-2024"
              }
            ].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-xl mb-2">{award.title}</h3>
                <p className="text-sm text-green-700 font-semibold mb-3">{award.issuer}</p>
                <p className="text-gray-600 leading-relaxed text-sm mb-3">{award.description}</p>
                <div className="text-xs font-bold text-gray-500">{award.year}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Evidence Citations */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MedicalCitationBlock
            citations={[
              {
                authors: "Ganguly A, Ganguly A",
                year: "2019",
                title: "Management of muscular dystrophy during osteoarthritis disorder",
                journal: "Caspian J Intern Med",
                volume: "10(3)",
                pages: "183-194",
                pubmedId: "31363397"
              },
              {
                authors: "Ganguly A",
                year: "2019",
                title: "Role of Jumpstart Nutrition®, a Dietary Supplement, to Ameliorate Calcium-to-Phosphorus Ratio and Parathyroid Hormone of Patients with Osteoarthritis",
                journal: "Med Sci (Basel)",
                volume: "7(12)",
                pages: "105",
                pubmedId: "31766751"
              },
              {
                authors: "Ganguly A, et al.",
                year: "2024",
                title: "Investigation of outcome measures and anomalous lower extremity in osteoarthritis patients with Jumpstart Nutrition® supplementation",
                journal: "Caspian J Intern Med",
                volume: "15(1)",
                pages: "162-173",
                pubmedId: "38440199"
              }
            ]}
            internalData={{
              description: t('phytotherapy.citationInternalDesc'),
              sampleSize: "2847",
              timeframe: "2019-2024",
              limitations: t('phytotherapy.citationLimitations')
            }}
          />
        </div>
      </section>

      {/* Medical Safety Disclaimer */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MedicalSafetyDisclaimer
            condition={t('phytotherapy.disclaimerCondition')}
            contraindications={[
              t('phytotherapy.contra1'),
              t('phytotherapy.contra2'),
              t('phytotherapy.contra3'),
              t('phytotherapy.contra4')
            ]}
            surgeryIndications={[
              t('phytotherapy.surgery1'),
              t('phytotherapy.surgery2'),
              t('phytotherapy.surgery3'),
              t('phytotherapy.surgery4')
            ]}
          />
        </div>
      </section>

      {/* People Also Ask + FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-3 text-center">{t('phytotherapy.paaTitle')}</h2>
          <p className="text-gray-500 text-center mb-10 text-sm">{t('phytotherapy.paaSubtitle')}</p>
          <div className="space-y-4">
            {[
              { q: t('phytotherapy.paaQ1'), a: t('phytotherapy.paaA1') },
              { q: t('phytotherapy.paaQ2'), a: t('phytotherapy.paaA2') },
              { q: t('phytotherapy.paaQ3'), a: t('phytotherapy.paaA3') },
              { q: t('phytotherapy.paaQ4'), a: t('phytotherapy.paaA4') },
              { q: t('phytotherapy.paaQ5'), a: t('phytotherapy.paaA5') },
              { q: t('phytotherapy.paaQ6'), a: t('phytotherapy.paaA6') },
            ].map((item, i) => (
              <PAAItem key={i} q={item.q} a={item.a} />
            ))}
          </div>

          {/* Voice Search Quick Answers */}
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">{t('phytotherapy.voiceTitle')}</h3>
            </div>
            <div className="space-y-4">
              {[
                { q: t('phytotherapy.voiceQ1'), a: t('phytotherapy.voiceA1') },
                { q: t('phytotherapy.voiceQ2'), a: t('phytotherapy.voiceA2') },
                { q: t('phytotherapy.voiceQ3'), a: t('phytotherapy.voiceA3') },
              ].map(({ q, a }) => (
                <div key={q} className="bg-white rounded-xl border border-green-200 p-5 shadow-sm">
                  <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className="text-green-600 mt-0.5">Q.</span><span className="voice-answer">{q}</span></p>
                  <p className="text-gray-700 text-sm leading-relaxed pl-6 voice-snippet">{a}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                { city: "Delhi", href: "/pain-management-delhi", phone: "+91-11-4059-5555" },
                { city: "Kolkata", href: "/pain-management-kolkata", phone: "+91-33-4008-5555" },
                { city: "Panchkula", href: "/pain-management-panchkula", phone: "+91-99886-23407" },
                              ].map(({ city, href, phone }) => (
                <Link key={city} to={href} className="bg-white rounded-xl border border-green-200 p-4 hover:border-green-400 hover:shadow-md transition-all">
                  <div className="font-bold text-green-700 mb-1">{city}</div>
                  <div className="text-xs text-gray-500">{phone}</div>
                  <div className="text-xs text-green-600 mt-2 font-medium">{t('phytotherapy.clinicLink')}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-700 to-emerald-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {t('phytotherapy.ctaTitle')}
            </h2>
            
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              {t('phytotherapy.ctaDesc')}
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              {t('phytotherapy.ctaButton')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-green-100 text-sm">
              <span>âœ… {t('phytotherapy.ctaNatural')}</span>
              <span>âœ… {t('phytotherapy.ctaZeroSideEffects')}</span>
              <span>âœ… {t('phytotherapy.ctaSuccessRate')}</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

