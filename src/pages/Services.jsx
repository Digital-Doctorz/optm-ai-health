import React from "react";
import { motion } from "framer-motion";
import { Leaf, Brain, Activity, Snowflake, CheckCircle, ArrowRight } from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';
import { Link } from "react-router-dom";


export default function ServicesPage() {
  const { t } = useLanguage();

  const servicePageMap = {
    'ai-assessment': '/ai-pain-diagnosis-test',
    'phytotherapy': '/AdvancedPhytotherapy',
    'movement-rx': '/treatments',
    'cryotherapy': '/treatments',
  };

  const services = [
    {
      id: 'ai-assessment',
      name: t('services.aiAssessment.name'),
      description: t('services.aiAssessment.description'),
      icon: Brain,
      color: 'from-blue-600 to-sky-600',
      bgColor: 'from-blue-50 to-sky-50',
      stats: [
        { value: '97%', label: 'Diagnostic Accuracy' },
        { value: '40+', label: 'Biomarkers Analyzed' },
      ],
      benefits: [
        "Identifies the true source of pain",
        "Data-driven, personalized treatment",
        "Avoids unnecessary procedures"
      ]
    },
    {
      id: 'phytotherapy',
      name: t('services.phytotherapy.name'),
      description: t('services.phytotherapy.description'),
      icon: Leaf,
      color: 'from-green-600 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50',
      stats: [
        { value: '100%', label: 'Natural Compounds' },
        { value: 'Zero', label: 'Side Effects*' },
      ],
      benefits: [
        "Reduces inflammation naturally",
        "Promotes tissue regeneration",
        "Safe for long-term use"
      ]
    },
    {
      id: 'movement-rx',
      name: t('services.movementRx.name'),
      description: t('services.movementRx.description'),
      icon: Activity,
      color: 'from-purple-600 to-violet-600',
      bgColor: 'from-purple-50 to-violet-50',
      stats: [
        { value: '1-on-1', label: 'Guidance' },
        { value: 'Custom', label: 'Exercise Protocol' },
      ],
      benefits: [
        "Restores functional movement",
        "Strengthens supporting muscles",
        "Prevents future injuries"
      ]
    },
    {
      id: 'cryotherapy',
      name: t('services.cryotherapy.name'),
      description: t('services.cryotherapy.description'),
      icon: Snowflake,
      color: 'from-cyan-600 to-teal-600',
      bgColor: 'from-cyan-50 to-teal-50',
      stats: [
        { value: '<5 Min', label: 'Treatment Time' },
        { value: 'Targeted', label: 'Pain Relief' },
      ],
      benefits: [
        "Immediate pain reduction",
        "Decreases inflammation fast",
        "Accelerates recovery process"
      ]
    }
  ];

  return (
    <section className="bg-gray-50/70 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-base font-semibold text-green-600 tracking-wider uppercase">{t('services.subheading')}</h2>
          <h1 className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl lg:text-5xl">{t('services.heading')}</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-gray-500">{t('services.description')}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-12 sm:mb-16">
          {services.map((service, index) => (
            <Link to={servicePageMap[service.id] || '/Services'} key={index} className="group h-full block">
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
                className="h-full"
              >
                <div className={`bg-gradient-to-br ${service.bgColor} rounded-2xl sm:rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-green-200/50 transform hover:-translate-y-2 h-full relative overflow-hidden`}>
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 rounded-full transform translate-x-8 -translate-y-8`}></div>
                  
                  <div className="relative z-10 h-full flex flex-col">
                    <div className="flex items-start space-x-6 mb-6">
                      <div className="flex-shrink-0">
                        <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${service.color} rounded-2xl sm:rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                          <service.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors leading-tight">
                          {service.name}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-base">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 my-6 text-center">
                      {service.stats.map((stat, i) => (
                        <div key={i} className={`p-3 bg-white/50 rounded-lg`}>
                          <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                          <p className="text-sm text-gray-500">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-2 my-6 text-gray-700 flex-grow">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={`mt-auto w-full bg-gradient-to-r ${service.color} text-white px-6 py-4 rounded-xl font-bold text-base hover:shadow-lg transition-all duration-300 transform group-hover:scale-105 flex items-center justify-center group-hover:shadow-xl`}>
                      <span>{t('services.learnMoreButton')}</span>
                      <ArrowRight className="ml-2 w-5 h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}