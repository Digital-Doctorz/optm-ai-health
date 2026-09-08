import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, XCircle, Shield, Activity, Star, Phone, Calendar, Stethoscope, Eye, Search
} from 'lucide-react';

const ExerciseCard = ({ icon, title, description }) => {
  const { t } = useLanguage();
  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center mb-4">
        <div className="bg-green-100 text-green-700 rounded-full p-2 mr-4">
          {icon}
        </div>
        <h4 className="text-lg font-semibold text-gray-800">{t(title)}</h4>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{t(description)}</p>
    </motion.div>
  );
};

export default function FrozenShoulderPage() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const conventionalTreatments = [
    { title: 'frozenShoulder.conventional1Title', description: 'frozenShoulder.conventional1Desc', icon: <XCircle/> },
    { title: 'frozenShoulder.conventional2Title', description: 'frozenShoulder.conventional2Desc', icon: <XCircle/> },
    { title: 'frozenShoulder.conventional3Title', description: 'frozenShoulder.conventional3Desc', icon: <XCircle/> },
  ];

  const optmAdvantages = [
    { title: 'frozenShoulder.optm1Title', description: 'frozenShoulder.optm1Desc', icon: <CheckCircle/> },
    { title: 'frozenShoulder.optm2Title', description: 'frozenShoulder.optm2Desc', icon: <CheckCircle/> },
    { title: 'frozenShoulder.optm3Title', description: 'frozenShoulder.optm3Desc', icon: <CheckCircle/> },
  ];

  const exercises = [
    { title: "frozenShoulder.exercise1Title", description: "frozenShoulder.exercise1Desc", icon: <Activity className="w-6 h-6" /> },
    { title: "frozenShoulder.exercise2Title", description: "frozenShoulder.exercise2Desc", icon: <Activity className="w-6 h-6" /> },
    { title: "frozenShoulder.exercise3Title", description: "frozenShoulder.exercise3Desc", icon: <Activity className="w-6 h-6" /> },
    { title: "frozenShoulder.exercise4Title", description: "frozenShoulder.exercise4Desc", icon: <Activity className="w-6 h-6" /> },
    { title: "frozenShoulder.exercise5Title", description: "frozenShoulder.exercise5Desc", icon: <Activity className="w-6 h-6" /> },
    { title: "frozenShoulder.exercise6Title", description: "frozenShoulder.exercise6Desc", icon: <Shield className="w-6 h-6" /> },
    { title: "frozenShoulder.exercise7Title", description: "frozenShoulder.exercise7Desc", icon: <Shield className="w-6 h-6" /> }
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl font-extrabold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {t('frozenShoulder.heroTitle')}
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-purple-200 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {t('frozenShoulder.heroSubtitle')}
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-2">
            {/* Overview Section */}
            <motion.section 
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('frozenShoulder.overviewTitle')}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{t('frozenShoulder.overviewDesc')}</p>
            </motion.section>

            {/* Medical Diagnosis Section */}
            <motion.section 
              className="mb-12 bg-white rounded-xl p-8 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="flex items-center mb-6">
                <Search className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">{t('frozenShoulder.diagnosisTitle')}</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{t('frozenShoulder.physicalExamTitle')}</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">{t('frozenShoulder.physicalExamDesc')}</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{t('frozenShoulder.imagingTestsTitle')}</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">{t('frozenShoulder.imagingTestsDesc')}</p>
                  <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
                    <p className="text-red-800 font-semibold">{t('frozenShoulder.imagingLimitations')}</p>
                  </div>
                </div>

                <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                  <div className="flex items-center mb-3">
                    <Eye className="w-6 h-6 text-green-600 mr-2" />
                    <h4 className="text-lg font-bold text-green-800">{t('frozenShoulder.optmDiagnosisTitle')}</h4>
                  </div>
                  <p className="text-green-700 leading-relaxed">{t('frozenShoulder.optmDiagnosisDesc')}</p>
                </div>
              </div>
            </motion.section>

            {/* Conventional Treatment Section */}
            <motion.section 
              className="mb-12 bg-white rounded-xl p-8 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <div className="flex items-center mb-6">
                <Stethoscope className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">{t('frozenShoulder.conventionalTreatmentTitle')}</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-red-700 mb-3">{t('frozenShoulder.medicationsTitle')}</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">{t('frozenShoulder.medicationsDesc')}</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-red-700 mb-3">{t('frozenShoulder.physicalTherapyTitle')}</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">{t('frozenShoulder.physicalTherapyDesc')}</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-red-700 mb-3">{t('frozenShoulder.surgicalProceduresTitle')}</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">{t('frozenShoulder.surgicalProceduresDesc')}</p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">â€¢</span>
                      <span>{t('frozenShoulder.steroidInjections')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">â€¢</span>
                      <span>{t('frozenShoulder.hydrodilatation')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">â€¢</span>
                      <span>{t('frozenShoulder.shoulderManipulation')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">â€¢</span>
                      <span>{t('frozenShoulder.arthroscopy')}</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
                  <p className="text-red-800 font-semibold">{t('frozenShoulder.conventionalLimitations')}</p>
                </div>
              </div>
            </motion.section>

            {/* Comparison Section */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">{t('frozenShoulder.comparisonTitle')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Conventional Treatments */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <h3 className="text-xl font-semibold text-red-600 mb-4 flex items-center"><XCircle className="mr-2"/> {t('frozenShoulder.conventionalTitle')}</h3>
                  <div className="space-y-4">
                    {conventionalTreatments.map((item, index) => (
                      <div key={index} className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                        <h4 className="font-bold text-red-800">{t(item.title)}</h4>
                        <p className="text-sm text-red-700">{t(item.description)}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
                {/* OPTM Advantage */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <h3 className="text-xl font-semibold text-green-600 mb-4 flex items-center"><CheckCircle className="mr-2"/> {t('frozenShoulder.optmTitle')}</h3>
                   <div className="space-y-4">
                    {optmAdvantages.map((item, index) => (
                      <div key={index} className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                        <h4 className="font-bold text-green-800">{t(item.title)}</h4>
                        <p className="text-sm text-green-700">{t(item.description)}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>
            
            {/* Exercises Section */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('frozenShoulder.exercisesTitle')}</h2>
              <p className="text-gray-700 mb-8">{t('frozenShoulder.exercisesIntro')}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {exercises.map((exercise, index) => (
                  <ExerciseCard key={index} {...exercise} />
                ))}
              </div>
            </section>
          </div>

          {/* Right Column (Sidebar) */}
          <aside className="lg:col-span-1">
            <motion.div 
              className="sticky top-24 bg-white rounded-xl shadow-xl p-6 border-t-4 border-purple-600"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{t('frozenShoulder.ctaTitle')}</h3>
              <p className="text-gray-600 text-center mb-6">{t('frozenShoulder.ctaSubtitle')}</p>
              
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 px-6 rounded-full hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg flex items-center justify-center text-lg"
              >
                <Calendar className="w-5 h-5 mr-2" />
                {t('pageContent.bookAssessment')}
              </button>
              <p className="text-center text-gray-600 font-bold text-2xl my-4">â‚¹/-</p>

              <div className="border-t pt-4 mt-4 space-y-3">
                <a href="tel:+919555955595" className="flex items-center text-gray-700 hover:text-purple-600">
                  <Phone className="w-5 h-5 mr-3 text-purple-500"/>
                  <span className="font-semibold">+91-33-4008-5555</span>
                </a>
                <div className="flex items-center text-gray-700">
                  <Star className="w-5 h-5 mr-3 text-yellow-400"/>
                  <span className="font-semibold">{t('frozenShoulder.satisfaction')}</span>
                </div>
              </div>
            </motion.div>
          </aside>
        </div>
      </main>

      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Kolkata"
      />
    </div>
  );
}

