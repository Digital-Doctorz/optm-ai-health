import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Star,
  Award,
  Users,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Navigation,
  Stethoscope,
  Shield,
  Zap,
  Heart,
  Brain,
  Activity,
  TrendingUp,
} from "lucide-react";
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import HighTrafficKeywords from '../components/HighTrafficKeywords';
import { Link } from 'react-router-dom';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import AnswerBlock from '@/components/AnswerBlock';
import WhyChooseDrGanguly from '../components/WhyChooseDrGanguly';
import PhytoMolecularProofSection from '../components/PhytoMolecularProofSection';
import TrustStatsSection from '../components/TrustStatsSection';
import { useLanguage } from '@/components/hooks/useLanguage';

// Animation variants - optimized for mobile performance (consistent with Kolkata/Delhi)
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const fadeUpStagger = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.08 } }
};

const cardHover = {
  scale: 1.015,
  y: -4,
  boxShadow: '0 20px 40px -10px rgba(16, 185, 129, 0.2)',
  transition: { duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }
};

const buttonHover = {
  scale: 1.01,
  boxShadow: '0 8px 20px -4px rgba(16, 185, 129, 0.35)',
  transition: { duration: 0.15 }
};

const buttonTap = {
  scale: 0.98,
  transition: { duration: 0.08 }
};

export default function Panchkula() {
  const { t } = useLanguage();
  const [_expandedFAQ, _setExpandedFAQ] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('conditions');

  const locationDetails = {
    name: "OPTM Healthcare - Panchkula",
    address: {
      street: "1003, Sector 11, Near Panchkula Golf Club",
      city: "Panchkula - 134109"
    },
    phone: "+91-99886-23407",
    hours: "Mon-Sat: 9:00 AM - 7:00 PM, Sun: 9:00 AM - 2:00 PM",
    geo: { lat: 30.6942, lng: 76.8534 },
    googleMapsLink: "https://maps.google.com/?q=OPTM+Healthcare+Panchkula+Sector+11"
  };

  const heroSlides = [
    {
      badge: "Panchkula's AI Biomarker Pain Clinic — Sector 11",
      title: {
        main: "Panchkula Pain Management Clinic:",
        highlight: "Root-Cause Diagnosis",
        location: "& Treatment",
      },
      description: "Most people we see in Sector 11 have already done months of physiotherapy, a stack of painkillers that stopped working, and at least one consult that ended with 'you'll need surgery.' We start with a blood test. The AI reads 60+ biomarkers and tells us what the MRI never did — in one visit. Chandigarh, Zirakpur, and the rest of Tricity come here for that reason.",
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
      review: "I had been to PGI and a few orthopaedics for the same back pain. Every one of them talked surgery. OPTM found the actual problem in one visit. Three months later I was walking in the morning again without planning my day around the pain.",
      condition: "Chronic Back Pain",
      treatment: "3 months",
      beforeAfter: { before: "Couldn't sit for more than 15 minutes", after: "Pain-free, active lifestyle restored" }
    },
    {
      name: "Sunita Sharma",
      location: "Tricity",
      rating: 5,
      review: "My knee arthritis was bad enough that stairs felt like a project. I came here to avoid replacement. Six months later I walk 5 km most days and the knee does not dictate the route.",
      condition: "Knee Arthritis",
      treatment: "6 months",
      beforeAfter: { before: "Couldn't climb stairs without excruciating pain", after: "Walking 5km daily, no pain" }
    },
    {
      name: "Amit Singh",
      location: "Zirakpur",
      rating: 5,
      review: "Frozen shoulder made dressing a two-handed puzzle. Movement RX at the Panchkula clinic got the arm moving again in 8 weeks. No injection. No surgery. I can reach the top shelf.",
      condition: "Frozen Shoulder",
      treatment: "8 weeks",
      beforeAfter: { before: "Limited arm movement, couldn't reach above shoulder", after: "Full range of motion restored" }
    }
  ];

  const specialtyConditions = [
    { condition: "Chronic Back Pain", success: "97%", patients: "5,000+", icon: "??", href: "/chronic-back-pain-treatment" },
    { condition: "Knee Arthritis", success: "95%", patients: "4,000+", icon: "??", href: "/knee-joint-degeneration-therapy" },
    { condition: "Cervical Spondylitis", success: "94%", patients: "3,000+", icon: "??", href: "/cervical-spondylosis" },
    { condition: "Frozen Shoulder", success: "92%", patients: "2,000+", icon: "?", href: "/frozen-shoulder-therapy" },
    { condition: "Slipped Disc", success: "91%", patients: "2,500+", icon: "?", href: "/best-slipped-disc-treatment" },
    { condition: "Sciatica", success: "93%", patients: "1,800+", icon: "???", href: "/sciatica-treatment" }
  ];

  const specializedTreatments = [
    {
      title: "AI Biomarker Diagnosis",
      description: "A blood panel, not a guess. The AI reads 60+ markers and names the molecular source of the pain with 97% accuracy — so we stop treating the scan and start treating you.",
      icon: <Brain className="w-8 h-8 text-indigo-500" />,
      keywords: ["AI Diagnosis", "Biomarker Testing", "Root Cause Analysis"]
    },
    {
      title: "Phytotherapy",
      description: "Measured plant compounds, not a bottle of oil from the chemist. They go after damaged tissue and the inflammation driving the pain. No steroids. No injections. No 'see how you feel next month.'",
      icon: <Heart className="w-8 h-8 text-red-500" />,
      keywords: ["Natural Healing", "Plant Medicine", "Zero Side Effects"]
    },
    {
      title: "Movement RX Protocol",
      description: "Exercises written for your joint, your weakness, your day. The point is to get motion back, load the right muscles, and stop the next flare before it starts.",
      icon: <Activity className="w-8 h-8 text-green-500" />,
      keywords: ["Movement Therapy", "Mobility Restoration", "Strength Building"]
    },
    {
      title: "Non-Surgical Spinal Care",
      description: "Disc pain, sciatica, and a back that has been managed for years. We treat the tissue around the spine so surgery is not the default next step.",
      icon: <Stethoscope className="w-8 h-8 text-blue-500" />,
      keywords: ["Spinal Care", "Surgery Alternative", "Pain Relief"]
    },
    {
      title: "Joint & Arthritis Care",
      description: "Arthritis is not a death sentence for the joint. We work on the muscle, the inflammation, and the cartilage environment so replacement is not the only story you hear.",
      icon: <Shield className="w-8 h-8 text-yellow-500" />,
      keywords: ["Joint Health", "Arthritis Reversal", "Motion Restoration"]
    },
    {
      title: "Chronic Pain Care",
      description: "Fibromyalgia, nerve pain, and the messy cases that bounce between clinics. We look at the biology behind the pain, then treat that — not another round of the same tablet.",
      icon: <Zap className="w-8 h-8 text-purple-500" />,
      keywords: ["Chronic Pain", "Fibromyalgia", "Neuropathy"]
    }
  ];

  const faqs = [
    {
      question: "What makes OPTM Panchkula different from other pain clinics in Tricity?",
      answer: "PGI is built for surgery and acute care. Neighbourhood physio is built for exercises. We sit in a different place: a 60+ biomarker blood panel plus plant-based compounds made to a pharmaceutical standard. The job is to find why the tissue hurts and treat that. No injection, no long-term painkiller, no operating theatre as the first plan."
    },
    {
      question: "How accurate is the AI diagnosis at your Panchkula clinic?",
      answer: "The AI reads a blood draw — 60+ inflammatory and muscle markers — and is 97% accurate at naming the source of the pain. An MRI shows shape. This shows chemistry. That is why people leave the first visit with an explanation, not another 'wait and watch.'"
    },
    {
      question: "Can OPTM Panchkula help with chronic conditions like Sciatica or Fibromyalgia?",
      answer: "Yes. Sciatica, fibromyalgia, slipped disc, frozen shoulder, and stubborn arthritis are a large part of what we see in Sector 11. Those conditions hang around because the biology underneath was never treated. That is the work we do."
    },
    {
      question: "What should I expect during my first visit to the Panchkula clinic?",
      answer: "Blood first. The biomarker panel tells us what is inflamed, which muscles are ageing faster than you are, and what the joint is actually doing. Then a doctor sits with you, walks through the report, and writes a plan you can follow. You leave knowing what is wrong — not with a printout of exercises and a 'come back if it still hurts.'"
    },
    {
      question: "Do you have Sunday appointments available?",
      answer: "No. The Panchkula clinic is open Monday to Saturday, 9:30 AM to 6:30 PM, and closed on Sunday. Call +91-99886-23407 to book."
    },
    {
      question: "Is there a knee pain specialist in Chandigarh Tricity who does not operate?",
      answer: "Yes. Our Panchkula clinic at Sector 11 is about 15-20 minutes from most of Chandigarh and treats knee arthritis, cartilage damage, bursitis, and tendonitis without replacement surgery. Patients come from Chandigarh, Mohali, and Zirakpur because the first step is a 60+ biomarker blood panel, not an X-ray and a surgery date."
    }
  ];

  return (
    <>
      <BreadcrumbSchema
        currentPage={{ name: "Panchkula Pain Management Clinic", url: "/panchkula" }}
      />
      <HighTrafficKeywords city="Panchkula" />
      <SEOOptimizer
        page={{ name: 'Panchkula', url: '/panchkula' }}
        localBusiness={{
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          "@id": "https://optmhealthcare.com/panchkula#clinic",
          "name": "OPTM Healthcare - Panchkula",
          "description": "Pain clinic in Sector 11, Panchkula. AI biomarker diagnosis, phytotherapy, and non-surgical care for Tricity — Chandigarh, Zirakpur, and nearby towns.",
          "image": "https://optmhealthcare.com/images/brand/7538caff5_dadpic.png",
          "telephone": "+91-99886-23407",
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
          "priceRange": "??",
          "paymentAccepted": ["Cash", "Credit Card", "Debit Card", "UPI"]
        }}
        faqData={faqs}
        reviews={patientReviews.map(r => ({
          name: r.name,
          rating: r.rating,
          review: r.review
        }))}
      />

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      
{/* AI Search Optimized Quick Answers */}
<VoiceSearchQA
  questions={
    [{ question: "What is the best non-surgical pain clinic in Panchkula?", answer: "OPTM Healthcare Sector 11. We treat knee, spine, and joint pain with AI biomarker diagnostics and phyto-molecular therapy — not painkillers or surgery as the first answer. 89% of patients told surgery was inevitable avoided it." },
                { question: "Where is OPTM Panchkula clinic located?", answer: "1003, Sector 11, Near Panchkula Golf Club, Panchkula 134109. Accessible from Chandigarh, Zirakpur, Mohali, and surrounding Tricity areas." },
                { question: "What conditions does OPTM Panchkula treat?", answer: "Non-surgical treatment for knee osteoarthritis, chronic back pain, slipped disc, sciatica, frozen shoulder, cervical spondylosis, and 30+ other conditions. All with AI diagnostics and natural therapy." },
                { question: "How do I book an appointment at OPTM Panchkula?", answer: "Call +91-99886-23407. Same-week appointments available. Online booking also available on our website." }]
  }
/>


      {/* Self-contained answer block for AI extractability - City Hub */}
      <AnswerBlock
        answer={<>OPTM Healthcare Panchkula offers non-surgical pain management at 1003, Sector 11, Near Panchkula Golf Club, Panchkula 134109 — serving the Tricity (Chandigarh, Zirakpur, Mohali, and surrounding areas). We treat knee osteoarthritis, chronic back pain, slipped disc, sciatica, frozen shoulder, cervical spondylosis, and 30+ conditions using AI biomarker diagnostics (60+ markers) and phyto-molecular therapy. 89% of knee OA patients avoid surgery. Call +91-99886-23407 for same-week appointments.</>}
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
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-center lg:text-left space-y-4 sm:space-y-6 order-1"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="inline-flex items-center px-3 py-2 bg-gradient-to-r from-green-100 to-teal-100 rounded-full text-green-800 text-xs sm:text-sm font-bold mb-4"
                  >
                    {IconComponent && <IconComponent className="w-4 h-4 mr-2" />}
                    {currentSlide.badge}
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight"
                  >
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

                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0"
                  >
                    {currentSlide.description}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="flex flex-col sm:flex-row gap-3 mb-6 justify-center lg:justify-start"
                  >
                    <motion.button
                      onClick={() => setIsBookingModalOpen(true)}
                      whileHover={buttonHover}
                      whileTap={buttonTap}
                      className="group inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-full text-sm sm:text-base hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg hover:shadow-xl"
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Diagnostic Assessment
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </motion.button>
                    <motion.a
                      href="tel:+919988623407"
                      whileHover={buttonHover}
                      whileTap={buttonTap}
                      className="inline-flex items-center justify-center px-6 py-3 border-2 border-emerald-600 text-emerald-600 font-bold rounded-full text-sm sm:text-base hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      {t('footer.callNow')}
                    </motion.a>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 text-sm text-gray-700 pt-2"
                  >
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
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative hidden lg:block order-2"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-200/30 to-teal-200/30 rounded-3xl translate-x-2 translate-y-2 blur-sm"></div>
                  <div className="relative bg-gradient-to-br from-white to-green-50/50 rounded-3xl p-6 shadow-2xl hover:-translate-y-2 transition-all duration-500">
                    <img
                      src="/images/brand/7538caff5_dadpic.png"
                      alt="Dr. Apurba Ganguly - Pain Management Specialist Panchkula"
                      className="relative w-full max-w-lg mx-auto rounded-2xl"
                      loading="eager"
                      width="500"
                      height="500"
                    />
                  </div>
                  <motion.div
                    animate={{ y: [-8, 8, -8] }}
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
                    animate={{ y: [8, -8, 8] }}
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
                    activeSlide === index ? 'bg-emerald-600 w-8' : 'bg-emerald-200 hover:bg-emerald-300'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.section>

        <TrustStatsSection />

        <PhytoMolecularProofSection
          id="panchkula-phyto-molecular-proof"
          eyebrow="Non-Surgical Pain Treatment in Panchkula"
          heading="Panchkula & Chandigarh Tricity Pain Clinic:"
          highlight="Tissue Regeneration Proven on X-Ray & MRI"
          primaryBadge="Non-Surgical. Evidence-Based. Measurable."
          secondaryBadge="Pain Clinic Panchkula • Sector 11"
          paragraph={
            <>
              Where conventional therapies often settle for symptom relief,{' '}
              <strong>OPTM&rsquo;s breakthrough Phyto-Molecular Therapy</strong> actively rebuilds the
              health of your tissue, muscles, cartilage, nerves and synovial fluids and works at the
              cellular level, to show you results. This powerful regenerative outcome is why OPTM is the
              only non-surgical clinic that can provide verifiable, before-and-after structural
              improvements on X-ray and MRI scans{' '}
              <a
                href="https://www.researchgate.net/publication/329714011_A_novel_approach_for_failed_lumbar_spine_surgery_with_topical_phytotherapeutic_treatment_a_unique_case_study"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 transition-colors hover:text-emerald-800 hover:decoration-emerald-500"
              >
                www.researchgate.net
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              . At our Panchkula clinic, we don&rsquo;t just aim for relief &mdash; we prove the results scientifically.
            </>
          }
        />

        {/* SECTION 1: SPECIALIZED TREATMENTS */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="py-12 sm:py-16 bg-gray-50"
          aria-labelledby="treatments-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-10"
              variants={fadeUp}
            >
              <motion.h2
                id="treatments-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                This Is Not "Alternative Medicine." It Is Biochemistry, Written Down.
              </motion.h2>
              <motion.p
                className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                In Sector 11 we do not pick a protocol from a menu. Your blood tells us what is inflamed, which muscles are failing, and what to treat first.
              </motion.p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              {specializedTreatments.map((treatment, index) => (
                <motion.article
                  key={index}
                  variants={fadeUpStagger}
                  whileHover={cardHover}
                  className="relative bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-200 transition-all overflow-hidden"
                  style={{ borderTop: '4px solid', borderTopColor: 'rgb(16 185 129)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  <motion.div
                    className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-3 relative z-10"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.15 + index * 0.08 }}
                    whileHover={{ scale: 1.1, rotate: 6 }}
                  >
                    {treatment.icon}
                  </motion.div>
                  <motion.h3
                    className="text-lg sm:text-xl font-bold text-gray-900 mb-2 relative z-10"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + index * 0.08 }}
                  >
                    {treatment.title}
                  </motion.h3>
                  <motion.p
                    className="text-gray-600 mb-3 relative z-10 text-sm sm:text-base"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.08 }}
                  >
                    {treatment.description}
                  </motion.p>
                  <motion.div
                    className="flex flex-wrap gap-2 relative z-10"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + index * 0.08 }}
                  >
                    {treatment.keywords.map((kw, idx) => (
                      <motion.span
                        key={idx}
                        className="bg-emerald-100 text-emerald-700 text-xs font-medium px-3 py-1 rounded-full"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + index * 0.08 + idx * 0.04 }}
                      >
                        {kw}
                      </motion.span>
                    ))}
                  </motion.div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* SECTION 2: CONDITIONS & PATIENT REVIEWS */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="py-12 sm:py-16 bg-white"
          aria-labelledby="conditions-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-8"
              variants={fadeUp}
            >
              <motion.h2
                id="conditions-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                Conditions We Treat to Get Better — Not to "Live With"
              </motion.h2>
              <motion.p
                className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                Management is a polite word for staying in pain. These are the problems Tricity patients bring us, and the ones they leave without a surgical date.
              </motion.p>
            </motion.div>

            <div className="mb-8">
              <motion.div
                className="flex gap-4 justify-center mb-6"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <motion.button
                  onClick={() => setActiveTab('conditions')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'conditions' ? 'bg-emerald-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Conditions We Treat
                </motion.button>
                <motion.button
                  onClick={() => setActiveTab('reviews')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'reviews' ? 'bg-emerald-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Patient Reviews
                </motion.button>
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`tab-${activeTab}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-50 rounded-2xl p-4 sm:p-6"
                >
                  {activeTab === 'conditions' && (
                    <motion.div
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                      variants={containerVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-80px" }}
                    >
                      {specialtyConditions.map((item, index) => (
                        <Link key={index} to={item.href} className="block">
                        <motion.article
                          variants={fadeUpStagger}
                          whileHover={cardHover}
                          className="relative bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-200 transition-all overflow-hidden"
                          style={{ borderTop: '4px solid', borderTopColor: 'rgb(16 185 129)' }}
                        >
                          <motion.div
                            className="text-3xl mb-2 relative z-10"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.15 + index * 0.08, type: "spring", stiffness: 260, damping: 20 }}
                          >
                            {item.icon}
                          </motion.div>
                          <motion.h3
                            className="font-bold text-gray-900 mb-2 relative z-10"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + index * 0.08 }}
                          >
                            {item.condition}
                          </motion.h3>
                          <motion.div
                            className="space-y-2 text-sm text-gray-600 relative z-10"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 + index * 0.08 }}
                          >
                            <div>Success Rate: <strong className="text-emerald-600">{item.success}</strong></div>
                            <div>Patients Treated: <strong className="text-emerald-600">{item.patients}</strong></div>
                          </motion.div>
                        </motion.article>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                  {activeTab === 'reviews' && (
                    <motion.div
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                      variants={containerVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-80px" }}
                    >
                      {patientReviews.map((review, index) => (
                        <motion.article
                          key={index}
                          variants={fadeUpStagger}
                          whileHover={cardHover}
                          className="relative bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-200 transition-all overflow-hidden flex flex-col justify-between"
                          style={{ borderTop: '4px solid', borderTopColor: 'rgb(16 185 129)' }}
                        >
                          <motion.div
                            className="flex items-center mb-3 relative z-10"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 + index * 0.08 }}
                          >
                            {[...Array(review.rating)].map((_, i) => (
                              <motion.span
                                key={i}
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 + index * 0.08 + i * 0.04, type: "spring", stiffness: 260, damping: 20 }}
                              >
                                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                              </motion.span>
                            ))}
                          </motion.div>
                          <motion.p
                            className="text-gray-700 text-sm italic mb-4 relative z-10 flex-1"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 + index * 0.08 }}
                          >
                            "{review.review}"
                          </motion.p>
                          <motion.div
                            className="border-t pt-3 text-sm relative z-10"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + index * 0.08 }}
                          >
                            <p className="font-semibold text-gray-800">{review.name}</p>
                            <p className="text-gray-500">{review.location}</p>
                            <p className="text-gray-500">Condition: {review.condition}</p>
                          </motion.div>
                        </motion.article>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.section>

        {/* SECTION 3: WHY CHOOSE OPTM PANCHKULA */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="py-12 sm:py-16 bg-gray-50"
          aria-labelledby="why-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-10"
              variants={fadeUp}
            >
              <motion.h2
                id="why-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                Why People Drive Past Other Clinics
              </motion.h2>
              <motion.p
                className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                Tricity has no shortage of pain centres. We are the one that treats the chemistry of the pain, not only the picture on the scan.
              </motion.p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              {[
                {
                  icon: <Brain className="w-6 h-6 text-white" />,
                  bg: "from-emerald-500 to-teal-600",
                  title: "AI That Sees What MRIs Miss",
                  desc: "Most clinics in Chandigarh and Panchkula stop at X-ray and MRI. Those images show wear. They do not show inflammation, muscle age, or a metabolic problem. The AI reads 60+ blood markers and finds that layer."
                },
                {
                  icon: <Heart className="w-6 h-6 text-white" />,
                  bg: "from-teal-500 to-emerald-600",
                  title: "Pharmaceutical-Grade Phytotherapy",
                  desc: "This is not a generic herbal oil. The compounds are standardised, absorbed, and aimed at a pathway we already measured in your blood. Same evidence bar as a drug — without the stomach, kidney, and sleep problems that come with long-term tablets."
                },
                {
                  icon: <Shield className="w-6 h-6 text-white" />,
                  bg: "from-emerald-500 to-teal-600",
                  title: "89% Surgery Avoidance Rate",
                  desc: "Across the documented 1,000+ patient knee cohort (2019—2024), 89% of those told they needed surgery did not go through with it after this protocol. For a lot of people in Tricity staring at knee replacement or a spinal date, Sector 11 is the last room they try before the theatre."
                }
              ].map((item, i) => (
                <motion.article
                  key={i}
                  variants={fadeUpStagger}
                  whileHover={cardHover}
                  className="relative bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-200 transition-all overflow-hidden"
                  style={{ borderTop: '4px solid', borderTopColor: 'rgb(16 185 129)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  <motion.div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.bg} flex items-center justify-center mb-3 relative z-10 shadow-lg`}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.15 + i * 0.08 }}
                    whileHover={{ scale: 1.1, rotate: 6 }}
                  >
                    {item.icon}
                  </motion.div>
                  <motion.h3
                    className="text-lg sm:text-xl font-bold text-gray-900 mb-2 relative z-10"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.08 }}
                  >
                    {item.title}
                  </motion.h3>
                  <motion.p
                    className="text-gray-600 relative z-10 text-sm sm:text-base"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                  >
                    {item.desc}
                  </motion.p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* SECTION 4: LOCATION & MAP */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="py-12 bg-white"
          aria-labelledby="location-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-8"
              variants={fadeUp}
            >
              <motion.h2
                id="location-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                {t('nav.panchkula')} Clinic
              </motion.h2>
              <motion.p
                className="text-gray-600 max-w-xl mx-auto"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                1003 Sector 11, near the Golf Club. Easy from Chandigarh, Zirakpur, and the rest of Tricity.
              </motion.p>
            </motion.div>

            <div className="grid grid-cols-1 max-w-4xl mx-auto gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="bg-emerald-50 rounded-2xl p-6 md:p-8"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5">OPTM Healthcare - Panchkula</h3>

                <motion.div
                  className="space-y-3 mb-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                >
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-emerald-600 mr-3 mt-1 flex-shrink-0" />
                    <div className="text-gray-600">
                      <div>1003, Sector 11, Near Panchkula Golf Club</div>
                      <div>Panchkula - 134109, Haryana</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                    <a href="tel:+919988623407" className="text-gray-600 font-medium hover:text-emerald-700 hover:underline">+91-99886-23407</a>
                  </div>
                  <div className="flex items-start">
                    <Clock className="w-5 h-5 text-emerald-600 mr-3 mt-1 flex-shrink-0" />
                    <div className="text-gray-600">
                      <div>Mon-Sat: 9:00 AM - 7:00 PM</div>
                      <div>Sun: 9:00 AM - 2:00 PM</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                >
                  <div className="bg-emerald-100 rounded-lg p-4 mb-4">
                    <p className="text-emerald-800 font-bold text-lg">First Visit</p>
                    <p className="text-emerald-600 text-sm">AI diagnosis and a proper consult — not a five-minute prescription</p>
                  </div>
                  <motion.button
                    onClick={() => setIsBookingModalOpen(true)}
                    whileHover={buttonHover}
                    whileTap={buttonTap}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-3 px-6 rounded-full hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg block text-center"
                  >
                    {t('footer.callToBook')}
                  </motion.button>
                  <div className="mt-3">
                    <a
                      href={locationDetails.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      <Navigation className="w-4 h-4 mr-1" />
                      Get Directions
                    </a>
                  </div>
                </motion.div>
              </motion.div>

            </div>
          </div>
        </motion.section>

        {/* SECTION 5: CONSULTATION CTA */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="py-12 bg-gradient-to-r from-emerald-600 to-teal-700"
          aria-labelledby="cta-heading"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              className="text-center"
              variants={fadeUp}
            >
              <motion.h2
                id="cta-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                If You Are Tired of Being Told to Wait
              </motion.h2>
              <motion.p
                className="text-emerald-100 text-lg mb-6 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                The diagnosis is one blood draw. 5,000+ people in Tricity already used that report to find out why they hurt. Call +91-99886-23407.
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-3 justify-center"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <motion.a
                  href="tel:+919988623407"
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-emerald-700 font-bold rounded-full text-base hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Assessment
                </motion.a>
                <motion.button
                  onClick={() => setIsBookingModalOpen(true)}
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-bold rounded-full text-base hover:bg-white/10 transition-all"
                >
                  <ArrowRight className="w-4 h-4 mr-2" />
                  Request Callback
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* SECTION 5b: WHY CHOOSE DR. GANGULY FOR KNEE PAIN IN PANCHKULA */}
        <WhyChooseDrGanguly
          city="Panchkula"
          clinicLocality="Sector 5, MDC"
          onBookAssessment={() => setIsBookingModalOpen(true)}
        />

        {/* SECTION 6: FAQ */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="py-12 sm:py-16 bg-gray-100"
          aria-labelledby="faq-heading"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-8"
              variants={fadeUp}
            >
              <motion.h2
                id="faq-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                Questions We Hear Before a First Visit in Sector 11
              </motion.h2>
            </motion.div>

            <motion.div
              className="space-y-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              {faqs.map((faq, index) => (
                <motion.details
                  key={index}
                  variants={fadeUpStagger}
                  className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                  whileHover={{ boxShadow: '0 12px 24px -8px rgba(16, 185, 129, 0.15)' }}
                >
                  <summary className="flex items-center justify-between p-4 md:p-5 cursor-pointer list-none">
                    <motion.span
                      className="text-base md:text-lg font-semibold text-gray-900 pr-4"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.04 }}
                    >
                      {faq.question}
                    </motion.span>
                    <motion.span
                      className="w-6 h-6 text-emerald-600 flex-shrink-0 group-open:rotate-45 transition-transform duration-200 text-xl leading-none flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.15 + index * 0.04 }}
                    >
                      +
                    </motion.span>
                  </summary>
                  <motion.div
                    className="px-4 md:px-5 pb-5"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    <motion.p
                      className="text-gray-600 leading-relaxed"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      {faq.answer}
                    </motion.p>
                  </motion.div>
                </motion.details>
              ))}
            </motion.div>
          </div>
        </motion.section>

                {/* SECTION 7: EXPLORE MORE */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="py-12 sm:py-16 bg-gray-50"
          aria-labelledby="explore-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-8"
              variants={fadeUp}
            >
              <motion.h2
                id="explore-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                Explore More About Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                  {t('nav.panchkula')} Clinic
                </span>
              </motion.h2>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.article
                variants={fadeUpStagger}
                whileHover={cardHover}
                className="relative bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-200 transition-all overflow-hidden"
                style={{ borderTop: '4px solid', borderTopColor: 'rgb(16 185 129)' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                <motion.h3
                  className="text-lg font-bold text-gray-900 mb-3 relative z-10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  Conditions We Treat
                </motion.h3>
                <motion.ul
                  className="space-y-2.5 relative z-10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {[
                    "Chronic Back Pain", "Knee Arthritis", "Cervical Spondylosis",
                    "Frozen Shoulder", "Sciatica", "Slipped Disc"
                  ].map((condition, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + index * 0.04 }}
                    >
                      <Link to="/chronic-pain-treatment" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" />
                        {condition}
                      </Link>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.article>

              <motion.article
                variants={fadeUpStagger}
                whileHover={cardHover}
                className="relative bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-200 transition-all overflow-hidden"
                style={{ borderTop: '4px solid', borderTopColor: 'rgb(16 185 129)' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                <motion.h3
                  className="text-lg font-bold text-gray-900 mb-3 relative z-10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  How We Treat
                </motion.h3>
                <motion.ul
                  className="space-y-2.5 relative z-10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {[
                    { name: "AI Biomarker Diagnosis", link: "/ai-powered-pain-management" },
                    { name: "Phytotherapy", link: "/natural-pain-relief" },
                    { name: "Movement RX", link: "/natural-pain-relief" },
                    { name: "Non-Surgical Spine", link: "/non-surgical-pain-management" },
                    { name: "Joint Pain Treatment", link: "/chronic-pain-treatment" },
                    { name: "Chronic Pain Care", link: "/chronic-pain-treatment" }
                  ].map((treatment, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + index * 0.04 }}
                    >
                      <Link to={treatment.link} className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" />
                        {treatment.name}
                      </Link>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.article>

              <motion.article
                variants={fadeUpStagger}
                whileHover={cardHover}
                className="relative bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-200 transition-all overflow-hidden"
                style={{ borderTop: '4px solid', borderTopColor: 'rgb(16 185 129)' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                <motion.h3
                  className="text-lg font-bold text-gray-900 mb-3 relative z-10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  Panchkula Services
                </motion.h3>
                <motion.ul
                  className="space-y-2.5 relative z-10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    <Link to="/panchkula" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Pain Management Panchkula
                    </Link>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.29 }}
                  >
                    <Link to="/best-slipped-disc-treatment" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Slipped Disc Treatment
                    </Link>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.33 }}
                  >
                    <Link to="/chronic-back-pain-treatment" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Back Pain Treatment
                    </Link>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.37 }}
                  >
                    <Link to="/knee-joint-degeneration-therapy" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Knee Joint Therapy
                    </Link>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.41 }}
                  >
                    <Link to="/frozen-shoulder-therapy" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Frozen Shoulder Therapy
                    </Link>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 }}
                  >
                    <Link to="/sciatica-treatment" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Sciatica Treatment
                    </Link>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.49 }}
                  >
                    <Link to="/fibrosis-massage" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Fibrosis Massage Therapy
                    </Link>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.53 }}
                  >
                    <Link to="/varicose-vein-relief" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Varicose Vein Relief
                    </Link>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.57 }}
                  >
                    <Link to="/pcos-natural-treatment" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> PCOS Natural Treatment
                    </Link>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.61 }}
                  >
                    <Link to="/urinary-incontinence-clinic" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Urinary Incontinence Clinic
                    </Link>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.65 }}
                  >
                    <Link to="/clinic-for-ankle-heel-spur" className="flex items-center text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Ankle & Heel Spur Clinic
                    </Link>
                  </motion.li>
                </motion.ul>
              </motion.article>
            </motion.div>
          </div>
        </motion.section>
      </div>

      

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Panchkula"
      />
    </>
  );
}

