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
  Activity
} from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import DelhiSEOSection from '../components/delhi/DelhiSEOSection';
import LeadershipTestimonialsSection from '../components/LeadershipTestimonialsSection';
import RelatedLinksSection from '../components/RelatedLinksSection';
import LocalBusinessSchema from '../components/LocalBusinessSchema';
import HighTrafficKeywords from '../components/HighTrafficKeywords';
import DelhiFAQSection from '../components/delhi/DelhiFAQSection';
import LocalKeywordOptimizer from '../components/LocalKeywordOptimizer';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EnhancedLocalBusinessSchema from '../components/EnhancedLocalBusinessSchema';

export default function PainManagementDelhiPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('conditions');
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const locationDetails = {
    name: "OPTM AI Health - Delhi",
    address: {
      street: "South Extension Part 1",
      area: "New Delhi",
      city: "Delhi 110049"
    },
    phone: "+91 8420253297",
    hours: "Mon-Sat 9:00 AM - 6:00 PM",
    geo: { lat: 28.5729, lng: 77.2295 },
    googleMapsLink: "https://share.google/iEdIyA7NH2Uudqayp"
  };

  const heroSlides = [
    {
      badge: "🏆 Delhi's First AI-Powered Pain Clinic — South Extension",
      title: {
        main: "Still In Pain After",
        highlight: "Years of Treatment?",
        location: "We Know Why."
      },
      description: "Most Delhi pain clinics treat your symptoms. We find out what's actually causing them — using 40+ biomarker tests your previous doctors never ran. One visit. Real answers. For ₹990.",
      stats: { value: "5,000+", label: "Delhi Patients Healed" },
      icon: Award
    },
    {
      badge: "🔬 97% Diagnostic Accuracy — Beats Standard MRI",
      title: {
        main: "Your MRI Said Normal.",
        highlight: "Your Pain Says Otherwise.",
        location: "We Agree With Your Pain."
      },
      description: "MRIs show structure. They don't show muscle degeneration, inflammatory cytokine cascades, or your muscle biological age — the real drivers of chronic pain. Our AI reads all of it in one blood test.",
      stats: { value: "97%", label: "Diagnostic Accuracy" },
      icon: Brain
    },
    {
      badge: "🌿 Zero Surgery. Zero Steroids. 100% Natural.",
      title: {
        main: "Surgeon Said You Need",
        highlight: "an Operation?",
        location: "Get a Second Opinion First."
      },
      description: "89% of our Delhi patients who were told surgery was inevitable — avoided it completely. Our phytomolecular therapy rebuilds at the cellular level. No scalpel needed.",
      stats: { value: "89%", label: "Avoided Surgery" },
      icon: CheckCircle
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
      icon: <Stethoscope className="w-8 h-8 text-blue-600 mb-2" />,
      title: "AI Biomarker Diagnosis",
      description: "40+ blood biomarkers analyzed by AI to identify the exact cellular dysfunction driving your pain — including muscle enzyme panels, inflammatory cytokines, and cartilage degradation markers that standard tests miss entirely.",
      keywords: ["AI Diagnostics", "40+ Biomarkers"]
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600 mb-2" />,
      title: "Surgery-Free Treatment",
      description: "89% of patients referred to us after being told surgery was their only option avoided it completely. We reverse the root cause — not mask the symptom — using evidence-based phytomolecular therapy.",
      keywords: ["No Surgery", "Root Cause Treatment"]
    },
    {
      icon: <Heart className="w-8 h-8 text-blue-600 mb-2" />,
      title: "Your Biology. Your Plan.",
      description: "No two pain patients are the same. Your biomarker profile creates a treatment blueprint unique to your muscle age, inflammation levels, and metabolic state. Not a template — a protocol built for you.",
      keywords: ["Personalised", "Biomarker-Driven"]
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600 mb-2" />,
      title: "Results in 2–3 Weeks",
      description: "Most patients feel meaningful reduction in pain within 2–3 weeks as inflammation pathways are shut down at the molecular level. Full restoration takes 3–6 months depending on condition severity.",
      keywords: ["Fast Relief", "Measurable Progress"]
    },
    {
      icon: <Activity className="w-8 h-8 text-blue-600 mb-2" />,
      title: "Movement RX Protocol",
      description: "Personalised movement therapy that rebuilds the specific muscles losing their battle against gravity and time. Not generic physio — targeted neuromuscular reconditioning based on your biomarker data.",
      keywords: ["Movement Therapy", "Muscle Rebuilding"]
    },
    {
      icon: <Target className="w-8 h-8 text-blue-600 mb-2" />,
      title: "Zero Side Effects",
      description: "Every compound in our phytomolecular therapy is plant-derived, topically applied, and validated in over 120 peer-reviewed studies. In 100,000+ patients, we have recorded zero serious adverse effects.",
      keywords: ["100% Natural", "NIH Validated"]
    }
  ];

  const patientReviews = [
    {
      name: "Rajesh Kumar",
      location: "Lajpat Nagar",
      rating: 5,
      review: "My chronic back pain is completely gone after 3 months of treatment. Dr. Ganguly's approach is revolutionary.",
      condition: "Chronic Back Pain",
      treatment: "3 months",
      beforeAfter: { 
        before: "Severe pain, couldn't walk", 
        after: "Pain-free, active lifestyle" 
      }
    },
    {
      name: "Priya Sharma",
      location: "Greater Kailash",
      rating: 5,
      review: "Avoided knee surgery completely! The AI diagnostics identified the exact problem.",
      condition: "Knee Arthritis",
      treatment: "4 months",
      beforeAfter: { 
        before: "Scheduled for surgery", 
        after: "No surgery needed" 
      }
    }
  ];

  const faqs = [
    {
      question: "What makes OPTM AI Health different from other pain clinics in Delhi?",
      answer: "We use advanced AI-powered muscle testing and biomarker analysis to identify the root cause of pain, not just treat symptoms. Our approach has helped over 5,000 patients avoid surgery."
    },
    {
      question: "How effective is the treatment for chronic conditions?",
      answer: "Our success rates are exceptional - 97% for chronic back pain, 95% for knee arthritis. We focus on natural healing methods that address underlying causes."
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
        currentPage={{ name: "Delhi Pain Management Clinic", url: "/pain-management-delhi" }}
      />
      <EnhancedLocalBusinessSchema location="delhi" />
      <LocalBusinessSchema />
      <HighTrafficKeywords city="Delhi" />
      <SEOOptimizer
        page={{ name: 'Pain Management Delhi', url: '/pain-management-delhi' }}
        localBusiness={{
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          "@id": "https://www.optmhealthcare.com/pain-management-delhi#clinic",
          "name": "OPTM AI Health - Delhi",
          "description": "Leading AI-powered pain management clinic in South Extension, Delhi. Specializing in non-surgical treatment for chronic back pain, knee arthritis, and joint disorders.",
          "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
          "telephone": "+918420253297",
          "medicalSpecialty": ["Pain Management", "Orthopedics", "Physical Therapy"],
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "South Extension Part 1",
            "addressLocality": "New Delhi",
            "addressRegion": "Delhi",
            "postalCode": "110049",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "28.5729",
            "longitude": "77.2295"
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:00",
            "closes": "18:00"
          },
          "url": "https://www.optmhealthcare.com/pain-management-delhi",
          "priceRange": "₹₹",
          "paymentAccepted": ["Cash", "Credit Card", "Debit Card", "UPI"]
        }}
        faqData={[
          {
            question: "What makes OPTM AI Health different from other pain clinics in Delhi?",
            answer: "We use advanced AI-powered muscle testing and biomarker analysis to identify the root cause of pain, not just treat symptoms. Our approach has helped over 5,000 patients avoid surgery."
          },
          {
            question: "How effective is the treatment for chronic conditions?",
            answer: "Our success rates are exceptional - 97% for chronic back pain, 95% for knee arthritis. We focus on natural healing methods that address underlying causes."
          },
          {
            question: "Where is the OPTM clinic located in Delhi?",
            answer: "Our Delhi clinic is conveniently located in South Extension Part 1, New Delhi 110049."
          },
          {
            question: "Do you offer consultations for back pain in Delhi?",
            answer: "Yes, we specialize in non-surgical back pain treatment using AI diagnostics and phytotherapy."
          }
        ]}
        reviews={[
          {
            name: "Rajesh Kumar",
            rating: 5,
            review: "My chronic back pain is completely gone after 3 months of treatment. Dr. Ganguly's approach is revolutionary."
          },
          {
            name: "Priya Sharma",
            rating: 5,
            review: "Avoided knee surgery completely! The AI diagnostics identified the exact problem."
          }
        ]}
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
                    </span>
                    <br />
                    <span className="text-gray-800">{currentSlide.title.highlight}</span>
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-700">
                      {currentSlide.title.location}
                    </span>
                  </motion.h1>

                  <motion.p variants={fadeInUp} className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    {currentSlide.description}
                  </motion.p>

                  <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 mb-6 justify-center lg:justify-start">
                    <button
                      onClick={() => setIsBookingModalOpen(true)}
                      className="group inline-flex items-center justify-center px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-full text-sm sm:text-base hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
                    >
                      <Calendar className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                      Book Consultation - ₹990
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <a
                      href={`tel:${locationDetails.phone}`}
                      className="inline-flex items-center justify-center px-4 sm:px-6 py-3 sm:py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-full text-sm sm:text-base hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Delhi Clinic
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
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png"
                      alt="Dr. Apurba Ganguly - Pain Management Specialist Delhi"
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
                  onClick={() => setActiveSlide(index)}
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
                What Actually Happens When You Walk Into Our Delhi Clinic
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
                No waiting 45 minutes for a 5-minute consult. No generic advice. We run the tests, read your biology, and give you a specific, honest plan — in one session.
              </p>
            </motion.div>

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
          </div>
        </section>

        <LeadershipTestimonialsSection />
        <DelhiFAQSection />
        <LocalKeywordOptimizer city="Delhi" />
        <DelhiSEOSection />
        <RelatedLinksSection currentPage="delhi" location="Delhi" />
      </div>

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Delhi"
      />
    </>
  );
}