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
          <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <h2 id="quick-answers-heading" className="sr-only">Quick Answers About OPTM Delhi Pain Clinic</h2>
                <VoiceSearchQA
                  questions={[
                    { question: "What is the best non-surgical pain clinic in Delhi?", answer: "OPTM Healthcare South Extension. We treat knee, spine, and joint pain with AI biomarker diagnostics and phyto-molecular therapy — not painkillers or surgery as the first answer. 89% of knee OA patients (Grade 1–3) advised surgery avoided it (2019–2024 cohort)." },
                    { question: "Where is OPTM Delhi clinic located?", answer: "F-38, Block-F, South Extension-1, New Delhi 110049. Near AIIMS and INA metro stations. Accessible from South Delhi, Gurgaon, Noida, and Faridabad." },
                    { question: "What conditions does OPTM Delhi treat?", answer: "Non-surgical treatment for knee osteoarthritis, chronic back pain, slipped disc, sciatica, frozen shoulder, cervical spondylosis, and 30+ other conditions. All with AI diagnostics and natural therapy." },
                    { question: "How do I book an appointment at OPTM Delhi?", answer: "Call +91-11-4059-5555 or +91-8420-253-297. Same-week appointments available. Online booking also available on our website." }
                  ]}
                />
              </div>
            </div>
          </section>

          <div className="container mx-auto py-12 px-4">
            <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-3xl md:text-4xl font-bold mb-6 text-center">Why South Delhi Patients Choose OPTM</motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"><Award className="w-6 h-6 text-green-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">89% Knee OA Patients Avoid Surgery</h3>
                <p className="text-gray-600">In our 2019–2024 cohort of 1,000+ Grade 1–3 knee OA patients advised knee replacement, 89% avoided it through AI biomarker diagnostics and phyto-molecular therapy (OPTM internal audit). Grade 4 may require surgical evaluation.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"><Activity className="w-6 h-6 text-green-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">60+ Biomarker Diagnostics</h3>
                <p className="text-gray-600">India's deepest AI biomarker panel — 60+ markers — finds the molecular source of your pain, not just the ache you feel walking through South Ex.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"><Shield className="w-6 h-6 text-green-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">35+ Years of Research</h3>
                <p className="text-gray-600">Dr. Apurba Ganguly (PhD), Rose of Paracelsus Award recipient, has spent 35+ years on the biochemistry behind chronic pain — the work this clinic is built on.</p>
              </div>
            </div>

            {/* Local condition links - SEO-optimized for Delhi neighborhoods */}
            <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-3xl md:text-4xl font-bold text-center mb-8">Conditions We Treat at OPTM Delhi — Serving South Delhi & NCR</motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
              {[
                { name: "Knee Osteoarthritis", url: "/osteoarthritis-clinic", icon: Activity },
                { name: "Chronic Back Pain", url: "/chronic-back-pain-treatment-delhi", icon: Shield },
                { name: "Slipped Disc", url: "/best-slipped-disc-treatment", icon: Stethoscope },
                { name: "Frozen Shoulder", url: "/frozen-shoulder-therapy-delhi", icon: Users },
                { name: "Knee Joint Degeneration", url: "/knee-joint-degeneration-therapy", icon: Activity },
                { name: "Sciatica", url: "/sciatica-treatment-delhi", icon: Shield },
                { name: "Fibrosis & Massage Therapy", url: "/fibrosis-massage", icon: Stethoscope },
                { name: "Varicose Veins", url: "/varicose-vein-relief", icon: Users },
                { name: "PCOS", url: "/pcos-natural-treatment", icon: Activity },
                { name: "Urinary Incontinence", url: "/urinary-incontinence-clinic", icon: Shield },
                { name: "Knee Pain", url: "/knee-pain-treatment-delhi", icon: Stethoscope },
                { name: "Ankle & Heel Spur", url: "/clinic-for-ankle-heel-spur", icon: Users }
              ].map((condition, i) => (
                <Link key={i} to={condition.url} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition group">
                  <span className="text-gray-700 group-hover:text-green-700 font-medium">{condition.name}</span>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition flex-shrink-0" />
                </Link>
              ))}
            </div>

            {/* Trust signals */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 mb-12">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Visit Us in South Extension</h3>
                  <div className="space-y-2 text-gray-600">
                    <p className="flex items-center gap-2"><MapPin className="w-5 h-5 text-green-600 flex-shrink-0" /> F-38, Block-F, South Extension-1, New Delhi 110049</p>
                    <p className="flex items-center gap-2"><Phone className="w-5 h-5 text-green-600 flex-shrink-0" /> <a href="tel:+911140595555" className="hover:text-green-700 hover:underline">+91-11-4059-5555</a></p>
                    <p className="flex items-center gap-2"><Phone className="w-5 h-5 text-green-600 flex-shrink-0" /> <a href="tel:+918420253297" className="hover:text-green-700 hover:underline">+91-8420-253-297</a></p>
                    <p>Monday – Saturday, 10:00 AM – 7:00 PM (Sunday Closed)</p>
                  </div>
                  <p className="mt-4 text-gray-600">Easy from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, Green Park, Hauz Khas, and across Delhi NCR. Near AIIMS & INA Metro.</p>
                </div>
                <button onClick={() => setIsBookingModalOpen(true)} className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition text-center whitespace-nowrap">
                  Book Diagnostic Assessment
                </button>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100 h-80 bg-gray-50 flex items-center justify-center mb-16">
              <iframe
                title="OPTM Delhi South Extension Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.0926834164893!2d77.2177309!3d28.567087799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2425cf9a9ad%3A0xe51db686539e08fa!2sOPTM%20Healthcare!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Patient Success Stories - Local Delhi */}
            <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-3xl md:text-4xl font-bold text-center mb-8">Delhi Patients Who Avoided Surgery</motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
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
                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 text-green-600 mb-3">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-semibold">{story.condition}</span>
                  </div>
                  <p className="text-gray-600 mb-3 italic">"{story.quote}"</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{story.location}, Delhi</span>
                    <span className="text-green-600 font-medium">{story.result}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Section */}
            <section className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Frequently Asked Questions About OPTM Delhi</h2>
              <div className="space-y-4">
                {delhiFAQs.map((faq, i) => (
                  <details key={i} className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                      <span className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</span>
                      <span className="w-5 h-5 text-green-600 flex-shrink-0 group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
                    </summary>
                    <div className="px-5 pb-5"><p className="text-gray-600 leading-relaxed">{faq.answer}</p></div>
                  </details>
                ))}
              </div>
            </section>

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
          "telephone": "+91-11-4059-5555",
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