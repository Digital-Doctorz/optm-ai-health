import React from "react";
import { motion } from "framer-motion";
import { Leaf, Brain, Activity, Snowflake, CheckCircle, ArrowRight, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from '@/components/hooks/useLanguage';

export default function ServicesSection() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const services = [
    {
      id: "phytotherapy",
      link: "/AdvancedPhytotherapy",
      name: t('services.service1Name'),
      description: t('services.service1Description'),
      icon: Leaf,
      benefits: [
        t('services.service1Benefit1'),
        t('services.service1Benefit2'),
        t('services.service1Benefit3'),
        t('services.service1Benefit4'),
      ],
      color: "from-green-600 to-emerald-600",
      bgColor: "from-green-50 to-emerald-50",
      stats: { success: "96%", time: "45 Days", patients: "25K+" },
      keyFeatures: [
        t('services.service1Feature1'),
        t('services.service1Feature2'),
        t('services.service1Feature3'),
      ]
    },
    {
      id: "ai-assessment",
      link: "/AIPoweredDiagnosis",
      name: t('services.service2Name'),
      description: t('services.service2Description'),
      icon: Brain,
      benefits: [
        t('services.service2Benefit1'),
        t('services.service2Benefit2'),
        t('services.service2Benefit3'),
        t('services.service2Benefit4'),
      ],
      color: "from-emerald-600 to-green-600",
      bgColor: "from-emerald-50 to-green-50",
      stats: { success: "99%", time: "24 Hours", patients: "50K+" },
      keyFeatures: [
        t('services.service2Feature1'),
        t('services.service2Feature2'),
        t('services.service2Feature3'),
      ]
    },
    {
      id: "movement-rx",
      link: "/BioMusculoIndex",
      name: t('services.service3Name'),
      description: t('services.service3Description'),
      icon: Activity,
      benefits: [
        t('services.service3Benefit1'),
        t('services.service3Benefit2'),
        t('services.service3Benefit3'),
        t('services.service3Benefit4'),
      ],
      color: "from-green-700 to-emerald-700",
      bgColor: "from-green-50 to-emerald-50",
      stats: { success: "94%", time: "60 Days", patients: "30K+" },
      keyFeatures: [
        t('services.service3Feature1'),
        t('services.service3Feature2'),
        t('services.service3Feature3'),
      ]
    },
    {
      id: "cryotherapy",
      link: "/treatments",
      name: t('services.service4Name'),
      description: t('services.service4Description'),
      icon: Snowflake,
      benefits: [
        t('services.service4Benefit1'),
        t('services.service4Benefit2'),
        t('services.service4Benefit3'),
        t('services.service4Benefit4'),
      ],
      color: "from-emerald-700 to-green-700",
      bgColor: "from-emerald-50 to-green-50",
      stats: { success: "98%", time: "20 Minutes", patients: "15K+" },
      keyFeatures: [
        t('services.service4Feature1'),
        t('services.service4Feature2'),
        t('services.service4Feature3'),
      ]
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-white relative overflow-hidden">
        {/* Schema for Medical Services */}
        <script type="application/ld+json">
          {JSON.stringify(services.map(service => ({
            "@context": "https://schema.org",
            "@type": "MedicalTherapy",
            "name": service.name,
            "description": service.description,
            "bodyLocation": "Musculoskeletal system",
            "medicalSpecialty": "Physiotherapy",
            "provider": {
              "@type": "MedicalBusiness",
              "name": "OPTM Healthcare"
            }
          })))}
        </script>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.1'%3E%3Cpath d='M0 0h80v80H0V0zm20 20v40h40V20H20zm20 35a15 15 0 1 1 0-30 15 15 0 0 1 0 30z' fill-rule='nonzero'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-green-100 rounded-full text-green-800 text-xs sm:text-sm font-bold mb-4 sm:mb-6"
          >
            {t('services.badge')}
          </motion.div>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 px-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">
              {t('services.title')}
            </span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-2">
            {t('services.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-12 sm:mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="group h-full"
            >
              <div className={`bg-gradient-to-br ${service.bgColor} rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-green-100 hover:border-green-200 transform hover:-translate-y-2 h-full relative overflow-hidden optimized-animation`}>
                {/* Background Decoration */}
                <div className={`absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 bg-gradient-to-br ${service.color} opacity-10 rounded-full transform translate-x-4 sm:translate-x-8 -translate-y-4 sm:-translate-y-8`}></div>
                
                <div className="relative z-10 h-full flex flex-col">
                  {/* Header - Mobile Optimized */}
                  <div className="flex items-start space-x-3 sm:space-x-6 mb-4 sm:mb-8">
                    <div className="flex-shrink-0">
                      <div className={`w-12 h-12 sm:w-16 lg:w-20 sm:h-16 lg:h-20 bg-gradient-to-br ${service.color} rounded-2xl sm:rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                        <service.icon className="w-6 h-6 sm:w-8 lg:w-10 sm:h-8 lg:h-10 text-white" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-green-700 transition-colors leading-tight">
                        {service.name}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-base pr-2">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Stats - Mobile Compressed */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
                    <div className="text-center bg-white/70 rounded-lg sm:rounded-xl p-2 sm:p-3">
                      <div className={`text-lg sm:text-xl lg:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${service.color}`}>
                        {service.stats.success}
                      </div>
                      <div className="text-xs sm:text-xs lg:text-sm text-gray-600 font-medium leading-tight">{t('services.statSuccess')}</div>
                    </div>
                    <div className="text-center bg-white/70 rounded-lg sm:rounded-xl p-2 sm:p-3">
                      <div className={`text-lg sm:text-xl lg:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${service.color}`}>
                        {service.stats.time}
                      </div>
                      <div className="text-xs sm:text-xs lg:text-sm text-gray-600 font-medium leading-tight">{t('services.statTime')}</div>
                    </div>
                    <div className="text-center bg-white/70 rounded-lg sm:rounded-xl p-2 sm:p-3">
                      <div className={`text-lg sm:text-xl lg:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${service.color}`}>
                        {service.stats.patients}
                      </div>
                      <div className="text-xs sm:text-xs lg:text-sm text-gray-600 font-medium leading-tight">{t('services.statPatients')}</div>
                    </div>
                  </div>

                  {/* Benefits - Mobile Optimized */}
                  <div className="space-y-2 sm:space-y-4 mb-4 sm:mb-6 flex-grow">
                    {service.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-start text-gray-700">
                        <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-medium leading-relaxed">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Key Features - Mobile Compressed */}
                  <div className="border-t border-green-200 pt-3 sm:pt-6 mb-4 sm:mb-6">
                    <h4 className="text-xs sm:text-sm font-bold text-gray-800 mb-2 sm:mb-3 flex items-center">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 mr-1 sm:mr-2" />
                      {t('services.keyFeaturesTitle')}
                    </h4>
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {service.keyFeatures.map((feature, idx) => (
                        <span key={idx} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button - Mobile Optimized */}
                  <button 
                    onClick={() => navigate(service.link)}
                    className={`w-full bg-gradient-to-r ${service.color} text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center group-hover:shadow-xl`}
                  >
                    <span className="truncate">{t('services.learnMoreButton')}</span>
                    <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Section - Mobile Optimized */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-green-700 to-emerald-700 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 text-white shadow-2xl relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 sm:w-64 sm:h-64 bg-white/10 rounded-full transform translate-x-16 sm:translate-x-32 -translate-y-16 sm:-translate-y-32"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-48 sm:h-48 bg-white/10 rounded-full transform -translate-x-12 sm:-translate-x-24 translate-y-12 sm:translate-y-24"></div>
            
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold mb-3 sm:mb-4 px-2">{t('services.ctaTitle')}</h3>
              <p className="text-green-100 mb-6 sm:mb-8 text-base sm:text-lg lg:text-xl max-w-3xl mx-auto px-2 leading-relaxed">
                {t('services.ctaSubtitle')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-2">
                <button className="w-full sm:w-auto bg-white text-green-700 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center">
                  {t('bookingButton.text')}
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button className="w-full sm:w-auto border-2 border-white text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg hover:bg-white hover:text-green-700 transition-all duration-300 flex items-center justify-center">
                  {t('services.downloadGuideButton')}
                </button>
              </div>

              {/* Trust Indicators - Mobile Optimized */}
              <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8 mt-6 sm:mt-8 text-green-100 px-2">
                <div className="flex items-center text-xs sm:text-sm">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  <span>{t('services.trustIndicator1')}</span>
                </div>
                <div className="flex items-center text-xs sm:text-sm">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  <span>{t('services.trustIndicator2')}</span>
                </div>
                <div className="flex items-center text-xs sm:text-sm">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  <span>{t('services.trustIndicator3')}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}