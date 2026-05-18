import React from "react";
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import LCPOptimizer from '../components/LCPOptimizer';
import { useLanguage } from '@/components/hooks/useLanguage';
import LocalBusinessSchema from '../components/LocalBusinessSchema';
import HighTrafficKeywords from '../components/HighTrafficKeywords';
// HeroSection is eagerly imported — it's above the fold and drives LCP
import HeroSection from '../components/HeroSection';

const WhyChooseUsSection = React.lazy(() => import("../components/WhyChooseUsSection"));
const AwardsCarousel = React.lazy(() => import("../components/AwardsCarousel"));
const ProblemSection = React.lazy(() => import("../components/ProblemSection"));
const ProcessSection = React.lazy(() => import("../components/ProcessSection"));
const ScientificRevolutionSection = React.lazy(() => import("../components/ScientificRevolutionSection"));
const VideoTestimonialsSection = React.lazy(() => import("../components/VideoTestimonialsSection"));
const LeadershipTestimonialsSection = React.lazy(() => import("../components/LeadershipTestimonialsSection"));
const TeamSection = React.lazy(() => import("../components/TeamSection"));
const FAQSection = React.lazy(() => import("../components/FAQSection"));

export default function Home() {
  const { t } = useLanguage();



  const homepageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.optmhealthcare.com/#webpage",
    "url": "https://www.optmhealthcare.com",
    "name": "Non-Surgical Knee Pain & Joint Treatment | Avoid Knee Replacement | OPTM Healthcare India",
    "isPartOf": { "@id": "https://www.optmhealthcare.com/#website" },
    "about": { "@id": "https://www.optmhealthcare.com/#organization" },
    "description": "India's leading non-surgical knee pain treatment. Reverse knee osteoarthritis, avoid knee replacement surgery, heal cartilage damage naturally. AI biomarker diagnostics + phytotherapy. Delhi, Kolkata, Panchkula, Mohali.",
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
      <LCPOptimizer />

      {/* Hidden SEO H1 for knee-specific keyword targeting — visible to crawlers, not intrusive to users */}
      <div className="sr-only">
        <h1>Non-Surgical Knee Pain Treatment in India | Avoid Knee Replacement | OPTM Healthcare</h1>
        <p>Best non-surgical knee treatment for knee osteoarthritis, cartilage damage, and chronic knee pain. AI-powered diagnosis + phytotherapy. 89% of patients avoid knee replacement surgery. Clinics in Delhi, Kolkata, Panchkula, Mohali.</p>
      </div>

      <div className="min-h-screen">
        <main itemScope itemType="https://schema.org/MedicalWebPage" role="main">
          <ErrorBoundary>
            <HeroSection />
          </ErrorBoundary>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><WhyChooseUsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><AwardsCarousel /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ProblemSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ProcessSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ScientificRevolutionSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><VideoTestimonialsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><LeadershipTestimonialsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><TeamSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><FAQSection /></ErrorBoundary></React.Suspense></div>
        </main>
      </div>
    </>
  );
}