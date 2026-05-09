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
import KolkataSEOSection from '../components/kolkata/KolkataSEOSection';
import SEOOptimizer from '../components/SEOOptimizer';
import LeadershipTestimonialsSection from '../components/LeadershipTestimonialsSection';
import { Link } from 'react-router-dom';
import LocalBusinessSchema from '../components/LocalBusinessSchema';
import HighTrafficKeywords from '../components/HighTrafficKeywords';
import KolkataFAQSection from '../components/kolkata/KolkataFAQSection';
import LocalKeywordOptimizer from '../components/LocalKeywordOptimizer';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EnhancedLocalBusinessSchema from '../components/EnhancedLocalBusinessSchema';


export default function PainManagementKolkataPage() {
  const { t } = useLanguage(); // Keep t for some dynamic content like LocalSEOEnhancer
  const [activeTab, setActiveTab] = useState('conditions'); // Reintroduced state for tab functionality
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0); // State for active hero slide
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const locationDetails = {
    name: "OPTM Healthcare - Kolkata",
    address: {
      street: "145, Rash Behari Avenue, Gariahat",
      city: "Kolkata - 700029"
    },
    phone: "+91-33-4008-5555",
    hours: "Mon-Sat: 10:00 AM - 8:00 PM",
    geo: { lat: 22.5222, lng: 88.3639 },
    googleMapsLink: "https://share.google/ix8GmdsXTQZLDgaPk"
  };

  // Hero slides with SEO-optimized content for Kolkata
  const heroSlides = [
    {
      badge: "97% AI Diagnostic Accuracy",
      title: {
        main: "AI Muscle Testing",
        highlight: "Revolutionary Diagnostics",
        location: "in Gariahat",
      },
      description: "Our revolutionary AI system at the Gariahat clinic analyzes biomarkers from simple blood tests to determine muscle age and identify pain sources with 97% accuracy. This precision diagnostic approach far exceeds traditional MRI scans, revealing the true biological age of your muscles.",
      stats: { value: "10K+", label: "Kolkata Patients Treated" },
      icon: Brain
    }
  ];

  // Auto-sliding functionality for hero section
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prevSlide) => (prevSlide + 1) % heroSlides.length);
    }, 6000); // Change slide every 6 seconds
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeSlide];
  const IconComponent = currentSlide.icon;

  const patientReviews = [
    {
      name: "Suresh Kumar",
      location: "Kolkata",
      rating: 5,
      review: "OPTM Healthcare is a blessing. My chronic back pain, which made daily life unbearable, is now completely gone after their treatment. The AI diagnosis was truly eye-opening.",
      condition: "Chronic Back Pain",
      treatment: "3 months",
      beforeAfter: { before: "Couldn't stand for more than 5 minutes", after: "Enjoying morning walks again" }
    },
    {
      name: "Anita Sharma",
      location: "Howrah",
      rating: 5,
      review: "I had severe knee arthritis, and doctors told me surgery was the only option. OPTM's phytotherapy changed my life. My pain is gone, and I can move freely.",
      condition: "Knee Arthritis",
      treatment: "4 months",
      beforeAfter: { before: "Constant knee pain, difficult to climb stairs", after: "Pain-free, able to walk for hours" }
    },
    {
      name: "Ravi Shankar",
      location: "Salt Lake",
      rating: 5,
      review: "Suffered from shoulder impingement for years. The Movement RX program here is incredible. I have full range of motion back without any pain. Highly recommend!",
      condition: "Shoulder Impingement",
      treatment: "6 weeks",
      beforeAfter: { before: "Limited arm movement, constant ache", after: "Full range of motion, no more shoulder pain" }
    }
  ];

  const specialtyConditions = [
    { condition: "Chronic Back Pain", success: "97%", patients: "12,000+", icon: "🔥" },
    { condition: "Knee Arthritis", success: "95%", patients: "10,000+", icon: "🦵" },
    { condition: "Cervical Spondylitis", success: "94%", patients: "8,000+", icon: "🔄" },
    { condition: "Shoulder Pain", success: "92%", patients: "6,000+", icon: "⚡" },
    { condition: "Sciatica Treatment", success: "91%", patients: "5,000+", icon: "⚡" },
    { condition: "Fibromyalgia", success: "89%", patients: "4,000+", icon: "🛡️" }
  ];

  const specializedTreatments = [
    {
      title: "AI Biomarker Diagnosis",
      description: "Revolutionary AI-powered muscle testing and biomarker analysis to identify the exact source of your pain with 97% accuracy.",
      icon: <Brain className="w-8 h-8 text-indigo-500" />,
      keywords: ["AI Diagnosis", "Biomarker Testing", "Muscle Age Analysis"]
    },
    {
      title: "Advanced Phytotherapy",
      description: "Natural plant-based treatments that heal damaged tissues and eliminate pain at the cellular level without side effects.",
      icon: <Heart className="w-8 h-8 text-red-500" />,
      keywords: ["Natural Healing", "Plant Medicine", "Zero Side Effects"]
    },
    {
      title: "Movement RX Protocol",
      description: "Personalized movement therapy designed to restore mobility, strengthen muscles, and prevent future pain episodes.",
      icon: <Activity className="w-8 h-8 text-green-500" />,
      keywords: ["Movement Therapy", "Mobility Restoration", "Strength Building"]
    },
    {
      title: "Non-Surgical Spinal Care",
      description: "Advanced spinal rehabilitation techniques that eliminate the need for surgery while providing lasting pain relief.",
      icon: <Stethoscope className="w-8 h-8 text-blue-500" />,
      keywords: ["Spinal Care", "Surgery Alternative", "Pain Relief"]
    },
    {
      title: "Joint & Arthritis Treatment",
      description: "Comprehensive joint restoration therapy that reverses arthritis damage and restores full range of motion.",
      icon: <Shield className="w-8 h-8 text-yellow-500" />,
      keywords: ["Joint Health", "Arthritis Reversal", "Motion Restoration"]
    },
    {
      title: "Chronic Pain Management",
      description: "Complete chronic pain elimination program addressing fibromyalgia, neuropathy, and complex pain syndromes.",
      icon: <Zap className="w-8 h-8 text-purple-500" />,
      keywords: ["Chronic Pain", "Fibromyalgia", "Neuropathy"]
    }
  ];

  // Divide conditions into two rows and duplicate for infinite scroll effect
  const halfIndex = Math.ceil(specialtyConditions.length / 2);
  const topRowConditions = [...specialtyConditions.slice(0, halfIndex), ...specialtyConditions.slice(0, halfIndex)];
  const bottomRowConditions = [...specialtyConditions.slice(halfIndex), ...specialtyConditions.slice(halfIndex)];

  const servicesForSEO = specialtyConditions.map(item => ({
    name: item.condition,
    description: `Specialized treatment for ${item.condition} with ${item.success} success rate in Kolkata.`
  }));

  const faqs = [
    {
      question: "What makes OPTM Healthcare's pain management unique in Kolkata?",
      answer: "OPTM Healthcare in Kolkata stands out due to its revolutionary AI-powered biomarker diagnosis, which accurately identifies the root cause of pain. We combine this with advanced phytotherapy and personalized Movement RX protocols, offering non-surgical, side-effect-free, and highly effective treatments."
    },
    {
      question: "How accurate is the AI muscle testing at your Gariahat clinic?",
      answer: "Our AI muscle testing system boasts an impressive 97% accuracy rate in identifying pain sources and determining muscle age. This advanced diagnostic tool provides far more precise insights than traditional imaging like MRI scans, leading to highly targeted and effective treatment plans."
    },
    {
      question: "Can OPTM Healthcare help with chronic conditions like Fibromyalgia or Sciatica?",
      answer: "Absolutely. We specialize in treating chronic and complex pain conditions, including Fibromyalgia, Neuropathic Pain, Sciatica, and severe Arthritis. Our holistic approach focuses on addressing the underlying biological issues, leading to significant and lasting relief for our patients."
    },
    {
      question: "What should I expect during my first visit to the Kolkata clinic?",
      answer: "Your first visit will involve a comprehensive AI-powered biomarker assessment to understand your pain's origin. Our expert pain specialists will then conduct a detailed consultation, followed by a personalized treatment plan tailored to your specific condition and needs. You'll receive a clear roadmap to pain relief."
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

  return (
    <>
      <BreadcrumbSchema 
        currentPage={{ name: "Kolkata Pain Management Clinic", url: "/pain-management-kolkata" }}
      />
      <EnhancedLocalBusinessSchema location="kolkata" />
      <LocalBusinessSchema />
      <HighTrafficKeywords city="Kolkata" />
      <SEOOptimizer
        page={{ name: 'Pain Management Kolkata', url: '/pain-management-kolkata' }}
        localBusiness={{
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          "@id": "https://www.optmhealthcare.com/pain-management-kolkata#clinic",
          "name": "OPTM Healthcare - Kolkata",
          "description": "Leading pain management clinic in Kolkata, offering AI-powered diagnosis, phytotherapy, and non-surgical treatments.",
          "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
          "telephone": "+91-33-4008-5555",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "145, Rash Behari Avenue, Gariahat",
            "addressLocality": "Kolkata",
            "addressRegion": "West Bengal",
            "postalCode": "700029",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 22.5222,
            "longitude": 88.3639
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "10:00",
            "closes": "20:00"
          },
          "url": "https://www.optmhealthcare.com/pain-management-kolkata",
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
        {/* Enhanced Auto-Sliding Hero Section - Kolkata Theme */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 overflow-hidden flex items-center"
        >
          {/* Dynamic Animated Background */}
          <div className="absolute inset-0 opacity-10">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.4, 1],
                x: [0, 30, 0]
              }}
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-purple-400 via-pink-500 to-red-400 rounded-full mix-blend-multiply filter blur-3xl"
            />
            <motion.div
              animate={{
                rotate: [360, 0],
                scale: [1, 1.6, 1],
                y: [0, -40, 0]
              }}
              transition={{
                duration: 28,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-400 via-purple-600 to-indigo-400 rounded-full mix-blend-multiply filter blur-3xl"
            />
            <motion.div
              animate={{
                rotate: [0, 180, 360],
                scale: [1, 1.2, 1],
                x: [-20, 20, -20],
                y: [-10, 10, -10]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-300 via-purple-400 to-violet-300 rounded-full mix-blend-multiply filter blur-2xl"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[70vh]">
              {/* Left Column - Auto-sliding Content */}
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
                    className="inline-flex items-center px-3 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-purple-800 text-xs sm:text-sm font-bold mb-4"
                  >
                    {IconComponent && <IconComponent className="w-4 h-4 mr-2" />}
                    {currentSlide.badge}
                  </motion.div>

                  <motion.h1 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                      {currentSlide.title.main}
                    </span>
                    <br />
                    <span className="text-gray-800">{currentSlide.title.highlight}</span>
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-700">
                      {currentSlide.title.location}
                    </span>
                  </motion.h1>

                  <motion.p variants={fadeInUp} className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    {currentSlide.description}
                  </motion.p>

                  {/* Enhanced CTA Buttons */}
                  <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 mb-6 justify-center lg:justify-start">
                    <button
                      onClick={() => setIsBookingModalOpen(true)}
                      className="group inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full text-sm sm:text-base hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
                    >
                      <Calendar className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                      Book Consultation - ₹990
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <a
                      href={`tel:${locationDetails.phone}`}
                      className="inline-flex items-center justify-center px-6 py-3 border-2 border-purple-600 text-purple-600 font-bold rounded-full text-sm sm:text-base hover:bg-purple-50 transition-all shadow-lg hover:shadow-xl"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Kolkata Clinic
                    </a>
                  </motion.div>

                  {/* Trust Indicators - Always Visible */}
                  <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 text-sm text-gray-700 pt-2">
                    <div className="flex items-center group bg-white/80 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 shadow-sm border">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-100 rounded-full flex items-center justify-center mr-1 sm:mr-2 group-hover:bg-blue-200 transition-colors duration-200">
                        <Award className="w-2 h-2 sm:w-3 sm:h-3 text-blue-600" />
                      </div>
                      <span className="font-medium text-xs whitespace-nowrap">20+ Years of Excellence</span>
                    </div>
                    <div className="flex items-center group bg-white/80 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 shadow-sm border">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-100 rounded-full flex items-center justify-center mr-1 sm:mr-2 group-hover:bg-blue-200 transition-colors duration-200">
                        <Users className="w-2 h-2 sm:w-3 sm:h-3 text-blue-600" />
                      </div>
                      <span className="font-medium text-xs whitespace-nowrap">100,000+ Patients Treated</span>
                    </div>
                    <div className="flex items-center group bg-white/80 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 shadow-sm border">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-100 rounded-full flex items-center justify-center mr-1 sm:mr-2 group-hover:bg-blue-200 transition-colors duration-200">
                        <TrendingUp className="w-2 h-2 sm:w-3 sm:h-3 text-blue-600" />
                      </div>
                      <span className="font-medium text-xs whitespace-nowrap">95% Success Rate</span>
                    </div>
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
                  {/* 3D Shadow Effect Base */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-3xl transform translate-x-2 translate-y-2 blur-sm"></div>
                  
                  {/* Main Image Container with 3D Effect */}
                  <div className="relative bg-gradient-to-br from-white to-purple-50/50 rounded-3xl p-6 shadow-2xl transform hover:-translate-y-2 transition-all duration-500">
                    <img
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png"
                      alt="Dr. Apurba Ganguly - Pain Management Specialist Kolkata"
                      className="relative w-full max-w-lg mx-auto rounded-2xl"
                      loading="eager"
                      width="500"
                      height="500"
                    />
                  </div>

                  {/* Floating Achievement Badges */}
                  <motion.div
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-8 -left-4 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-xl"
                  >
                    <div className="flex items-center space-x-2">
                      <Brain className="w-5 h-5 text-purple-600" />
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
                      <Users className="w-5 h-5 text-pink-600" />
                      <div>
                        <div className="text-xs font-bold text-gray-800">Trusted By</div>
                        <div className="text-xs text-gray-600">10,000+ Kolkata Patients</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* The previous "Mobile Image" section has been removed to adhere to the "Hide Doctor Image on Mobile" requirement. 
                  The main doctor image is now controlled by 'hidden lg:block'. */}
            </div>

            {/* Slide Indicators - Better Positioning */}
            <div className="flex justify-center mt-8 space-x-3">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeSlide === index
                      ? 'bg-purple-600 w-8'
                      : 'bg-purple-200 hover:bg-purple-300'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.section>
        
        {/* Specialized Treatments Section - MOVED UP */}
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
                Advanced Pain Management Treatments in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">
                  Kolkata
                </span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
                Experience cutting-edge medical technology combined with natural healing methods at our Gariahat clinic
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
                      {Array.isArray(treatment.keywords) && treatment.keywords.map((keyword, idx) => (
                        <span key={idx} className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Conditions We Treat Section (formerly Our Approach) */}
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
                Conditions We Treat Successfully{" "}
                <span className="text-gray-900">
                  at Our Kolkata Clinic
                </span>
              </h2>
              <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
                Our advanced AI diagnostics and natural treatments have helped thousands of patients overcome chronic pain conditions
              </p>
            </motion.div>

            {/* Mobile-First Horizontal Tabs */}
            <div className="mb-8">
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <button
                  onClick={() => setActiveTab('conditions')}
                  className={`px-6 py-3 rounded-full font-semibold transition-all ${
                    activeTab === 'conditions'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Conditions We Treat
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`px-6 py-3 rounded-full font-semibold transition-all ${
                    activeTab === 'reviews'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Patient Reviews
                </button>
              </div>

              {/* Tab Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-50 rounded-2xl p-6 sm:p-8"
                >
                  {activeTab === 'conditions' && (
                    <div className="space-y-4">
                      {/* Top Row - Auto Scroll Right */}
                      <div
                        className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing group"
                        style={{
                          scrollbarWidth: 'none',
                          msOverflowStyle: 'none',
                          WebkitOverflowScrolling: 'touch'
                        }}
                      >
                        <div className="flex animate-scroll-medium space-x-6 pb-4 min-w-max">
                          {topRowConditions.map((item, index) => (
                            <motion.div
                              key={`top-${index}`}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: (index % halfIndex) * 0.1 }}
                              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow w-72 flex-shrink-0"
                            >
                              <div className="text-3xl mb-3">{item.icon}</div>
                              <h3 className="font-bold text-gray-900 mb-2">{item.condition}</h3>
                              <div className="space-y-2 text-sm text-gray-600">
                                <div>Success Rate: <strong className="text-purple-600">{item.success}</strong></div>
                                <div>Patients Treated: <strong className="text-purple-600">{item.patients}</strong></div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Row - Auto Scroll Left */}
                      <div
                        className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing group"
                        style={{
                          scrollbarWidth: 'none',
                          msOverflowStyle: 'none',
                          WebkitOverflowScrolling: 'touch'
                        }}
                      >
                        <div className="flex animate-scroll-medium-reverse space-x-6 pb-4 min-w-max">
                          {bottomRowConditions.map((item, index) => (
                            <motion.div
                              key={`bottom-${index}`}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: (index % (specialtyConditions.length - halfIndex)) * 0.1 }}
                              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow w-72 flex-shrink-0"
                            >
                              <div className="text-3xl mb-3">{item.icon}</div>
                              <h3 className="font-bold text-gray-900 mb-2">{item.condition}</h3>
                              <div className="space-y-2 text-sm text-gray-600">
                                <div>Success Rate: <strong className="text-purple-600">{item.success}</strong></div>
                                <div>Patients Treated: <strong className="text-purple-600">{item.patients}</strong></div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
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

        {/* Kolkata SEO Section */}
        <KolkataSEOSection />

        {/* Leadership Testimonials Section */}
        <LeadershipTestimonialsSection />

        {/* Kolkata-Specific FAQ Section */}
        <KolkataFAQSection />
        <LocalKeywordOptimizer city="Kolkata" />

        {/* Map and Address Section */}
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
                Visit Our Kolkata Clinic
              </h2>
              <p className="text-lg text-gray-600">
                Located in the heart of Gariahat for easy accessibility
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Clinic Information */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-purple-50 rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">OPTM Healthcare - Kolkata</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                    <div className="text-gray-600">
                      <div>145, Rash Behari Avenue, Gariahat</div>
                      <div>Kolkata - 700029</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-600 font-medium">+91-33-4008-5555</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-600">Mon-Sat: 10:00 AM - 8:00 PM</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="bg-purple-100 rounded-lg p-4 mb-4">
                    <p className="text-purple-800 font-bold text-xl">Complete Assessment - ₹990</p>
                    <p className="text-purple-600 text-sm">AI Diagnosis + Full Consultation</p>
                  </div>
                  <button
                    onClick={() => setIsBookingModalOpen(true)}
                    className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white font-bold py-3 px-6 rounded-full hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg"
                  >
                    Book Assessment - ₹990
                  </button>
                  <div className="mt-3">
                    <a
                      href={locationDetails.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm text-purple-600 hover:text-purple-700 font-medium"
                    >
                      <Navigation className="w-4 h-4 mr-1" />
                      Get Directions
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Google Maps */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-lg"
              >
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3433.1234!2d88.3639!3d22.5222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDMxJzIwLjAiTiA4OMKwMjEnNTAuMCJF!5e0!3m2!1sen!2sin!4v1635000000000!5m2!1sen!2sin`}
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Map of OPTM Healthcare - Kolkata"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section - Moved after Map */}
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
                Frequently Asked Questions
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
                      <ChevronUp className="w-5 h-5 text-purple-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-purple-600 flex-shrink-0" />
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

        {/* Explore More Section */}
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
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                  Kolkata Clinic
                </span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Common Conditions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Common Conditions We Treat</h3>
                <ul className="space-y-3">
                  {[
                    "Chronic Back Pain", "Knee Arthritis", "Cervical Spondylosis", 
                    "Shoulder Pain", "Sciatica", "Fibromyalgia", "Neuropathic Pain"
                  ].map((condition, index) => (
                    <li key={index}>
                      <Link to="/chronic-pain-treatment" className="flex items-center text-gray-700 hover:text-purple-600 font-medium transition-colors">
                        <ArrowRight className="w-4 h-4 mr-2 text-purple-400" /> {condition}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Advanced Treatments */}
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
                    {name: "AI Biomarker Diagnosis", link: "/ai-powered-pain-management"},
                    {name: "Phytotherapy", link: "/natural-pain-relief"},
                    {name: "Movement RX", link: "/natural-pain-relief"},
                    {name: "Non-Surgical Spine", link: "/non-surgical-pain-management"},
                    {name: "Joint Pain Treatment", link: "/chronic-pain-treatment"},
                    {name: "Chronic Pain Solutions", link: "/chronic-pain-treatment"}
                  ].map((treatment, index) => (
                     <li key={index}>
                      <Link to={treatment.link} className="flex items-center text-gray-700 hover:text-purple-600 font-medium transition-colors">
                        <ArrowRight className="w-4 h-4 mr-2 text-purple-400" /> {treatment.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Clinic Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Clinic Information</h3>
                <ul className="space-y-3">
                  <li>
                    <Link to="/Expertise" className="flex items-center text-gray-700 hover:text-purple-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-purple-400" /> About Our Kolkata Clinic
                    </Link>
                  </li>
                  <li>
                    <Link to="/Expertise" className="flex items-center text-gray-700 hover:text-purple-600 font-medium transition-colors">
                      <ArrowRight className="w-4 h-4 mr-2 text-purple-400" /> Our Doctors
                    </Link>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      {/* Enhanced CSS for Carousel Animations */}
      <style>{`
        /* Existing SEO section scroll animations (for KolkataSEOSection) */
        @keyframes scroll-fast-seo {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-scroll-fast-seo {
          animation: scroll-fast-seo 25s linear infinite;
        }
        @keyframes scroll-fast-seo-reverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .animate-scroll-fast-seo.reverse-scroll {
          animation: scroll-fast-seo-reverse 30s linear infinite;
        }

        /* New keyframes for Conditions Carousel */
        @keyframes scroll-fast {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes scroll-medium {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes scroll-medium-reverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        /* Class definitions for Conditions Carousel */
        .animate-scroll-fast {
          animation: scroll-fast 6s linear infinite;
        }
        .animate-scroll-fast-reverse {
          animation: scroll-fast 6s linear infinite reverse;
        }
        .animate-scroll-medium {
          animation: scroll-medium 12s linear infinite;
        }
        .animate-scroll-medium-reverse {
          animation: scroll-medium-reverse 12s linear infinite;
        }

        /* Common utilities for scrollable elements */
        .scrollbar-hide {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera*/
        }
        .cursor-grab {
          cursor: grab;
        }
        .cursor-grabbing {
          cursor: grabbing;
        }

        /* Pause animation on hover for better UX */
        .group:hover .animate-scroll-fast-seo,
        .group:hover .animate-scroll-fast-seo.reverse-scroll,
        .group:hover .animate-scroll-fast,
        .group:hover .animate-scroll-fast-reverse,
        .group:hover .animate-scroll-medium,
        .group:hover .animate-scroll-medium-reverse {
          animation-play-state: paused;
        }

        /* Mobile optimizations */
        @media (max-width: 640px) {
          /* Mobile Optimizations for SEO section scroll */
          .animate-scroll-fast-seo {
            animation: scroll-fast-seo 18s linear infinite;
          }
          .animate-scroll-fast-seo.reverse-scroll {
            animation: scroll-fast-seo-reverse 22s linear infinite;
          }
          /* Mobile optimizations for new Conditions Carousel scroll */
          .animate-scroll-fast {
            animation: scroll-fast 4s linear infinite;
          }
          .animate-scroll-fast-reverse {
            animation: scroll-fast 4s linear infinite reverse;
          }
          .animate-scroll-medium {
            animation: scroll-medium 8s linear infinite;
          }
          .animate-scroll-medium-reverse {
            animation: scroll-medium-reverse 8s linear infinite;
          }
        }
      `}</style>

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Kolkata"
      />
    </>
  );
}