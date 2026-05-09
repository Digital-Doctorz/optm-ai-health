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

export default function AdhesiveCapsulitisTreatmentMohali() {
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
            Adhesive Capsulitis (Frozen Shoulder) Treatment in Mohali
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-purple-200 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Restore Shoulder Mobility Safely and Naturally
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
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('frozenShoulder.diagnosisTitle')}</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center mb-2">
                      <Stethoscope className="w-6 h-6 text-blue-600 mr-3" />
                      <h4 className="font-semibold text-lg text-gray-800">{t('frozenShoulder.physicalExamTitle')}</h4>
                    </div>
                    <p className="text-gray-600 ml-9">{t('frozenShoulder.physicalExamDesc')}</p>
                  </div>
                  <div>
                    <div className="flex items-center mb-2">
                      <Eye className="w-6 h-6 text-blue-600 mr-3" />
                      <h4 className="font-semibold text-lg text-gray-800">{t('frozenShoulder.imagingTestsTitle')}</h4>
                    </div>
                    <p className="text-gray-600 ml-9 mb-4">{t('frozenShoulder.imagingTestsDesc')}</p>
                    <div className="ml-9 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                      <p className="text-sm text-red-800">{t('frozenShoulder.imagingLimitations')}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center mb-2">
                      <Search className="w-6 h-6 text-green-600 mr-3" />
                      <h4 className="font-semibold text-lg text-gray-800">{t('frozenShoulder.optmDiagnosisTitle')}</h4>
                    </div>
                    <p className="text-gray-700 ml-9">{t('frozenShoulder.optmDiagnosisDesc')}</p>
                  </div>
                </div>
              </div>
            </motion.section>


            {/* Comparison Section */}
            <motion.section 
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t('frozenShoulder.comparisonTitle')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Conventional Treatment */}
                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-red-800 mb-4 text-center">{t('frozenShoulder.conventionalTitle')}</h3>
                  <ul className="space-y-4">
                    {conventionalTreatments.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <div className="text-red-500 mr-3 mt-1 flex-shrink-0">{item.icon}</div>
                        <div>
                          <h4 className="font-semibold text-gray-800">{t(item.title)}</h4>
                          <p className="text-sm text-gray-600">{t(item.description)}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-red-700 mt-6 font-semibold bg-red-100 p-2 rounded-md">{t('frozenShoulder.conventionalLimitations')}</p>
                </div>
                {/* OPTM Advantage */}
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-800 mb-4 text-center">{t('frozenShoulder.optmTitle')}</h3>
                   <ul className="space-y-4">
                    {optmAdvantages.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <div className="text-green-500 mr-3 mt-1 flex-shrink-0">{item.icon}</div>
                        <div>
                          <h4 className="font-semibold text-gray-800">{t(item.title)}</h4>
                          <p className="text-sm text-gray-600">{t(item.description)}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

             {/* Exercises Section */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">{t('frozenShoulder.exercisesTitle')}</h2>
              <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">{t('frozenShoulder.exercisesIntro')}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {exercises.map((exercise, index) => (
                  <ExerciseCard key={index} {...exercise} />
                ))}
              </div>
            </motion.section>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-8 space-y-8">
              <motion.div 
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-blue-600"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{t('frozenShoulder.ctaTitle')}</h3>
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-blue-600 mb-2">₹990/-</div>
                  <div className="text-gray-600 font-medium">Complete AI Shoulder Assessment</div>
                </div>
                
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-6 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg text-lg mb-4 flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold">+91-172-505-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>{t('frozenShoulder.satisfaction')}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </aside>
        </div>
      </main>
      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Mohali"
      />
    </div>
  );
}