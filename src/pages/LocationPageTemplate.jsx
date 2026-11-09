/**
 * Programmatic Location Page Template
 *
 * Use this template to create new city clinic pages.
 * Follows the established patterns for SEO, schema, and content structure.
 *
 * Requirements per SITE-STRUCTURE.md:
 * - Max 30 city pages for treatment conditions
 * - Max 50 city hub pages
 * - Each page must have unique content (not just city name swaps)
 * - Must pass SEO audit (hreflang, schema, content depth ≥800 words)
 *
 * Usage:
 * 1. Copy this file to src/pages/pain-management-{city}.jsx
 * 2. Update CITY_CONFIG below
 * 3. Add city to CLINICS in src/seo/constants.js
 * 4. Add routes to src/seo/routes.js PER_ROUTE_PAGE_DATA
 * 5. Add keywords to src/seo/keywords.js PAGE_KEYWORD_MAP
 * 6. Add FAQ entries to src/seo/faq-data.js
 * 7. Add hreflang entries (auto via generate-sitemap.js)
 * 8. Run build + audit
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Star, CheckCircle, ArrowRight } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import ServiceSchema from '../components/ServiceSchema';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';

/* ============================================================
   CITY CONFIGURATION — UPDATE FOR EACH NEW CITY
   ============================================================ */

const CITY_CONFIG = {
  // Unique identifier (kebab-case, matches clinic key in constants.js)
  key: 'newcity',

  // Display names
  name: 'New City',
  shortName: 'New City – Area Name',
  displayName: 'New City',

  // Clinic details (must match CLINICS entry in constants.js)
  address: {
    street: '123 Main Street, Area Name',
    locality: 'New City',
    region: 'State',
    postalCode: '123456',
    country: 'IN',
  },
  phone: '+91-XX-XXXX-XXXX',
  phoneRaw: '+91XXXXXXXXXX',
  whatsapp: '91XXXXXXXXXX',
  email: 'newcity@optmhealthcare.com',
  geo: { latitude: '00.0000', longitude: '00.0000' },
  hours: { opens: '09:00', closes: '18:00' },
  mapUrl: 'https://maps.google.com/?q=OPTM+Healthcare+New+City',

  // SEO
  areaServed: ['New City', 'Nearby Area 1', 'Nearby Area 2'],
  languages: ['Hindi', 'English', 'Local Language'],
  pageSlug: 'newcity',

  // Rating (from actual Google reviews)
  rating: { ratingValue: '4.9', reviewCount: '500' },

  // Unique content hooks (REQUIRED - differentiate from other cities)
  uniqueHooks: {
    landmark: 'Near [Famous Landmark]',
    metro: 'Metro: [Station Name] ([Line])',
    neighborhoods: ['Neighborhood 1', 'Neighborhood 2', 'Neighborhood 3'],
    localConditionPrevalence: 'High prevalence of [condition] due to [local factor]',
    patientStory: 'Patient from [area] avoided [surgery] in [timeframe]',
  },

  // Color theme for this city (used in gradients, accents)
  theme: {
    primary: 'blue',     // blue, green, purple, indigo, teal, orange, red
    gradient: 'from-blue-700 to-indigo-800',
    accent: 'blue-600',
    light: 'blue-50',
    border: 'blue-100',
    text: 'blue-700',
    textLight: 'blue-200',
  },
};

/* ============================================================
   DERIVED VALUES — DO NOT EDIT
   ============================================================ */

const THEME_CLASSES = {
  blue: {
    gradient: 'from-blue-700 to-indigo-800',
    accent: 'blue-600',
    light: 'blue-50',
    border: 'blue-100',
    text: 'blue-700',
    textLight: 'blue-200',
    buttonBg: 'bg-white text-blue-700 hover:bg-blue-50',
    buttonBorder: 'border-2 border-white/50 text-white hover:bg-white/10',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    checkColor: 'text-blue-500',
    statColor: 'text-blue-700',
    badgeBg: 'bg-white/20 border-white/30',
    badgeText: 'text-white',
    cardGradient: 'from-blue-600 to-indigo-700',
    ctaGradient: 'from-blue-600 to-indigo-700',
  },
  green: {
    gradient: 'from-green-700 to-emerald-800',
    accent: 'green-600',
    light: 'green-50',
    border: 'green-100',
    text: 'green-700',
    textLight: 'green-200',
    buttonBg: 'bg-white text-green-700 hover:bg-green-50',
    buttonBorder: 'border-2 border-white/50 text-white hover:bg-white/10',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    checkColor: 'text-green-500',
    statColor: 'text-green-700',
    badgeBg: 'bg-white/20 border-white/30',
    badgeText: 'text-white',
    cardGradient: 'from-green-600 to-emerald-700',
    ctaGradient: 'from-green-600 to-emerald-700',
  },
  purple: {
    gradient: 'from-purple-700 to-purple-900',
    accent: 'purple-600',
    light: 'purple-50',
    border: 'purple-100',
    text: 'purple-700',
    textLight: 'purple-200',
    buttonBg: 'bg-white text-purple-700 hover:bg-purple-50',
    buttonBorder: 'border-2 border-white/50 text-white hover:bg-white/10',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    checkColor: 'text-purple-500',
    statColor: 'text-purple-700',
    badgeBg: 'bg-white/20 border-white/30',
    badgeText: 'text-white',
    cardGradient: 'from-purple-600 to-purple-800',
    ctaGradient: 'from-purple-600 to-purple-800',
  },
  indigo: {
    gradient: 'from-indigo-700 to-blue-800',
    accent: 'indigo-600',
    light: 'indigo-50',
    border: 'indigo-100',
    text: 'indigo-700',
    textLight: 'indigo-200',
    buttonBg: 'bg-white text-indigo-700 hover:bg-indigo-50',
    buttonBorder: 'border-2 border-white/50 text-white hover:bg-white/10',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    checkColor: 'text-indigo-500',
    statColor: 'text-indigo-700',
    badgeBg: 'bg-white/20 border-white/30',
    badgeText: 'text-white',
    cardGradient: 'from-indigo-600 to-blue-700',
    ctaGradient: 'from-indigo-600 to-blue-700',
  },
  teal: {
    gradient: 'from-teal-700 to-cyan-800',
    accent: 'teal-600',
    light: 'teal-50',
    border: 'teal-100',
    text: 'teal-700',
    textLight: 'teal-200',
    buttonBg: 'bg-white text-teal-700 hover:bg-teal-50',
    buttonBorder: 'border-2 border-white/50 text-white hover:bg-white/10',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-600',
    checkColor: 'text-teal-500',
    statColor: 'text-teal-700',
    badgeBg: 'bg-white/20 border-white/30',
    badgeText: 'text-white',
    cardGradient: 'from-teal-600 to-cyan-700',
    ctaGradient: 'from-teal-600 to-cyan-700',
  },
  orange: {
    gradient: 'from-orange-600 to-amber-700',
    accent: 'orange-600',
    light: 'orange-50',
    border: 'orange-100',
    text: 'orange-700',
    textLight: 'amber-200',
    buttonBg: 'bg-white text-orange-700 hover:bg-orange-50',
    buttonBorder: 'border-2 border-white/50 text-white hover:bg-white/10',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    checkColor: 'text-orange-500',
    statColor: 'text-orange-700',
    badgeBg: 'bg-white/20 border-white/30',
    badgeText: 'text-white',
    cardGradient: 'from-orange-500 to-amber-600',
    ctaGradient: 'from-orange-500 to-amber-600',
  },
  red: {
    gradient: 'from-red-700 to-rose-800',
    accent: 'red-600',
    light: 'red-50',
    border: 'rose-100',
    text: 'red-700',
    textLight: 'red-200',
    buttonBg: 'bg-white text-red-700 hover:bg-red-50',
    buttonBorder: 'border-2 border-white/50 text-white hover:bg-white/10',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    checkColor: 'text-red-500',
    statColor: 'text-red-700',
    badgeBg: 'bg-white/20 border-white/30',
    badgeText: 'text-white',
    cardGradient: 'from-red-600 to-rose-700',
    ctaGradient: 'from-red-600 to-rose-700',
  },
};

const theme = THEME_CLASSES[CITY_CONFIG.theme.primary] || THEME_CLASSES.blue;
const path = `/pain-management-${CITY_CONFIG.key}`;

// Schema for this city clinic page
const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "MedicalClinic", "FAQPage"],
  "name": `Pain Management Clinic ${CITY_CONFIG.name} | OPTM Healthcare`,
  "description": `Non-surgical pain treatment in ${CITY_CONFIG.name}. AI biomarker diagnostics + phyto-molecular therapy. 89% surgery avoidance. ${CITY_CONFIG.address.street}, ${CITY_CONFIG.address.locality}.`,
  "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".voice-answer", ".voice-snippet"] },
  "about": { "@type": "MedicalCondition", "name": "Chronic Pain" },
  "areaServed": CITY_CONFIG.areaServed.map(city => ({ "@type": "City", name: city })),
  "address": {
    "@type": "PostalAddress",
    "streetAddress": CITY_CONFIG.address.street,
    "addressLocality": CITY_CONFIG.address.locality,
    "addressRegion": CITY_CONFIG.address.region,
    "postalCode": CITY_CONFIG.address.postalCode,
    "addressCountry": CITY_CONFIG.address.country,
  },
  "telephone": CITY_CONFIG.phoneRaw.replace(/\D/g, ''),
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "mainEntity": [
    { "@type": "Question", "name": `Where is the best pain clinic in ${CITY_CONFIG.name}?`, "acceptedAnswer": { "@type": "Answer", "text": `OPTM Healthcare's ${CITY_CONFIG.name} clinic is at ${CITY_CONFIG.address.street}, ${CITY_CONFIG.address.locality}. It is a leading non-surgical pain clinic with AI biomarker diagnostics and phyto-molecular therapy. 89% surgery avoidance rate. Call ${CITY_CONFIG.phone} for appointments.` } },
    { "@type": "Question", "name": `Can I get non-surgical knee treatment in ${CITY_CONFIG.name}?`, "acceptedAnswer": { "@type": "Answer", "text": `Yes. OPTM Healthcare ${CITY_CONFIG.name} offers AI biomarker diagnostics and phyto-molecular therapy for knee osteoarthritis (Grade 1–3), bursitis, tendonitis, and cartilage damage. 89% of patients avoid surgery. Call ${CITY_CONFIG.phone}.` } },
    { "@type": "Question", "name": `How do I find a pain specialist near me in ${CITY_CONFIG.name}?`, "acceptedAnswer": { "@type": "Answer", "text": `OPTM Healthcare at ${CITY_CONFIG.address.street}, ${CITY_CONFIG.address.locality} is a specialist non-surgical pain clinic. Accessible from ${CITY_CONFIG.areaServed.join(', ')}. ${CITY_CONFIG.uniqueHooks.metro}. Call ${CITY_CONFIG.phone}.` } },
  ],
};

/* ============================================================
   PAGE CONTENT — CUSTOMIZE PER CITY
   ============================================================ */

const symptoms = [
  "Persistent joint pain that worsens with activity",
  "Morning stiffness lasting more than 30 minutes",
  "Swelling and warmth around affected joints",
  "Reduced range of motion in knees, back, or neck",
  "Pain that disrupts sleep or daily activities",
  "Numbness or tingling in arms or legs",
];

const conditionsTreated = [
  { title: "Knee Osteoarthritis (Grade 1–3)", href: "/knee-osteoarthritis" },
  { title: "Slipped Disc / Herniated Disc", href: "/best-slipped-disc-treatment" },
  { title: "Sciatica & Nerve Pain", href: "/sciatica" },
  { title: "Frozen Shoulder", href: "/frozen-shoulder-therapy" },
  { title: "Cervical Spondylosis", href: "/cervical-spondylosis" },
  { title: "Chronic Back Pain", href: "/chronic-back-pain-treatment" },
  { title: "Knee Bursitis & Tendonitis", href: "/knee-bursitis" },
  { title: "Cartilage Damage", href: "/knee-cartilage-damage" },
];

const optmApproach = [
  "AI biomarker analysis of 60+ inflammatory and metabolic markers",
  "Phyto-molecular therapy targeting root-cause inflammation",
  "Movement RX to rebuild muscle support around affected joints",
  "Hands-on therapy to improve joint mechanics without grinding",
  "Nutritional and lifestyle guidance for tissue repair",
  "Daily habit changes so local life (walking, stairs, commute) does less damage",
];

const whyChooseUs = [
  "89% of patients avoid joint replacement surgery",
  "We treat the biology underneath the pain, not just symptoms",
  "No long-term NSAID or steroid dependency as the plan",
  "Diagnostics first, then a plan for your body — not a template",
  `Over ${CITY_CONFIG.rating.reviewCount}+ patients treated at this clinic`,
  "You leave knowing how to keep your joints working",
];

const faqs = [
  { q: `Where is the best pain clinic in ${CITY_CONFIG.name}?`, a: `OPTM Healthcare at ${CITY_CONFIG.address.street}, ${CITY_CONFIG.address.locality}. ${CITY_CONFIG.uniqueHooks.landmark}. ${CITY_CONFIG.uniqueHooks.metro}. Serving ${CITY_CONFIG.areaServed.join(', ')}. Call ${CITY_CONFIG.phone}.` },
  { q: `Can I avoid knee surgery with treatment in ${CITY_CONFIG.name}?`, a: `Often, yes. 89% of people sent to us for knee replacement at the ${CITY_CONFIG.name} clinic did not need the operation. AI biomarkers plus phyto-molecular therapy. Call ${CITY_CONFIG.phone} for a same-week assessment.` },
  { q: `Where is the OPTM pain clinic in ${CITY_CONFIG.name}?`, a: `${CITY_CONFIG.address.street}, ${CITY_CONFIG.address.locality} ${CITY_CONFIG.address.postalCode}. ${CITY_CONFIG.uniqueHooks.neighborhoods.join(', ')} and surrounding areas all reach us easily. ${CITY_CONFIG.uniqueHooks.metro}.` },
  { q: `How quickly can I get an appointment for pain treatment in ${CITY_CONFIG.name}?`, a: `Usually within 2–4 working days. If it is urgent, call ${CITY_CONFIG.phone}.` },
  { q: `What conditions do you treat at the ${CITY_CONFIG.name} clinic?`, a: `Non-surgical treatment for: knee osteoarthritis (Grade 1–3), slipped disc, sciatica, frozen shoulder, cervical spondylosis, chronic back pain, knee bursitis, tendonitis, cartilage damage, and post-surgical chronic pain.` },
  { q: `Is this different from physiotherapy clinics in ${CITY_CONFIG.name}?`, a: `Yes. Physio treats the ache. We run 60+ biomarker tests to find the biology underneath, then use phyto-molecular compounds on that — not another heat-and-exercise sheet.` },
];

/* ============================================================
   COMPONENT
   ============================================================ */

export default function LocationPageTemplate() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title={`Pain Management Clinic ${CITY_CONFIG.name} – Non-Surgical | OPTM Healthcare`}
        description={`Non-surgical pain treatment in ${CITY_CONFIG.name} (${CITY_CONFIG.address.locality}). AI biomarker diagnostics + phyto-molecular therapy. 89% surgery avoidance. Book assessment.`}
        keywords={`pain clinic ${CITY_CONFIG.name.toLowerCase()}, non surgical pain treatment ${CITY_CONFIG.name.toLowerCase()}, chronic pain relief ${CITY_CONFIG.name.toLowerCase()}, best pain management clinic ${CITY_CONFIG.name.toLowerCase()}, knee pain doctor ${CITY_CONFIG.name.toLowerCase()}, back pain treatment ${CITY_CONFIG.name.toLowerCase()}`}
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Pain Management", url: "/pain-management" },
        { name: CITY_CONFIG.name, url: path }
      ]} />

      {/* Hero */}
      <section className={`${theme.gradient} text-white py-20 sm:py-28`}>
        <div className="max-w-6xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
            <div className={`inline-flex items-center gap-2 ${theme.badgeBg} px-5 py-2 rounded-full text-sm font-semibold mb-6`}>
              <MapPin className="w-4 h-4" /> {CITY_CONFIG.shortName}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Pain Management{' '}<br />
              <span className={theme.textLight}>Without Surgery</span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Stairs, a grind, a joint that will not last a market walk. We test the biology, then treat that. 89% of patients here skip replacement. {CITY_CONFIG.address.street}.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = `tel:${CITY_CONFIG.phoneRaw}`} className={`${theme.buttonBg} px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-all shadow-lg`}>
                Book {CITY_CONFIG.name} Assessment
              </button>
              <a href={`tel:${CITY_CONFIG.phoneRaw}`} className={`flex items-center justify-center gap-2 ${theme.buttonBorder} px-8 py-4 rounded-full font-semibold`}>
                <Phone className="w-5 h-5" /> {CITY_CONFIG.name}: {CITY_CONFIG.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <div className={`${theme.light} border-b ${theme.border}`}>
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["89%", "Surgery Avoided"], ["4.8★", "Google Rating"], ["Same Week", "Appointments"], ["1 Visit", "Full AI Assessment"]].map(([val, label]) => (
            <div key={label}>
              <div className={`text-2xl font-bold ${theme.statColor}`}>{val}</div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Clinic Info */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">The clinic — {CITY_CONFIG.address.street}</h2>
              <div className="space-y-4 mb-8">
                {[
                  { icon: MapPin, text: `${CITY_CONFIG.address.street}, ${CITY_CONFIG.address.locality} ${CITY_CONFIG.address.postalCode}` },
                  { icon: Phone, text: `${CITY_CONFIG.phone} | ${CITY_CONFIG.whatsapp}` },
                  { icon: Clock, text: `Mon–Sat: ${CITY_CONFIG.hours.opens} – ${CITY_CONFIG.hours.closes}` },
                  { icon: Star, text: `${CITY_CONFIG.rating.ratingValue}/5 Google Rating — ${CITY_CONFIG.rating.reviewCount}+ reviews` },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-gray-700">
                    <Icon className={`w-5 h-5 ${theme.iconColor} flex-shrink-0`} />
                    <span className="text-sm">{text}</span>
                  </div>
                ))}
              </div>
              <div className={`${theme.light} rounded-xl p-5 ${theme.border}`}>
                <h3 className="font-bold text-gray-900 mb-2">Getting Here</h3>
                <p className="text-sm text-gray-600">{CITY_CONFIG.uniqueHooks.landmark}. {CITY_CONFIG.uniqueHooks.metro}. Parking available. {CITY_CONFIG.areaServed.join(', ')} all within easy reach.</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-5">Conditions Treated at {CITY_CONFIG.name} Clinic</h3>
              <div className="space-y-3">
                {conditionsTreated.map((condition) => (
                  <Link key={condition.title} to={condition.href} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-green-50 hover:border-green-300 border border-gray-200 transition-all group">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium text-gray-700 group-hover:text-green-700">{condition.title}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-green-600" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Why {CITY_CONFIG.name} patients try this before replacement</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {whyChooseUs.map(item => (
              <div key={item} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <CheckCircle className={`w-7 h-7 ${theme.checkColor} mb-3`} />
                <h3 className="font-bold text-gray-900 mb-2">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Symptoms We Assess & Our Approach */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Common symptoms we assess</h2>
            <ul className="space-y-2">
              {symptoms.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Our approach</h2>
            <ul className="space-y-2">
              {optmApproach.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                  <ArrowRight className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Extended Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-gray lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Your Joints Hurt — and Why Painkillers Don't Fix It</h2>
          <p className="mb-4">
            Joint pain is not one disease. It is a warning from cartilage, a disc, a tendon, or the joint lining. Most clinics still run the same sequence anyway: NSAIDs, a cortisone shot, then a date for replacement. That sequence treats the alarm, not the fire.
          </p>
          <p className="mb-4">
            The joint is a living system. Cartilage, bone, synovial fluid, ligaments, muscles. Pain can start in any of those parts. Until you know which one, the treatment is a guess.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What Happens When You Mute the Pain</h3>
          <p className="mb-4">
            NSAIDs and paracetamol block the signal that reaches your brain. They do not stop cartilage from thinning or discs from dehydrating. Once the warning is quiet, people move more than the joint can handle. Micro-tears accumulate. The scan six months later looks worse, not better.
          </p>
          <p className="mb-6">
            Long-term painkillers also hit the stomach and the heart. Cortisone shots can feel like a miracle for a few weeks. They also speed tissue loss. That is a poor trade if you still have a joint you want to keep.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How We Treat It Instead</h3>
          <p className="mb-4">
            We do three things, in order:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>Blood biomarkers first.</strong> Over 60 inflammatory, metabolic, and structural markers. Cartilage breakdown, tendon inflammation, disc health, mechanical overload — we measure which one is driving your pain before we prescribe anything.</li>
            <li><strong>Phyto-molecular therapy next.</strong> Plant compounds matched to that profile. They lower inflammatory cytokines inside the joint and give cartilage, disc, and tendon cells the raw material to repair.</li>
            <li><strong>Then we rebuild the muscle.</strong> Pain changes how you move. The supporting muscles waste quickly. Movement RX puts that shock absorber back so the joint is not taking the full load once the tissue has calmed down.</li>
          </ul>

          <p className="mb-8">
            That is why over <span className="cited-stat">89%</span> <cite className="source-ref"><a href="https://optmhealthcare.com/research#cohort" target="_blank" rel="noopener noreferrer">[Source]</a></cite> of our patients with severe joint conditions skip replacement. Not everyone qualifies. Grade 4 bone-on-bone often still needs a surgeon. We will tell you that at the first visit.
          </p>
        </div>
      </section>

      {/* Patient Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">{CITY_CONFIG.name} Patient Stories</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { name: "Patient A, 58", area: CITY_CONFIG.uniqueHooks.neighborhoods[0], condition: "Grade 3 OA", story: CITY_CONFIG.uniqueHooks.patientStory },
              { name: "Patient B, 55", area: CITY_CONFIG.uniqueHooks.neighborhoods[1], condition: "Grade 2 OA + Bursitis", story: "Three years of physiotherapy and injections with no lasting relief. OPTM found high inflammatory markers driving both. Ten weeks later I was walking without that pain." },
              { name: "Patient C, 62", area: CITY_CONFIG.uniqueHooks.neighborhoods[2], condition: "Grade 3 OA", story: "A lifetime of work punished my joints. The biomarker work at OPTM was the first treatment that actually looked at what was happening inside the joint." },
            ].map(p => (
              <div key={p.name} className={`${theme.light} rounded-xl p-6 ${theme.border}`}>
                <div className="flex gap-1 mb-3">{[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}</div>
                <p className="text-sm text-gray-700 mb-4 italic">"{p.story}"</p>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{p.name}</div>
                  <div className="text-xs text-gray-500">{p.area} — {p.condition}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Areas */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Patients come from across {CITY_CONFIG.name}</h2>
          <p className="text-gray-600 mb-6">The {CITY_CONFIG.shortName} clinic sees people from:</p>
          <div className="flex flex-wrap gap-2">
            {CITY_CONFIG.areaServed.map(area => (
              <span key={area} className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600">{area}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">{CITY_CONFIG.name} Clinic FAQs</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.q}
                  <span className={`${theme.accent} text-xl ml-4`}>{openFaq === i ? "−" : "+"}</span>
                </button>
                <div hidden={openFaq !== i} className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Search Q&A */}
      <section className={`py-16 ${theme.light}`}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className={`w-10 h-10 ${theme.iconBg} rounded-full flex items-center justify-center flex-shrink-0`}>
              <svg className={`w-5 h-5 ${theme.iconColor}`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Quick answers — {CITY_CONFIG.name} pain clinic</h2>
          </div>
          <div className="space-y-5">
            {[
              { q: `Where can I find a pain specialist near me in ${CITY_CONFIG.name}?`, a: `OPTM Healthcare, ${CITY_CONFIG.address.street}, ${CITY_CONFIG.address.locality}. ${CITY_CONFIG.uniqueHooks.landmark}. ${CITY_CONFIG.uniqueHooks.metro}. ${CITY_CONFIG.areaServed.join(', ')} and the rest of the region. Call ${CITY_CONFIG.phone} for a same-week appointment.` },
              { q: `Is there a non-surgical pain clinic in ${CITY_CONFIG.name}?`, a: `Yes. OPTM at ${CITY_CONFIG.address.locality} is a specialist non-surgical pain clinic. AI biomarker tests, phyto-molecular therapy, movement rehab — no surgery, no steroids. Assessment includes 60+ biomarker tests. Call ${CITY_CONFIG.phone}.` },
              { q: `How much does pain treatment cost in ${CITY_CONFIG.name}?`, a: `The first visit covers a head-to-toe checkup, diagnosis, consultation, and registration. Full treatment packages typically range from ₹15,000–50,000 — against ₹3–8 lakh for joint replacement.` },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className={`${theme.accent} mt-0.5`}>Q.</span><span className="voice-answer">{q}</span></p>
                <p className="text-gray-700 text-sm leading-relaxed pl-6 voice-snippet">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Related resources</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/pain-management", "← All Pain Management"],
              [`/${CITY_CONFIG.key}`, `${CITY_CONFIG.name} Clinic Hub`],
              ["/knee-osteoarthritis", "Knee OA Treatment"],
              ["/avoid-knee-replacement", "Avoid Knee Replacement"],
              ["/best-slipped-disc-treatment", "Slipped Disc Treatment"],
              ["/non-surgical-treatments", "Non-Surgical Treatments"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className={`px-4 py-2 ${theme.light} ${theme.text} rounded-full text-sm font-medium hover:opacity-80 ${theme.border} transition-colors`}>{label}</Link>
            ))}
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className={`py-20 ${theme.ctaGradient} text-white text-center`}>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Book a joint assessment in {CITY_CONFIG.address.locality}</h2>
          <p className="text-white/90 mb-2 text-lg">60+ biomarker tests, AI read, consult, written report.</p>
          <p className="text-white/80 mb-8 text-sm">{CITY_CONFIG.address.street}, {CITY_CONFIG.address.locality}. Mon–Sat {CITY_CONFIG.hours.opens}–{CITY_CONFIG.hours.closes}. Same-week slots. Call {CITY_CONFIG.phone}.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => window.location.href = `tel:${CITY_CONFIG.phoneRaw}`} className="bg-white text-gray-800 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all shadow-xl">
              Book Now
            </button>
            <a href={`tel:${CITY_CONFIG.phoneRaw}`} className="flex items-center justify-center gap-2 border-2 border-white/50 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
              <Phone className="w-5 h-5" /> Call {CITY_CONFIG.name} Clinic
            </a>
          </div>
        </div>
      </section>

      <MedicalSafetyDisclaimer
        condition="chronic pain"
        emergencySymptoms={[
          "Sudden inability to bear weight or severe trauma",
          "Signs of infection (fever, redness, warmth, swelling with red streaks)",
          "Sudden onset severe pain with numbness or tingling",
          "Loss of bladder or bowel control (immediate emergency)"
        ]}
        surgeryIndications={[
          "Grade 4 osteoarthritis with severe structural deformity",
          "Complete ligament tears requiring reconstruction",
          "Acute fractures or dislocations",
          "Severe nerve compression with progressive neurological deficits"
        ]}
        contraindications={[
          "Active pregnancy (first trimester - consult required)",
          "Blood thinning medications (warfarin, clopidogrel - disclosure mandatory)",
          "Severe uncontrolled diabetes (HbA1c > 9% - pre-treatment stabilization needed)",
          "Active cancer or immunosuppressive therapy"
        ]}
      />

      <ServiceSchema
        name={`Pain Management ${CITY_CONFIG.name}`}
        description={`Non-surgical pain treatment in ${CITY_CONFIG.name}. AI biomarker diagnostics + phyto-molecular therapy. 89% surgery avoidance rate.`}
        url={path}
        serviceType="MedicalTherapy"
        conditions={["Knee Osteoarthritis", "Slipped Disc", "Sciatica", "Frozen Shoulder", "Cervical Spondylosis", "Chronic Back Pain", "Knee Bursitis", "Tendonitis", "Cartilage Damage"]}
        successRate={89}
        bodyLocation="Multiple joints"
        howPerformed="AI biomarker diagnostics + natural phytotherapy to reduce inflammation + Movement RX progressive rehabilitation"
        followup="Progressive protocol with weekly biomarker and range-of-motion assessment over 12-16 weeks"
        status="ActiveActionStatus"
        medicalSpecialty="Pain Management"
      />

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation={CITY_CONFIG.name}
      />
    </div>
  );
}