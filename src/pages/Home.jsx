import React from "react";
import { Link } from "react-router-dom";
import { Shield, Brain, Heart, ArrowUpRight, MapPin, Phone, Calendar, ArrowRight } from 'lucide-react';
import OptmAdvantageCard from '../components/home/OptmAdvantageCard';
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import BiologicalProblemSection from '../components/home/BiologicalProblemSection';
import FAQSection from '../components/FAQSection';
import AppointmentModal from '../components/AppointmentModal';

import { motion } from 'framer-motion';
import AnimatedCounter from '../components/AnimatedCounter';
// HeroSection is eagerly imported — it's above the fold and drives LCP
import HeroSection from '../components/HeroSection';
import PhytoMolecularProofSection from '../components/PhytoMolecularProofSection';

const WhyChooseUsSection = React.lazy(() => import("../components/WhyChooseUsSection"));
const AwardsCarousel = React.lazy(() => import("../components/AwardsCarousel"));
const ProblemSection = React.lazy(() => import("../components/ProblemSection"));
const ScientificRevolutionSection = React.lazy(() => import("../components/ScientificRevolutionSection"));

import LeadershipTestimonialsSection from '../components/LeadershipTestimonialsSection';
// FAQSection imported eagerly for homepage to ensure FAQPage schema questions are visible in static HTML

export default function Home() {
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  const homepageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://optmhealthcare.com/#webpage",
    "url": "https://optmhealthcare.com",
    "name": "Non-Surgical Pain Management in India | OPTM Health Care",
    "isPartOf": { "@id": "https://optmhealthcare.com/#website" },
    "about": { "@id": "https://optmhealthcare.com/#organization" },
    "description": "Explore OPTM Health Care's pain-management services for knee, back, spine and joint conditions. Find clinic locations and learn about assessment and care options.",
    "breadcrumb": { "@id": "https://optmhealthcare.com/#breadcrumb" },
    "inLanguage": "en-IN",
    "specialty": [
      "Non-Surgical Pain Management",
      "AI Diagnostics",
      "Phytotherapy",
      "Musculoskeletal Care"
    ],
    "medicalAudience": "Patients with knee pain, knee osteoarthritis, cartilage damage seeking non-surgical treatment.",
    "mainEntity": {
      "@type": "Dataset",
      "@id": "https://optmhealthcare.com/#statistics",
      "creator": { "@type": "Organization", "name": "OPTM Healthcare" },
      "license": {
        "@type": "CreativeWork",
        "name": "OPTM Healthcare Clinical Outcomes Dataset license",
        "url": "https://optmhealthcare.com/#statistics-license"
      },
      "name": "OPTM Healthcare Clinical Outcomes",
      "description": "Key clinical outcome statistics for OPTM Healthcare's non-surgical pain management protocols.",
      "variableMeasured": [
        {
          "@type": "PropertyValue",
          "name": "Patients treated",
          "value": "100000+",
          "unitText": "patients",
          "description": "Over 100,000 patients treated across Delhi, Kolkata, and Panchkula clinics since 1999."
        },
        {
          "@type": "PropertyValue",
          "name": "Knee replacement surgery avoidance rate",
          "value": "89%",
          "unitText": "percent",
          "description": "Of 1,000+ patients recommended for knee replacement surgery, 89% avoided it through OPTM's non-surgical protocol (2019–2024 cohort study)."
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
        }
      ]
    }
  };

  return (
    <>
      <SEOOptimizer page={{ name: 'Home', url: '/' }} customSchema={homepageSchema} />

      <div className="min-h-screen">
        <div itemScope itemType="https://schema.org/MedicalWebPage">
          <ErrorBoundary>
            <HeroSection
              seoH1Prefix=""
              headline="Non-Surgical Pain Management for Knee, Back and Joint Conditions"
              highlight=""
            />
          </ErrorBoundary>

          <PhytoMolecularProofSection
            id="home-phyto-molecular-proof"
            eyebrow="Non-Surgical Pain Management in India"
            heading="Assessment-First Musculoskeletal Care:"
            highlight="Focused on Root-Cause Joint & Muscle Degeneration — Not Temporary Masking."
            primaryBadge="Non-Surgical. Biomarker-Guided. Individualised."
            secondaryBadge="OPTM Health Care Clinics — Kolkata, Panchkula & Delhi"
            paragraph={
              <>
                Unlike approaches limited to short-term symptom relief,{' '}
                <strong>OPTM&rsquo;s Phyto-Molecular Protocol</strong> combines 60+ blood biomarker analysis with targeted topical phytotherapy and muscle rehabilitation to address joint, cartilage, and soft-tissue degeneration. Observational clinical case findings are documented in{' '}
                <a
                  href="https://www.researchgate.net/publication/329714011_A_novel_approach_for_failed_lumbar_spine_surgery_with_topical_phytotherapeutic_treatment_a_unique_case_study"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 transition-colors hover:text-emerald-800 hover:decoration-emerald-500"
                >
                  www.researchgate.net
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                . Individual treatment suitability and outcomes vary by diagnosis and stage.
              </>
            }
          />

          <section className="bg-primary py-12 relative overflow-hidden">
            {/* Replaced external texture with CSS gradient for performance */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(255,255,255,.03)_50%,transparent_52%)] bg-[length:4px_4px] opacity-10 mix-blend-overlay"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    <AnimatedCounter value={100000} suffix="+" duration={1800} />
                  </div>
                  <div className="text-primary-foreground/80 font-medium tracking-wide text-sm uppercase">Patients Treated</div>
                  <div className="text-primary-foreground/60 text-xs mt-1">Since 1999</div>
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
                  { Icon: Brain, tag: "Diagnosis", color: "emerald", href: "/ai-powered-diagnosis", title: "AI-Powered Diagnostics", stat: "60+ biomarker panels", desc: "60+ blood biomarker panels reviewed alongside imaging to evaluate inflammatory, muscle-enzyme, and cartilage breakdown markers." },
                  { Icon: Shield, tag: "Treatment", color: "teal", href: "/advanced-phytotherapy", title: "Phyto-Molecular Therapy", stat: "Topical phytotherapy", desc: "Topical plant-derived therapeutic formulations paired with movement rehabilitation to support joint and muscle function." },
                  { Icon: Heart, tag: "Outcome", color: "deep", href: "/non-surgical-treatments", title: "No Surgery, No Drugs", stat: "Non-surgical options", desc: "Structured non-surgical care options for chronic knee, spine, and joint pain conditions based on individual clinical evaluation." }
                ].map((item, i) => (
                  <li key={item.title} itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem" className="h-full">
                    <meta itemProp="position" content={String(i + 1)} />
                    <OptmAdvantageCard index={i + 1} {...item} />
                  </li>
                ))}
              </ul>
            </motion.div>
          </section>

          {/* Services, Conditions & Clinic Locations Hub */}
          <section className="py-16 bg-emerald-50/40 border-y border-emerald-100" aria-labelledby="home-clinics-conditions-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">Clinics & Conditions Treated</span>
                <h2 id="home-clinics-conditions-heading" className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
                  Pain-Management Services & Three Clinic Locations
                </h2>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  Visit our specialist pain clinics in Kolkata, Panchkula, or New Delhi for structured assessment and non-surgical care options across knee, back, spine, and joint conditions.
                </p>
              </div>

              {/* 3 Clinic Locations */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                  {
                    city: "Kolkata Clinic",
                    area: "Gariahat, Kolkata",
                    address: "145 Rash Behari Avenue, Gariahat, Kolkata 700029",
                    hours: "Mon–Sat: 10:00 AM – 8:00 PM",
                    href: "/kolkata",
                    cta: "Explore Kolkata Pain Clinic",
                  },
                  {
                    city: "Panchkula Clinic",
                    area: "Sector 11, Panchkula (Tricity)",
                    address: "SCO 23, Sector 11, Panchkula, Haryana 134109",
                    hours: "Mon–Sat: 9:30 AM – 6:30 PM",
                    href: "/panchkula",
                    cta: "Explore Panchkula Clinic",
                  },
                  {
                    city: "Delhi Clinic",
                    area: "South Extension Part 1, New Delhi",
                    address: "F-38, Block-F, South Extension-1, New Delhi 110049",
                    hours: "Mon–Sat: 9:00 AM – 6:00 PM",
                    href: "/delhi",
                    cta: "Explore Delhi Clinic",
                  },
                ].map((c) => (
                  <div key={c.href} className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-2">
                        <MapPin className="w-4 h-4" />
                        <span>{c.area}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{c.city}</h3>
                      <p className="text-sm text-gray-600 mb-1">{c.address}</p>
                      <p className="text-xs text-gray-500 mb-4">{c.hours}</p>
                    </div>
                    <Link
                      to={c.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      {c.cta} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>

              {/* Contextual Links to Core Conditions & Practice Pages */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                  <div className="lg:col-span-2">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Core Conditions & Care Guides</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      {[
                        { to: "/knee-pain-treatment", label: "Knee Pain Causes & Treatment Options" },
                        { to: "/knee-osteoarthritis", label: "Knee Osteoarthritis Non-Surgical Care" },
                        { to: "/knee-cartilage-damage", label: "Knee Cartilage Damage Assessment" },
                        { to: "/fibrosis-therapy", label: "Muscle Fibrosis Therapy" },
                        { to: "/chronic-back-pain-treatment", label: "Chronic Back Pain Treatment" },
                        { to: "/sciatica", label: "Sciatica & Nerve Pain Care" },
                        { to: "/cervical-spondylosis", label: "Cervical Spondylosis & Neck Pain" },
                        { to: "/frozen-shoulder-therapy", label: "Frozen Shoulder & Joint Mobility" },
                        { to: "/treatments", label: "View All Conditions & Services" },
                        { to: "/about-us", label: "About OPTM Health Care & Dr. Ganguly" },
                      ].map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-gray-50 hover:bg-emerald-50 text-gray-800 hover:text-emerald-800 font-medium border border-gray-100 hover:border-emerald-200 transition-colors"
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-4 h-4 flex-shrink-0 text-emerald-600" />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="bg-emerald-900 text-white rounded-2xl p-6 flex flex-col justify-between h-full">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Speak With Our Clinics</h3>
                      <p className="text-emerald-100 text-sm leading-relaxed mb-5">
                        Call our central consultation desk or book an assessment online to discuss your symptoms, MRI/X-ray reports, and suitability for non-surgical care.
                      </p>
                    </div>
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => setIsBookingModalOpen(true)}
                        className="w-full inline-flex items-center justify-center gap-2 bg-white text-emerald-900 font-bold px-5 py-3 rounded-xl hover:bg-emerald-50 transition-colors"
                      >
                        <Calendar className="w-4 h-4" /> Book Appointment Assessment
                      </button>
                      <a
                        href="tel:+919555955595"
                        className="w-full inline-flex items-center justify-center gap-2 border border-white/40 text-white font-semibold px-5 py-3 rounded-xl hover:bg-white/10 transition-colors"
                      >
                        <Phone className="w-4 h-4" /> Call +91-9555-9555-95
                      </a>
                      <Link
                        to="/contact-us"
                        className="block text-center text-xs text-emerald-200 hover:text-white underline pt-1"
                      >
                        View all clinic addresses & contact details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><WhyChooseUsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><AwardsCarousel /></ErrorBoundary></React.Suspense></div>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ProblemSection /></ErrorBoundary></React.Suspense></div>

          <ErrorBoundary>
            <BiologicalProblemSection />
          </ErrorBoundary>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ScientificRevolutionSection /></ErrorBoundary></React.Suspense></div>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><LeadershipTestimonialsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><ErrorBoundary><FAQSection /></ErrorBoundary></div>
        </div>
      </div>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </>
  );
}