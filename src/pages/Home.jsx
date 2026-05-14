import React from "react";
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import LCPOptimizer from '../components/LCPOptimizer';
import { useLanguage } from '@/components/hooks/useLanguage';
import LocalBusinessSchema from '../components/LocalBusinessSchema';
import HighTrafficKeywords from '../components/HighTrafficKeywords';

const HeroSection = React.lazy(() => import("../components/HeroSection"));
const ServicesSection = React.lazy(() => import("../components/ServicesSection"));
const WhyChooseUsSection = React.lazy(() => import("../components/WhyChooseUsSection"));
const AwardsCarousel = React.lazy(() => import("../components/AwardsCarousel"));
const ProblemSection = React.lazy(() => import("../components/ProblemSection"));
const ProcessSection = React.lazy(() => import("../components/ProcessSection"));
const ScientificRevolutionSection = React.lazy(() => import("../components/ScientificRevolutionSection"));
const VideoTestimonialsSection = React.lazy(() => import("../components/VideoTestimonialsSection"));
const LeadershipTestimonialsSection = React.lazy(() => import("../components/LeadershipTestimonialsSection"));
const TeamSection = React.lazy(() => import("../components/TeamSection"));
const DataVisualization = React.lazy(() => import("../components/DataVisualization"));
const DelhiSEOSection = React.lazy(() => import("../components/delhi/DelhiSEOSection"));
const KolkataSEOSection = React.lazy(() => import("../components/kolkata/KolkataSEOSection"));
const FAQSection = React.lazy(() => import("../components/FAQSection"));

export default function Home() {
  const { t } = useLanguage();



  const homepageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.optmhealthcare.com/#webpage",
    "url": "https://www.optmhealthcare.com",
    "name": "AI-Powered Non-Surgical Solutions for Chronic Pain & Joint Health in India",
    "isPartOf": {
      "@id": "https://www.optmhealthcare.com/#website"
    },
    "about": {
      "@id": "https://www.optmhealthcare.com/#organization"
    },
    "description": "Revolutionary AI diagnostics for chronic pain. Avoid surgery naturally. 100,000+ patients improved with biomarker-guided phytotherapy.",
    "breadcrumb": {
      "@id": "https://www.optmhealthcare.com/#breadcrumb"
    },
    "inLanguage": "en-IN",
    "specialty": [
      "Pain Management",
      "Rheumatology",
      "Non-Surgical Orthopedics",
      "Ayurvedic Medicine",
      "Phytomedicine"
    ],
    "medicalAudience": "Patients with chronic pain, osteoarthritis, and musculoskeletal disorders."
  };

  return (
    <>
      <LocalBusinessSchema />
      <HighTrafficKeywords city="Delhi" />
      <HighTrafficKeywords city="Kolkata" />
      <HighTrafficKeywords city="Panchkula" />
      <SEOOptimizer page={{ name: 'Home', url: '/' }} customSchema={homepageSchema} />
      <LCPOptimizer />

      <div className="min-h-screen">
        <h1 className="sr-only">AI-Powered Non-Surgical Solutions for Chronic Pain & Joint Health in India</h1>

        <main itemScope itemType="https://schema.org/MedicalWebPage" role="main">
          <ErrorBoundary>
            <React.Suspense fallback={
              <div className="flex items-center justify-center min-h-screen">
                <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            }>
              <HeroSection />
            </React.Suspense>
          </ErrorBoundary>
          <React.Suspense fallback={null}><ErrorBoundary><WhyChooseUsSection /></ErrorBoundary></React.Suspense>
          <React.Suspense fallback={null}><ErrorBoundary><AwardsCarousel /></ErrorBoundary></React.Suspense>
          <React.Suspense fallback={null}><ErrorBoundary><ProblemSection /></ErrorBoundary></React.Suspense>
          <React.Suspense fallback={null}><ErrorBoundary><ProcessSection /></ErrorBoundary></React.Suspense>
          <React.Suspense fallback={null}><ErrorBoundary><ScientificRevolutionSection /></ErrorBoundary></React.Suspense>
          <React.Suspense fallback={null}><ErrorBoundary><VideoTestimonialsSection /></ErrorBoundary></React.Suspense>
          <React.Suspense fallback={null}><ErrorBoundary><LeadershipTestimonialsSection /></ErrorBoundary></React.Suspense>
          <React.Suspense fallback={null}><ErrorBoundary><TeamSection /></ErrorBoundary></React.Suspense>
          <React.Suspense fallback={null}><ErrorBoundary><FAQSection /></ErrorBoundary></React.Suspense>
        </main>
      </div>
    </>
  );
}