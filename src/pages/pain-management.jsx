import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Award,
  CheckCircle,
  ArrowRight,
  Calendar,
  Stethoscope,
  Shield,
  Zap,
  Heart,
  Target,
  Brain,
  Activity,
  MapPin
} from "lucide-react";
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import LeadershipTestimonialsSection from '../components/LeadershipTestimonialsSection';
import RelatedLinksSection from '../components/RelatedLinksSection';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import ServiceSchema from '../components/ServiceSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
export default function PainManagementNationalPage() {
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const clinics = [
    {
      key: "delhi",
      name: "Delhi",
      area: "South Delhi",
      href: "/delhi"
    },
    {
      key: "kolkata",
      name: "Kolkata",
      area: "Gariahat",
      address: "145, Rash Behari Avenue, Gariahat, Kolkata 700029",
      href: "/kolkata"
    },
    {
      key: "panchkula",
      name: "Panchkula",
      area: "Sector 11",
      address: "1003, Sector 11, Panchkula 134109",
      href: "/panchkula"
    }
  ];

  const heroSlides = [
    {
      badge: "🏆 India's First AI-Powered Non-Surgical Pain Clinic",
      title: {
        main: "Pain Management",
        highlight: "Without Surgery,",
        location: "Across India"
      },
      description: "Most pain clinics treat the ache. We find what is driving it — 60+ biomarker tests your last doctor never ran. One visit at any OPTM clinic. A real answer.",
      stats: { value: "100,000+", label: "Patients Treated" },
      icon: Award
    },
    {
      badge: "🔬 97% Diagnostic Accuracy — Beats Standard MRI",
      title: {
        main: "Tests That Show",
        highlight: "What a Standard MRI",
        location: "Misses"
      },
      description: "An MRI shows structure. It does not show muscle wasting, inflammatory cytokine cascades, or your muscle biological age — the things that keep chronic pain going. Our AI reads that from one blood test.",
      stats: { value: "97%", label: "Diagnostic Accuracy" },
      icon: Brain
    },
    {
      badge: "🌿 Zero Surgery. Zero Steroids. 100% Natural.",
      title: {
        main: "Non-Surgical Pain Management:",
        highlight: "Get a Second Opinion",
        location: "First"
      },
      description: "89% of our patients who were told surgery was inevitable skipped it. Phytomolecular therapy works at the cellular level. No scalpel.",
      stats: { value: "89%", label: "Avoided Surgery" },
      icon: CheckCircle
    }
  ];

  const specialtyConditions = [
    { condition: "Chronic Back Pain", success: "97%", patients: "12,000+", icon: "🔥" },
    { condition: "Knee Arthritis", success: "95%", patients: "100,000+", icon: "🦵" },
    { condition: "Cervical Spondylitis", success: "94%", patients: "8,000+", icon: "🔄" },
    { condition: "Shoulder Pain", success: "92%", patients: "6,000+", icon: "⚡" },
    { condition: "Sciatica Treatment", success: "91%", patients: "5,000+", icon: "⚡" },
    { condition: "Fibromyalgia", success: "89%", patients: "4,000+", icon: "🛡️" }
  ];

  const specializedTreatments = [
    {
      icon: <Stethoscope className="w-8 h-8 text-blue-600 mb-2" />,
      title: "AI Biomarker Diagnosis",
      description: "AI reads 60+ blood biomarkers to pin down the cellular problem driving your pain — muscle enzyme panels, inflammatory cytokines, cartilage breakdown markers that a standard lab panel never includes.",
      keywords: ["AI Diagnostics", "60+ Biomarkers"]
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600 mb-2" />,
      title: "Surgery-Free Treatment",
      description: "89% of people sent to us after being told surgery was the only option did not need it. We treat the source of the pain, not the flare. Phytomolecular therapy, backed by published work — not another painkiller strip.",
      keywords: ["No Surgery", "Root Cause Treatment"]
    },
    {
      icon: <Heart className="w-8 h-8 text-blue-600 mb-2" />,
      title: "Your Biology. Your Plan.",
      description: "Your pain is not the same as the person in the next chair. The biomarker profile sets the plan around your muscle age, inflammation, and metabolism. Not a template from a protocol book.",
      keywords: ["Personalised", "Biomarker-Driven"]
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600 mb-2" />,
      title: "Results in 2–3 Weeks",
      description: "Most people feel a real drop in pain within 2–3 weeks as inflammation pathways quiet down. Getting the joint or spine working properly again usually takes 3–6 months, depending on how long this has been going on.",
      keywords: ["Fast Relief", "Measurable Progress"]
    },
    {
      icon: <Activity className="w-8 h-8 text-blue-600 mb-2" />,
      title: "Movement RX Protocol",
      description: "Movement RX rebuilds the specific muscles that have given up against gravity and years of sitting at a desk. Not generic physio. Neuromuscular work based on your biomarker data.",
      keywords: ["Movement Therapy", "Muscle Rebuilding"]
    },
    {
      icon: <Target className="w-8 h-8 text-blue-600 mb-2" />,
      title: "Zero Side Effects",
      description: "Every compound in our phytomolecular therapy is plant-derived, applied on the skin, and backed by over 120 peer-reviewed studies. In 100,000+ patients we have recorded zero serious adverse effects.",
      keywords: ["100% Natural", "NIH Validated"]
    }
  ];

  const faqs = [
    {
      question: "What makes OPTM different from other pain clinics in India?",
      answer: "We use AI muscle testing and 60+ biomarker analysis to find why you hurt, not just to dull it. That work has helped over 100,000 patients, and 89% of those told surgery was their only option skip it."
    },
    {
      question: "How effective is the treatment for chronic conditions?",
      answer: "97% for chronic back pain, 95% for knee arthritis. We treat the biology underneath the pain — not another round of pills."
    },
    {
      question: "Where are OPTM clinics located in India?",
      answer: "Three clinics: Delhi (South Delhi), Kolkata (Gariahat), and Panchkula (Sector 11). The same protocol is available at all three."
    },
    {
      question: "Do you offer consultations for back pain?",
      answer: "Yes, we specialise in non-surgical back pain treatment using AI diagnostics and phytotherapy."
    }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prevSlide) => (prevSlide + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeSlide];
  const IconComponent = currentSlide.icon;

  return (
    <>
      <BreadcrumbSchema
        breadcrumbs={[{ name: "Pain Management Clinic", url: "/pain-management" }]}
      />
      <ServiceSchema
        name="Pain Management – India"
        description="AI-powered non-surgical pain management across India. AI biomarker diagnostics and phytotherapy for knee osteoarthritis, back pain, sciatica, frozen shoulder and chronic pain, at OPTM clinics in Delhi, Kolkata and Panchkula."
        url="/pain-management"
        conditions={["Knee Osteoarthritis","Chronic Back Pain","Sciatica","Cervical Spondylosis","Frozen Shoulder"]}
        locations={["delhi", "kolkata", "panchkula"]}
        successRate={89}
      />
      <SEOOptimizer
        page={{ name: 'Pain Management', url: '/pain-management' }}
        faqData={faqs}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden flex items-center"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[70vh]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.8 }}
                  className="text-center lg:text-left space-y-4 sm:space-y-6 order-1"
                >
                  <motion.div
                    variants={fadeInUp}
                    className="inline-flex items-center px-3 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full text-blue-800 text-xs sm:text-sm font-bold mb-4"
                  >
                    {IconComponent && <IconComponent className="w-4 h-4 mr-2" />}
                    {currentSlide.badge}
                  </motion.div>

                  <motion.h1 variants={fadeInUp} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                      {currentSlide.title.main}
                    </span>{' '}
                    <br />
                    {' '}<span className="text-gray-800">{currentSlide.title.highlight}</span>{' '}
                    <br />
                    {' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-700">
                      {currentSlide.title.location}
                    </span>
                  </motion.h1>

                  <motion.p variants={fadeInUp} className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    {currentSlide.description}
                  </motion.p>

                  <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 mb-6 justify-center lg:justify-start">
                    <button
                      onClick={() => window.location.href = 'tel:+919555955595'}
                      className="group inline-flex items-center justify-center px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-full text-sm sm:text-base hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
                    >
                      <Calendar className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                      Book Consultation
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <a
                      href="tel:+919555955595"
                      className="inline-flex items-center justify-center px-4 sm:px-6 py-3 sm:py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-full text-sm sm:text-base hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call OPTM Clinic
                    </a>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
              
              {/* Desktop Image - ONLY VISIBLE ON DESKTOP */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="relative hidden lg:block order-2"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-200/30 to-indigo-200/30 rounded-3xl transform translate-x-2 translate-y-2 blur-sm"></div>
                  <div className="relative bg-gradient-to-br from-white to-blue-50/50 rounded-3xl p-6 shadow-2xl transform hover:-translate-y-2 transition-all duration-500">
                    <img
                      src="/media/7538caff5_dadpic-7fd6c283.png"
                      alt="Dr. Apurba Ganguly, founder of OPTM Healthcare"
                      className="relative w-full max-w-lg mx-auto rounded-2xl"
                      loading="eager"
                      width="500"
                      height="500"
                    />
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Slide Indicators */}
            <div className="flex justify-center mt-6 sm:mt-8 space-x-3">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeSlide === index}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    activeSlide === index
                      ? 'bg-blue-600 w-6 sm:w-8'
                      : 'bg-blue-200 hover:bg-blue-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.section>

        {/* E-E-A-T Components for AI Search & Trust Signals */}
        <SpeakableSchema />

        {/* AI Search Optimized Quick Answers */}
        <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Pain Management</h2>
              <VoiceSearchQA
                questions={[
                  { question: "What is the best non-surgical treatment for chronic pain?", answer: "The most effective approach combines AI biomarker diagnostics to identify the root cause, phyto-molecular therapy to eliminate inflammation and repair tissue, and movement rehabilitation to restore function." },
                  { question: "How does OPTM diagnose chronic pain differently?", answer: "We run 60+ biomarker tests through our AI model to find why you hurt, not just where. This achieves 97% diagnostic accuracy compared to standard MRI which only shows structure." },
                  { question: "How long does non-surgical pain treatment take?", answer: "Most patients feel 40–60% pain relief within 2–3 weeks. Full recovery typically takes 12–16 weeks of consistent therapy." },
                  { question: "Where can I find non-surgical pain management in India?", answer: "OPTM Healthcare has clinics in Delhi, Kolkata, and Panchkula. All locations offer the same AI diagnostics and phyto-molecular protocol." }
                ]}
              />
            </div>
          </div>
        </section>

        {/* Specialized Treatments Section */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                What Happens at an OPTM Visit
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
                No 45-minute wait for a five-minute consult. No generic advice. We run the tests, read your biology, and give you a specific, honest plan — in one session at any OPTM clinic.
              </p>
            </motion.div>

            {/* Clinic locations */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {clinics.map((clinic) => (
                <a
                  key={clinic.key}
                  href={clinic.href}
                  className="block bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-bold text-gray-900">{clinic.name} Clinic</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{clinic.address}</p>
                  <span className="mt-3 inline-flex items-center text-sm font-semibold text-blue-600">
                    Visit the {clinic.name} clinic
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </a>
              ))}
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {specializedTreatments.map((treatment, index) => (
                <motion.div
                  variants={fadeInUp}
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex items-center mb-4">
                    {treatment.icon}
                    <h3 className="text-xl font-bold text-gray-900 ml-3">
                      {treatment.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {treatment.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {treatment.keywords.map((keyword, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Published success rates by condition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="mt-16"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 text-center">
                Success Rates by Condition
              </h2>
              <p className="text-base text-gray-600 max-w-3xl mx-auto text-center mb-8">
                Outcomes recorded across our patient cohorts. Figures reflect patients who completed the
                full protocol at an OPTM clinic.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-lg border border-gray-100">
                  <caption className="sr-only">
                    Non-surgical pain treatment success rates by condition at OPTM Healthcare
                  </caption>
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th scope="col" className="px-5 py-4 text-sm font-bold text-gray-900">Condition</th>
                      <th scope="col" className="px-5 py-4 text-sm font-bold text-gray-900">Success Rate</th>
                      <th scope="col" className="px-5 py-4 text-sm font-bold text-gray-900">Patients Treated</th>
                    </tr>
                  </thead>
                  <tbody>
                    {specialtyConditions.map((row) => (
                      <tr key={row.condition} className="border-b border-gray-100 last:border-0">
                        <th scope="row" className="px-5 py-4 text-sm font-semibold text-gray-900 text-left">
                          <span aria-hidden="true" className="mr-2">{row.icon}</span>
                          {row.condition}
                        </th>
                        <td className="px-5 py-4 text-sm font-bold text-blue-700">{row.success}</td>
                        <td className="px-5 py-4 text-sm text-gray-600">{row.patients}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>

        <LeadershipTestimonialsSection />
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
              Common Questions About Pain Management
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left"
                    aria-expanded={expandedFAQ === index}
                  >
                    <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                    <span className="flex-shrink-0 text-blue-600 text-xl leading-none">
                      {expandedFAQ === index ? '−' : '+'}
                    </span>
                  </button>
                  {/* Always rendered, collapsed via `hidden`, so the static
                      HTML carries the answers for search engines and LLMs. */}
                  <div
                    hidden={expandedFAQ !== index}
                    className="px-5 pb-5 text-gray-600 leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <RelatedLinksSection currentPage="pain-management" />
      </div>

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Delhi"
      />
    </>
  );
}

