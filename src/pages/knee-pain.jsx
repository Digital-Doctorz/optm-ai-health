import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, CheckCircle, AlertCircle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

const conditions = [
  {
    title: "Knee Osteoarthritis",
    desc: "Cartilage breakdown causing bone-on-bone friction, pain, and stiffness. Affects 22.7% of adults over 40.",
    href: "/knee-osteoarthritis",
    color: "blue",
  },
  {
    title: "Knee Bursitis",
    desc: "Inflammation of fluid-filled sacs (bursae) cushioning the knee joint, causing localised swelling and tenderness.",
    href: "/knee-bursitis",
    color: "purple",
  },
  {
    title: "Knee Tendonitis",
    desc: "Overuse-related inflammation of the patellar or quadriceps tendon, commonly called 'Jumper's Knee'.",
    href: "/knee-tendonitis",
    color: "orange",
  },
  {
    title: "Knee Cartilage Damage",
    desc: "Focal or diffuse cartilage defects causing pain, locking, and long-term degeneration if untreated.",
    href: "/knee-cartilage-damage",
    color: "red",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Knee Pain Treatment – OPTM Healthcare",
  "description": "Comprehensive non-surgical knee pain treatment hub covering osteoarthritis, bursitis, tendonitis, and cartilage damage. Expert care across Delhi, Kolkata, Panchkula, and Mohali.",
  "about": { "@type": "MedicalCondition", "name": "Knee Pain" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" }
};

export default function KneePainHub() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Pain Treatment Without Surgery | OPTM Healthcare"
        description="Find the right non-surgical knee pain solution — from osteoarthritis to cartilage damage. OPTM's AI-guided protocols have helped 50,000+ patients avoid surgery."
        keywords="knee pain treatment, knee pain specialist, non-surgical knee treatment, knee osteoarthritis, knee bursitis, knee tendonitis, knee cartilage"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[{ name: "Knee Pain", url: "/knee-pain" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-blue-500/30 border border-blue-300/40 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Non-Surgical Knee Care
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Knee Pain Doesn't Have to<br />
              <span className="text-blue-200">Mean Surgery</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              89% of our knee patients avoided surgery entirely. Discover which condition is causing your pain and how we treat it — naturally and permanently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg"
              >
                Book ₹990 Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-blue-50 border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["89%", "Surgery Avoided"], ["50,000+", "Knee Patients"], ["35 Years", "Clinical Research"], ["3 Weeks", "Average Relief"]].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-blue-700">{val}</div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Condition Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What's Causing Your Knee Pain?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Different knee conditions need different treatments. Select your condition to learn about symptoms, root causes, and our targeted protocol.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {conditions.map((c) => (
              <Link key={c.href} to={c.href} className="group bg-white border border-gray-200 hover:border-blue-400 rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 mb-3">{c.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{c.desc}</p>
                <span className="inline-flex items-center gap-1 text-blue-600 font-semibold text-sm group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why OPTM */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why OPTM's Approach is Different</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "AI Biomarker Diagnostics", desc: "60+ biomarkers identify the true root cause — not just what an X-ray can show." },
              { title: "Phyto-Molecular Therapy", desc: "Plant-based compounds that regenerate tissue and reduce inflammation without steroids." },
              { title: "Movement RX", desc: "Personalised muscle-rebuilding protocols that restore joint stability permanently." }
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-md">
                <CheckCircle className="w-8 h-8 text-green-500 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Knee Content Hub — cluster pages */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Knee Health Knowledge Hub</h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">Deep-dive guides covering the most common questions about non-surgical knee treatment.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { href: "/knee-oa-reversal", title: "Can Knee Osteoarthritis Be Reversed?", desc: "Evidence-based answer + full 16-week reversal protocol.", tag: "OA Reversal" },
              { href: "/knee-cartilage-repair", title: "How to Regenerate Knee Cartilage", desc: "The science of cartilage regeneration using phyto-molecular therapy.", tag: "Cartilage" },
              { href: "/avoid-knee-replacement", title: "Avoid Knee Replacement: 5 Alternatives", desc: "Ranked by clinical effectiveness. Get a second opinion before surgery.", tag: "Surgery Avoidance" },
              { href: "/knee-pain-treatment-delhi", title: "Knee Pain Treatment in Delhi", desc: "South Extension clinic · AI diagnostics · same-week appointments.", tag: "Delhi" },
              { href: "/phytotherapy-knee-pain", title: "Phytotherapy for Knee Pain", desc: "How plant compounds outperform NSAIDs — the science and safety data.", tag: "Phytotherapy" },
              { href: "/KneeOsteoarthritis", title: "Knee OA — Full Clinical Guide", desc: "Symptoms, grades, root causes, OPTM's full treatment approach.", tag: "Clinical Guide" },
            ].map(({ href, title, desc, tag }) => (
              <Link key={href} to={href} className="group bg-white rounded-2xl p-6 border border-blue-100 hover:border-blue-400 hover:shadow-xl transition-all duration-300">
                <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-3">{tag}</span>
                <h3 className="font-bold text-gray-900 group-hover:text-blue-700 mb-2 leading-snug">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">{desc}</p>
                <span className="inline-flex items-center gap-1 text-blue-600 font-semibold text-sm group-hover:gap-2 transition-all">
                  Read Guide <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Silo Links */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Related Treatment Approaches</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/non-surgical-treatments", "Non-Surgical Treatments"],
              ["/regenerative-medicine", "Regenerative Medicine"],
              ["/patient-stories", "Patient Stories"],
              ["/avoid-knee-surgery-protocol", "Avoid Knee Surgery Protocol"],
              ["/AIPoweredDiagnosis", "AI-Powered Diagnosis"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="px-5 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors border border-blue-200">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Get a ₹990 AI Knee Assessment</h2>
          <p className="text-blue-100 mb-8 text-lg">Find out if your knee can heal without surgery — in a single visit.</p>
          <button onClick={() => setIsBookingModalOpen(true)} className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}