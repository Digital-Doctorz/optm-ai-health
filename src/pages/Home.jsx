import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Award, Shield, Brain, Heart, Users, MapPin, Phone, ChevronRight } from 'lucide-react';
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import { useLanguage } from '@/components/hooks/useLanguage';
import LocalBusinessSchema from '../components/LocalBusinessSchema';
import HighTrafficKeywords from '../components/HighTrafficKeywords';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '../components/MedicalAuthorByline';
import AppointmentModal from '../components/AppointmentModal';
import { motion } from 'framer-motion';
// HeroSection is eagerly imported — it's above the fold and drives LCP
import HeroSection from '../components/HeroSection';

const WhyChooseUsSection = React.lazy(() => import("../components/WhyChooseUsSection"));
const AwardsCarousel = React.lazy(() => import("../components/AwardsCarousel"));
const ProblemSection = React.lazy(() => import("../components/ProblemSection"));
const ProcessSection = React.lazy(() => import("../components/ProcessSection"));
const ScientificRevolutionSection = React.lazy(() => import("../components/ScientificRevolutionSection"));

import LeadershipTestimonialsSection from '../components/LeadershipTestimonialsSection';
const TeamSection = React.lazy(() => import("../components/TeamSection"));
const FAQSection = React.lazy(() => import("../components/FAQSection"));

export default function Home() {
  const { t } = useLanguage();

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const homepageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.optmhealthcare.com/#webpage",
    "url": "https://www.optmhealthcare.com",
    "name": "Non-Surgical Knee Pain & Joint Treatment | Avoid Knee Replacement | OPTM Healthcare India",
    "isPartOf": { "@id": "https://www.optmhealthcare.com/#website" },
    "about": { "@id": "https://www.optmhealthcare.com/#organization" },
    "description": "India's leading non-surgical knee pain treatment. Reverse knee osteoarthritis, avoid knee replacement surgery, heal cartilage damage naturally. AI biomarker diagnostics + phytotherapy. Delhi, Kolkata, and Panchkula.",
    "breadcrumb": { "@id": "https://www.optmhealthcare.com/#breadcrumb" },
    "inLanguage": "en-IN",
    "keywords": "non surgical knee treatment, avoid knee replacement, knee pain relief without surgery, knee osteoarthritis treatment, cartilage regeneration, knee pain specialist Delhi, non-surgical knee treatment India, knee replacement alternative",
    "specialty": [
      "Non-Surgical Knee Treatment",
      "Knee Osteoarthritis Reversal",
      "Cartilage Regeneration",
      "Pain Management",
      "Rheumatology",
      "Non-Surgical Orthopedics",
      "Phytomedicine"
    ],
    "medicalAudience": "Patients with knee pain, knee osteoarthritis, cartilage damage seeking non-surgical treatment."
  };

  return (
    <>
      <LocalBusinessSchema />
      <HighTrafficKeywords city="Delhi" />
      <HighTrafficKeywords city="Kolkata" />
      <HighTrafficKeywords city="Panchkula" />
      <SEOOptimizer page={{ name: 'Home', url: '/' }} customSchema={homepageSchema} />

      {/* Hidden SEO content for keyword targeting — h1 lives in HeroSection, using p here to avoid duplicate h1 */}
      <div className="sr-only">
        <p>Non-Surgical Knee Pain Treatment in India | Avoid Knee Replacement | OPTM Healthcare. Best non-surgical knee treatment for knee osteoarthritis, cartilage damage, and chronic knee pain. AI-powered diagnosis + phytotherapy. 89% of patients avoid knee replacement surgery. Clinics in Delhi, Kolkata, and Panchkula.</p>
      </div>

      <div className="min-h-screen">
        <div itemScope itemType="https://schema.org/MedicalWebPage">
          <ErrorBoundary>
            <HeroSection />
          </ErrorBoundary>

          <section className="bg-purple-700 py-12">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      <div>
        <div className="text-4xl font-bold text-white">20,000+</div>
        <div className="text-purple-200 mt-1">Patients Treated</div>
      </div>
      <div>
        <div className="text-4xl font-bold text-white">89%</div>
        <div className="text-purple-200 mt-1">Surgery Avoidance Rate</div>
      </div>
      <div>
        <div className="text-4xl font-bold text-white">40+</div>
        <div className="text-purple-200 mt-1">Biomarker Tests</div>
      </div>
      <div>
        <div className="text-4xl font-bold text-white">45+</div>
        <div className="text-purple-200 mt-1">Years of Research</div>
      </div>
    </div>
  </div>
</section>

<section className="py-16 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-3xl md:text-4xl font-bold text-center mb-4">Why OPTM Healthcare?</motion.h2>
    <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">India's most advanced non-surgical, drug-free pain treatment using AI-driven biomarker diagnostics and phyto-molecular therapy.</p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="text-center p-6">
        <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><Brain className="w-8 h-8 text-purple-600" /></div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">AI-Powered Diagnostics</h3>
        <p className="text-gray-600">40+ biomarker panels analyzed by AI to identify the molecular root cause of your pain with unprecedented precision.</p>
      </div>
      <div className="text-center p-6">
        <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><Shield className="w-8 h-8 text-purple-600" /></div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Phyto-Molecular Therapy</h3>
        <p className="text-gray-600">Pharmaceutical-grade plant compounds that target specific inflammatory and degenerative pathways at the cellular level.</p>
      </div>
      <div className="text-center p-6">
        <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><Heart className="w-8 h-8 text-purple-600" /></div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">No Surgery, No Drugs</h3>
        <p className="text-gray-600">Evidence-based non-surgical alternative for 30+ chronic pain conditions. 96% patient satisfaction across 3 clinic locations.</p>
      </div>
    </div>
  </div>
</section>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><WhyChooseUsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><AwardsCarousel /></ErrorBoundary></React.Suspense></div>

          <section className="py-16 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Visit Our Clinics</h2>
    <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">Three convenient locations across India. Same standardized treatment protocol at every clinic.</p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { city: "Delhi", address: "South Extension Part 1, New Delhi 110049", phone: "+91-11-4059-5555", url: "/delhi", areas: "Safdarjung, Lajpat Nagar, Greater Kailash" },
        { city: "Kolkata", address: "New Town, Kolkata", phone: "+91-33-6826-8888", url: "/kolkata", areas: "Salt Lake, Rajarhat, Dum Dum" },
        { city: "Panchkula", address: "1003 Sector 11, Panchkula", phone: "+91-172-456-7890", url: "/panchkula", areas: "Chandigarh, Mohali, Zirakpur" }
      ].map((clinic, i) => (
        <Link key={i} to={clinic.url} className="block bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition group">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition">{clinic.city}</h3>
          <p className="flex items-start gap-2 text-gray-600 mb-1"><MapPin className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" /> {clinic.address}</p>
          <p className="flex items-start gap-2 text-gray-600 mb-3"><Phone className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" /> {clinic.phone}</p>
          <p className="text-sm text-gray-500">Serving: {clinic.areas}</p>
          <div className="mt-4 flex items-center gap-1 text-purple-600 font-medium text-sm">
            Learn more <ChevronRight className="w-4 h-4" />
          </div>
        </Link>
      ))}
    </div>
  </div>
</section>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ProblemSection /></ErrorBoundary></React.Suspense></div>

          <section className="py-16 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Conditions We Treat</h2>
    <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">30+ chronic pain conditions treated using our evidence-based phyto-molecular approach.</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {[
        "Knee Osteoarthritis", "Chronic Back Pain", "Slipped Disc", "Frozen Shoulder",
        "Sciatica", "Knee Joint Degeneration", "Rheumatoid Arthritis", "Migraine",
        "Fibromyalgia", "Tendonitis", "Bursitis", "Plantar Fasciitis"
      ].map((condition, i) => (
        <div key={i} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
          <ChevronRight className="w-4 h-4 text-purple-600 flex-shrink-0" />
          <span className="text-gray-700">{condition}</span>
        </div>
      ))}
    </div>
    <div className="text-center mt-8">
      <Link to="/conditions" className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-700 transition">
        View All Conditions <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </div>
</section>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ProcessSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ScientificRevolutionSection /></ErrorBoundary></React.Suspense></div>

          <section className="py-16 bg-gradient-to-r from-purple-700 to-indigo-700">
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start Your Recovery Journey Today</h2>
    <p className="text-purple-200 text-lg mb-8 max-w-2xl mx-auto">Book a ₹990 biomarker assessment at any of our three clinics and discover the root cause of your pain.</p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <button onClick={() => setIsBookingModalOpen(true)} className="bg-white text-purple-700 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition">
        Book ₹990 Assessment
      </button>
      <a href="tel:+919555955595" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition">
        Call +91-9555-9555-95
      </a>
    </div>
  </div>
</section>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><LeadershipTestimonialsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><TeamSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><FAQSection /></ErrorBoundary></React.Suspense></div>

          <MedicalAuthorByline lastUpdated="2026-05-01" nextReviewDue="2026-08-01" readTime="4 min" />
          <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
        </div>
      </div>
    </>
  );
}