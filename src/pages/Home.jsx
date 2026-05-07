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

  React.useEffect(() => {
    document.title = "AI-Based Pain Management & Non-Surgical Treatment | OPTM Healthcare";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Revolutionary AI diagnostics for chronic pain. Avoid surgery naturally. 100,000+ patients improved with biomarker-guided phytotherapy. Book ₹990 assessment.");
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = "Revolutionary AI diagnostics for chronic pain. Avoid surgery naturally. 100,000+ patients improved with biomarker-guided phytotherapy. Book ₹990 assessment.";
      document.getElementsByTagName('head')[0].appendChild(meta);
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute("content", "ai pain management, chronic pain treatment india, natural pain relief, biomarker diagnostics, non surgical pain management, back pain treatment, knee pain specialist, fibromyalgia treatment, arthritis cure, pain management delhi kolkata panchkula");
    } else {
      const meta = document.createElement('meta');
      meta.name = "keywords";
      meta.content = "ai pain management, chronic pain treatment india, natural pain relief, biomarker diagnostics, non surgical pain management, back pain treatment, knee pain specialist, fibromyalgia treatment, arthritis cure, pain management delhi kolkata panchkula";
      document.getElementsByTagName('head')[0].appendChild(meta);
    }

    const addOpenGraphTag = (property, content) => {
      let ogTag = document.querySelector(`meta[property="${property}"]`);
      if (ogTag) {
        ogTag.content = content;
      } else {
        ogTag = document.createElement('meta');
        ogTag.setAttribute('property', property);
        ogTag.content = content;
        document.head.appendChild(ogTag);
      }
    };

    addOpenGraphTag('og:title', 'AI-Based Pain Management & Non-Surgical Treatment | OPTM Healthcare');
    addOpenGraphTag('og:description', 'Revolutionary AI diagnostics for chronic pain. Avoid surgery naturally. 100,000+ patients improved with biomarker-guided phytotherapy.');
    addOpenGraphTag('og:image', 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png');
    addOpenGraphTag('og:url', 'https://www.optmhealthcare.com');
    addOpenGraphTag('og:type', 'website');
    addOpenGraphTag('og:site_name', 'OPTM Healthcare');

    const addTwitterTag = (name, content) => {
      let twitterTag = document.querySelector(`meta[name="${name}"]`);
      if (twitterTag) {
        twitterTag.content = content;
      } else {
        twitterTag = document.createElement('meta');
        twitterTag.setAttribute('name', name);
        twitterTag.content = content;
        document.head.appendChild(twitterTag);
      }
    };

    addTwitterTag('twitter:card', 'summary_large_image');
    addTwitterTag('twitter:title', 'AI-Based Pain Management & Non-Surgical Treatment | OPTM Healthcare');
    addTwitterTag('twitter:description', 'Revolutionary AI diagnostics for chronic pain. Avoid surgery naturally. 100,000+ patients improved with biomarker-guided phytotherapy.');
    addTwitterTag('twitter:image', 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png');

  }, []);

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
          <ErrorBoundary>
            <React.Suspense fallback={null}>
              <WhyChooseUsSection />
              <AwardsCarousel />
              <ProblemSection />
              <ProcessSection />
              <ScientificRevolutionSection />
              <VideoTestimonialsSection />
              <LeadershipTestimonialsSection />
              <TeamSection />
              <FAQSection />
            </React.Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </>
  );
}