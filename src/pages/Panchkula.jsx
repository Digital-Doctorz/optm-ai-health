import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Star,
  Award,
  Users,
  ArrowRight,
  Calendar,
  Navigation,
  Stethoscope,
  ChevronDown,
  ChevronUp,
  Shield,
  Zap,
  Heart,
  Brain,
  Activity,
  TrendingUp
} from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import LocalBusinessSchema from '../components/LocalBusinessSchema';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EnhancedLocalBusinessSchema from '../components/EnhancedLocalBusinessSchema';
import HighTrafficKeywords from '../components/HighTrafficKeywords';
import { Link } from 'react-router-dom';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Panchkula() {
  const { t } = useLanguage();
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('conditions');
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const locationDetails = {
    name: "OPTM Healthcare - Panchkula",
    address: {
      street: "1003, Sector 11, Near Panchkula Golf Club",
      city: "Panchkula - 134109"
    },
    phone: "+91-9555-9555-95",
    hours: "Mon-Sat: 9:00 AM - 7:00 PM, Sun: 9:00 AM - 2:00 PM",
    geo: { lat: 30.6942, lng: 76.8534 },
    googleMapsLink: "https://maps.google.com/?q=OPTM+Healthcare+Panchkula+Sector+11"
  };

  const heroSlides = [
    {
      badge: "Panchkula's AI Biomarker Pain Clinic — Sector 11",
      title: {
        main: "Finally, a Pain Clinic",
        highlight: "That Finds the Root Cause.",
        location: "Panchkula, Tricity.",
      },
      description: "Most Tricity patients come to us after months of physiotherapy, painkillers that stopped working, and being told surgery is the only option. Our AI reads 40+ biomarkers from your blood and pinpoints what everyone else missed — in one session, for ₹990. Serving Chandigarh, Zirakpur & all of Tricity.",
      stats: { value: "5,000+", label: "Tricity Patients Healed" },
      icon: Brain
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeSlide];
  const IconComponent = currentSlide.icon;

  const patientReviews = [
    {
      name: "Rajesh Verma",
      location: "Chandigarh",
      rating: 5,
      review: "I had been to PGI and multiple orthos for my chronic back pain. Everyone recommended surgery. OPTM's AI diagnosis found the real issue in one visit. After 3 months of treatment, I'm pain-free and back to my morning walks.",
      condition: "Chronic Back Pain",
      treatment: "3 months",
      beforeAfter: { before: "Couldn't sit for more than 15 minutes", after: "Pain-free, active lifestyle restored" }
    },
    {
      name: "Sunita Sharma",
      location: "Tricity",
      rating: 5,
      review: "My knee arthritis was so bad I couldn't climb stairs. OPTM's natural treatment protocol saved me from knee replacement surgery. Six months later, I walk 5km daily without pain.",
      condition: "Knee Arthritis",
      treatment: "6 months",
      beforeAfter: { before: "Couldn't climb stairs without excruciating pain", after: "Walking 5km daily, no pain" }
    },
    {
      name: "Amit Singh",
      location: "Zirakpur",
      rating: 5,
      review: "Frozen shoulder made even simple tasks impossible. The Movement RX program at OPTM Panchkula is incredible. Full range of motion back in 8 weeks without any injections or surgery.",
      condition: "Frozen Shoulder",
      treatment: "8 weeks",
      beforeAfter: { before: "Limited arm movement, couldn't reach above shoulder", after: "Full range of motion restored" }
    }
  ];

  const specialtyConditions = [
    { condition: "Chronic Back Pain", success: "97%", patients: "5,000+", icon: "🔥" },
    { condition: "Knee Arthritis", success: "95%", patients: "4,000+", icon: "🦵" },
    { condition: "Cervical Spondylitis", success: "94%", patients: "3,000+", icon: "🔄" },
    { condition: "Frozen Shoulder", success: "92%", patients: "2,000+", icon: "⚡" },
    { condition: "Slipped Disc", success: "91%", patients: "2,500+", icon: "⚡" },
    { condition: "Sciatica", success: "93%", patients: "1,800+", icon: "🛡️" }
  ];

  const specializedTreatments = [
    {
      title: "AI Biomarker Diagnosis",
      description: "Revolutionary AI-powered biomarker analysis that identifies the exact molecular source of your pain with 97% accuracy — no guesswork, no unnecessary tests.",
      icon: <Brain className="w-8 h-8 text-indigo-500" />,
      keywords: ["AI Diagnosis", "Biomarker Testing", "Root Cause Analysis"]
    },
    {
      title: "Advanced Phytotherapy",
      description: "Pharmaceutical-grade plant-based compounds that heal damaged tissues and eliminate pain at the cellular level. Zero side effects, no steroids, no injections.",
      icon: <Heart className="w-8 h-8 text-red-500" />,
      keywords: ["Natural Healing", "Plant Medicine", "Zero Side Effects"]
    },
    {
      title: "Movement RX Protocol",
      description: "Personalised movement therapy designed to restore mobility, strengthen muscles, and prevent future pain episodes — tailored to your specific condition.",
      icon: <Activity className="w-8 h-8 text-green-500" />,
      keywords: ["Movement Therapy", "Mobility Restoration", "Strength Building"]
    },
    {
      title: "Non-Surgical Spinal Care",
      description: "Advanced spinal rehabilitation that eliminates the need for surgery while providing lasting relief from disc issues, sciatica, and chronic back pain.",
      icon: <Stethoscope className="w-8 h-8 text-blue-500" />,
      keywords: ["Spinal Care", "Surgery Alternative", "Pain Relief"]
    },
    {
      title: "Joint & Arthritis Care",
      description: "Comprehensive joint restoration therapy that reverses arthritis damage and restores full range of motion without replacement surgery.",
      icon: <Shield className="w-8 h-8 text-yellow-500" />,
      keywords: ["Joint Health", "Arthritis Reversal", "Motion Restoration"]
    },
    {
      title: "Chronic Pain Management",
      description: "Complete chronic pain elimination program addressing fibromyalgia, neuropathy, and complex pain syndromes that other clinics in Tricity can't resolve.",
      icon: <Zap className="w-8 h-8 text-purple-500" />,
      keywords: ["Chronic Pain", "Fibromyalgia", "Neuropathy"]
    }
  ];

  const halfIndex = Math.ceil(specialtyConditions.length / 2);
  const topRowConditions = [...specialtyConditions.slice(0, halfIndex), ...specialtyConditions.slice(0, halfIndex)];
  const bottomRowConditions = [...specialtyConditions.slice(halfIndex), ...specialtyConditions.slice(halfIndex)];

  const faqs = [
    {
      question: "What makes OPTM Panchkula different from other pain clinics in Tricity?",
      answer: "Unlike PGI Chandigarh (which focuses on surgical interventions) or local physiotherapy clinics, OPTM uses AI-powered 40+ biomarker diagnostics paired with pharmaceutical-grade phyto-molecular therapy. We don't just treat symptoms — we identify and fix the molecular root cause of your pain. No injections, no painkillers, no surgery."
    },
    {
      question: "How accurate is the AI diagnosis at your Panchkula clinic?",
      answer: "Our AI biomarker analysis system boasts 97% accuracy in identifying pain sources. It analyses 40+ inflammatory and musculoskeletal biomarkers from a simple blood draw, providing far more precise insights than traditional imaging like MRI or X-rays."
    },
    {
      question: "Can OPTM Panchkula help with chronic conditions like Sciatica or Fibromyalgia?",
      answer: "Absolutely. We specialise in treating chronic and complex pain conditions that other clinics in Tricity often can't resolve — including Sciatica, Fibromyalgia, slipped disc, frozen shoulder, and severe arthritis. Our approach addresses the underlying biological issues for lasting relief."
    },
    {
      question: "What should I expect during my first visit to the Panchkula clinic?",
      answer: "Your first visit begins with a comprehensive AI-powered biomarker assessment to identify the root cause of your pain. Our pain specialists then conduct a detailed consultation and create a personalised treatment plan tailored to your specific condition. You'll leave with a clear roadmap to recovery."
    },
    {
      question: "Do you have Sunday appointments available?",
      answer: "Yes — we are open on Sundays from 9:00 AM to 2:00 PM for your convenience. Our regular hours are Monday through Saturday, 9:00 AM to 7:00 PM. We understand that Tricity residents have busy schedules, so we offer flexible appointment times."
    }
  ];

  return (
    <>
      <BreadcrumbSchema
        currentPage={{ name: "Panchkula Pain Management Clinic", url: "/panchkula" }}
      />
      <EnhancedLocalBusinessSchema location="panchkula" />
      <LocalBusinessSchema />
      <HighTrafficKeywords city="Panchkula" />
      <SEOOptimizer
        page={{ name: 'Panchkula', url: '/panchkula' }}
        localBusiness={{
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          "@id": "https://optmhealthcare.com/panchkula#clinic",
          "name": "OPTM Healthcare - Panchkula",
          "description": "Leading pain management clinic in Panchkula's Sector 11, offering AI-powered diagnosis, phytotherapy, and non-surgical treatments. Serving Chandigarh Tricity.",
          "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
          "telephone": "+91-9555-9555-95",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1003, Sector 11, Near Panchkula Golf Club",
            "addressLocality": "Panchkula",
            "addressRegion": "Haryana",
            "postalCode": "134109",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 30.6942,
            "longitude": 76.8534
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              "opens": "09:00",
              "closes": "19:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Sunday"],
              "opens": "09:00",
              "closes": "14:00"
            }
          ],
          "url": "https://optmhealthcare.com/panchkula",
          "priceRange": "₹₹",
          "paymentAccepted": ["Cash", "Credit Card", "Debit Card", "UPI"]
        }}
        faqData={faqs}
        reviews={patientReviews.map(r => ({
          name: r.name,
          rating: r.rating,
          review: r.review
        }))}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen bg-gradient-to-br from-green-50 via-white to-teal-50 overflow-hidden flex items-center"
        >
          <div className="absolute inset-0 opacity-10">
            <motion.div
              animate={{ rotate: [0, 360], scale: [1, 1.4, 1], x: [0, 30, 0] }}
              transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-green-400 via-teal-500 to-emerald-400 rounded-full mix-blend-multiply filter blur-3xl"
            />
            <motion.div
              animate={{ rotate: [360, 0], scale: [1, 1.6, 1], y: [0, -40, 0] }}
              transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-teal-400 via-green-600 to-emerald-400 rounded-full mix-blend-multiply filter blur-3xl"
            />
            <motion.div
              animate={{ rotate: [0, 180, 360], scale: [1, 1.2, 1], x: [-20, 20, -20], y: [-10, 10, -10] }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-300 via-green-400 to-teal-300 rounded-full mix-blend-multiply filter blur-2xl"
            />
          </div>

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
                    className="inline-flex items-center px-3 py-2 bg-gradient-to-r from-green-100 to-teal-100 rounded-full text-green-800 text-xs sm:text-sm font-bold mb-4"
                  >
                    {IconComponent && <IconComponent className="w-4 h-4 mr-2" />}
                    {currentSlide.badge}
                  </motion.div>

                  <motion.h1 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">
                      {currentSlide.title.main}
                    </span>{' '}
                    <br />
                    {' '}<span className="text-gray-800">{currentSlide.title.highlight}</span>{' '}
                    <br />
                    {' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-green-700">
                      {currentSlide.title.location}
                    </span>
                  </motion.h1>

                  <motion.p variants={fadeInUp} className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    {currentSlide.description}
                  </motion.p>

                  <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 mb-6 justify-center lg:justify-start">
                    <a
                      href="tel:+919555955595"
                      className="group inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-full text-sm sm:text-base hover:from-green-700 hover:to-teal-700 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
                    >
                      <Calendar className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                      Call Consultation - ₹990
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a
                      href="tel:+919555955595"
                      className="inline-flex items-center justify-center px-6 py-3 border-2 border-green-600 text-green-600 font-bold rounded-full text-sm sm:text-base hover:bg-green-50 transition-all shadow-lg hover:shadow-xl"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Panchkula Clinic
                    </a>
                  </motion.div>

                  <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 text-sm text-gray-700 pt-2">
                    <div className="flex items-center group bg-white/80 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 shadow-sm border">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-100 rounded-full flex items-center justify-center mr-1 sm:mr-2 group-hover:bg-green-200 transition-colors">
                        <Award className="w-2 h-2 sm:w-3 sm:h-3 text-green-600" />
                      </div>
                      <span className="font-medium text-xs whitespace-nowrap">20+ Years of Excellence</span>
                    </div>
                    <div className="flex items-center group bg-white/80 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 shadow-sm border">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-100 rounded-full flex items-center justify-center mr-1 sm:mr-2 group-hover:bg-green-200 transition-colors">
                        <Users className="w-2 h-2 sm:w-3 sm:h-3 text-green-600" />
                      </div>
                      <span className="font-medium text-xs whitespace-nowrap">100,000+ Patients Treated</span>
                    </div>
                    <div className="flex items-center group bg-white/80 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 shadow-sm border">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-100 rounded-full flex items-center justify-center mr-1 sm:mr-2 group-hover:bg-green-200 transition-colors">
                        <TrendingUp className="w-2 h-2 sm:w-3 sm:h-3 text-green-600" />
                      </div>
                      <span className="font-medium text-xs whitespace-nowrap">95% Success Rate</span>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="relative hidden lg:block order-2"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-200/30 to-teal-200/30 rounded-3xl translate-x-2 translate-y-2 blur-sm"></div>
                  <div className="relative bg-gradient-to-br from-white to-green-50/50 rounded-3xl p-6 shadow-2xl hover:-translate-y-2 transition-all duration-500">
                    <img
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png"
                      alt="Dr. Apurba Ganguly - Pain Management Specialist Panchkula"
                      className="relative w-full max-w-lg mx-auto rounded-2xl"
                      loading="eager"
                      width="500"
                      height="500"
                    />
                  </div>
                  <motion.div
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-8 -left-4 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-xl"
                  >
                    <div className="flex items-center space-x-2">
                      <Brain className="w-5 h-5 text-green-600" />
                      <div>
                        <div className="text-xs font-bold text-gray-800">AI Diagnostics</div>
                        <div className="text-xs text-gray-600">97% Accuracy</div>
                      </div>
                    </div>
                  </motion.div>
                  <motion.div
                    animate={{ y: [10, -10, 10] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-8 -right-4 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-xl"
                  >
                    <div className="flex items-center space-x-2">
                      <Users className="w-5 h-5 text-teal-600" />
                      <div>
                        <div className="text-xs font-bold text-gray-800">Trusted By</div>
                        <div className="text-xs text-gray-600">5,000+ Tricity Patients</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <div className="flex justify-center mt-8 space-x-3">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeSlide === index ? 'bg-green-600 w-8' : 'bg-green-200 hover:bg-green-300'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.section>

        {/* Specialized Treatments */}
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
                This Isn't "Alternative Medicine." It's Biochemistry That Works.
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
                At our Sector 11 clinic, every treatment decision is backed by your blood data — not intuition, not generic protocols.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex justify-center"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {specializedTreatments.map((treatment, index) => (
                  <motion.div
                    variants={fadeInUp}
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center mb-4">
                      {treatment.icon}
                      <h3 className="text-xl font-bold text-gray-900 ml-3">{treatment.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{treatment.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {treatment.keywords.map((kw, idx) => (
                        <span key={idx} className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Conditions + Reviews Tab Section */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Conditions We Reverse — Not Just Manage — at Our Panchkula Clinic
              </h2>
              <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
                Management means living with it. Reversal means fixing it. These are the conditions our Tricity patients have walked away from — permanently, without surgery.
              </p>
            </motion.div>

            <div className="mb-8">
              <div className="flex overflow-x-auto gap-4 mb-8 justify-center">
                <div className="flex gap-4">
                  <button
                    onClick={() => setActiveTab('conditions')}
                    className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                      activeTab === 'conditions' ? 'bg-green-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Conditions We Treat
                  </button>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                      activeTab === 'reviews' ? 'bg-green-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Patient Reviews
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`tab-${activeTab}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-50 rounded-2xl p-6 sm:p-8"
                >
                  {activeTab === 'conditions' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {specialtyConditions.map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                        >
                          <div className="text-3xl mb-3">{item.icon}</div>
                          <h3 className="font-bold text-gray-900 mb-2">{item.condition}</h3>
                          <div className="space-y-2 text-sm text-gray-600">
                            <div>Success Rate: <strong className="text-green-600">{item.success}</strong></div>
                            <div>Patients Treated: <strong className="text-green-600">{item.patients}</strong></div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                  {activeTab === 'reviews' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {patientReviews.map((review, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-white rounded-xl p-6 shadow-md border border-gray-100 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center mb-3">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                              ))}
                            </div>
                            <p className="text-gray-700 text-sm italic mb-4">"{review.review}"</p>
                          </div>
                          <div className="border-t pt-3 text-sm">
                            <p className="font-semibold text-gray-800">{review.name}</p>
                            <p className="text-gray-500">{review.location}</p>
                            <p className="text-gray-500">Condition: {review.condition}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Why Choose OPTM Panchkula */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Why OPTM Panchkula Is Different</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                The Tricity has no shortage of pain clinics. Here's why OPTM is the only one that treats the molecular cause.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Brain className="w-8 h-8 text-white" />,
                  bg: "from-green-500 to-emerald-600",
                  title: "AI That Sees What MRIs Miss",
                  desc: "Standard Tricity clinics rely on X-rays and MRIs that only show structural damage. Our AI analyses 40+ blood biomarkers to detect the metabolic root cause of pain — the hidden inflammation and cellular dysfunction that MRIs can't see."
                },
                {
                  icon: <Heart className="w-8 h-8 text-white" />,
                  bg: "from-teal-500 to-green-600",
                  title: "Pharmaceutical-Grade Phytotherapy",
                  desc: "Not your average 'herbal medicine.' We use clinically validated, phyto-molecular compounds with proven bioavailability and targeted mechanisms — the same standard of evidence as pharmaceutical drugs, without the side effects."
                },
                {
                  icon: <Shield className="w-8 h-8 text-white" />,
                  bg: "from-emerald-500 to-teal-600",
                  title: "89% Surgery Avoidance Rate",
                  desc: "Across 100,000+ patients, 89% of those recommended for surgery avoided it completely through our protocol. For many Tricity patients facing knee replacement or spinal surgery, OPTM is the last stop before the operating table."
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.bg} flex items-center justify-center mb-5 shadow-lg`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Location + Map Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Visit Our Panchkula Clinic
              </h2>
              <p className="text-lg text-gray-600">
                Located in Sector 11 — easily accessible from Chandigarh, Zirakpur & all of Tricity
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-green-50 rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">OPTM Healthcare - Panchkula</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div className="text-gray-600">
                      <div>1003, Sector 11, Near Panchkula Golf Club</div>
                      <div>Panchkula - 134109, Haryana</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-600 font-medium">+91-9555-9555-95</span>
                  </div>
                  <div className="flex items-start">
                    <Clock className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div className="text-gray-600">
                      <div>Mon-Sat: 9:00 AM - 7:00 PM</div>
                      <div>Sun: 9:00 AM - 2:00 PM</div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="bg-green-100 rounded-lg p-4 mb-4">
                    <p className="text-green-800 font-bold text-xl">Complete Assessment - ₹990</p>
                    <p className="text-green-600 text-sm">AI Diagnosis + Full Consultation</p>
                  </div>
                  <a
                    href="tel:+919555955595"
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-3 px-6 rounded-full hover:from-green-700 hover:to-green-800 transition-all shadow-lg block text-center"
                  >
                    Call to Book - ₹990
                  </a>
                  <div className="mt-3">
                    <a
                      href={locationDetails.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm text-green-600 hover:text-green-700 font-medium"
                    >
                      <Navigation className="w-4 h-4 mr-1" />
                      Get Directions
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-lg"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.737482813589!2d76.8584877!3d30.697669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f935fcd91c13d%3A0xeabff19fe99bbdbf!2sSector%2011%2C%20Panchkula%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Map of OPTM Healthcare - Panchkula"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Consultation CTA */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-teal-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Stop Searching. Start Healing.
              </h2>
              <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
                Your AI biomarker diagnosis is one blood draw away. Join 5,000+ Tricity patients who found the real cause of their pain.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+919555955595"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-700 font-bold rounded-full text-lg hover:bg-green-50 transition-all shadow-xl hover:shadow-2xl"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book ₹990 Assessment
                </a>
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold rounded-full text-lg hover:bg-white/10 transition-all"
                >
                  <ArrowRight className="w-5 h-5 mr-2" />
                  Request Callback
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 sm:py-20 bg-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                What Tricity Patients Ask Before Their First Visit
              </h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="font-semibold text-gray-900 pr-4">{faq.question}</h3>
                    {expandedFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-green-600 flex-shrink-0" />
                    )}
                  </button>
                  {expandedFAQ === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-4"
                    >
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore More */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Explore More About Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">
                  Panchkula Clinic
                </span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Conditions We Treat</h3>
                <ul className="space-y-3">
                  {[
                    "Chronic Back Pain", "Knee Arthritis", "Cervical Spondylosis",
                    "Frozen Shoulder", "Sciatica", "Slipped Disc"
                  ].map((condition, index) => (
                    <li key={index}>
                      <Link to="/chronic-pain-treatment" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                        <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> {condition}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Advanced Treatments</h3>
                <ul className="space-y-3">
                  {[
                    { name: "AI Biomarker Diagnosis", link: "/ai-powered-pain-management" },
                    { name: "Phytotherapy", link: "/natural-pain-relief" },
                    { name: "Movement RX", link: "/natural-pain-relief" },
                    { name: "Non-Surgical Spine", link: "/non-surgical-pain-management" },
                    { name: "Joint Pain Treatment", link: "/chronic-pain-treatment" },
                    { name: "Chronic Pain Solutions", link: "/chronic-pain-treatment" }
                  ].map((treatment, index) => (
                    <li key={index}>
                      <Link to={treatment.link} className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                        <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> {treatment.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Panchkula Services</h3>
                <ul className="space-y-3">
                  <li>
                    <Link to="/pain-management-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Pain Management Panchkula
                    </Link>
                  </li>
                  <li>
                    <Link to="/best-slipped-disc-treatment-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Slipped Disc Treatment
                    </Link>
                  </li>
                  <li>
                    <Link to="/chronic-back-pain-treatment-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Back Pain Treatment
                    </Link>
                  </li>
                  <li>
                    <Link to="/knee-joint-degeneration-therapy-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Knee Joint Therapy
                    </Link>
                  </li>
                  <li>
                    <Link to="/frozen-shoulder-therapy-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Frozen Shoulder Therapy
                    </Link>
                  </li>
                  <li>
                    <Link to="/sciatica-treatment-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Sciatica Treatment
                    </Link>
                  </li>
                  <li>
                    <Link to="/fibrosis-massage-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Fibrosis Massage Therapy
                    </Link>
                  </li>
                  <li>
                    <Link to="/migraine-specialist-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Migraine Specialist
                    </Link>
                  </li>
                  <li>
                    <Link to="/varicose-vein-relief-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Varicose Vein Relief
                    </Link>
                  </li>
                  <li>
                    <Link to="/pcos-natural-treatment-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> PCOS Natural Treatment
                    </Link>
                  </li>
                  <li>
                    <Link to="/urinary-incontinence-clinic-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Urinary Incontinence Clinic
                    </Link>
                  </li>
                  <li>
                    <Link to="/clinic-for-ankle-heel-spur-panchkula" className="flex items-center text-gray-700 hover:text-green-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-green-400" /> Ankle &amp; Heel Spur Clinic
                    </Link>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Panchkula"
      />
    </>
  );
}
