import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, TrendingUp, Award, CheckCircle, ArrowRight, Activity, Shield, Zap } from 'lucide-react';
import AppointmentModal from '@/components/AppointmentModal';
import { useLanguage } from '@/components/hooks/useLanguage';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';

export default function BioMusculoIndexPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    document.title = "Bio-Musculo Index | Muscle Age Blood Testing | OPTM Healthcare";const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "The Bio-Musculo Index estimates muscle biological age from a 60+ marker blood panel. Used to explain chronic pain that scans miss. Delhi, Kolkata and Panchkula.");
    }

    const schema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Bio-Musculo Index - OPTM Healthcare",
      "description": "Blood-marker panel that estimates muscle biological age and flags metabolic drivers of chronic musculoskeletal pain",
      "mainEntity": {
        "@type": "MedicalTest",
        "name": "Bio-Musculo Index (BMI)",
        "description": "AI-powered blood biomarker analysis that determines muscle age and metabolic health",
        "usedToDiagnose": {
          "@type": "MedicalCondition",
          "name": "Muscle Degeneration and Chronic Pain"
        }
      },
      "specialty": {
        "@type": "MedicalSpecialty",
        "name": "Pain Medicine"
      }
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
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Hero Section */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-blue-100 rounded-full text-blue-800 text-sm font-bold mb-6">
              <Brain className="w-5 h-5 mr-2" />
              {t('bioMusculo.heroBadge')}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {t('bioMusculo.heroTitle')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">{t('bioMusculo.heroTitleHighlight')}</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              {t('bioMusculo.heroDescription')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-800 hover:to-indigo-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                {t('bioMusculo.heroCta')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Target, label: t('bioMusculo.stat1Label'), value: "97%", description: t('bioMusculo.stat1Desc') },
                { icon: Activity, label: t('bioMusculo.stat2Label'), value: "40+", description: t('bioMusculo.stat2Desc') },
                { icon: Award, label: t('bioMusculo.stat3Label'), value: "100,000+", description: t('bioMusculo.stat3Desc') },
                { icon: TrendingUp, label: t('bioMusculo.stat4Label'), value: "96%", description: t('bioMusculo.stat4Desc') }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-blue-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-blue-700 mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-xs text-gray-600">{stat.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* E-E-A-T Components */}
      <SpeakableSchema />

      {/* What is BMI Section */}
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
                {t('bioMusculo.whatIsTitle')} <span className="text-blue-700">{t('bioMusculo.whatIsTitleHighlight')}</span>?
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {t('bioMusculo.whatIsDescription')}
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: t('bioMusculo.feature1Title'),
                    description: t('bioMusculo.feature1Desc')
                  },
                  {
                    title: t('bioMusculo.feature2Title'),
                    description: t('bioMusculo.feature2Desc')
                  },
                  {
                    title: t('bioMusculo.feature3Title'),
                    description: t('bioMusculo.feature3Desc')
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-blue-700" />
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
            >
              <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8 flex items-center justify-center">
                <img
                  src="/bio-musculo-dial.png"
                  alt={t('bioMusculo.bioMusculoDialAlt')}
                  width="728"
                  height="552"
                  className="w-full max-w-md mx-auto h-auto object-contain"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t('bioMusculo.howItWorksTitle')} <span className="text-blue-700">{t('bioMusculo.howItWorksTitleHighlight')}</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: t('bioMusculo.step1Title'),
                description: t('bioMusculo.step1Desc'),
                icon: Activity,
                color: "from-blue-500 to-indigo-500"
              },
              {
                step: "2",
                title: t('bioMusculo.step2Title'),
                description: t('bioMusculo.step2Desc'),
                icon: Brain,
                color: "from-indigo-500 to-purple-500"
              },
              {
                step: "3",
                title: t('bioMusculo.step3Title'),
                description: t('bioMusculo.step3Desc'),
                icon: Target,
                color: "from-purple-500 to-pink-500"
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
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-blue-700" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-center">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What BMI Reveals Section */}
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
              {t('bioMusculo.bmiRevealsTitle')} <span className="text-blue-700">{t('bioMusculo.bmiRevealsTitleHighlight')}</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('bioMusculo.bmiRevealsSubtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: t('bioMusculo.reveal1Title'),
                description: t('bioMusculo.reveal1Desc'),
                icon: TrendingUp,
                color: "bg-blue-100 text-blue-700"
              },
              {
                title: t('bioMusculo.reveal2Title'),
                description: t('bioMusculo.reveal2Desc'),
                icon: Activity,
                color: "bg-red-100 text-red-700"
              },
              {
                title: t('bioMusculo.reveal3Title'),
                description: t('bioMusculo.reveal3Desc'),
                icon: Zap,
                color: "bg-orange-100 text-orange-700"
              },
              {
                title: t('bioMusculo.reveal4Title'),
                description: t('bioMusculo.reveal4Desc'),
                icon: Shield,
                color: "bg-green-100 text-green-700"
              },
              {
                title: t('bioMusculo.reveal5Title'),
                description: t('bioMusculo.reveal5Desc'),
                icon: Target,
                color: "bg-purple-100 text-purple-700"
              },
              {
                title: t('bioMusculo.reveal6Title'),
                description: t('bioMusculo.reveal6Desc'),
                icon: Award,
                color: "bg-indigo-100 text-indigo-700"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center mb-4`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <VoiceSearchQA
        questions={[
          { question: "How does the Bio-Musculo Index help with chronic pain?", answer: "The Bio-Musculo Index reveals metabolic and inflammatory markers that explain why pain persists despite normal imaging. It identifies tissue-level dysfunction that MRI and X-ray cannot detect." },
          { question: "What blood markers are tested in the Bio-Musculo Index?", answer: "The panel tests 60+ biomarkers including inflammatory cytokines, muscle degradation markers, metabolic hormones, nutrient status, and oxidative stress indicators to create a comprehensive muscle health profile." },
          { question: "Is the Bio-Musculo Index available in all OPTM clinics?", answer: "Yes, the Bio-Musculo Index blood testing is available at all three OPTM Healthcare locations: Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11)." }
        ]}
      />

      {/* Why BMI is Superior Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t('bioMusculo.superiorTitle')} <span className="text-blue-700">{t('bioMusculo.superiorTitleHighlight')}</span> {t('bioMusculo.superiorTitleEnd')}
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
                      <h3 className="font-bold text-gray-900 mb-2">{t('bioMusculo.limitation1Title')}</h3>
                      <p className="text-gray-600 text-sm">{t('bioMusculo.limitation1Desc')}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{t('bioMusculo.limitation2Title')}</h3>
                      <p className="text-gray-600 text-sm">{t('bioMusculo.limitation2Desc')}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{t('bioMusculo.limitation3Title')}</h3>
                      <p className="text-gray-600 text-sm">{t('bioMusculo.limitation3Desc')}</p>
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
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-2xl">
                <h3 className="text-2xl font-bold mb-6">{t('bioMusculo.bmiAdvantagesTitle')}</h3>
                <div className="space-y-4">
                  {[
                    t('bioMusculo.advantage1'),
                    t('bioMusculo.advantage2'),
                    t('bioMusculo.advantage3'),
                    t('bioMusculo.advantage4'),
                    t('bioMusculo.advantage5'),
                    t('bioMusculo.advantage6')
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

      {/* Evidence & Citations Section */}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {t('bioMusculo.ctaTitle')}
            </h2>
            
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              {t('bioMusculo.ctaDescription')}
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              {t('bioMusculo.ctaButton')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-blue-100 text-sm">
              <span>âœ… {t('bioMusculo.trust1')}</span>
              <span>âœ… {t('bioMusculo.trust2')}</span>
              <span>âœ… {t('bioMusculo.trust3')}</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

