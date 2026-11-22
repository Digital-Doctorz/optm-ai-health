import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppointmentModal from '../AppointmentModal';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function ConditionPageLayout({ pageData }) {
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        data-schema="page"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageData.schema) }}
      />
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-24 sm:py-32 bg-gradient-to-br from-purple-50 via-white to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.p variants={fadeInUp} className="text-base font-semibold text-purple-600 tracking-wide uppercase">{pageData.hero.breadcrumb}</motion.p>
            <motion.h1 variants={fadeInUp} className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
              {pageData.hero.title}
            </motion.h1>
            <motion.p variants={fadeInUp} className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-gray-600">
              {pageData.hero.subtitle}
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-8 flex justify-center gap-4">
              <a href="tel:+918276995388" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition">
                Call to Book in Kolkata
              </a>
              <a href="tel:+918276995388" className="inline-flex items-center justify-center px-6 py-3 border-2 border-purple-600 text-base font-medium rounded-full text-purple-600 bg-white hover:bg-purple-50 transition">
                Call +91-82769-95388
              </a>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Main Content Area */}
      <div className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-16">
              {/* Overview Section */}
              <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
                <motion.h2 variants={fadeInUp} className="text-3xl font-bold text-gray-900 mb-6">{pageData.overview.title}</motion.h2>
                <motion.p variants={fadeInUp} className="text-lg text-gray-600 leading-relaxed">
                  {pageData.overview.content}
                </motion.p>
              </motion.section>

              {/* Symptoms Section */}
              <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
                <motion.h2 variants={fadeInUp} className="text-3xl font-bold text-gray-900 mb-8">{pageData.symptoms.title}</motion.h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {pageData.symptoms.list.map((symptom, index) => (
                    <motion.div variants={fadeInUp} key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-purple-600" />
                      </div>
                      <p className="text-gray-700">{symptom}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* OPTM Treatment Section */}
              <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8">
                <motion.h2 variants={fadeInUp} className="text-3xl font-bold text-gray-900 mb-6">{pageData.treatment.title}</motion.h2>
                <motion.p variants={fadeInUp} className="text-lg text-gray-600 mb-8">{pageData.treatment.intro}</motion.p>
                <div className="space-y-6">
                  {pageData.treatment.steps.map((step, index) => (
                    <motion.div variants={fadeInUp} key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center">{index + 1}</div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">{step.title}</h3>
                        <p className="mt-1 text-gray-600">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* FAQ Section */}
              <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
                <motion.h2 variants={fadeInUp} className="text-3xl font-bold text-gray-900 mb-8">{pageData.faq.title}</motion.h2>
                <div className="space-y-4">
                  {pageData.faq.questions.map((faqItem, index) => (
                    <motion.div variants={fadeInUp} key={index} className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-800">{faqItem.q}</h3>
                      <p className="mt-2 text-gray-600">{faqItem.a}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* Medical Disclaimer */}
              

              {/* Related Conditions */}
              <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
                <motion.h2 variants={fadeInUp} className="text-3xl font-bold text-gray-900 mb-6">Explore More Treatments at Our Kolkata Clinic</motion.h2>
                <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Link to="/kolkata" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
                    <span className="text-gray-700 group-hover:text-purple-700 font-medium">Kolkata Pain Management Clinic</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
                  </Link>
                  <Link to="/best-slipped-disc-treatment" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
                    <span className="text-gray-700 group-hover:text-purple-700 font-medium">Slipped Disc Treatment Kolkata</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
                  </Link>
                  <Link to="/chronic-back-pain-treatment" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
                    <span className="text-gray-700 group-hover:text-purple-700 font-medium">Back Pain Treatment Kolkata</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
                  </Link>
                  <Link to="/frozen-shoulder-therapy" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
                    <span className="text-gray-700 group-hover:text-purple-700 font-medium">Frozen Shoulder Therapy Kolkata</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
                  </Link>
                </motion.div>
              </motion.section>
            </div>

            {/* Right Column - Sidebar */}
            <aside className="lg:col-span-1 space-y-8">
              {/* Case Study */}
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }} className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-purple-500">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{pageData.caseStudy.title}</h3>
                <div className="flex items-center space-x-3 mb-4">
                  <img src="https://i.pravatar.cc/48?u=patient1" alt={`${pageData.caseStudy.patient} - ${pageData.caseStudy.title}`} width="48" height="48" className="w-12 h-12 rounded-full" loading="lazy" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }} />
                  <div>
                    <p className="font-semibold text-gray-800">{pageData.caseStudy.patient}</p>
                    <p className="text-sm text-gray-500">{pageData.caseStudy.location}</p>
                  </div>
                </div>
                <blockquote className="italic text-gray-600 border-l-4 border-purple-200 pl-4 mb-4">
                  "{pageData.caseStudy.quote}"
                </blockquote>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-red-50 p-3 rounded-lg">
                    <p className="text-sm font-semibold text-red-700">Before</p>
                    <p className="text-gray-800">{pageData.caseStudy.before}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-sm font-semibold text-green-700">After</p>
                    <p className="text-gray-800">{pageData.caseStudy.after}</p>
                  </div>
                </div>
              </motion.div>

              {/* Kolkata Clinic Facility Card */}
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                <div className="relative">
                  <img
                    src="/images/clinics/kolkata-clinic-reception.jpg"
                    alt="OPTM Healthcare Kolkata clinic at 145 Rash Behari Avenue, Gariahat"
                    className="w-full h-auto object-contain block"
                    loading="lazy"
                    width={765}
                    height={509}
                    onError={(e) => {
                      if (!e.currentTarget.dataset.tried) {
                        e.currentTarget.dataset.tried = '1';
                        e.currentTarget.src = '/kolkata-clinic-reception.jpg';
                      }
                    }}
                  />
                  <div className="absolute top-2 left-2">
                    <span className="px-2.5 py-1 bg-white/95 backdrop-blur-md rounded-full text-emerald-800 text-[11px] font-bold shadow-xs">
                      📍 Gariahat Clinic
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-gray-900 text-base mb-1">OPTM Healthcare Kolkata</h4>
                  <p className="text-xs text-gray-600 mb-2 leading-relaxed">
                    145, Rash Behari Avenue, Gariahat, Kolkata 700029 (Near Gariahat Crossing)
                  </p>
                  <p className="text-xs text-gray-500 mb-4">
                    Mon – Sat: 10:00 AM – 8:00 PM
                  </p>
                  <a
                    href="tel:+918276995388"
                    className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-center block text-xs transition shadow-sm"
                  >
                    Call Clinic: +91-82769-95388
                  </a>
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.1 }} className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 text-white text-center">
                <h3 className="text-2xl font-bold mb-4">Take the First Step to Relief</h3>
                <p className="mb-6">Book your AI-powered assessment today and discover the true cause of your pain.</p>
                <a href="tel:+918276995388" className="w-full bg-white text-purple-600 font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition shadow-lg block text-center mt-4">
                  Call to Book
                </a>
              </motion.div>
            </aside>

          </div>
        </div>
      </div>
      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Kolkata"
      />
    </div>
  );
}