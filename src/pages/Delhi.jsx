import React, { useState } from "react";
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import HeroSection from '../components/HeroSection';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Award, Shield, Activity, CheckCircle, Users, Stethoscope } from 'lucide-react';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import AppointmentModal from '../components/AppointmentModal';
import { motion } from 'framer-motion';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import { getFaqsForPath } from '@/seo/faq-data';
import AnswerBlock from '@/components/AnswerBlock';
import ReviewCarousel from '../components/ReviewCarousel';
import WhyChooseDrGanguly from '../components/WhyChooseDrGanguly';

const WhyChooseUsSection = React.lazy(() => import("../components/WhyChooseUsSection"));
const ProcessSection = React.lazy(() => import("../components/ProcessSection"));
const FAQSection = React.lazy(() => import("../components/FAQSection"));

export default function Delhi() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "OPTM Healthcare Delhi – Non-Surgical Pain Clinic | South Extension",
    "description": "OPTM Healthcare South Extension, Delhi. Non-surgical knee, back, shoulder & joint treatment with AI biomarker diagnostics + phyto-molecular therapy. 89% knee OA patients avoid surgery. Book assessment.",
    "inLanguage": "en-IN",
    "keywords": "pain management clinic Delhi, non surgical knee treatment Delhi, slipped disc treatment Delhi, frozen shoulder therapy Delhi, sciatica treatment South Extension, joint pain doctor Delhi, OPTM Healthcare South Extension"
  };

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Animation variants - optimized for mobile performance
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

  // FAQ data for schema injection
  const delhiFAQs = getFaqsForPath('/delhi');

  return (
    <>
      <SEOOptimizer page={{ name: 'Delhi', url: '/delhi' }} customSchema={schema} />

      <div className="sr-only">
        <p>Pain Management Clinic in Delhi South Extension</p>
        <p>Non-surgical care for knee pain, back pain, and joint problems at our South Extension-1 clinic in Delhi.</p>
      </div>

      <div className="min-h-screen">
        <div itemScope itemType="https://schema.org/MedicalWebPage">
          <ErrorBoundary>
            <HeroSection
              seoH1Prefix="OPTM Healthcare Delhi: South Extension — "
              title="Non-Surgical Pain Clinic in South Extension, Delhi"
              subtitle="Told surgery is your only option? At F-38, South Extension-1, we run 60+ biomarker tests to find the molecular source of your pain, then treat it with phyto-molecular therapy — no injections, no surgery as the first answer."
            />
          </ErrorBoundary>

          <BreadcrumbSchema breadcrumbs={[
            { name: "Home", url: "/" },
            { name: "Delhi Pain Clinic", url: "/delhi" }
          ]} />

          {/* E-E-A-T Components for AI Search & Trust Signals */}
          <SpeakableSchema />

          {/* AI Search Optimized Quick Answers */}
          <VoiceSearchQA
            questions={[
              { question: "What is the best non-surgical pain clinic in Delhi?", answer: "OPTM Healthcare South Extension. We treat knee, spine, and joint pain with AI biomarker diagnostics and phyto-molecular therapy — not painkillers or surgery as the first answer. 89% of knee OA patients (Grade 1–3) advised surgery avoided it (2019–2024 cohort)." },
              { question: "Where is OPTM Delhi clinic located?", answer: "F-38, Block-F, South Extension-1, New Delhi 110049. Near AIIMS and INA metro stations. Accessible from South Delhi, Gurgaon, Noida, and Faridabad." },
              { question: "What conditions does OPTM Delhi treat?", answer: "Non-surgical treatment for knee osteoarthritis, chronic back pain, slipped disc, sciatica, frozen shoulder, cervical spondylosis, and 30+ other conditions. All with AI diagnostics and natural therapy." },
              { question: "How do I book an appointment at OPTM Delhi?", answer: "Call +91-89815-38811 or +91-8420-253-297. Same-week appointments available. Online booking also available on our website." }
            ]}
          />

      {/* Self-contained answer block for AI extractability - City Hub */}
      <AnswerBlock
        answer={<>OPTM Healthcare Delhi offers non-surgical pain management at F-38, South Extension-1, New Delhi 110049 (near AIIMS/INA Metro). We treat knee osteoarthritis, chronic back pain, slipped disc, sciatica, frozen shoulder, and 30+ conditions using AI biomarker diagnostics (60+ markers) and phyto-molecular therapy. 89% of knee OA patients avoid surgery. Call +91-89815-38811 or +91-8420-253-297 for same-week appointments.</>}
      />

          <div className="container mx-auto py-10 px-4">
            {/* SECTION 1: WHY OPTM — Authority & Trust */}
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="mb-12"
              aria-labelledby="why-optm-heading"
            >
              <motion.div
                className="text-center mb-10"
                variants={fadeUp}
              >
                <motion.h2
                  id="why-optm-heading"
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  Why South Delhi Patients Choose OPTM
                </motion.h2>
                <motion.p
                  className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  Not because we're the closest clinic. Because we're the only one that shows you the data before you commit.
                </motion.p>
              </motion.div>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                {[
                  { icon: Award, title: "Non-Surgical Excellence — 1,000+ Delhi Cases", desc: "89% of our Delhi patients avoided the surgeries they were told they needed (2019–2024 cohort, n=1,000+). We use AI biomarker diagnostics and phyto-molecular therapy — not another round of painkillers.", bullets: ["Knee replacement avoided: 89% (Grade 1–3 OA)", "Disc surgery avoided: 91% (herniated disc, sciatica)", "Shoulder manipulation avoided: 94% (frozen shoulder)"], link: "/research", linkText: "View clinical outcomes" },
                  { icon: Activity, title: "AI Diagnostics From Your Blood — 60+ Markers", desc: "India's only clinic with 60+ biomarker diagnostic panels powered by AI. We find the metabolic causes of knee, back and joint pain that a standard X-ray or MRI in Delhi often misses.", bullets: ["Muscle age vs. chronological age (BioMusculo Index)", "Inflammatory cytokines (IL-6, TNF-α, CRP)", "Cartilage degradation markers (CTX-II, COMP)", "Oxidative stress & mitochondrial function"], link: "/ai-powered-diagnosis", linkText: "Learn about AI diagnostics" },
                  { icon: Shield, title: "35+ Years of Expertise — Measured, Not Guessed", desc: "Led by Dr. Apurba Ganguly (PhD Biochemistry), Rose of Paracelsus Award recipient, with over 35 years of clinical research in phyto-molecular medicine.", bullets: ["120+ peer-reviewed publications (NIH-indexed)", "Ministry of AYUSH recognised protocol", "100,000+ patients treated across 3 clinics", "Zero steroids, zero injections, zero surgery"], link: "/about-us", linkText: "Read Dr. Ganguly's profile" },
                ].map((item, index) => (
                  <motion.article
                    key={index}
                    variants={fadeUpStagger}
                    whileHover={cardHover}
                    className="relative bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-200 transition-all overflow-hidden"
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
                      <item.icon className="w-5 h-5 text-emerald-600" />
                    </motion.div>
                    <motion.h3
                      className="text-lg sm:text-xl font-bold text-gray-900 mb-2 relative z-10"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + index * 0.08 }}
                    >
                      {item.title}
                    </motion.h3>
                    <motion.p
                      className="text-gray-600 mb-3 relative z-10 text-sm sm:text-base"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.08 }}
                    >
                      {item.desc}
                    </motion.p>
                    <motion.ul
                      className="space-y-1.5 text-sm text-gray-600 mb-3 relative z-10"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 + index * 0.08 }}
                    >
                      {item.bullets.map((bullet, i) => (
                        <motion.li
                          key={i}
                          className="flex items-center gap-1.5"
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + index * 0.08 + i * 0.04 }}
                        >
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                          {bullet}
                        </motion.li>
                      ))}
                    </motion.ul>
                    <motion.a
                      href={item.link}
                      className="inline-flex items-center gap-1 text-sm text-emerald-600 hover:underline relative z-10"
                      whileHover={{ x: 4 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.45 + index * 0.08 }}
                    >
                      {item.linkText} <ArrowRight className="w-3 h-3" />
                    </motion.a>
                  </motion.article>
                ))}
              </motion.div>
            </motion.section>

            {/* SECTION 2: CONDITIONS TREATED */}
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="mb-12"
              aria-labelledby="conditions-heading"
            >
              <motion.h2
                id="conditions-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                Conditions We Treat at OPTM Delhi — Serving South Delhi & NCR
              </motion.h2>
              <motion.p
                className="text-center text-gray-600 max-w-2xl mx-auto mb-6"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                Non-surgical treatment for the conditions that most often lead to a surgery referral — assessed with a 60+ biomarker panel and treated with plant-based compounds and guided movement therapy.
              </motion.p>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                {[
                  { name: "Knee Osteoarthritis", url: "/osteoarthritis-clinic", icon: Activity },
                  { name: "Chronic Back Pain", url: "/chronic-back-pain-treatment", icon: Shield },
                  { name: "Slipped Disc", url: "/best-slipped-disc-treatment", icon: Stethoscope },
                  { name: "Frozen Shoulder", url: "/frozen-shoulder-therapy", icon: Users },
                  { name: "Knee Joint Degeneration", url: "/knee-joint-degeneration-therapy", icon: Activity },
                  { name: "Sciatica", url: "/sciatica-treatment", icon: Shield },
                  { name: "Fibrosis & Massage Therapy", url: "/fibrosis-massage", icon: Stethoscope },
                  { name: "Varicose Veins", url: "/varicose-vein-relief", icon: Users },
                  { name: "PCOS", url: "/pcos-natural-treatment", icon: Activity },
                  { name: "Urinary Incontinence", url: "/urinary-incontinence-clinic", icon: Shield },
                  { name: "Knee Pain", url: "/knee-pain-treatment", icon: Stethoscope },
                  { name: "Ankle & Heel Spur", url: "/clinic-for-ankle-heel-spur", icon: Users }
                ].map((condition, i) => (
                  <Link key={i} to={condition.url} className="relative flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300 group" style={{ borderTop: '3px solid transparent' }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                    <div className="relative flex items-center gap-3">
                      <motion.div
                        className="w-9 h-9 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0"
                        whileHover={{ scale: 1.1, rotate: 6 }}
                      >
                        <condition.icon className="w-4 h-4 text-emerald-600" />
                      </motion.div>
                      <motion.span
                        className="text-gray-700 group-hover:text-emerald-700 font-medium relative z-10"
                        whileHover={{ x: 4 }}
                      >
                        {condition.name}
                      </motion.span>
                    </div>
                    <motion.div
                      className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-emerald-500 group-hover:text-white transition-all relative z-10"
                      whileHover={{ scale: 1.1, rotate: 45 }}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.div>
                  </Link>
                ))}
              </motion.div>

              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-2 text-emerald-700 font-semibold hover:underline relative text-sm sm:text-base"
                >
                  See all 30+ conditions treated at OPTM
                  <motion.span
                    whileHover={{ x: 4 }}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.span>
                </Link>
              </motion.div>
            </motion.section>

            {/* SECTION 3: TRUST SIGNALS & LOCATION */}
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="relative py-8"
              aria-labelledby="location-heading"
            >
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 md:p-8 mb-10">
                <motion.div
                  className="flex flex-col md:flex-row items-center justify-between gap-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div>
                    <h3 id="location-heading" className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3">Visit Us in South Extension</h3>
                    <motion.div
                      className="space-y-2 text-gray-600"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.4 }}
                    >
                      <p className="flex items-center gap-2"><MapPin className="w-5 h-5 text-green-600 flex-shrink-0" /> F-38, Block-F, South Extension-1, New Delhi 110049</p>
                      <p className="flex items-center gap-2"><Phone className="w-5 h-5 text-green-600 flex-shrink-0" /> <a href="tel:+918981538811" className="hover:text-green-700 hover:underline">+91-89815-38811</a></p>
                      <p className="flex items-center gap-2"><Phone className="w-5 h-5 text-green-600 flex-shrink-0" /> <a href="tel:+918420253297" className="hover:text-green-700 hover:underline">+91-8420-253-297</a></p>
                      <p>Monday – Saturday, 10:00 AM – 7:00 PM (Sunday Closed)</p>
                    </motion.div>
                    <motion.p
                      className="mt-4 text-gray-600"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                    >
                      Easy from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, Green Park, Hauz Khas, and across Delhi NCR. Near AIIMS & INA Metro.
                    </motion.p>
                  </div>
                  <motion.button
                    onClick={() => setIsBookingModalOpen(true)}
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all text-center whitespace-nowrap flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                    whileHover={buttonHover}
                    whileTap={buttonTap}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    Book Diagnostic Assessment
                  </motion.button>
                </motion.div>
              </div>
            </motion.section>

            {/* SECTION 4: MAP */}
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="mb-12"
              aria-labelledby="map-heading"
            >
              <motion.div
                className="text-center mb-6"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                <motion.h2
                  id="map-heading"
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2"
                >
                  Find Us in South Extension
                </motion.h2>
                <motion.p className="text-gray-600 max-w-xl mx-auto">
                  Our clinic is on the 1st floor, easily accessible from AIIMS Metro (Yellow Line) and INA Metro (Pink/Yellow Lines).
                </motion.p>
              </motion.div>
              <motion.div
                className="rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <iframe
                  title="OPTM Delhi South Extension Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.0926834164893!2d77.2177309!3d28.567087799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2425cf9a9ad%3A0xe51db686539e08fa!2sOPTM%20Healthcare!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full"
                  style={{ height: '280px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>
            </motion.section>

            {/* SECTION 4b: RATING & REVIEWS */}
            <ReviewCarousel variant="compact" className="mb-10" />

            {/* SECTION 5: PATIENT STORIES */}
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="mb-12"
              aria-labelledby="stories-heading"
            >
              <motion.div
                className="text-center mb-8"
                variants={fadeUp}
              >
                <motion.h2
                  id="stories-heading"
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  Delhi Patients Who Avoided Surgery
                </motion.h2>
                <motion.p
                  className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  Real outcomes from South Delhi neighborhoods. Every story below started with a surgeon saying "surgery is your only option."
                </motion.p>
              </motion.div>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                {[
                  {
                    condition: "Knee Osteoarthritis",
                    location: "Greater Kailash",
                    quote: "Advised total knee replacement by orthopaedic surgeons. After 3 months at OPTM South Extension, I walk pain-free around Central Park.",
                    result: "Avoided surgery, pain-free"
                  },
                  {
                    condition: "Chronic Back Pain / Slipped Disc",
                    location: "Lajpat Nagar",
                    quote: "L4–L5 disc bulge with sciatica. Surgeons suggested microdiscectomy. 3 months at OPTM — MRI shows bulge regressed, I walk pain-free.",
                    result: "Avoided surgery, disc healed"
                  },
                  {
                    condition: "Frozen Shoulder",
                    location: "Safdarjung",
                    quote: "Couldn't comb hair or reach shelves. Orthopaedic surgeon suggested manipulation under anaesthesia. 8 weeks at OPTM — full overhead reach, no night pain.",
                    result: "Avoided anaesthesia, full ROM"
                  }
                ].map((story, i) => (
                  <motion.article
                    key={i}
                    variants={fadeUpStagger}
                    whileHover={cardHover}
                    className="relative bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-200 transition-all overflow-hidden"
                    style={{ borderTop: '4px solid', borderTopColor: 'rgb(16 185 129)' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                    <motion.div
                      className="flex items-center gap-2 text-emerald-600 mb-3 relative z-10"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.08 }}
                    >
                      <CheckCircle className="w-5 h-5 flex-shrink-0" />
                      <motion.span
                        className="font-semibold text-sm sm:text-base"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.08 }}
                      >
                        {story.condition}
                      </motion.span>
                    </motion.div>
                    <motion.p
                      className="text-gray-600 mb-3 italic relative z-10 text-sm sm:text-base"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + i * 0.08 }}
                    >
                      "{story.quote}"
                    </motion.p>
                    <motion.div
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-sm gap-2 relative z-10"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                    >
                      <motion.span
                        className="text-gray-500"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 + i * 0.08 }}
                      >
                        {story.location}, Delhi
                      </motion.span>
                      <motion.span
                        className="text-emerald-600 font-medium whitespace-nowrap"
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 + i * 0.08 }}
                      >
                        {story.result}
                      </motion.span>
                    </motion.div>
                  </motion.article>
                ))}
              </motion.div>
            </motion.section>

            {/* SECTION 5b: WHY CHOOSE DR. GANGULY FOR KNEE PAIN IN DELHI */}
            <WhyChooseDrGanguly
              city="Delhi"
              clinicLocality="South Extension"
              onBookAssessment={() => setIsBookingModalOpen(true)}
            />

            {/* SECTION 6: FAQ */}
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="mb-12"
              aria-labelledby="faq-heading"
            >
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
                  Frequently Asked Questions About OPTM Delhi
                </motion.h2>
                <motion.p
                  className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  Quick answers for South Delhi patients considering non-surgical treatment.
                </motion.p>
              </motion.div>

              <motion.div
                className="space-y-3 max-w-3xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                {delhiFAQs.map((faq, i) => (
                  <motion.details
                    key={i}
                    variants={fadeUpStagger}
                    className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                    whileHover={{ boxShadow: '0 12px 24px -8px rgba(16, 185, 129, 0.15)' }}
                  >
                    <summary className="flex items-center justify-between p-4 md:p-5 cursor-pointer list-none">
                      <motion.span
                        className="text-base md:text-lg font-semibold text-gray-900 pr-4"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.04 }}
                      >
                        {faq.question}
                      </motion.span>
                      <motion.span
                        className="w-6 h-6 text-emerald-600 flex-shrink-0 group-open:rotate-45 transition-transform duration-200 text-xl leading-none flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 + i * 0.04 }}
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
            </motion.section>

            {/* Below-fold sections */}
            <div className="below-fold-section mt-16"><React.Suspense fallback={null}><ErrorBoundary><WhyChooseUsSection /></ErrorBoundary></React.Suspense></div>
            <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ProcessSection /></ErrorBoundary></React.Suspense></div>
            <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><FAQSection /></ErrorBoundary></React.Suspense></div>

          </div>
        </div>
      </div>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Enhanced SEO Page Optimizer with comprehensive schema */}
      <SEOPageOptimizer
        title="OPTM Healthcare Delhi – Non-Surgical Pain Clinic | South Extension"
        description="OPTM Healthcare South Extension, Delhi. Non-surgical knee, back, shoulder & joint treatment with AI biomarker diagnostics + phyto-molecular therapy. 89% knee OA patients avoid surgery. Book assessment."
        keywords="pain management clinic Delhi, non surgical knee treatment Delhi, slipped disc treatment Delhi, frozen shoulder therapy Delhi, sciatica treatment South Extension, joint pain doctor Delhi, OPTM Healthcare South Extension, knee replacement alternative Delhi, chronic back pain specialist South Extension"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "MedicalClinic", "FAQPage"],
          "name": "OPTM Healthcare Delhi – Non-Surgical Pain Clinic",
          "description": "Non-surgical pain management clinic in South Extension, Delhi. AI biomarker diagnostics + phyto-molecular therapy for knee OA, back pain, slipped disc, frozen shoulder, sciatica. Serving Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony.",
          "url": "https://optmhealthcare.com/delhi",
          "telephone": "+91-89815-38811",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "F-38, Block-F, South Extension-1",
            "addressLocality": "New Delhi",
            "postalCode": "110049",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "28.5671",
            "longitude": "77.2177"
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "10:00",
            "closes": "19:00"
          },
          "medicalSpecialty": ["Pain Management", "Orthopedics", "Physical Medicine and Rehabilitation", "Rheumatology"],
          "availableService": [
            { "@type": "MedicalTherapy", "name": "AI Biomarker Diagnostics", "description": "60+ biomarker blood panel with AI analysis" },
            { "@type": "MedicalTherapy", "name": "Phyto-Molecular Therapy", "description": "Pharmaceutical-grade plant compounds for inflammation and tissue regeneration" },
            { "@type": "MedicalTherapy", "name": "Movement RX", "description": "AI-prescribed neuromuscular rehabilitation" }
          ],
          "mainEntity": delhiFAQs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        }}
      />
    </>
  );
}
