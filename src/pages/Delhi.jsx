import React, { useState } from "react";
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import HeroSection from '../components/HeroSection';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Award, Shield, Activity } from 'lucide-react';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import AppointmentModal from '../components/AppointmentModal';
import { motion } from 'framer-motion';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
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

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <>
      <SEOOptimizer page={{ name: 'Delhi', url: '/delhi' }} customSchema={schema} />

      <div className="sr-only">
        <p>Pain Management Clinic in Delhi  South Extension</p>
        <p>Non-surgical care for knee pain, back pain, and joint problems at our South Extension-1 clinic in Delhi.</p>
      </div>

      <div className="min-h-screen">
        <div itemScope itemType="https://schema.org/MedicalWebPage">
          <ErrorBoundary>
            <HeroSection 
              seoH1Prefix="Delhi Pain Management Clinic: South Extension — "
              title="Pain Clinic in South Extension, Delhi"
              subtitle="If you have been told to live with knee, spine, or joint pain — or that surgery is next — come to F-38, South Extension-1. We test what is actually driving the pain, then treat that."
            />
          </ErrorBoundary>

          <BreadcrumbSchema breadcrumbs={[
            { name: "Home", url: "/" },
            { name: "Delhi Clinic", url: "/delhi" }
          ]} />

          {/* E-E-A-T Components for AI Search & Trust Signals */}
          <SpeakableSchema />

          {/* AI Search Optimized Quick Answers */}
          <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Delhi Pain Clinic</h2>
                <VoiceSearchQA
                  questions={[
                    { question: "What is the best non-surgical pain clinic in Delhi?", answer: "OPTM Healthcare South Extension. We treat knee, spine, and joint pain with AI biomarker diagnostics and phyto-molecular therapy — not painkillers or surgery as the first answer. 89% of patients told surgery was inevitable avoided it." },
                    { question: "Where is OPTM Delhi clinic located?", answer: "F-38, Block-F, South Extension-1, New Delhi 110049. Near AIIMS and INA metro stations. Accessible from South Delhi, Gurgaon, Noida, and Faridabad." },
                    { question: "What conditions does OPTM Delhi treat?", answer: "Non-surgical treatment for knee osteoarthritis, chronic back pain, slipped disc, sciatica, frozen shoulder, cervical spondylosis, and 30+ other conditions. All with AI diagnostics and natural therapy." },
                    { question: "How do I book an appointment at OPTM Delhi?", answer: "Call +91-11-4059-5555 or +91-8420-253-297. Same-week appointments available. Online booking also available on our website." }
                  ]}
                />
              </div>
            </div>
          </section>

          <div className="container mx-auto py-12 px-4">
            <h2 className="text-3xl font-bold mb-6">Our Delhi Clinic Location</h2>
            <p className="mb-6">We are at F-38, Block-F, South Extension-1. Come in for a proper work-up and a plan built around your joints, your workday, and how you actually live in Delhi.</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-2xl text-gray-900 mb-4">OPTM Healthcare – South Extension Clinic</h3>
                  <div className="space-y-4 text-gray-600">
                    <p className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                      <span>F-38, Block-F, South Extension-1, New Delhi 110049</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-purple-600 flex-shrink-0" />
                      <a href="tel:+911140595555" className="hover:text-purple-700 hover:underline">+91-11-4059-5555</a>
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="font-semibold text-gray-900 flex-shrink-0">Hours:</span>
                      <span>Monday – Saturday: 10:00 AM – 7:00 PM (Sunday Closed)</span>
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
                  title="OPTM Delhi South Extension Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.0926834164893!2d77.2177309!3d28.567087799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2425cf9a9ad%3A0xe51db686539e08fa!2sOPTM%20Healthcare!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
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

          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-3xl md:text-4xl font-bold text-center mb-8">Why South Delhi Patients Come to OPTM</motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Award className="w-6 h-6 text-purple-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">89% Avoid Surgery</h3>
                <p className="text-gray-600">AI biomarker tests and phyto-molecular therapy help 89% of our Delhi patients skip the surgeries they were told they needed for chronic pain.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Activity className="w-6 h-6 text-purple-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">60+ Biomarker Diagnostics</h3>
                <p className="text-gray-600">We run India's deepest AI biomarker panel — 60+ markers — to find the molecular source of your pain, not just the ache you feel walking through South Ex.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Shield className="w-6 h-6 text-purple-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">35+ Years of Research</h3>
                <p className="text-gray-600">Dr. Apurba Ganguly (PhD), Rose of Paracelsus Award recipient, has spent 35+ years on the biochemistry behind chronic pain — the work this clinic is built on.</p>
              </div>
            </div>
          </section>

          <section className="bg-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Conditions Treated at OPTM Delhi</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "Knee Osteoarthritis", url: "/osteoarthritis-clinic" },
                  { name: "Chronic Back Pain", url: "/chronic-back-pain-treatment" },
                  { name: "Slipped Disc", url: "/best-slipped-disc-treatment" },
                  { name: "Frozen Shoulder", url: "/frozen-shoulder-therapy" },
                  { name: "Knee Joint Degeneration", url: "/knee-joint-degeneration-therapy" },
                  { name: "Sciatica", url: "/sciatica-treatment" },
                  { name: "Fibrosis & Massage Therapy", url: "/fibrosis-massage" },
                  { name: "Varicose Veins", url: "/varicose-vein-relief" },
                  { name: "PCOS", url: "/pcos-natural-treatment" },
                  { name: "Urinary Incontinence", url: "/urinary-incontinence-clinic" },
                  { name: "Knee Pain", url: "/knee-pain-treatment" },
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
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Visit Us in South Extension</h2>
                  <div className="space-y-2 text-gray-600">
                    <p className="flex items-center gap-2"><MapPin className="w-5 h-5 text-purple-600 flex-shrink-0" /> South Extension Part 1, New Delhi 110049</p>
                    <p className="flex items-center gap-2"><Phone className="w-5 h-5 text-purple-600 flex-shrink-0" /> <a href="tel:+911140595555" className="hover:text-purple-700 hover:underline">+91-11-4059-5555</a></p>
                    <p>Monday – Saturday, 10:00 AM – 7:00 PM</p>
                  </div>
                  <p className="mt-4 text-gray-600">F-38, Block-F, South Extension-1. Easy from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and the rest of Delhi NCR. Call +91-11-4059-5555.</p>
                </div>
                <button onClick={() => setIsBookingModalOpen(true)} className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition text-center whitespace-nowrap">
                  Book Assessment
                </button>
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Frequently Asked Questions About OPTM Delhi</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {[
                { q: "Where is OPTM Delhi located?", a: "F-38, Block-F, South Extension-1, New Delhi 110049. Patients come from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and across Delhi NCR. Call +91-11-4059-5555." },
                { q: "What makes OPTM Delhi different from other pain clinics?", a: "Most Delhi clinics give painkillers, a physio sheet, or an injection. We run 60+ AI biomarker tests, then use pharmaceutical-grade phyto-molecular therapy on the molecular source of the pain. That is the difference." },
                { q: "Does OPTM Delhi accept insurance?", a: "We give detailed invoices and medical reports for insurance claims. Cover depends on your policy — check with your insurer about chronic pain treatment." },
                { q: "How do I book an appointment at OPTM Delhi?", a: "Click Book Assessment, or call +91-11-4059-5555. For most conditions we can see you the same week." }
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

        </div>
      </div>

      
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </>
  );
}

