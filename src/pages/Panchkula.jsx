import React, { useState } from "react";
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import LocalBusinessSchema from '../components/LocalBusinessSchema';
import HeroSection from '../components/HeroSection';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Award, Shield, Activity } from 'lucide-react';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '../components/MedicalAuthorByline';
import AppointmentModal from '../components/AppointmentModal';
import { motion } from 'framer-motion';

const WhyChooseUsSection = React.lazy(() => import("../components/WhyChooseUsSection"));
const ProcessSection = React.lazy(() => import("../components/ProcessSection"));
const FAQSection = React.lazy(() => import("../components/FAQSection"));

export default function Panchkula() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Pain Management & Non-Surgical Joint Treatment Clinic in Panchkula | OPTM",
    "description": "Visit OPTM Healthcare in Panchkula for advanced non-surgical pain management, knee osteoarthritis reversal, and spine treatments using AI and phytotherapy.",
    "inLanguage": "en-IN",
    "keywords": "pain management clinic Panchkula, non surgical knee treatment Panchkula, slipped disc treatment Panchkula, joint pain doctor Panchkula"
  };

  return (
    <>
      <LocalBusinessSchema />
      <SEOOptimizer page={{ name: 'Panchkula', url: '/panchkula' }} customSchema={schema} />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Home", url: "/" },
        { name: "Panchkula Clinic", url: "/panchkula" }
      ]} />

      <div className="sr-only">
        <h1>Pain Management Clinic in Panchkula</h1>
        <p>Expert non-surgical treatments for knee pain, back pain, and joint issues at our state-of-the-art clinic in Panchkula.</p>
      </div>

      <div className="min-h-screen">
        <div itemScope itemType="https://schema.org/MedicalWebPage">
          <ErrorBoundary>
            <HeroSection 
              title="Best Pain Management Clinic in Panchkula"
              subtitle="Avoid surgery with our advanced phytotherapy and AI-based diagnostics. Get relief from knee, spine, and joint pain today."
            />
          </ErrorBoundary>
          
          <div className="container mx-auto py-12 px-4">
            <h2 className="text-3xl font-bold mb-6">Our Panchkula Clinic Location</h2>
            <p className="mb-6">Visit us at our Sector 11 clinic for a comprehensive diagnosis and customized treatment plan.</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-2xl text-gray-900 mb-4">OPTM Healthcare – Panchkula Clinic</h3>
                  <div className="space-y-4 text-gray-600">
                    <p className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                      <span>1003, Sector 11, Panchkula, Haryana 134109</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-purple-600 flex-shrink-0" />
                      <span>+91-172-456-7890</span>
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
                  title="OPTM Panchkula Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.737482813589!2d76.8584877!3d30.697669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f935fcd91c13d%3A0xeabff19fe99bbdbf!2sSector%2011%2C%20Panchkula%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-3xl md:text-4xl font-bold text-center mb-8">Why Choose OPTM Panchkula for Pain Treatment?</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Award className="w-6 h-6 text-purple-600" /></div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">89% Avoid Surgery</h3>
            <p className="text-gray-600">Our AI biomarker diagnostics and phyto-molecular therapy help 89% of Tricity patients avoid recommended surgeries for chronic pain conditions.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Activity className="w-6 h-6 text-purple-600" /></div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced AI Diagnostics</h3>
            <p className="text-gray-600">India's only clinic with 40+ biomarker diagnostic panels powered by AI — identifying metabolic causes of pain that standard Tricity clinics miss.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Shield className="w-6 h-6 text-purple-600" /></div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">45+ Years of Expertise</h3>
            <p className="text-gray-600">Led by Dr. Apurba Ganguly (PhD), Rose of Paracelsus Award recipient, with over four decades of clinical research in evidence-based phyto-molecular medicine.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Conditions Treated at OPTM Panchkula</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Pain Management", url: "/pain-management-panchkula" },
              { name: "Chronic Back Pain", url: "/chronic-back-pain-treatment-panchkula" },
              { name: "Slipped Disc", url: "/best-slipped-disc-treatment-panchkula" },
              { name: "Frozen Shoulder", url: "/frozen-shoulder-therapy-panchkula" },
              { name: "Knee Joint Degeneration", url: "/knee-joint-degeneration-therapy-panchkula" },
              { name: "Sciatica", url: "/sciatica-treatment-panchkula" },
              { name: "Rheumatoid Arthritis", url: "/rheumatoid-arthritis-relief-panchkula" }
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
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Visit OPTM Panchkula Clinic</h2>
              <div className="space-y-2 text-gray-600">
                <p className="flex items-center gap-2"><MapPin className="w-5 h-5 text-purple-600 flex-shrink-0" /> 1003 Sector 11, Panchkula – Serving Chandigarh, Zirakpur & Tricity</p>
                <p className="flex items-center gap-2"><Phone className="w-5 h-5 text-purple-600 flex-shrink-0" /> +91-172-456-7890</p>
                <p>Monday – Saturday, 10:00 AM – 7:00 PM</p>
              </div>
              <p className="mt-4 text-gray-600">Conveniently located in Sector 11, Panchkula, easily accessible from Chandigarh, Mohali, Zirakpur, Ambala, and the entire Tricity region.</p>
            </div>
            <button onClick={() => setIsBookingModalOpen(true)} className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition text-center whitespace-nowrap">
              Book ₹990 Assessment
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Frequently Asked Questions About OPTM Panchkula</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { q: "Where is OPTM Panchkula located?", a: "OPTM Panchkula is located at 1003 Sector 11, Panchkula, easily accessible from Chandigarh, Mohali, Zirakpur, Ambala, and the entire Tricity region. Free parking available." },
            { q: "What makes OPTM Panchkula different from other Tricity clinics?", a: "Unlike PGI Chandigarh (surgical focus) or local physiotherapy clinics, OPTM uses AI biomarker diagnostics with pharmaceutical-grade phyto-molecular therapy. We identify and treat the molecular root cause of pain — no shots, no drugs, no surgery." },
            { q: "Does OPTM Panchkula offer the same treatment as Delhi and Kolkata clinics?", a: "Yes — all OPTM clinics follow the same standardized evidence-based protocol. You receive identical quality AI diagnostics and phyto-molecular therapy across all locations." },
            { q: "How do I book an appointment at OPTM Panchkula?", a: "Book online by clicking the 'Book Assessment' button, or call us. We offer same-week appointments for most conditions." }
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

      <MedicalAuthorByline lastUpdated="2026-05-01" nextReviewDue="2026-08-01" readTime="3 min" />
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </>
  );
}
