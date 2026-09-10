import React from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Users, Microscope, Brain, Target, Zap, CheckCircle, Star } from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';

export default function ExpertisePage() {
  const { t } = useLanguage();

  const achievements = [
    {
      icon: BookOpen,
      label: t('expertise.achievement1Label'),
      stat: "120+",
      description: t('expertise.achievement1Description')
    },
    {
      icon: Award,
      label: t('expertise.achievement2Label'),
      stat: "15+",
      description: t('expertise.achievement2Description')
    },
    {
      icon: Microscope,
      label: t('expertise.achievement3Label'),
      stat: "35+",
      description: t('expertise.achievement3Description')
    },
    {
      icon: Users,
      label: t('expertise.achievement4Label'),
      stat: "100K+",
      description: t('expertise.achievement4Description')
    }
  ];

  const credentials = [
    t('expertise.credential1'),
    t('expertise.credential2'),
    t('expertise.credential3'),
    t('expertise.credential4')
  ];

  const milestones = [
    { 
      year: "1988", 
      achievement: "Started Revolutionary Pain Research", 
      location: "Medical College" 
    },
    { 
      year: "2005", 
      achievement: "Developed First Biomarker Protocol", 
      location: "Research Institute" 
    },
    { 
      year: "2015", 
      achievement: "Introduced AI Diagnostics in India", 
      location: "OPTM Healthcare" 
    },
    { 
      year: "2024", 
      achievement: "100,000+ Patients Treated Successfully", 
      location: "Delhi, Kolkata, Panchkula" 
    }
  ];

  return (
    <section id="expertise" className="py-20 sm:py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-green-900 text-white relative overflow-hidden">
      {/* Schema for Dr. Apurba Ganguly */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Dr. Apurba Ganguly",
          "jobTitle": "Founder & Chief Medical Officer",
          "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
          "worksFor": {
            "@type": "MedicalBusiness",
            "name": "OPTM Healthcare"
          },
          "alumniOf": "Medical College (Research start)",
          "knowsAbout": ["Chronic Pain Management", "AI Diagnostics", "Biomarker Testing", "Phytotherapy", "Non-surgical pain treatment"],
          "description": "Dr. Apurba Ganguly is the visionary behind OPTM Healthcare, pioneering AI-driven biomarker testing and drug-free healing protocols in India. With over 35 years of experience, he has successfully treated over 100,000 patients without surgery."
        })}
      </script>

      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>

        {/* Floating Medical Icons */}
        <div className="absolute inset-0 overflow-hidden">
          {[Brain, Target, Zap, Microscope].map((Icon, index) => (
            <div
              key={index}
              className="absolute opacity-5"
              style={{
                top: `${20 + index * 20}%`,
                left: `${10 + index * 25}%`,
                animation: `float ${4 + index}s ease-in-out infinite`,
                animationDelay: `${index * 1}s`
              }}
            >
              <Icon className="w-16 h-16 text-white" />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-blue-200 text-sm font-bold mb-6 border border-white/20"
          >
            {t('expertise.pioneerBadge')}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-bold leading-tight mb-6"
          >
            {t('expertise.meetDrGanguly')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-xl sm:text-2xl text-blue-200 max-w-4xl mx-auto leading-relaxed"
          >
            {t('expertise.visionaryTitle')}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left Column - Doctor Info & Credentials */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-blue-600 to-green-600 px-8 py-4 rounded-2xl shadow-2xl"
              >
                <span className="text-2xl sm:text-3xl font-bold">{t('expertise.yearsExcellence')}</span>
                <p className="text-blue-100 mt-2">{t('expertise.pioneeringTreatment')}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <h3 className="text-2xl sm:text-3xl font-bold text-blue-300 mb-4">
                  {t('expertise.leadingExpertTitle')}
                </h3>

                {credentials.map((credential, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                  >
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <span className="text-gray-200 font-medium">{credential}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Signature Quote */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 relative"
              >
                <div className="absolute top-4 left-4 text-6xl text-blue-300 opacity-30">"</div>
                <blockquote className="text-lg italic text-gray-200 mb-4 relative z-10 pl-8">
                  "My mission is simple: eliminate chronic pain at its source using AI diagnostics and natural healing.
                  No surgery, no drugs, just proven science that restores your body's natural ability to heal and thrive."
                </blockquote>
                <cite className="text-blue-400 font-semibold flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  Dr. Apurba Ganguly, Founder - OPTM Healthcare
                </cite>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Achievements Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group bg-white/10 backdrop-blur-sm rounded-3xl p-6 hover:bg-white/20 transition-all duration-500 border border-white/20 hover:border-white/40 transform hover:-translate-y-2 hover:scale-105"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                      <achievement.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
                        {achievement.stat}
                      </div>
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-blue-200 transition-colors">
                    {achievement.label}
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Horizontal Timeline Section - Compressed and Mobile-Optimized */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
            {t('expertise.journeyInnovationTitle')}
          </h3>

          {/* Horizontal Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden sm:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-green-400"></div>

            {/* Mobile: Vertical Timeline, Desktop: Horizontal */}
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4 sm:gap-2">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="relative bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:border-white/40 transition-all duration-300 group flex-1 max-w-none sm:max-w-[250px]"
                >
                  {/* Year Badge */}
                  <div className="absolute -top-2 left-4 bg-gradient-to-r from-blue-500 to-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {milestone.year}
                  </div>

                  {/* Content */}
                  <div className="pt-4">
                    <h4 className="text-white font-bold text-sm mb-1 group-hover:text-blue-200 transition-colors leading-tight">
                      {milestone.achievement}
                    </h4>
                    <p className="text-gray-300 text-xs">{milestone.location}</p>
                  </div>

                  {/* Connection Line for Mobile */}
                  <div className="sm:hidden absolute left-1/2 -bottom-2 w-0.5 h-4 bg-gradient-to-b from-blue-400 to-green-400 transform -translate-x-1/2 last:hidden"></div>

                  {/* Timeline Dot for Desktop */}
                  <div className="hidden sm:block absolute -bottom-2 left-1/2 w-4 h-4 bg-gradient-to-r from-blue-500 to-green-500 rounded-full transform -translate-x-1/2 border-2 border-white"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-blue-600/20 via-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-3xl p-6 sm:p-12 border border-white/20 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-yellow-400" />
              ))}
              <span className="text-blue-200 ml-2 sm:ml-4 text-base sm:text-lg">Rated #1 Pain Specialist in India</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
              {t('expertise.experienceRevolutionary')}
            </h3>
            <p className="text-blue-100 mb-8 text-base sm:text-lg max-w-2xl mx-auto">
              {t('expertise.revolutionaryDesc')}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:+919555955595" className="bg-white text-green-700 px-6 py-3 text-base sm:px-8 sm:py-4 sm:text-lg rounded-full font-bold hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
                {t('bookingButton.text')}
              </a>
              <button className="border-2 border-white/40 text-white px-6 py-3 text-base sm:px-8 sm:py-4 sm:text-lg rounded-full font-bold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                View Success Stories
              </button>
            </div>
          </div>
        </motion.div>

        {/* Trust Statistics Section - Above Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400 mb-3 sm:mb-4 px-2">
              Trusted by Healthcare Leaders Nationwide
            </h3>
            <p className="text-blue-200 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg px-4 leading-relaxed">
              Our revolutionary approach has earned recognition from medical professionals and industry leaders across India
            </p>
          </div>

          {/* Mobile-First Responsive Trust Statistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 text-center max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border border-white/20 hover:border-white/40 transition-all duration-300"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-1 sm:mb-2">
                100,000+
              </div>
              <p className="text-blue-200 text-xs sm:text-sm lg:text-base font-medium leading-tight px-1">
                Patients Successfully Treated
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border border-white/20 hover:border-white/40 transition-all duration-300"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-1 sm:mb-2">
                97%
              </div>
              <p className="text-blue-200 text-xs sm:text-sm lg:text-base font-medium leading-tight px-1">
                Diagnostic Accuracy with AI Testing
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border border-white/20 hover:border-white/40 transition-all duration-300"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-1 sm:mb-2">
                35+
              </div>
              <p className="text-blue-200 text-xs sm:text-sm lg:text-base font-medium leading-tight px-1">
                Years Leading Pain Specialists
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border border-white/20 hover:border-white/40 transition-all duration-300"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-1 sm:mb-2">
                120+
              </div>
              <p className="text-blue-200 text-xs sm:text-sm lg:text-base font-medium leading-tight px-1">
                Published Medical Research Papers
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Enhanced CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-10px) rotate(5deg); }
          50% { transform: translateY(-5px) rotate(-5deg); }
          75% { transform: translateY(-15px) rotate(3deg); }
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}

