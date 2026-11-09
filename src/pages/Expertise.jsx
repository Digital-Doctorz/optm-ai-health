import React from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Users, Microscope, Brain, Target, Zap, CheckCircle, Star } from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';
import PageFAQ from '@/components/PageFAQ';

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
      achievement: "Started pain biochemistry research", 
      location: "Medical College" 
    },
    { 
      year: "2005", 
      achievement: "First biomarker protocol in clinic", 
      location: "Research Institute" 
    },
    { 
      year: "2015", 
      achievement: "Brought AI diagnostics into the OPTM protocol", 
      location: "OPTM Healthcare" 
    },
    { 
      year: "2024", 
      achievement: "100,000+ Patients Treated Across OPTM Clinics", 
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
          "image": "https://optmhealthcare.com/images/brand/7538caff5_dadpic.png",
          "worksFor": {
            "@type": "MedicalBusiness",
            "name": "OPTM Healthcare"
          },
          "alumniOf": "Medical College (Research start)",
          "knowsAbout": ["Chronic Pain Management", "AI Diagnostics", "Biomarker Testing", "Phytotherapy", "Non-surgical pain treatment"],
          "description": "Dr. Apurba Ganguly founded OPTM Healthcare. He has more than 35 years of research experience in pain biochemistry, biomarker-based assessment, and non-surgical care protocols. More than 100,000 patients have been treated across OPTM clinics; individual outcomes depend on the condition and clinical plan."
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
                  "Most chronic pain is biology we can measure. We use blood biomarkers and muscle age, then treat with plant-based compounds and movement — not a knife, and not another painkiller prescription."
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

        {/* Clinical expertise explained */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
          aria-labelledby="expertise-clinical-heading"
        >
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-7 sm:p-9 border border-white/20">
              <h2 id="expertise-clinical-heading" className="text-3xl sm:text-4xl font-bold text-white mb-5">
                What clinical expertise means in a patient visit
              </h2>
              <p className="text-blue-100 leading-relaxed mb-5">
                Expertise is not a diagnosis based on an image alone. At OPTM, the clinical process begins by listening to the pattern of pain, reviewing the medical history, examining the affected area, and identifying whether the presentation is appropriate for a non-surgical pathway. Imaging and laboratory findings are interpreted as parts of that assessment rather than as a stand-alone verdict.
              </p>
              <p className="text-blue-100 leading-relaxed mb-5">
                For knee pain, that can mean separating early-stage degenerative change from a ligament, tendon, inflammatory, or post-traumatic problem. For spine pain, it can mean checking whether symptoms point to a mechanical, neurological, referred, or systemic source. The resulting plan may combine biomarker review, guided movement, load management, manual or physical therapy, and carefully selected phytotherapeutic options.
              </p>
              <p className="text-blue-100 leading-relaxed">
                A responsible expert also identifies when not to continue a non-surgical approach. Advanced arthritis, progressive neurological loss, infection, fracture, severe instability, or rapidly worsening symptoms may require imaging review, a surgical opinion, or another medical specialty. The aim is not surgery avoidance at any cost; it is appropriate, measurable, and safer care.
              </p>
            </div>

            <div className="space-y-5">
              <div className="bg-blue-950/40 rounded-2xl p-6 border border-blue-300/20">
                <h3 className="text-xl font-bold text-blue-200 mb-3">1. Establish the baseline</h3>
                <p className="text-gray-200 leading-relaxed">
                  Record symptoms, function, relevant diagnoses, previous treatment, examination findings, and available investigation results. A clear baseline makes later change measurable and reduces the risk of attributing improvement to the wrong intervention.
                </p>
              </div>
              <div className="bg-green-950/40 rounded-2xl p-6 border border-green-300/20">
                <h3 className="text-xl font-bold text-green-200 mb-3">2. Match the protocol to the problem</h3>
                <p className="text-gray-200 leading-relaxed">
                  Not every pain condition responds to the same combination of tests, movement, and plant-based formulations. Treatment is staged around the diagnosis, disease grade, risk factors, and the patient's own goals for daily activity.
                </p>
              </div>
              <div className="bg-emerald-950/40 rounded-2xl p-6 border border-emerald-300/20">
                <h3 className="text-xl font-bold text-emerald-200 mb-3">3. Review and escalate</h3>
                <p className="text-gray-200 leading-relaxed">
                  Follow-up should include a documented change in pain, function, mobility, or relevant markers. If the expected response is absent, the plan should be reassessed and the patient referred when the clinical picture falls outside the scope of non-surgical care.
                </p>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
                <p className="text-gray-200 leading-relaxed">
                  In the documented cohort of more than 1,000 Grade 1-3 knee patients observed from 2019 to 2024, 89% avoided a knee-replacement recommendation after the OPTM protocol. This cohort-specific figure provides useful context, but it does not predict the outcome for every patient or every stage of osteoarthritis.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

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
              <span className="text-blue-200 ml-2 sm:ml-4 text-base sm:text-lg">Clinic visits in Delhi, Kolkata, and Panchkula</span>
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
              What we can actually show you
            </h3>
            <p className="text-blue-200 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg px-4 leading-relaxed">
              35+ years of research, published papers, and clinic outcomes — not a slogan.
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
                Patients Treated Across OPTM Clinics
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
                89%
              </div>
              <p className="text-blue-200 text-xs sm:text-sm lg:text-base font-medium leading-tight px-1">
                Knee-Replacement Avoidance in Documented Grade 1-3 Cohort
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
                Years of pain biochemistry research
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

      <PageFAQ path="/expertise" title="Questions About OPTM's Expertise" className="py-16 bg-white" />
    </section>
  );
}

