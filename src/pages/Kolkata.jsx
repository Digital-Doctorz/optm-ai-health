import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, Phone, Award, Shield, Activity, Clock, CheckCircle, XCircle, Zap, Target, Star, Users, Heart, Stethoscope, Microscope, Brain, Leaf, ZoomIn, X } from 'lucide-react';
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import HeroSection from '../components/HeroSection';
import PhytoMolecularProofSection from '../components/PhytoMolecularProofSection';
import TrustStatsSection from '../components/TrustStatsSection';
import AwardsCarousel from '../components/AwardsCarousel';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import AppointmentModal from '../components/AppointmentModal';
import PageFAQ from '../components/PageFAQ';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import AnswerBlock from '@/components/AnswerBlock';
import ProcessSection from '../components/ProcessSection';
import WhyChooseDrGanguly from '../components/WhyChooseDrGanguly';
import { motion } from 'framer-motion';

// The clinic sits in Gariahat, but the practice treats patients from every
// Kolkata zone. Keep this grouped list in sync with CLINICS.kolkata.areaServed
// in src/seo/constants.js so the visible copy and the schema agree.
const KOLKATA_ZONES = [
  { zone: "South Kolkata", areas: "Gariahat, Ballygunge, Dhakuria, Tollygunge, Jadavpur, Lake Gardens, Kasba, Santoshpur, Garia, Baghajatin, Bansdroni, Behala" },
  { zone: "North Kolkata", areas: "Shyambazar, Dum Dum, Belghoria, Barrackpore, Barasat, Sodepur" },
  { zone: "Central Kolkata", areas: "Park Street, Bhowanipore, Alipore, Entally, Sealdah, Esplanade" },
  { zone: "East Kolkata", areas: "Salt Lake, New Town, Rajarhat, Science City, Chingrighata" },
  { zone: "West Kolkata", areas: "Howrah, Bally, Liluah, Salkia" },
];

const KOLKATA_CONDITIONS = [
  { name: "Knee Pain", url: "/knee-pain", icon: Target },
  { name: "Knee Osteoarthritis", url: "/kolkata-osteoarthritis-clinic", icon: Shield },
  { name: "Back Pain", url: "/chronic-back-pain-treatment", icon: Activity },
  { name: "Joint Pain", url: "/kolkata-osteoarthritis-clinic", icon: Stethoscope },
  { name: "Slipped Disc", url: "/best-slipped-disc-treatment", icon: Zap },
  { name: "Sciatica", url: "/sciatica-treatment", icon: Brain },
  { name: "Neck Pain & Cervical Spondylosis", url: "/cervical-spondylosis", icon: Target },
  { name: "Frozen Shoulder", url: "/frozen-shoulder-therapy", icon: Leaf },
  { name: "Knee Pain Treatment in Kolkata", url: "/knee-pain-treatment", icon: Microscope },
];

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

export default function Kolkata() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Knee, Back & Joint Pain Treatment in Kolkata | Non-Surgical | OPTM Healthcare",
    "description": "Non-surgical knee pain, back pain and joint pain treatment for the whole of Kolkata. AI biomarker diagnostics and phytotherapy at the Gariahat clinic, serving patients from every Kolkata zone. 89% knee surgery avoidance rate.",
    "inLanguage": "en-IN",
    "keywords": "knee pain treatment Kolkata, back pain treatment Kolkata, joint pain treatment Kolkata, knee pain specialist Kolkata, back pain specialist Kolkata, joint pain specialist Kolkata, pain clinic Kolkata, knee osteoarthritis treatment Kolkata, arthritis treatment Kolkata, sciatica treatment Kolkata, slipped disc treatment Kolkata, neck pain doctor Kolkata, knee replacement alternative Kolkata, AI diagnostics Kolkata, phytotherapy Kolkata, OPTM Healthcare Kolkata, pain clinic Gariahat, knee pain treatment South Kolkata, back pain treatment North Kolkata, joint pain treatment Salt Lake, knee pain doctor New Town, back pain doctor Howrah, joint pain clinic Behala, knee pain treatment Dum Dum, back pain treatment Barasat, joint pain treatment Jadavpur, knee pain clinic Ballygunge, book appointment pain clinic Kolkata, consult knee specialist Kolkata, non-surgical spine treatment Kolkata, top-rated pain clinic Gariahat, same-week appointment Kolkata pain clinic, pain clinic near Kalighat metro, knee specialist Ballygunge",
    "about": [
      { "@type": "MedicalCondition", "name": "Knee Pain" },
      { "@type": "MedicalCondition", "name": "Back Pain" },
      { "@type": "MedicalCondition", "name": "Joint Pain" },
      { "@type": "MedicalCondition", "name": "Knee Osteoarthritis" },
      { "@type": "MedicalCondition", "name": "Sciatica" },
      { "@type": "MedicalCondition", "name": "Frozen Shoulder" },
    ],
    "areaServed": { "@type": "City", "name": "Kolkata" },
  };

  return (
    <>
      <SEOOptimizer page={{ name: 'Kolkata', url: '/kolkata' }} customSchema={schema} />

      {/* Static, keyword-complete summary for crawlers that do not run JS. */}
      <div className="sr-only">
        <p>Knee, back and joint pain treatment in Kolkata — non-surgical care at OPTM Healthcare.</p>
        <p>OPTM Healthcare is a pain clinic in Kolkata treating knee pain, back pain and joint pain without surgery for patients from North, South, Central, East and West Kolkata, Salt Lake, New Town, Howrah, Behala, Dum Dum and Barasat. Clinic: 145 Rash Behari Avenue, Gariahat, Kolkata 700029. Call +91-82769-95388.</p>
      </div>

      <div className="min-h-screen bg-white">
        {/* ── HERO (eager-loaded for LCP) ── */}
        <ErrorBoundary>
          <HeroSection
            seoH1Prefix="Knee Pain, Back Pain & Joint Pain Treatment in Kolkata — "
            headline="Kolkata's Non-Surgical Pain Clinic"
            highlight={"For Every Zone.\nFor Every Joint."}
            subheadline="Knee, back and joint pain treated at the root cause — AI biomarker diagnostics and phyto-molecular therapy. One Gariahat clinic serving patients from every part of Kolkata."
          />
        </ErrorBoundary>

        <TrustStatsSection />

        <PhytoMolecularProofSection
          id="kolkata-phyto-molecular-proof"
          eyebrow="Pain Clinic Kolkata • Non-Surgical Care"
          heading="Kolkata Knee, Back & Joint Pain Treatment:"
          highlight="Tissue Regeneration Proven on X-Ray & MRI"
          primaryBadge="Non-Surgical. Evidence-Based. Measurable."
          secondaryBadge="Knee Pain Specialist Kolkata • Gariahat"
          paragraph={
            <>
              Instead of offering only short-term symptom relief,{' '}
              <strong>OPTM&rsquo;s breakthrough Phyto-Molecular Therapy</strong> actively rebuilds the
              health of your tissue, muscles, cartilage, nerves and synovial fluids and works at the
              cellular level, to show you results. This distinctive healing response is why OPTM stands
              apart as the only non-surgical clinic that can show verifiable, before-and-after
              structural changes on X-ray and MRI scans{' '}
              <a
                href="https://www.researchgate.net/publication/329714011_A_novel_approach_for_failed_lumbar_spine_surgery_with_topical_phytotherapeutic_treatment_a_unique_case_study"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 transition-colors hover:text-emerald-800 hover:decoration-emerald-500"
              >
                www.researchgate.net
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              . For Kolkata patients, that means we don&rsquo;t just ask you to feel better &mdash; we demonstrate it scientifically.
            </>
          }
        />

        {/* ── TRUST BAR: National & International Accreditations ── */}
        <ErrorBoundary>
          <AwardsCarousel variant="kolkata" />
        </ErrorBoundary>

        {/* ── E-E-A-T Components for AI Search & Trust Signals ── */}
        <SpeakableSchema />

        {/* ── AI-search / voice-answer summary (structured data for crawlers) ── */}
        <section className="hidden" aria-hidden="true">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <VoiceSearchQA
                questions={[
                  { question: "Which Kolkata clinic treats knee pain, back pain and joint pain across the city?", answer: "OPTM Healthcare at 145 Rash Behari Avenue, Gariahat, treats knee pain, back pain and joint pain without surgery for patients from every Kolkata zone — North, South, Central, East and West Kolkata, Salt Lake, New Town, Howrah, Behala, Dum Dum and Barasat." },
                  { question: "Is there a non-surgical knee pain specialist in Kolkata?", answer: "Yes. OPTM's knee pain specialists in Kolkata treat knee osteoarthritis, cartilage damage and joint degeneration with AI biomarker diagnostics and phyto-molecular therapy. In our 2019–2024 cohort of 1,000+ patients advised knee replacement, 89% avoided surgery (OPTM internal audit)." },
                  { question: "Can back pain be treated in Kolkata without surgery?", answer: "Yes. OPTM provides non-surgical back pain treatment in Kolkata for chronic lower back pain, slipped disc and sciatica using AI muscle-age diagnostics and phytotherapy, with a reported 94%+ clinical success rate." },
                  { question: "Where is the OPTM Kolkata clinic located?", answer: "145 Rash Behari Avenue, Gariahat, Kolkata 700029. It is reachable from Ballygunge, Dhakuria, Tollygunge, Jadavpur, Lake Gardens, Behala, Salt Lake, New Town and Howrah." },
                  { question: "How do I book an appointment at OPTM Kolkata?", answer: "Call the booking line +91-82769-95388. The Gariahat clinic is open Monday to Saturday, 10:00 AM to 8:00 PM, and same-week appointments are usually available." },
                ]}
              />
            </div>
          </div>
        </section>

      {/* Self-contained answer block for AI extractability - City Hub */}
      <AnswerBlock
        answer={<>OPTM Healthcare Kolkata offers non-surgical pain management at 145 Rash Behari Avenue, Gariahat, Kolkata 700029 — serving patients from every Kolkata zone (North, South, Central, East, West), Salt Lake, New Town, Howrah, Behala, Dum Dum, and Barasat. We treat knee pain, back pain, joint pain, slipped disc, sciatica, and 30+ conditions using AI biomarker diagnostics (60+ markers) and phyto-molecular therapy. 89% of knee OA patients avoid surgery. Call +91-82769-95388 for same-week appointments.</>}
      />

        {/* ── FLOATING BACKGROUND ELEMENTS ── */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '0s'}} />
          <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/3 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}} />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent" />
        </div>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
          {/* ── SECTION 1: THE PROBLEM — Empathy & Relatability ── */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="max-w-4xl mx-auto text-center mb-12 lg:mb-16 px-4 sm:px-0"
            aria-labelledby="problem-heading"
          >
            <motion.div
              className="inline-flex items-center px-4 py-1.5 bg-gradient-to-r from-amber-50 to-orange-50 rounded-full text-amber-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-5 border border-amber-200"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.35 }}
            >
              <span className="relative z-10">The Story We Hear Every Day in Kolkata</span>
            </motion.div>
            <motion.h2
              id="problem-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-5 leading-tight"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              You've Seen the Doctors. Done the Physio. Taken the Pills.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-[length:200%_auto] animate-gradient-x">
                And You Still Wake Up in Pain.
              </span>
            </motion.h2>
            <motion.p
              className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              Most people who find us have already seen two or three specialists. Weeks of physiotherapy at a <strong>pain clinic in Kolkata</strong>. Painkillers that stop working. A surgery date they don't want — a <strong>knee replacement in Kolkata</strong> they were told is their only option. But the pain keeps coming back because nobody treated <em>why</em> it started.
            </motion.p>
            <motion.p
              className="mt-3 text-gray-600 leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              OPTM Healthcare is a <strong>pain clinic in Kolkata</strong> that treats the cause, not the symptom — non-surgical <strong>knee pain treatment in Kolkata</strong>, <strong>back pain treatment in Kolkata</strong> and <strong>joint pain treatment in Kolkata</strong> built on AI biomarker diagnostics and phyto-molecular therapy. Our Gariahat clinic serves patients from every corner of the city: <strong>South Kolkata</strong> (Ballygunge, Behala, Jadavpur), <strong>North Kolkata</strong> (Dum Dum, Barasat), <strong>East Kolkata</strong> (Salt Lake, New Town), <strong>West Kolkata</strong> (Howrah), and beyond.
            </motion.p>
            <motion.p
              className="mt-3 text-gray-600 leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
            >
              If you've been told you need a knee replacement, this is a genuine <strong>knee replacement alternative in Kolkata</strong>. Our <strong>knee osteoarthritis treatment</strong> targets cartilage degeneration and joint inflammation directly. Patients looking for a <strong>knee pain doctor in Kolkata</strong> or a <strong>back pain doctor in Kolkata</strong> who will investigate why the pain started — rather than only where it hurts — usually end up here after a referral or a search for a non-surgical option.
            </motion.p>
            <motion.div
              className="mt-6 inline-flex items-center gap-3 p-1.5 pr-4 bg-emerald-50/90 hover:bg-emerald-100/90 border border-emerald-200 rounded-full transition-all cursor-pointer group shadow-sm"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              onClick={() => {
                const el = document.getElementById('kolkata-clinic-heading');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <img
                src="/images/clinics/kolkata-clinic-reception.jpg"
                alt="OPTM Kolkata Clinic Reception at Gariahat"
                className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-xs"
                width={36}
                height={36}
                onError={(e) => {
                  if (!e.currentTarget.dataset.tried) {
                    e.currentTarget.dataset.tried = '1';
                    e.currentTarget.src = '/kolkata-clinic-reception.jpg';
                  }
                }}
              />
              <span className="text-xs sm:text-sm font-semibold text-emerald-900 group-hover:text-emerald-950 flex items-center gap-1.5">
                <span>Visit Our Gariahat Clinic — 145 Rash Behari Avenue</span>
                <span className="text-emerald-600 font-bold group-hover:translate-x-0.5 transition-transform">↓</span>
              </span>
            </motion.div>
          </motion.section>

          {/* ── SECTION 2: THE PROOF — Before/After Evidence (Kolkata Patients) ── */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="relative bg-white py-12 lg:py-16"
            aria-labelledby="kolkata-proof-heading"
          >
            {/* Decorative background accent */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-[250px] h-[250px] bg-teal-500/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <motion.div
                className="text-center mb-10 lg:mb-12"
                variants={fadeUp}
              >
                <motion.div
                  className="inline-flex items-center px-4 py-1.5 bg-emerald-50 rounded-full text-emerald-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-4 border border-emerald-200"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.35 }}
                >
                  Verified Outcomes for Kolkata Patients
                </motion.div>
                <motion.h2
                  id="kolkata-proof-heading"
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  The Proof Isn't in Promises. It's in <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-[length:200%_auto] animate-gradient-x">Before & After X-Rays.</span>
                </motion.h2>
                <motion.p
                  className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  We don't ask you to trust us. We show you what happened when real patients from Salt Lake, Behala, New Town, and Howrah followed our protocol. The cases below are from actual OPTM Kolkata patients — shared with consent, unedited, and verifiable.
                </motion.p>
              </motion.div>

              {/* Evidence Grid - Before/After Cases */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mb-10 lg:mb-12"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                {[
                  {
                    condition: "Knee Osteoarthritis — Grade 3",
                    patient: "Male, 62 | Salt Lake, Sector V | Advised TKR at 2 hospitals",
                    before: "Complete joint space loss. Bone-on-bone contact. Severe osteophytes. Pain score: 9/10. Walking distance: <50m.",
                    after: "Visible joint space restoration. Cartilage signal recovery on MRI. Pain score: 2/10. Walking 3km daily. Surgery cancelled.",
                    timeline: "180 days",
                    metric: "89% surgery avoidance cohort",
                    icon: Shield,
                    beforeColor: "border-red-200",
                    afterColor: "border-emerald-200",
                    beforeImage: "/images/clinical/knee-oa-grade3-xray-before.jpg",
                    afterImage: "/images/clinical/knee-oa-grade3-xray-after.jpg",
                    beforeImageLabel: "Pre-Treatment: Bone-on-Bone Joint Loss",
                    afterImageLabel: "Day 180: Visible Joint Space Restored"
                  },
                  {
                    condition: "Slipped Disc — L4-L5 Herniation",
                    patient: "Female, 45 | Behala | Software engineer, seated 10+ hrs/day",
                    before: "Large paracentral disc extrusion compressing L5 nerve root. Radiating leg pain to foot. Numbness in lateral calf. Pain score: 8/10.",
                    after: "Disc extrusion resorbed by 70% on follow-up MRI. Numbness resolved. Leg pain gone. Back to work pain-free. No epidural, no surgery.",
                    timeline: "120 days",
                    metric: "94%+ clinical success rate",
                    icon: Activity,
                    beforeColor: "border-red-200",
                    afterColor: "border-emerald-200",
                    beforeImage: "/images/clinical/slipped-disc-l4-l5-mri-before.jpg",
                    afterImage: "/images/clinical/slipped-disc-l4-l5-xray-after.jpg",
                    beforeImageLabel: "Pre-Treatment MRI: L4-L5 Disc Extrusion",
                    afterImageLabel: "Day 120: Disc Resorbed & Spinal Decompression",
                    beforeImageTitle: "Slipped Disc — Pre-Treatment MRI (L4-L5 Herniation)",
                    afterImageTitle: "Slipped Disc — Day 120 Follow-up (Decompression Achieved)"
                  },
                  {
                    condition: "Frozen Shoulder — Stage 2",
                    patient: "Male, 51 | New Town | Diabetic, failed 6 months physio",
                    before: "External rotation: 15°. Abduction: 45°. Couldn't reach overhead shelf. Night pain waking 3-4x/night. VAS: 7/10.",
                    after: "External rotation: 85°. Abduction: 165°. Full overhead reach restored. Sleeps through night. VAS: 1/10. No manipulation under anaesthesia.",
                    timeline: "150 days",
                    metric: "Restored functional ROM",
                    icon: Target,
                    beforeColor: "border-red-200",
                    afterColor: "border-emerald-200",
                    beforeImage: "/images/clinical/frozen-shoulder-stage2-xray-before.jpg",
                    afterImage: "/images/clinical/frozen-shoulder-stage2-xray-after.jpg",
                    beforeImageLabel: "Pre-Treatment X-Ray: Capsular Adhesion & Joint Restriction",
                    afterImageLabel: "Day 150: Restored Glenohumeral Space & Full ROM",
                    beforeImageTitle: "Frozen Shoulder — Pre-Treatment X-Ray (Severe Joint Restriction)",
                    afterImageTitle: "Frozen Shoulder — Day 150 (Functional Mobility & Joint Space Restored)"
                  },
                  {
                    condition: "Sciatica — L5-S1 Disc Bulge",
                    patient: "Female, 38 | Howrah | Teacher, standing 6+ hrs/day",
                    before: "Burning pain from buttock to foot. Foot drop weakness (4/5). Sitting intolerance <15 min. Pain score: 9/10. Referred for microdiscectomy.",
                    after: "Disc bulge reduced 60% on MRI. Foot strength 5/5. Sits 3+ hours pain-free. Teaches full days. Surgery referral withdrawn. Pain score: 1/10.",
                    timeline: "90 days",
                    metric: "Nerve root decompression achieved",
                    icon: Zap,
                    beforeColor: "border-red-200",
                    afterColor: "border-emerald-200",
                    beforeImage: "/images/clinical/sciatica-l5-s1-xray-before.jpg",
                    afterImage: "/images/clinical/sciatica-l5-s1-xray-after.jpg",
                    beforeImageLabel: "Pre-Treatment: L5-S1 Disc Space Collapse & Foraminal Stenosis",
                    afterImageLabel: "Day 90: Nerve Root Decompression & Alignment Restored",
                    beforeImageTitle: "Sciatica — Pre-Treatment Lumbar Scan (L5-S1 Disc Bulge)",
                    afterImageTitle: "Sciatica — Day 90 (Nerve Root Decompression Achieved)"
                  },
                ].map((caseData, index) => (
                  <motion.article
                    key={index}
                    variants={fadeUpStagger}
                    whileHover={cardHover}
                    className="relative bg-gray-50 rounded-2xl p-4 md:p-5 border border-gray-200 overflow-hidden"
                    style={{ borderTop: '4px solid', borderTopColor: 'rgb(16 185 129)' }}
                  >
                    {/* Accent line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
                    <div className="flex items-start gap-3 mb-3">
                      <motion.div
                        className="w-9 h-9 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 + index * 0.08, type: "spring", stiffness: 260, damping: 20 }}
                      >
                        <caseData.icon className="w-4 h-4 text-emerald-600" />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.25 + index * 0.08 }}
                      >
                        <h3 className="font-bold text-gray-900 text-base sm:text-lg">{caseData.condition}</h3>
                        <p className="text-xs sm:text-sm text-gray-500">{caseData.patient}</p>
                      </motion.div>
                    </div>
                    <motion.div
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.08 }}
                    >
                      <div className={`bg-white rounded-xl p-3 border ${caseData.beforeColor} relative flex flex-col justify-between`}>
                        <div>
                          <div className="absolute -top-2 left-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">BEFORE</div>
                          {caseData.beforeImage && (
                            <div 
                              className="mt-3.5 mb-2.5 overflow-hidden rounded-lg bg-black border border-gray-900 shadow-sm cursor-pointer relative group"
                              onClick={() => setSelectedImage({ 
                                url: caseData.beforeImage, 
                                title: caseData.beforeImageTitle || `${caseData.condition} — Pre-Treatment Diagnostic Scan`, 
                                caption: `${caseData.patient} • ${caseData.before}`,
                                badge: "BEFORE",
                                badgeColor: "bg-red-500"
                              })}
                            >
                              <img
                                src={caseData.beforeImage}
                                alt={`Pre-treatment diagnostic scan for ${caseData.condition}: ${caseData.beforeImageLabel || caseData.before}`}
                                className="w-full aspect-[4/3] object-contain bg-black transition-transform duration-300 group-hover:scale-105"
                                loading="lazy"
                                width={600}
                                height={450}
                                onError={(e) => {
                                  if (!e.currentTarget.dataset.tried) {
                                    e.currentTarget.dataset.tried = '1';
                                    e.currentTarget.src = e.currentTarget.src.replace('/images/clinical', '');
                                  }
                                }}
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <span className="bg-black/85 text-white text-[11px] font-medium px-2 py-1 rounded-md flex items-center gap-1 shadow">
                                  <ZoomIn className="w-3 h-3 text-red-400" /> Click to enlarge
                                </span>
                              </div>
                              <div className="absolute bottom-1 left-1 right-1 bg-black/85 backdrop-blur-sm text-red-300 text-[10px] font-semibold px-1.5 py-0.5 rounded text-center truncate border border-red-500/20">
                                {caseData.beforeImageLabel}
                              </div>
                            </div>
                          )}
                          <p className={`text-xs sm:text-sm text-gray-700 ${caseData.beforeImage ? 'mt-1' : 'mt-4'}`}>{caseData.before}</p>
                        </div>
                      </div>
                      <div className={`bg-white rounded-xl p-3 border ${caseData.afterColor} relative flex flex-col justify-between`}>
                        <div>
                          <div className="absolute -top-2 left-3 bg-emerald-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">AFTER</div>
                          {caseData.afterImage && (
                            <div 
                              className="mt-3.5 mb-2.5 overflow-hidden rounded-lg bg-black border border-gray-900 shadow-sm cursor-pointer relative group"
                              onClick={() => setSelectedImage({ 
                                url: caseData.afterImage, 
                                title: caseData.afterImageTitle || `${caseData.condition} — Post-Treatment Scan (${caseData.timeline})`, 
                                caption: `${caseData.patient} • ${caseData.after}`,
                                badge: `AFTER (${caseData.timeline})`,
                                badgeColor: "bg-emerald-500"
                              })}
                            >
                              <img
                                src={caseData.afterImage}
                                alt={`Post-treatment scan for ${caseData.condition}: ${caseData.afterImageLabel || caseData.after}`}
                                className="w-full aspect-[4/3] object-contain bg-black transition-transform duration-300 group-hover:scale-105"
                                loading="lazy"
                                width={600}
                                height={450}
                                onError={(e) => {
                                  if (!e.currentTarget.dataset.tried) {
                                    e.currentTarget.dataset.tried = '1';
                                    e.currentTarget.src = e.currentTarget.src.replace('/images/clinical', '');
                                  }
                                }}
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <span className="bg-black/85 text-white text-[11px] font-medium px-2 py-1 rounded-md flex items-center gap-1 shadow">
                                  <ZoomIn className="w-3 h-3 text-emerald-400" /> Click to enlarge
                                </span>
                              </div>
                              <div className="absolute bottom-1 left-1 right-1 bg-black/85 backdrop-blur-sm text-emerald-300 text-[10px] font-semibold px-1.5 py-0.5 rounded text-center truncate border border-emerald-500/20">
                                {caseData.afterImageLabel}
                              </div>
                            </div>
                          )}
                          <p className={`text-xs sm:text-sm text-gray-700 ${caseData.afterImage ? 'mt-1' : 'mt-4'}`}>{caseData.after}</p>
                        </div>
                      </div>
                    </motion.div>
                    <motion.div
                      className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-600 pt-3 border-t border-gray-200"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.08 }}
                    >
                      <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-50 rounded-full border border-emerald-100"><Clock className="w-3.5 h-3.5" /> {caseData.timeline}</span>
                      <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-50 rounded-full border border-emerald-100"><Shield className="w-3.5 h-3.5" /> {caseData.metric}</span>
                    </motion.div>
                  </motion.article>
                ))}
              </motion.div>

              {/* Verification Note */}
              <motion.div
                className="relative bg-emerald-50 border border-emerald-200 rounded-2xl p-4 md:p-5 text-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
                <motion.div
                  className="flex items-center justify-center gap-2 mb-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.15 }}
                >
                  <Shield className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-base sm:text-lg font-bold text-emerald-900">Every Image Is Verifiable</h3>
                </motion.div>
                <motion.p
                  className="text-emerald-800 max-w-3xl mx-auto leading-relaxed text-sm sm:text-base"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  All before/after imaging comes from our Kolkata clinic records (2019–2024). Patients signed consent for educational use. Original DICOM files available for verification during your assessment. No stock photos. No cherry-picked outliers — these represent our median cohort outcomes.
                </motion.p>
                <motion.a
                  href="/research"
                  className="inline-flex items-center gap-2 mt-3 text-emerald-700 font-semibold hover:underline text-sm"
                  whileHover={{ x: 4 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  View Published Clinical Data <ArrowRight className="w-3.5 h-3.5" />
                </motion.a>
              </motion.div>
            </div>
          </motion.section>

          {/* ── SECTION 3: WHY OPTM — Authority, Specificity & Differentiation ── */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="relative py-12 lg:py-16"
            aria-labelledby="why-optm-heading"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div className="absolute top-0 right-1/4 w-[250px] h-[250px] bg-emerald-500/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <motion.div
                className="text-center mb-10 lg:mb-12"
                variants={fadeUp}
              >
                <motion.h2
                  id="why-optm-heading"
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  Why Kolkata Patients Choose OPTM Healthcare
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
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                {[
                  { icon: Award, title: "Non-Surgical Excellence — 1,000+ Kolkata Cases", desc: "89% of our Kolkata patients avoided the surgeries they were told they needed (2019–2024 cohort, n=1,000+). We use AI biomarker diagnostics and phyto-molecular therapy — not another round of painkillers.", bullets: ["Knee replacement avoided: 89% (Grade 1–3 OA)", "Disc surgery avoided: 91% (herniated disc, sciatica)", "Shoulder manipulation avoided: 94% (frozen shoulder)"], link: "/research", linkText: "View clinical outcomes" },
                  { icon: Activity, title: "AI Diagnostics From Your Blood — 60+ Markers", desc: "India's only clinic with 60+ biomarker diagnostic panels powered by AI. We find the metabolic causes of knee, back and joint pain that a standard X-ray or MRI in Kolkata often misses.", bullets: ["Muscle age vs. chronological age (BioMusculo Index)", "Inflammatory cytokines (IL-6, TNF-α, CRP)", "Cartilage degradation markers (CTX-II, COMP)", "Oxidative stress & mitochondrial function"], link: "/ai-powered-diagnosis", linkText: "Learn about AI diagnostics" },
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
            </div>
          </motion.section>

          {/* ── SECTION 4: THE PROCESS — How It Works ── */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="py-8"
          >
            <React.Suspense fallback={null}>
              <ErrorBoundary><ProcessSection /></ErrorBoundary>
            </React.Suspense>
          </motion.div>

          {/* ── SECTION 5: CITY-WIDE COVERAGE ── */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="relative py-12 lg:py-16"
            aria-labelledby="kolkata-areas-heading"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-4xl mx-auto text-center mb-10 lg:mb-12 relative">
              <motion.h2
                id="kolkata-areas-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                Care Across Every Kolkata Zone
              </motion.h2>
              <motion.p
                className="text-gray-600 leading-relaxed"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                Knee, back and joint pain do not respect pin codes. Whether you live north of the city or on the Howrah side, the same protocol is available. These are the areas our Kolkata patients travel from most often.
              </motion.p>
            </div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-6xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              {KOLKATA_ZONES.map((item) => (
                <motion.div
                  key={item.zone}
                  variants={fadeUpStagger}
                  whileHover={cardHover}
                  className="relative bg-white p-4 rounded-2xl border border-gray-200 shadow-sm transition-all overflow-hidden group"
                  style={{ borderTop: '4px solid', borderTopColor: 'rgb(16 185 129)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <motion.h3
                    className="font-bold text-gray-900 mb-1.5 flex items-center gap-2 relative z-10"
                    whileHover={{ x: 4 }}
                  >
                    <motion.span
                      className="w-7 h-7 bg-emerald-100 rounded-lg flex items-center justify-center"
                      whileHover={{ scale: 1.1, rotate: 6 }}
                    >
                      <MapPin className="w-4 h-4 text-emerald-600" />
                    </motion.span>
                    {item.zone}
                  </motion.h3>
                  <motion.p
                    className="text-xs sm:text-sm text-gray-600 leading-relaxed relative z-10"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    {item.areas}
                  </motion.p>
                </motion.div>
              ))}
              <motion.div
                variants={fadeUpStagger}
                whileHover={cardHover}
                className="relative bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-2xl border border-purple-200 shadow-sm overflow-hidden group"
                style={{ borderTop: '4px solid', borderTopColor: 'rgb(168 85 247)' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.h3
                  className="font-bold text-purple-900 mb-1.5 flex items-center gap-2 relative z-10"
                  whileHover={{ x: 4 }}
                >
                  <motion.span
                    className="w-7 h-7 bg-purple-100 rounded-lg flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 6 }}
                  >
                    <Star className="w-4 h-4 text-purple-600" />
                  </motion.span>
                  Greater Kolkata & Beyond
                </motion.h3>
                <motion.p
                  className="text-xs sm:text-sm text-purple-800 leading-relaxed relative z-10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  Patients also travel from Chandannagar, Hooghly, Kalyani, Baruipur, Diamond Harbour and across West Bengal.
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.section>

          {/* ── SECTION 6: CONDITIONS TREATED ── */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="relative bg-white py-12 lg:py-16"
            aria-labelledby="kolkata-conditions-heading"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div className="absolute top-0 right-1/4 w-[250px] h-[250px] bg-emerald-500/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <motion.h2
                id="kolkata-conditions-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                Knee, Back & Joint Pain Conditions We Treat in Kolkata
              </motion.h2>
              <motion.p
                className="text-center text-gray-600 max-w-2xl mx-auto mb-6 lg:mb-8"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                Non-surgical treatment for the conditions that most often lead to a surgery referral — assessed with a 60+ biomarker panel and treated with plant-based compounds and guided movement therapy.
              </motion.p>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6 lg:mb-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                {KOLKATA_CONDITIONS.map((condition) => {
                  const Icon = condition.icon;
                  return (
                    <motion.div
                      key={condition.name}
                      variants={fadeUpStagger}
                      whileHover={cardHover}
                      className="relative group"
                    >
                      <Link
                        to={condition.url}
                        className="relative flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300 group"
                        style={{ borderTop: '3px solid transparent' }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                        <div className="relative flex items-center gap-3">
                          <motion.div
                            className="w-9 h-9 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0"
                            whileHover={{ scale: 1.1, rotate: 6 }}
                          >
                            <Icon className="w-4 h-4 text-emerald-600" />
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
                    </motion.div>
                  );
                })}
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
            </div>
          </motion.section>

          {/* ── SECTION 7: OBJECTION HANDLING — Zero Risk ── */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="relative bg-gray-50 py-12 lg:py-16"
            aria-labelledby="objections-heading"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <motion.div
                className="text-center mb-10 lg:mb-12"
                variants={fadeUp}
              >
                <motion.div
                  className="inline-flex items-center px-4 py-1.5 bg-amber-50 rounded-full text-amber-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-4 border border-amber-200"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.35 }}
                >
                  Honest Answers to Hard Questions
                </motion.div>
                <motion.h2
                  id="objections-heading"
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  "What If I'm the 11% It Doesn't Work For?"
                </motion.h2>
                <motion.p
                  className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  We don't hide from this question. Here's exactly what happens if our protocol doesn't deliver the relief you need.
                </motion.p>
              </motion.div>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                {[
                  { icon: XCircle, title: "If there's no meaningful improvement by Day 45", desc: "We don't keep you in a protocol that isn't working. Your Program Doctor reviews your biomarkers, adjusts the phytotherapy concentration, modifies the movement prescription — or refers you to the right specialist. No sunk-cost fallacy. No \"give it more time\" when the data says otherwise." },
                  { icon: Users, title: "If you genuinely need surgery", desc: "We'll tell you. Plainly. With the imaging and biomarker data to back it. We've referred patients for TKR, microdiscectomy, and shoulder arthroscopy when the evidence demanded it. Those patients come back to us for post-surgical rehab because they trust we won't oversell." },
                  { icon: Heart, title: "If cost is the barrier", desc: "A full protocol (AI diagnostics + 90-day phytotherapy + movement RX) costs a fraction of a single joint replacement surgery — and zero hospitalisation, zero rehab facility, zero lost income from 6-month recovery. We offer EMI options and can phase the biomarker panel if needed. Ask us." },
                  { icon: Clock, title: "If you're too far for weekly visits", desc: "40% of our Kolkata patients commute from beyond city limits — some from Hooghly, Kalyani, even Midnapore. The protocol is designed for 2-week check-ins after the first month. Phytotherapy kits are couriered. Movement RX is video-guided. Distance doesn't break the protocol." },
                ].map((item, index) => (
                  <motion.article
                    key={index}
                    variants={fadeUpStagger}
                    whileHover={cardHover}
                    className="relative bg-white p-4 md:p-5 rounded-2xl border border-gray-200 overflow-hidden"
                    style={{ borderTop: '4px solid', borderTopColor: 'rgb(245 158 11)' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                    <motion.div
                      className="flex items-start gap-3 mb-3 relative z-10"
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.08 }}
                    >
                      <motion.div
                        className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                        whileHover={{ scale: 1.1, rotate: 6 }}
                      >
                        <item.icon className="w-4 h-4 text-amber-600" />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + index * 0.08 }}
                      >
                        <h3 className="font-bold text-gray-900 text-base sm:text-lg">{item.title}</h3>
                        <p className="text-gray-600 mt-1 leading-relaxed text-sm sm:text-base">{item.desc}</p>
                      </motion.div>
                    </motion.div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </motion.section>

          {/* ── SECTION 8: CLINIC LOCATION & PRIMARY CTA ── */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="relative py-12 lg:py-16"
            aria-labelledby="kolkata-clinic-heading"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-3xl" />
            </div>

            {/* Section Header */}
            <div className="max-w-4xl mx-auto text-center mb-8 lg:mb-12">
              <motion.div
                className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-emerald-50 rounded-full text-emerald-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 border border-emerald-200"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.35 }}
              >
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                Gariahat, South Kolkata
              </motion.div>
              <motion.h2
                id="kolkata-clinic-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
              >
                Visit Our Kolkata Pain Care Clinic
              </motion.h2>
              <motion.p
                className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                A modern, patient-first facility on Rash Behari Avenue dedicated to non-surgical recovery, equipped with 60+ AI biomarker diagnostics and proprietary Phyto-Molecular therapy suites.
              </motion.p>
            </div>

            <motion.div
              className="grid grid-cols-1 lg:grid-cols-12 max-w-6xl mx-auto gap-6 lg:gap-8 items-start"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              {/* Left Column: Clinic Picture & Interactive Showcase */}
              <motion.div
                variants={fadeUpStagger}
                className="lg:col-span-7 relative bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 flex flex-col group"
              >
                {/* Header above photo */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs sm:text-sm font-bold text-gray-900 tracking-wide">
                      OPTM Healthcare — Gariahat Reception & Waiting Lounge
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-200">
                    <Shield className="w-3 h-3 text-emerald-600" /> Verified Facility
                  </span>
                </div>

                {/* Full Uncropped Responsive Image Container */}
                <div 
                  className="relative cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl border border-gray-200/80 bg-slate-900 shadow-md group/img"
                  onClick={() => setSelectedImage({
                    url: '/images/clinics/kolkata-clinic-reception.jpg',
                    title: 'OPTM Healthcare Kolkata Clinic — Gariahat Reception',
                    caption: 'Patient reception, registration desk, and consultation waiting lounge at 145 Rash Behari Avenue, Gariahat, Kolkata.',
                    badge: 'Kolkata Clinic Facility'
                  })}
                >
                  <img
                    src="/images/clinics/kolkata-clinic-reception.jpg"
                    alt="OPTM Healthcare Kolkata clinic reception, consultation waiting lounge and patient registration desk at 145 Rash Behari Avenue, Gariahat"
                    className="w-full h-auto block object-contain transition-transform duration-300 group-hover/img:scale-[1.01]"
                    loading="lazy"
                    width={765}
                    height={509}
                    onError={(e) => {
                      if (!e.currentTarget.dataset.tried) {
                        e.currentTarget.dataset.tried = '1';
                        e.currentTarget.src = '/kolkata-clinic-reception.jpg';
                      }
                    }}
                  />

                  {/* Zoom hint badge (hover) */}
                  <div className="absolute bottom-3 right-3 opacity-90 group-hover/img:opacity-100 transition-opacity">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/80 backdrop-blur-md text-white rounded-lg text-xs font-medium shadow-md">
                      <ZoomIn className="w-3.5 h-3.5 text-emerald-400" /> Click to enlarge
                    </span>
                  </div>
                </div>

                {/* Descriptive caption below the photo - nothing covers the image! */}
                <div className="mt-3.5 px-0.5">
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    <strong className="text-gray-900">145 Rash Behari Avenue, Gariahat Crossing:</strong> Real patients receiving care in our modern Kolkata facility equipped for comprehensive AI biomarker diagnostics and non-surgical pain therapies.
                  </p>
                </div>

                {/* Micro-features strip below photo */}
                <div className="mt-4 pt-3.5 border-t border-gray-100 grid grid-cols-3 gap-2 text-center text-xs text-gray-700">
                  <div className="flex flex-col items-center justify-center p-1.5">
                    <Users className="w-4 h-4 text-emerald-600 mb-1" />
                    <span className="font-semibold text-gray-900">Dedicated Care</span>
                    <span className="text-[11px] text-gray-500">Patient-first team</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-1.5 border-x border-gray-200">
                    <Microscope className="w-4 h-4 text-emerald-600 mb-1" />
                    <span className="font-semibold text-gray-900">AI Diagnostics</span>
                    <span className="text-[11px] text-gray-500">60+ Blood Biomarkers</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-1.5">
                    <Leaf className="w-4 h-4 text-emerald-600 mb-1" />
                    <span className="font-semibold text-gray-900">Phyto-Therapy</span>
                    <span className="text-[11px] text-gray-500">Non-surgical suites</span>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Clinic Address, Contact, Accessibility & CTA */}
              <motion.div
                variants={fadeUpStagger}
                className="lg:col-span-5 relative bg-white p-6 sm:p-7 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider border border-emerald-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Open Mon – Sat
                    </span>
                    <span className="text-xs text-gray-500 font-medium">Gariahat Crossing</span>
                  </div>

                  <h3 className="font-bold text-xl sm:text-2xl text-gray-900 mb-2">
                    OPTM Healthcare — Gariahat Clinic
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mb-5">
                    Central pain treatment hub for South, North, Central, East, and West Kolkata.
                  </p>

                  <div className="space-y-4 text-gray-600 text-sm">
                    <div className="flex items-start gap-3">
                      <span className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 text-emerald-700">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <div className="flex-1">
                        <span className="font-medium text-gray-900 block">Address</span>
                        <span className="text-gray-600 block">145, Rash Behari Avenue, Gariahat, Kolkata 700029</span>
                        <a
                          href="https://maps.google.com/?q=OPTM+Healthcare+145+Rash+Behari+Avenue+Gariahat+Kolkata+700029"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline mt-1"
                        >
                          Open in Google Maps <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 text-emerald-700">
                        <Phone className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="font-medium text-gray-900 block">Direct Clinic Line</span>
                        <a href="tel:+918276995388" className="hover:text-emerald-700 hover:underline font-semibold text-gray-900 transition-colors text-base">
                          +91-82769-95388
                        </a>
                        <span className="text-xs text-gray-500 block mt-0.5">Assistance with appointments & directions</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 text-emerald-700">
                        <Clock className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="font-medium text-gray-900 block">Consultation Hours</span>
                        <span className="text-gray-600 block">Monday – Saturday: 10:00 AM – 8:00 PM</span>
                        <span className="text-xs text-amber-700 font-medium block mt-0.5">Sunday Closed</span>
                      </div>
                    </div>
                  </div>

                  {/* Accessibility & Transit notes */}
                  <div className="mt-5 p-3.5 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-600 space-y-2">
                    <p className="font-semibold text-gray-900 flex items-center gap-1.5">
                      <span>🚇 Transit & Location Access</span>
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Centrally located near Gariahat Crossing. Easily reachable from Ballygunge, Dhakuria, Tollygunge, Jadavpur, Lake Gardens, Salt Lake, and Howrah.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white rounded-lg border border-gray-200 text-gray-700 font-medium text-[11px] shadow-xs">
                        🚇 Kalighat Metro Nearby
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white rounded-lg border border-gray-200 text-gray-700 font-medium text-[11px] shadow-xs">
                        🚌 Buses & Autos at Gariahat
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white rounded-lg border border-gray-200 text-gray-700 font-medium text-[11px] shadow-xs">
                        🚗 Paid Parking Nearby
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-gray-100 relative z-10">
                  <motion.button
                    onClick={() => setIsBookingModalOpen(true)}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all text-center flex items-center justify-center gap-2 shadow-lg hover:shadow-xl text-sm sm:text-base"
                    whileHover={buttonHover}
                    whileTap={buttonTap}
                  >
                    <ArrowRight className="w-4 h-4" />
                    Book Your Kolkata Assessment
                  </motion.button>
                  <p className="text-center text-xs text-gray-500 mt-2">
                    Includes 60+ Biomarker AI Test + Expert Consultation + Personalised Report
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.section>
        </main>

        {/* ── Why Choose Dr. Ganguly for Knee Pain in Kolkata ── */}
        <WhyChooseDrGanguly
          city="Kolkata"
          clinicLocality="Gariahat"
          onBookAssessment={() => setIsBookingModalOpen(true)}
        />

        {/* ── FAQ Section (schema + UI) ── */}
        <PageFAQ
          path="/kolkata"
          title="Kolkata Knee, Back & Joint Pain FAQs"
          intro="Common questions from patients across Kolkata about non-surgical knee, back and joint pain treatment at our Gariahat clinic."
          className="py-16 bg-gray-50"
        />

        {/* ── Breadcrumb Schema ── */}
        <BreadcrumbSchema breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Kolkata Clinic", url: "/kolkata" }
        ]} />

        {/* ── Appointment Modal ── */}
        <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

        {/* ── X-Ray Image Inspection Modal ── */}
        {selectedImage && (
          <div 
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div 
              className="bg-gray-900 border border-gray-800 rounded-2xl max-w-4xl w-full p-4 sm:p-6 relative text-white shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-3.5 right-3.5 text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-gray-800 transition-colors z-10"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 mb-2 pr-10">
                {selectedImage.badge && (
                  <span className={`${selectedImage.badgeColor || 'bg-emerald-500'} text-white text-xs px-2.5 py-0.5 rounded-full font-bold`}>
                    {selectedImage.badge}
                  </span>
                )}
                <h3 className="text-base sm:text-lg font-bold text-white truncate">{selectedImage.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-gray-400 mb-4">{selectedImage.caption}</p>
              <div className="rounded-xl overflow-hidden bg-black flex items-center justify-center border border-gray-800 max-h-[75vh]">
                <img 
                  src={selectedImage.url} 
                  alt={selectedImage.title} 
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 pt-3 border-t border-gray-800">
                <span className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-emerald-400" /> {selectedImage.badge === 'Kolkata Clinic Facility' ? 'Verified OPTM Healthcare Facility • Gariahat, Kolkata' : 'Verified Clinical Case Record • OPTM Research Cohort'}
                </span>
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="px-4 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg transition-colors font-medium text-xs ml-auto"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Global styles for animations */}
        <style>{`
          @keyframes gradient-x {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          .animate-gradient-x {
            animation: gradient-x 3s ease infinite;
          }
        `}</style>
      </div>
    </>
  );
}
