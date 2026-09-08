import React, { useState } from "react";
import { Shield, Brain, Heart } from 'lucide-react';
import OptmAdvantageCard from '../components/home/OptmAdvantageCard';
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import HighTrafficKeywords from '../components/HighTrafficKeywords';
import BiologicalProblemSection from '../components/home/BiologicalProblemSection';

import AppointmentModal from '../components/AppointmentModal';
import { motion } from 'framer-motion';
import AnimatedCounter from '../components/AnimatedCounter';
// HeroSection is eagerly imported â€” it's above the fold and drives LCP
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
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const homepageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://optmhealthcare.com/#webpage",
    "url": "https://optmhealthcare.com",
    "name": "Non-Surgical Knee Pain & Joint Treatment | Avoid Knee Replacement | OPTM Healthcare India",
    "isPartOf": { "@id": "https://optmhealthcare.com/#website" },
    "about": { "@id": "https://optmhealthcare.com/#organization" },
    "description": "India's leading non-surgical knee pain treatment. Reverse knee osteoarthritis, avoid knee replacement surgery, heal cartilage damage naturally. AI biomarker diagnostics + phytotherapy. Delhi, Kolkata, and Panchkula.",
    "breadcrumb": { "@id": "https://optmhealthcare.com/#breadcrumb" },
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
    "medicalAudience": "Patients with knee pain, knee osteoarthritis, cartilage damage seeking non-surgical treatment.",
    "mainEntity": {
      "@type": "Dataset",
      "@id": "https://optmhealthcare.com/#statistics",
      "name": "OPTM Healthcare Clinical Outcomes",
      "description": "Key clinical outcome statistics for OPTM Healthcare's non-surgical pain management protocols.",
      "variableMeasured": [
        {
          "@type": "PropertyValue",
          "name": "Patients treated",
          "value": "100000+",
          "unitText": "patients",
          "description": "Over 100,000 patients treated across Delhi, Kolkata, and Panchkula clinics since 2011."
        },
        {
          "@type": "PropertyValue",
          "name": "Knee replacement surgery avoidance rate",
          "value": "89%",
          "unitText": "percent",
          "description": "Of 1,000+ patients recommended for knee replacement surgery, 89% avoided it through OPTM's non-surgical protocol (2019â€“2024 cohort study)."
        },
        {
          "@type": "PropertyValue",
          "name": "Treatment success rate",
          "value": "94-97%",
          "unitText": "percent",
          "description": "Overall patient-reported success rate across all treated musculoskeletal conditions (OPTM internal audit, 2024)."
        },
        {
          "@type": "PropertyValue",
          "name": "Blood biomarkers analysed",
          "value": "60+",
          "unitText": "biomarkers",
          "description": "AI-powered blood biomarker panel analysing 60+ inflammatory, muscle enzyme, and cartilage degradation markers per patient."
        },
        {
          "@type": "PropertyValue",
          "name": "Founder clinical experience",
          "value": "35+",
          "unitText": "years",
          "description": "Over 35 years of clinical research by founder Dr. Apurba Ganguly, PhD Biochemistry, Rose of Paracelsus laureate."
        },
        {
          "@type": "PropertyValue",
          "name": "Patient satisfaction rate",
          "value": "96%",
          "unitText": "percent",
          "description": "Patient satisfaction rate across all OPTM Healthcare clinics."
        }
      ]
    }
  };

  return (
    <>
      <HighTrafficKeywords city="Delhi" />
      <HighTrafficKeywords city="Kolkata" />
      <HighTrafficKeywords city="Panchkula" />
      <SEOOptimizer page={{ name: 'Home', url: '/' }} customSchema={homepageSchema} />

      {/* Hidden SEO content for keyword targeting â€” h1 lives in HeroSection, using p here to avoid duplicate h1 */}
      <div className="sr-only">
        <p>Non-Surgical Knee Pain Treatment in India | Avoid Knee Replacement | OPTM Healthcare. Best non-surgical knee treatment for knee osteoarthritis, cartilage damage, and chronic knee pain. AI-powered diagnosis + phytotherapy. 89% of patients avoid knee replacement surgery (n=1,000+ cohort, 2019-2024). Clinics in Delhi, Kolkata, and Panchkula. Over 100,000 patients treated since 2011. 94-97% overall success rate. 60+ blood biomarkers analysed per patient.</p>
      </div>

      <div className="min-h-screen">
        <div itemScope itemType="https://schema.org/MedicalWebPage">
          <ErrorBoundary>
            <HeroSection />
          </ErrorBoundary>



          <section className="bg-primary py-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    <AnimatedCounter value={100000} suffix="+" duration={1800} />
                  </div>
                  <div className="text-primary-foreground/80 font-medium tracking-wide text-sm uppercase">Patients Treated</div>
                  <div className="text-primary-foreground/60 text-xs mt-1">Since 2011</div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    <AnimatedCounter value={89} suffix="%" duration={1400} />
                  </div>
                  <div className="text-primary-foreground/80 font-medium tracking-wide text-sm uppercase">Surgery Avoidance</div>
                  <div className="text-primary-foreground/60 text-xs mt-1">n=1,000+ cohort (2019-2024)</div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    <AnimatedCounter value={60} suffix="+" duration={1200} />
                  </div>
                  <div className="text-primary-foreground/80 font-medium tracking-wide text-sm uppercase">Biomarker Tests</div>
                  <div className="text-primary-foreground/60 text-xs mt-1">AI-analysed blood panel</div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    <AnimatedCounter value={35} suffix="+" duration={1000} />
                  </div>
                  <div className="text-primary-foreground/80 font-medium tracking-wide text-sm uppercase">Years of Research</div>
                  <div className="text-primary-foreground/60 text-xs mt-1">Dr. Apurba Ganguly</div>
                </motion.div>
              </div>
            </div>
          </section>

          <section id="optm-advantage" aria-label="The OPTM Advantage" className="py-24 bg-background relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-secondary/5 blur-3xl"></div>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
            >
              <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
                <motion.h2 variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 16 } } }} className="text-sm font-bold tracking-widest text-primary uppercase mb-3">The OPTM Advantage</motion.h2>
                <motion.h3 variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 16 } } }} className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight">Precision Diagnosis. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Natural Healing.</span></motion.h3>
                <motion.p variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 16 } } }} className="text-base sm:text-lg text-muted-foreground leading-relaxed">India's most advanced non-surgical, drug-free pain treatment utilizing AI-driven biomarker diagnostics and pharmaceutical-grade phyto-molecular therapy.</motion.p>
              </div>

              <ul
                role="list"
                itemScope
                itemType="https://schema.org/ItemList"
                className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 list-none p-0 m-0"
              >
                {[
                  { Icon: Brain, tag: "Diagnosis", color: "emerald", href: "/ai-powered-diagnosis", title: "AI-Powered Diagnostics", stat: "60+ biomarker panels", desc: "60+ biomarker panels analyzed by our proprietary AI to identify the molecular root cause of your pain with unprecedented precision." },
                  { Icon: Shield, tag: "Treatment", color: "teal", href: "/advanced-phytotherapy", title: "Phyto-Molecular Therapy", stat: "Cellular-level targeting", desc: "Pharmaceutical-grade plant compounds that target specific inflammatory and degenerative pathways at the cellular level." },
                  { Icon: Heart, tag: "Outcome", color: "deep", href: "/non-surgical-treatments", title: "No Surgery, No Drugs", stat: "96% satisfaction", desc: "Evidence-based non-surgical alternative for 30+ chronic pain conditions. Enjoy a 96% patient satisfaction rate across our clinics." }
                ].map((item, i) => (
                  <li key={item.title} itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem" className="h-full">
                    <meta itemProp="position" content={String(i + 1)} />
                    <OptmAdvantageCard index={i + 1} {...item} />
                  </li>
                ))}
              </ul>
            </motion.div>
          </section>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><WhyChooseUsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><AwardsCarousel /></ErrorBoundary></React.Suspense></div>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ProblemSection /></ErrorBoundary></React.Suspense></div>

          <ErrorBoundary>
            <BiologicalProblemSection />
          </ErrorBoundary>
          
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ProcessSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ScientificRevolutionSection /></ErrorBoundary></React.Suspense></div>

          <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary opacity-90"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-5xl font-extrabold text-white mb-6">Start Your Recovery Journey</motion.h2>
              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-primary-foreground text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">Book a â‚¹ biomarker assessment at any of our highly-equipped clinics and discover the true molecular root cause of your pain.</motion.p>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button onClick={() => setIsBookingModalOpen(true)} className="w-full sm:w-auto bg-white text-primary px-10 py-4 rounded-[16px] font-bold text-lg hover:bg-gray-50 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:-translate-y-1">
                  Book â‚¹ Assessment
                </button>
                <a href="tel:+919555955595" className="w-full sm:w-auto bg-transparent border-2 border-white/80 text-white px-10 py-4 rounded-[16px] font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm">
                  Call +91-9555-9555-95
                </a>
              </motion.div>
            </div>
          </section>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><LeadershipTestimonialsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><TeamSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><FAQSection /></ErrorBoundary></React.Suspense></div>

          <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
        </div>
      </div>
    </>
  );
}

