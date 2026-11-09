import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../components/hooks/useLanguage';
import { Award, Users, Target, TrendingUp, Heart, Microscope, CheckCircle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import ImageOptimizer from '../components/ImageOptimizer';
import PublishedJournalsSection from '../components/PublishedJournalsSection';
import PageFAQ from '../components/PageFAQ';

export default function AboutUs() {
  const { t } = useLanguage();

  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  const founderSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Dr. Apurba Ganguly",
    "jobTitle": "Founder & Chief Scientist",
    "image": "https://optmhealthcare.com/images/brand/7538caff5_dadpic.png",
    "description": "Biochemist and founder of OPTM Healthcare. 35+ years of research in pain biochemistry, phytomedicine, and AI diagnostics.",
    "affiliation": {
      "@type": "Organization",
      "name": "OPTM Healthcare"
    },
    "alumniOf": "Calcutta Medical College",
    "knowsAbout": ["Biochemistry", "Pain Management", "Phytomedicine", "Artificial Intelligence in Healthcare"],
    "award": [
      "Rose of Paracelsus Award (EMA)",
      "Best Scientist of the Year (Scientific Laurels)"
    ],
    "sameAs": [
      "https://www.linkedin.com/in/dr-apurba-ganguly/",
      "https://scholar.google.com/citations?user=DrApurbaGanguly"
    ]
  };

  const stats = [
    { icon: Users, value: "100,000+", label: t('hero.trust2'), color: "text-blue-600", bg: "bg-blue-50" },
    { icon: Award, value: "97%", label: t('hero.trust1'), color: "text-green-600", bg: "bg-green-50" },
    { icon: TrendingUp, value: "35+", label: t('expertise.yearsOfExcellence'), color: "text-purple-600", bg: "bg-purple-50" },
    { icon: Microscope, value: "120+", label: t('scientificRevolution.highlight1Title'), color: "text-orange-600", bg: "bg-orange-50" }
  ];

  const values = [
    { 
      title: t('aboutUs.value1Title'), 
      desc: t('aboutUs.value1Description'), 
      icon: Microscope,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    { 
      title: t('aboutUs.value2Title'), 
      desc: t('aboutUs.value2Description'), 
      icon: Heart,
      color: "text-red-600",
      bg: "bg-red-50"
    },
    { 
      title: t('aboutUs.value3Title'), 
      desc: t('aboutUs.value3Description'), 
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50"
    },
    { 
      title: t('aboutUs.value4Title'), 
      desc: t('aboutUs.value4Description'), 
      icon: Award,
      color: "text-purple-600",
      bg: "bg-purple-50"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOOptimizer
        page={{ name: "About Us", url: "/about-us" }}
        customSchema={founderSchema}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-gradient-to-br from-green-50 via-white to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-800 text-sm font-bold mb-6">
                <Target className="w-4 h-4 mr-2" />
                {t('aboutUs.badge')}
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                About OPTM Healthcare – Non-Surgical Pain Management Since 1999
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {t('aboutUs.heroSubtitle')}
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  {t('bookingButton.text')}
                </button>
                <a 
                   href="#our-story"
                   className="px-8 py-4 rounded-full font-bold text-lg border-2 border-gray-200 text-gray-700 hover:border-green-600 hover:text-green-600 transition-all"
                >
                  {t('common.readMore')}
                </a>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-green-200 to-blue-200 rounded-[2rem] transform rotate-3 scale-105 opacity-50"></div>
              <ImageOptimizer 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80" 
                alt="OPTM Healthcare Team"
                width={800}
                height={600}
                className="rounded-[2rem] shadow-2xl relative z-10 object-cover h-[500px] w-full"
              />
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-xs hidden md:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">35+ Years</p>
                    <p className="text-sm text-gray-500">of biochemistry research</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white -mt-16 relative z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center mb-4`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="founder" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="relative h-[400px] lg:h-auto">
                <ImageOptimizer 
                  src="/images/brand/7538caff5_dadpic.png" 
                  alt="Dr. Apurba Ganguly"
                  width={600}
                  height={800}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold">{t('aboutUs.founderName')}</h3>
                    <p className="opacity-90">{t('aboutUs.educationValue')}</p>
                  </div>
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="inline-block bg-purple-100 text-purple-800 px-4 py-1 rounded-full text-sm font-semibold mb-6 w-fit">
                  {t('aboutUs.founderBadge')}
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  He asked whether joint pain starts in the joint. <span className="text-purple-600">Usually, it doesn't.</span>
                </h2>
                <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                  In the 1980s, Dr. Apurba Ganguly — a PhD biochemist — started asking why some people with “mild” X-rays could barely walk, while others with ugly scans had little pain. His working theory: chronic joint pain is often a muscle and metabolic problem first. 35+ years, 100,000+ patients, and a European Medical Association award later, that is still how we work.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  His research pointed to hidden muscle degeneration — he called it <strong>MD-OADs</strong> — that standard MRIs and X-rays miss. So we measure 60+ blood biomarkers, estimate muscle biological age, and treat the biology imaging never shows. Plant-molecular therapy is the treatment layer. The bloodwork is the map.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4">
                    <Award className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{t('aboutUs.recognition1')}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{t('aboutUs.recognition2')}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Microscope className="w-6 h-6 text-blue-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{t('aboutUs.recognition3')}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <img
                      src="/Scientist-of-the-year-Dr-Apurba-Ganguly.png"
                      alt="Best Scientist of the Year Award by Scientific Laurels for Dr. Apurba Ganguly"
                      width={48}
                      height={48}
                      className="w-12 h-auto object-contain flex-shrink-0"
                      loading="lazy"
                    />
                    <span className="text-gray-700 font-medium">Best Scientist of the Year – Scientific Laurels</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story / Mission */}
      <section id="our-story" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">We opened in 1999 because surgery and painkillers were the only two answers most people got</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Since 1999 we have asked a simpler question: <em>can we treat the biology driving the pain, without a joint replacement, a steroid series, or a lifetime of tablets?</em></p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
             <div className="bg-blue-50 rounded-2xl p-8 lg:p-10 border border-blue-100">
               <Target className="w-12 h-12 text-blue-600 mb-6" />
<h3 className="text-2xl font-bold text-gray-900 mb-4">{t('aboutUs.mission')}</h3>
               <p className="text-lg text-gray-700 leading-relaxed">
                  {t('aboutUs.missionContent')}
               </p>
             </div>
             
             <div className="bg-green-50 rounded-2xl p-8 lg:p-10 border border-green-100">
               <Heart className="w-12 h-12 text-green-600 mb-6" />
<h3 className="text-2xl font-bold text-gray-900 mb-4">{t('aboutUs.vision')}</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {t('aboutUs.visionContent')}
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Four rules we actually follow in clinic</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-6">100,000+ patients later, these still decide how we diagnose and how we treat.</p>
            <div className="h-1 w-20 bg-green-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-green-500 transition-colors"
              >
                <val.icon className="w-10 h-10 text-green-400 mb-6" />
                <h3 className="text-xl font-bold mb-4">{val.title}</h3>
                <p className="text-gray-400 leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Published Journals */}
      <PublishedJournalsSection />

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-[2.5rem] p-12 lg:p-20 text-center text-white shadow-2xl overflow-hidden relative">
            {/* Background decorative circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full translate-x-1/3 translate-y-1/3"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                Find out what your bloodwork says about the pain
              </h2>
              <p className="text-green-100 text-xl mb-10 leading-relaxed">
                You get a 60+ biomarker assessment, a sit-down with a pain clinician, and a written report in plain English: what we found, what we can treat, and how many weeks that usually takes. No pressure to start the same day.
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-green-700 px-10 py-5 rounded-full font-bold text-xl hover:bg-green-50 transition-all shadow-xl transform hover:scale-105"
              >
                Book My Assessment
              </button>
              <p className="text-green-200 text-sm mt-4">Assessment includes AI diagnosis, a specialist consult, and a written report</p>
            </div>
          </div>
        </div>
      </section>

      <PageFAQ path="/about-us" title="Questions About OPTM Healthcare" className="py-16 bg-white" />

      <React.Suspense fallback={null}>
        <AppointmentModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
        />
      </React.Suspense>
    </div>
  );
}

