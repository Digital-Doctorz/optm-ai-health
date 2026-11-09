import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Award, Shield, Activity } from 'lucide-react';
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import HeroSection from '../components/HeroSection';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import AppointmentModal from '../components/AppointmentModal';
import { motion } from 'framer-motion';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
const WhyChooseUsSection = React.lazy(() => import("../components/WhyChooseUsSection"));
const ProcessSection = React.lazy(() => import("../components/ProcessSection"));
const FAQSection = React.lazy(() => import("../components/FAQSection"));

export default function Kolkata() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Pain Management & Non-Surgical Joint Treatment Clinic in Kolkata | OPTM",
    "description": "Visit OPTM Healthcare in Kolkata for advanced non-surgical pain management, knee osteoarthritis reversal, and spine treatments using AI and phytotherapy.",
    "inLanguage": "en-IN",
    "keywords": "pain management clinic Kolkata, non surgical knee treatment Kolkata, slipped disc treatment Kolkata, joint pain doctor Kolkata"
  };

  return (
    <>
      <SEOOptimizer page={{ name: 'Kolkata', url: '/kolkata' }} customSchema={schema} />

      <div className="sr-only">
        <p>Pain Clinic Kolkata — Non-Surgical Pain Management in Gariahat | OPTM</p>
        <p>OPTM Healthcare is a pain clinic in Gariahat, Kolkata. We treat back pain, knee pain, neck pain, and slipped discs without surgery at 145 Rash Behari Avenue.</p>
      </div>

      <div className="min-h-screen">
        <div itemScope itemType="https://schema.org/MedicalWebPage">
          <ErrorBoundary>
            <HeroSection
              seoH1Prefix="Kolkata Pain Management Clinic: Gariahat — "
              title="Your Local Knee & Joint Relief — No Surgery, Just Science"
              subtitle="We read your blood markers, then treat the chemistry driving the pain. Find out why your joints are hurting before you even step outside."
            />
          </ErrorBoundary>

          {/* E-E-A-T Components for AI Search & Trust Signals */}
          <SpeakableSchema />

          {/* AI Search Optimized Quick Answers */}
          <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
                <h2 id="quick-answers-heading" className="sr-only">Quick Answers About OPTM Kolkata</h2>
              <div className="max-w-3xl mx-auto">
                <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Kolkata Pain Clinic</h2>
                <VoiceSearchQA
                  questions={[
                    { question: "What is the best non-surgical pain clinic in Kolkata?", answer: "OPTM Healthcare Gariahat. We treat knee, spine, and joint pain with AI biomarker diagnostics and phyto-molecular therapy — not painkillers or surgery as the first answer. 89% of patients told surgery was inevitable avoided it." },
                    { question: "Where is OPTM Kolkata clinic located?", answer: "145 Rash Behari Avenue, Gariahat, Kolkata 700029. Near Gariahat Crossing. Accessible from Ballygunge, Dhakuria, Tollygunge, Jadavpur, and Lake Gardens." },
                    { question: "What conditions does OPTM Kolkata treat?", answer: "Non-surgical treatment for knee osteoarthritis, chronic back pain, slipped disc, sciatica, frozen shoulder, cervical spondylosis, and 30+ other conditions. All with AI diagnostics and natural therapy." },
                    { question: "How do I book an appointment at OPTM Kolkata?", answer: "Call +91-33-4008-5555. Same-week appointments available. Online booking also available on our website." }
                  ]}
                />
              </div>
            </section>

          <div className="container mx-auto py-12 px-4">
            <div className="max-w-4xl mx-auto text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">A Pain Clinic in Gariahat That Names the Cause</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Most people who walk into our Gariahat clinic have already seen two or three doctors. Painkillers. A week of physiotherapy. Sometimes a surgery date they do not want. OPTM Healthcare is a <strong>pain clinic Kolkata</strong> patients use when they want the cause treated, not masked. We do non-surgical <strong>back pain treatment Kolkata</strong> work, <strong>knee pain specialist Kolkata</strong> care, <strong>neck pain doctor Kolkata</strong> consults, and <strong>slipped disc treatment Kolkata</strong> — using AI biomarker diagnostics and phyto-molecular therapy.
              </p>
            </div>
            <h2 className="text-3xl font-bold mb-6">Our Kolkata Clinic Location</h2>
            <p className="mb-6">Come to 145 Rash Behari Avenue, Gariahat. We map what is happening in your joints and muscles, then set a plan you can follow.</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-2xl text-gray-900 mb-4">OPTM Healthcare – Gariahat Clinic</h3>
                  <div className="space-y-4 text-gray-600">
                    <p className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                      <span>145, Rash Behari Avenue, Gariahat, Kolkata 700029</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-purple-600 flex-shrink-0" />
                      <a href="tel:+913340085555" className="hover:text-purple-700 hover:underline">+91-33-4008-5555</a>
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="font-semibold text-gray-900 flex-shrink-0">Hours:</span>
                      <span>Monday – Saturday: 10:00 AM – 8:00 PM (Sunday Closed)</span>
                    </p>
                  </div>
                </div>
                <div className="mt-8">
                  <button onClick={() => setIsBookingModalOpen(true)} className="w-full sm:w-auto bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition text-center">
                    Schedule Diagnostic Consultation
                  </button>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100 h-80 bg-gray-50 flex items-center justify-center">
                <iframe
                  title="Pain Clinic Kolkata Map — OPTM Gariahat Back Pain & Knee Pain Treatment"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.2443026367375!2d88.3653155!3d22.5137592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0276a16eb88383%3A0xc48deee3839217e1!2sOPTM%20Healthcare!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><WhyChooseUsSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><ProcessSection /></ErrorBoundary></React.Suspense></div>
          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><FAQSection /></ErrorBoundary></React.Suspense></div>
        </div>
      </div>

      <BreadcrumbSchema breadcrumbs={[
        { name: "Home", url: "/" },
        { name: "Kolkata Clinic", url: "/kolkata" }
      ]} />
        <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-3xl md:text-4xl font-bold text-center mb-8">Why Kolkata Patients Choose OPTM Healthcare</motion.h2>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-3xl md:text-4xl font-bold text-center mb-8">Why South Kolkata Patients Come to Gariahat</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Award className="w-6 h-6 text-purple-600" /></div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Non-Surgical Excellence</h3>
            <p className="text-gray-600">89% of our Kolkata patients avoid the surgeries they were told they needed. We use AI biomarker diagnostics and phyto-molecular therapy — not another round of painkillers.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Activity className="w-6 h-6 text-purple-600" /></div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">AI Diagnostics From Your Blood</h3>
            <p className="text-gray-600">India's only clinic with 60+ biomarker diagnostic panels powered by AI. We look for metabolic causes of pain that a standard X-ray in Kolkata often misses.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Shield className="w-6 h-6 text-purple-600" /></div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">35+ Years of Expertise</h3>
            <p className="text-gray-600">Led by Dr. Apurba Ganguly (PhD), Rose of Paracelsus Award recipient, with over 35 years of clinical research in phyto-molecular medicine. The work is measured. It is not guesswork.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Conditions Treated at OPTM Kolkata</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Knee Osteoarthritis", url: "/kolkata-osteoarthritis-clinic" },
              { name: "Chronic Back Pain", url: "/chronic-back-pain-treatment" },
              { name: "Slipped Disc", url: "/best-slipped-disc-treatment" },
              { name: "Frozen Shoulder", url: "/frozen-shoulder-therapy" },
              { name: "Knee Joint Degeneration", url: "/knee-joint-degeneration-therapy" },
              { name: "Pain Management", url: "/kolkata" },
              { name: "Sciatica", url: "/sciatica-treatment" },
              { name: "Fibrosis & Massage Therapy", url: "/fibrosis-massage" },
              { name: "Varicose Veins", url: "/varicose-vein-relief" },
              { name: "PCOS", url: "/pcos-natural-treatment" },
              { name: "Urinary Incontinence", url: "/urinary-incontinence-clinic" },
              { name: "Ankle & Heel Spur", url: "/clinic-for-ankle-heel-spur" }
            ].map((condition, i) => (
              <Link key={i} to={condition.url} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
                <span className="text-gray-700 group-hover:text-purple-700 font-medium">{condition.name}</span>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Visit OPTM Kolkata Clinic</h2>
              <div className="space-y-2 text-gray-600">
                <p className="flex items-center gap-2"><MapPin className="w-5 h-5 text-purple-600 flex-shrink-0" /> 145, Rash Behari Avenue, Gariahat – a short ride from Ballygunge, Tollygunge, Jadavpur & Lake Gardens</p>
                <p className="flex items-center gap-2"><Phone className="w-5 h-5 text-purple-600 flex-shrink-0" /> <a href="tel:+913340085555" className="hover:text-purple-700 hover:underline">+91-33-4008-5555</a></p>
                <p>Monday – Saturday, 10:00 AM – 8:00 PM</p>
              </div>
              <p className="mt-4 text-gray-600">We sit on Rash Behari Avenue in Gariahat. Patients come from Ballygunge, Tollygunge, Jadavpur, Lake Gardens, and the rest of Kolkata and West Bengal.</p>
            </div>
            <button onClick={() => setIsBookingModalOpen(true)} className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition text-center whitespace-nowrap">
              Book Assessment
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Frequently Asked Questions About OPTM Kolkata</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { q: "Is OPTM the best pain clinic in Kolkata for treatment without surgery?", a: "If you want non-surgical care, this is a strong option. OPTM Healthcare is a pain clinic in Gariahat. We treat low back pain, neck pain, knee osteoarthritis, and slipped discs without surgery, drugs, or injections — AI biomarker diagnostics plus phyto-molecular therapy. Published cohort data shows 89% of patients avoided knee replacement surgery." },
            { q: "Where is OPTM Kolkata located?", a: "145, Rash Behari Avenue, Gariahat. You can reach us from Ballygunge, Tollygunge, Jadavpur, Lake Gardens, and most of South Kolkata. Patients also travel from the rest of West Bengal and neighbouring states." },
            { q: "What makes OPTM Kolkata different from other pain clinics in the city?", a: "Daradia focuses on injections. Samobathi focuses on physiotherapy. We use AI biomarker diagnostics with phyto-molecular therapy — no injections, no drugs, no surgery. We treat the molecular cause, not only the symptom." },
            { q: "Does OPTM Kolkata offer the same treatment as the Delhi clinic?", a: "Yes. All OPTM clinics follow the same protocol. You get the same AI diagnostics and phyto-molecular therapy in Delhi, Kolkata, or Panchkula." },
            { q: "How do I book an appointment at OPTM Kolkata?", a: "Click Book Assessment on this page, or call +91-33-4008-5555. Same-week appointments are usually available." }
          ].map((faq, i) => (
            <details key={i} className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                <span className="text-lg font-semibold text-gray-900 pr-4">{faq.q}</span>
                <span className="w-5 h-5 text-purple-600 flex-shrink-0 group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
              </summary>
              <div className="px-5 pb-5"><p className="text-gray-600 leading-relaxed">{faq.a}</p></div>
            </details>
          ))}
        </div>
      </section>

      
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </>
  );
}

