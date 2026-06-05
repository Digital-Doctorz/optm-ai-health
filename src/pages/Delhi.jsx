import React from "react";
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import LocalBusinessSchema from '../components/LocalBusinessSchema';
import HeroSection from '../components/HeroSection';

const WhyChooseUsSection = React.lazy(() => import("../components/WhyChooseUsSection"));
const ProcessSection = React.lazy(() => import("../components/ProcessSection"));
const FAQSection = React.lazy(() => import("../components/FAQSection"));

export default function Delhi() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Pain Management & Non-Surgical Joint Treatment Clinic in Delhi | OPTM",
    "description": "Visit OPTM Healthcare in Delhi for advanced non-surgical pain management, knee osteoarthritis reversal, and spine treatments using AI and phytotherapy.",
    "inLanguage": "en-IN",
    "keywords": "pain management clinic Delhi, non surgical knee treatment Delhi, slipped disc treatment Delhi, joint pain doctor Delhi"
  };

  return (
    <>
      <LocalBusinessSchema />
      <SEOOptimizer page={{ name: 'Delhi', url: '/delhi' }} customSchema={schema} />

      <div className="sr-only">
        <h1>Pain Management Clinic in Delhi</h1>
        <p>Expert non-surgical treatments for knee pain, back pain, and joint issues at our state-of-the-art clinic in Delhi.</p>
      </div>

      <div className="min-h-screen">
        <div itemScope itemType="https://schema.org/MedicalWebPage">
          <ErrorBoundary>
            <HeroSection 
              title="Best Pain Management Clinic in Delhi"
              subtitle="Avoid surgery with our advanced phytotherapy and AI-based diagnostics. Get relief from knee, spine, and joint pain today."
            />
          </ErrorBoundary>
          
          <div className="container mx-auto py-12 px-4">
            <h2 className="text-3xl font-bold mb-6">Our Delhi Clinic Location</h2>
            <p className="mb-4">Visit us at our Delhi center for a comprehensive diagnosis and customized treatment plan.</p>
            {/* Placeholder for map or address details */}
            <div className="bg-gray-100 p-6 rounded-lg">
              <h3 className="font-semibold text-xl">OPTM Healthcare - Delhi</h3>
              <p>Contact us to book an appointment.</p>
            </div>
          </div>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><WhyChooseUsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ProcessSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><FAQSection /></ErrorBoundary></React.Suspense></div>
        </div>
      </div>
    </>
  );
}
