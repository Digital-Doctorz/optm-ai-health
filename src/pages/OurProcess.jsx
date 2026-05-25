import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Search, FileText, Zap, Target, ArrowRight, Clock, CheckCircle, Award, MapPin } from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';
import MedicalAuthorByline from '@/components/MedicalAuthorByline';
import EvidenceBlock from '@/components/EvidenceBlock';

const PROCESS_EVIDENCE = [
  {
    claim: "Dr. Ganguly's phytotherapeutic diagnostic and treatment protocol demonstrates clinical efficacy for chronic musculoskeletal pain — validated in peer-reviewed research",
    citation: "Ganguly A. Pain diagnostic protocol and topical phytotherapeutic application. International Online Medical Council (IOMC) Proceedings.",
    url: "https://www.iomcworld.org/proceedings/pain-diagnostic-protocol-and-topical-phytotherapeutic-application-for-chronic-musculoskeletal-pain.html"
  },
  {
    claim: "Systematic meta-analysis by Dr. Ganguly confirms phytotherapeutic protocols reduce musculoskeletal degeneration risk factors significantly",
    citation: "Ganguly A. (2024). Efficacy of Phytotherapeutic Protocol for the Risk Factor Reduction in Musculoskeletal Degeneration: A Systematic Meta-Analysis. International Archives of BioMedical and Clinical Research (IABCR).",
    url: "https://iabcr.org/index.php/iabcr/article/view"
  },
  {
    claim: "NIH-published 2025 research by Dr. Ganguly on molecular biomarker signatures validates the multi-panel diagnostic approach used in OPTM's Bio-Musculo Index",
    citation: "Ganguly A, Ganguly Anondeep. (2025). Molecular signatures of varicosity: Diagnostic insights from ten biomarker panels. PMC12694810. National Institutes of Health.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12694810/"
  }
];

export default function OurProcessPage() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = "Our Treatment Process — 4-Step Non-Surgical Pain Relief | OPTM Healthcare";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Our Treatment Process — 4-Step Non-Surgical Pain Relief | OPTM Healthcare");
    }
    const meta = document.createElement('meta');
    meta.name = 'description';
    meta.content = "OPTM Healthcare's 4-step non-surgical pain relief process: AI diagnosis → personalized protocol → phyto-molecular therapy → ongoing optimization. 97% success rate.";
    document.head.appendChild(meta);

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'our-process-schema';
    schemaScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalTherapy",
      "@id": "https://www.optmhealthcare.com/OurProcess#therapy",
      "name": "OPTM 4-Step Non-Surgical Pain Relief Protocol",
      "description": "OPTM Healthcare's scientifically proven 4-step treatment protocol: AI-powered muscle age diagnostic → expert consultation and personalized plan → natural phyto-molecular therapy → ongoing biomarker monitoring and optimization.",
      "recognizingAuthority": { "@id": "https://www.optmhealthcare.com/#organization" },
      "relevantSpecialty": "Pain Management",
      "study": {
        "@type": "MedicalTrial",
        "description": "Over 100,000 patient cases analyzed; 97% success rate across musculoskeletal conditions treated with non-surgical protocols."
      }
    });
    document.head.appendChild(schemaScript);

    return () => {
      if (meta.parentNode) meta.remove();
      const el = document.getElementById('our-process-schema');
      if (el) el.remove();
    };
  }, []);

  const steps = [
    {
      step: "01",
      title: t('process.step1Title'),
      subtitle: t('process.step1Subtitle'),
      headline: t('process.step1Headline'),
      description: t('process.step1Description'),
      keyPoints: [
        t('process.step1Point1'),
        t('process.step1Point2'),
        t('process.step1Point3'),
        t('process.step1Point4')
      ],
      duration: t('process.step1Duration'),
      success: t('process.step1Success'),
      icon: Search,
      color: "from-green-600 to-emerald-600",
      bgColor: "from-green-50 to-emerald-50"
    },
    {
      step: "02",
      title: t('process.step2Title'),
      subtitle: t('process.step2Subtitle'),
      headline: t('process.step2Headline'),
      description: t('process.step2Description'),
      keyPoints: [
        t('process.step2Point1'),
        t('process.step2Point2'),
        t('process.step2Point3'),
        t('process.step2Point4')
      ],
      duration: t('process.step2Duration'),
      success: t('process.step2Success'),
      icon: FileText,
      color: "from-emerald-600 to-green-600",
      bgColor: "from-emerald-50 to-green-50"
    },
    {
      step: "03",
      title: t('process.step3Title'),
      subtitle: t('process.step3Subtitle'),
      headline: t('process.step3Headline'),
      description: t('process.step3Description'),
      keyPoints: [
        t('process.step3Point1'),
        t('process.step3Point2'),
        t('process.step3Point3'),
        t('process.step3Point4')
      ],
      duration: t('process.step3Duration'),
      success: t('process.step3Success'),
      icon: Zap,
      color: "from-green-700 to-emerald-700",
      bgColor: "from-green-50 to-emerald-50"
    },
    {
      step: "04",
      title: t('process.step4Title'),
      subtitle: t('process.step4Subtitle'),
      headline: t('process.step4Headline'),
      description: t('process.step4Description'),
      keyPoints: [
        t('process.step4Point1'),
        t('process.step4Point2'),
        t('process.step4Point3'),
        t('process.step4Point4')
      ],
      duration: t('process.step4Duration'),
      success: t('process.step4Success'),
      icon: Target,
      color: "from-emerald-700 to-green-700",
      bgColor: "from-emerald-50 to-green-50"
    }
  ];

  return (
    <section id="process" className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden">
      {/* Author Byline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <MedicalAuthorByline />
      </div>

      {/* HowTo Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "OPTM's 4-Step Process for Natural Pain Relief",
            "description": "Our scientifically proven 4-step process eliminates chronic pain at its source, from AI-powered diagnosis to natural, non-surgical healing.",
            "step": [
              {
                "@type": "HowToStep",
                "name": "AI Assessment & Pain Diagnosis",
                "text": "Our process begins with a revolutionary AI-powered muscle age diagnostic and biomarker test. This reveals the true source of chronic pain, achieving 97% diagnostic accuracy by analyzing factors invisible to traditional MRIs.",
                "url": "https://www.optmhealthcare.com/#process"
              },
              {
                "@type": "HowToStep",
                "name": "Expert Consultation & Personalized Plan",
                "text": "Based on the diagnostic results, our chronic pain specialists create a custom healing blueprint. This includes a personalized treatment protocol, a clear healing timeline, and preventative strategies.",
                "url": "https://www.optmhealthcare.com/#process"
              },
              {
                "@type": "HowToStep",
                "name": "Natural Phyto-Molecular Therapy",
                "text": "We administer evidence-based, natural plant-therapies (phytotherapy) combined with personalized Movement RX protocols. This combination works to reverse muscle degeneration naturally, with zero side effects.",
                "url": "https://www.optmhealthcare.com/#process"
              },
              {
                "@type": "HowToStep",
                "name": "Ongoing Care & Optimization",
                "text": "To ensure lasting results, we conduct regular biomarker monitoring and make adjustments to your treatment plan as needed. This continuous optimization provides sustained pain relief and prevents future issues.",
                "url": "https://www.optmhealthcare.com/#process"
              }
            ]
          })
        }}
      />

      {/* Enhanced Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-green-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.1'%3E%3Ccircle cx='20' cy='20' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* SEO-Optimized Header */}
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
            className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-green-100 rounded-full text-green-800 text-xs sm:text-sm font-bold mb-4 sm:mb-6"
          >
            No Guesswork. No Generic Physio. No Surgery Referrals.
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Four Steps That Actually{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">
              Fix the Problem — Not Just the Pain.
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Every step in our protocol is evidence-based, biomarker-driven, and designed around one goal: finding the exact biological reason your body is in pain — and reversing it. No guessing. No filler. Just precise, targeted healing that sticks.
          </p>
        </motion.div>

        {/* Compact 2-Column Mobile Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-12 sm:mb-20">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group h-full"
            >
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-green-100 hover:border-green-200 transform hover:-translate-y-1 h-full p-4 sm:p-6">
                {/* Header */}
                <div className="text-center mb-4 sm:mb-6">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>

                  <div className={`text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${step.color} mb-1 sm:mb-2`}>
                    {step.step}
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1 leading-tight">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-green-700 font-medium mb-2 sm:mb-3">
                    {step.subtitle}
                  </p>

                  <h4 className="text-sm sm:text-lg font-bold text-gray-800 mb-2 sm:mb-3 leading-tight">
                    {step.headline}
                  </h4>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3 sm:mb-4">
                  {step.description}
                </p>

                {/* Key Points */}
                <div className="space-y-1 sm:space-y-2 mb-3 sm:mb-4">
                  {step.keyPoints.map((point, pointIndex) => (
                    <div key={pointIndex} className="flex items-center text-xs sm:text-sm text-gray-700">
                      <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 mr-2 flex-shrink-0" />
                      <span className="font-medium">{point}</span>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="space-y-2">
                  <div className="flex items-center justify-center bg-gray-50 rounded-lg px-2 sm:px-3 py-1 sm:py-2">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600 mr-1 sm:mr-2" />
                    <span className="text-xs sm:text-sm font-semibold text-gray-700">{step.duration}</span>
                  </div>
                  <div className="flex items-center justify-center bg-green-50 rounded-lg px-2 sm:px-3 py-1 sm:py-2">
                    <Award className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 mr-1 sm:mr-2" />
                    <span className="text-xs sm:text-sm font-semibold text-green-700">{step.success}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Local SEO Success Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-green-700 to-emerald-700 rounded-2xl sm:rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.2'%3E%3Ccircle cx='15' cy='15' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}></div>

            <div className="relative z-10  text-center text-white">
              <div className="flex items-center justify-center mb-4 sm:mb-6">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-green-200 mr-2" />
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                  Real Numbers. Real Patients. Real Results.
                </h3>
              </div>

              <p className="text-green-100 text-base sm:text-lg mb-6 sm:mb-8 max-w-3xl mx-auto">
                We don't ask you to trust us blindly. These numbers come from 35 years of treating real patients — in Delhi, Kolkata, and Panchkula — many of whom came to us after being told surgery was their only option.
              </p>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 mb-6 sm:mb-8">
                <div className="space-y-1 sm:space-y-2">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">97%</div>
                  <div className="text-green-100 font-medium text-xs sm:text-sm">{t('process.stat1Label')}</div>
                </div>
                <div className="space-y-1 sm:space-y-2">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">60</div>
                  <div className="text-green-100 font-medium text-xs sm:text-sm">{t('process.stat2Label')}</div>
                </div>
                <div className="space-y-1 sm:space-y-2">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">100K+</div>
                  <div className="text-green-100 font-medium text-xs sm:text-sm">{t('process.stat3Label')}</div>
                </div>
                <div className="space-y-1 sm:space-y-2">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">3</div>
                  <div className="text-green-100 font-medium text-xs sm:text-sm">{t('process.stat4Label')}</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <button className="bg-white text-green-700 px-4 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center">
                  {t('bookingButton.text')}
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button className="border-2 border-white text-white px-4 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-lg hover:bg-white hover:text-green-700 transition-all duration-300 flex items-center justify-center">
                  {t('process.findClinicButton')}
                </button>
              </div>

              {/* Local SEO Keywords */}
              <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 mt-4 sm:mt-6 text-green-200 text-xs sm:text-sm">
                <span>{t('process.keyword1')}</span>
                <span>•</span>
                <span>{t('process.keyword2')}</span>
                <span>•</span>
                <span>{t('process.keyword3')}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Evidence Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <EvidenceBlock citations={PROCESS_EVIDENCE} />
      </div>

      <style>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
}