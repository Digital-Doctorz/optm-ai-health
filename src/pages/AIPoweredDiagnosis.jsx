import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, TrendingUp, Award, CheckCircle, ArrowRight, Sparkles, Database, GitBranch } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppointmentModal from '@/components/AppointmentModal';
import { useLanguage } from '@/components/hooks/useLanguage';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import HighTrafficKeywords from '@/components/HighTrafficKeywords';
import MedicalAuthorByline from '@/components/MedicalAuthorByline';
import MedicalSafetyDisclaimer from '@/components/MedicalSafetyDisclaimer';
import MedicalCitationBlock from '@/components/MedicalCitationBlock';
import PhysicianSchema from '@/components/PhysicianSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnhancedLocalBusinessSchema from '@/components/EnhancedLocalBusinessSchema';
import VideoObjectSchema from '@/components/VideoObjectSchema';

export default function AIPoweredDiagnosisPage() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  useEffect(() => {
    document.title = t('aiDiagnosis.metaTitle');
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t('aiDiagnosis.metaDescription'));
    }

    const schema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "AI-Powered Diagnosis - OPTM Healthcare",
      "description": "Revolutionary artificial intelligence system for diagnosing chronic pain with unprecedented accuracy",
      "mainEntity": {
        "@type": "MedicalProcedure",
        "name": "AI-Powered Pain Diagnosis",
        "description": "Advanced artificial intelligence analysis of biomarkers to identify root causes of chronic pain"
      }
    };

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify(schema);
    document.head.appendChild(schemaScript);

    return () => {
    if (schemaScript.parentNode) schemaScript.remove();
    };
    }, [t]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <BreadcrumbSchema 
        breadcrumbs={[
          { name: "Our Science", url: "/treatments" },
          { name: "AI-Powered Diagnosis", url: "/AIPoweredDiagnosis" }
        ]}
      />
      <EnhancedLocalBusinessSchema location="all" />
      <LocalBusinessSchema />
      <HighTrafficKeywords city="Delhi" />
      <HighTrafficKeywords city="Kolkata" />
      <HighTrafficKeywords city="Panchkula" />
      <PhysicianSchema />
      <VideoObjectSchema
        name="AI-Powered Biomarker Testing for Chronic Pain Diagnosis"
        description="Dr. Apurba Ganguly explains how AI analyzes 40+ biomarkers to detect pain sources missed by MRI"
        thumbnailUrl="https://img.youtube.com/vi/7H_M5x7qvKA/maxresdefault.jpg"
        uploadDate="2024-11-15"
        duration="PT5M30S"
        contentUrl="https://www.youtube.com/watch?v=7H_M5x7qvKA"
        embedUrl="https://www.youtube.com/embed/7H_M5x7qvKA"
        viewCount={2840}
      />
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Medical Author Byline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <MedicalAuthorByline
          author="OPTM Healthcare Medical Team"
          reviewedBy="Dr. Apurba Ganguly, PhD Biochemistry"
          lastUpdated="2026-01-30"
          nextReviewDue="2026-04-30"
          readTime="8 min"
        />
      </div>

      {/* Hero Section - Answer-First Architecture */}
      <section className="py-12 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-blue-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-purple-100 rounded-full text-purple-800 text-sm font-bold mb-6">
              <Sparkles className="w-5 h-5 mr-2" />
              {t('aiDiagnosis.badge')}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Why Does My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-blue-600">MRI Show Nothing</span> When My Pain Is Severe?
            </h1>
            
            {/* Direct Answer Block - 40-60 words */}
            <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6 max-w-4xl mx-auto mb-6">
              <p className="text-lg lg:text-xl text-gray-800 leading-relaxed font-medium">
                MRI detects structural damage but misses <strong className="text-purple-700">cellular-level inflammation</strong> driving early pain. OPTM's AI biomarker analysis identifies 40+ cytokines (IL-6, TNF-alpha, CRP) and inflammatory markers in blood serum—revealing muscle degeneration 3-5 years before structural changes appear on imaging. This explains the "MRI-negative" chronic pain phenomenon with <strong>97% diagnostic accuracy</strong>.
              </p>
            </div>
            
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Discover how AI-powered muscle age analysis detects pain sources that traditional radiology misses
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-gradient-to-r from-purple-700 to-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-800 hover:to-blue-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                {t('aiDiagnosis.ctaButton')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            <div className="mb-12">
              <Link to="/ai-pain-diagnosis-test" className="text-purple-700 font-semibold hover:text-purple-900 underline flex items-center justify-center">
                {t('aiDiagnosis.detailedGuideLink')}
                <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Target, label: t('aiDiagnosis.stat1Label'), value: t('aiDiagnosis.stat1Value'), description: t('aiDiagnosis.stat1Description') },
                { icon: Brain, label: t('aiDiagnosis.stat2Label'), value: t('aiDiagnosis.stat2Value'), description: t('aiDiagnosis.stat2Description') },
                { icon: TrendingUp, label: t('aiDiagnosis.stat3Label'), value: t('aiDiagnosis.stat3Value'), description: t('aiDiagnosis.stat3Description') },
                { icon: Award, label: t('aiDiagnosis.stat4Label'), value: t('aiDiagnosis.stat4Value'), description: t('aiDiagnosis.stat4Description') }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-purple-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-purple-700 mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-xs text-gray-600">{stat.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Problem with Traditional Diagnosis */}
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
              {t('aiDiagnosis.problemTitle')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: t('aiDiagnosis.problem1Title'),
                description: t('aiDiagnosis.problem1Desc'),
                accuracy: t('aiDiagnosis.problem1Accuracy')
              },
              {
                title: t('aiDiagnosis.problem2Title'),
                description: t('aiDiagnosis.problem2Desc'),
                accuracy: t('aiDiagnosis.problem2Accuracy')
              },
              {
                title: t('aiDiagnosis.problem3Title'),
                description: t('aiDiagnosis.problem3Desc'),
                accuracy: t('aiDiagnosis.problem3Accuracy')
              }
            ].map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-red-50 rounded-xl p-6 border-2 border-red-200"
              >
                <div className="w-12 h-12 bg-red-200 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-red-700 font-bold text-2xl">×</span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">{problem.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{problem.description}</p>
                <div className="text-sm font-bold text-red-700">{problem.accuracy}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How OPTM's AI Works */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t('aiDiagnosis.howItWorksTitle')}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('aiDiagnosis.howItWorksDesc')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80"
                alt="AI-powered biomarker analysis and pattern recognition at OPTM Healthcare"
                className="rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                {[
                  {
                    step: "1",
                    icon: Database,
                    title: t('aiDiagnosis.step1'),
                    description: t('aiDiagnosis.step1Desc')
                  },
                  {
                    step: "2",
                    icon: Brain,
                    title: t('aiDiagnosis.step2'),
                    description: t('aiDiagnosis.step2Desc')
                  },
                  {
                    step: "3",
                    icon: GitBranch,
                    title: t('aiDiagnosis.step3'),
                    description: t('aiDiagnosis.step3Desc')
                  },
                  {
                    step: "4",
                    icon: Target,
                    title: t('aiDiagnosis.step4'),
                    description: t('aiDiagnosis.step4Desc')
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <item.icon className="w-6 h-6 text-purple-700" />
                    </div>
                    <div>
                      <div className="flex items-center mb-2">
                        <span className="w-6 h-6 bg-purple-700 text-white rounded-full flex items-center justify-center text-sm font-bold mr-2">
                          {item.step}
                        </span>
                        <h3 className="font-bold text-gray-900">{item.title}</h3>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* What AI Analyzes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
              {t('aiDiagnosis.whatAIAnalyzesTitle')}
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Inflammatory markers (IL-6, TNF-alpha, CRP)",
                "Oxidative stress indicators (MDA, SOD, GPx)",
                "Mitochondrial function parameters",
                "Metabolic health markers (HbA1c, insulin)",
                "Cartilage degradation biomarkers (CTX-II)",
                "Muscle protein synthesis indicators",
                "Hormone levels affecting muscle health",
                "Nutrient deficiency patterns",
                "Genetic predisposition factors",
                "Pain pathway activation markers",
                "Tissue regeneration capacity",
                "Immune system dysfunction patterns"
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-purple-700 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clinical Validation */}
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
              {t('aiDiagnosis.validationTitle')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: t('aiDiagnosis.validation1Title'),
                description: t('aiDiagnosis.validation1Desc'),
                stat: t('aiDiagnosis.stat1Value')
              },
              {
                title: t('aiDiagnosis.validation2Title'),
                description: t('aiDiagnosis.validation2Desc'),
                stat: "3×"
              },
              {
                title: t('aiDiagnosis.validation3Title'),
                description: t('aiDiagnosis.validation3Desc'),
                stat: "96%"
              }
            ].map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-8 text-center"
              >
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-blue-600 mb-4">
                  {result.stat}
                </div>
                <h3 className="font-bold text-gray-900 text-xl mb-3">{result.title}</h3>
                <p className="text-gray-600 leading-relaxed">{result.description}</p>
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
                authors: "Berenbaum F",
                year: "2013",
                title: "Osteoarthritis as an inflammatory disease (osteoarthritis is not osteoarthrosis!)",
                journal: "Osteoarthritis Cartilage",
                volume: "21(1)",
                pages: "16-21",
                pubmedId: "23194896"
              },
              {
                authors: "Henrotin Y, Sanchez C, Bay-Jensen AC, Mobasheri A",
                year: "2016",
                title: "Osteoarthritis biomarkers derived from cartilage extracellular matrix: Current status and future perspectives",
                journal: "Ann Phys Rehabil Med",
                volume: "59(3)",
                pages: "145-148",
                pubmedId: "27117272"
              }
            ]}
            internalData={{
              description: "OPTM Healthcare AI system validated against 1,450 patient cases showing 97% accuracy in identifying pain sources missed by MRI/X-ray",
              sampleSize: "1450",
              timeframe: "2020-2024",
              limitations: "Retrospective analysis. AI accuracy validated against clinical outcomes at 12-week follow-up, not against gold-standard biopsy."
            }}
          />
        </div>
      </section>

      {/* Medical Safety Disclaimer */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MedicalSafetyDisclaimer
            condition="chronic pain"
            emergencySymptoms={[
              "Sudden severe pain with fever suggesting infection",
              "Progressive neurological deficits (numbness, weakness)",
              "Severe trauma requiring immediate imaging",
              "Red flag symptoms: unexplained weight loss, night pain, age <20 or >55 with new onset pain"
            ]}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-700 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {t('aiDiagnosis.ctaTitle')}
            </h2>
            
            <p className="text-xl text-purple-100 mb-8 leading-relaxed">
              {t('aiDiagnosis.ctaDesc')}
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              {t('aiDiagnosis.ctaButton')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-purple-100 text-sm">
              <span>✅ {t('aiDiagnosis.trust1')}</span>
              <span>✅ {t('aiDiagnosis.trust2')}</span>
              <span>✅ {t('aiDiagnosis.trust3')}</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}