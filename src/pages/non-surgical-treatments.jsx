import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Non-Surgical Treatments – OPTM Healthcare",
  "description": "Complete guide to OPTM's non-surgical treatment portfolio for chronic joint and muscle pain. AI diagnostics, phyto-molecular therapy, and personalised rehab.",
  "about": { "@type": "MedicalTherapy", "name": "Non-Surgical Pain Management" }
};

const treatments = [
  { title: "AI Biomarker Diagnostics", desc: "60+ blood biomarkers — including muscle age, inflammatory cytokines, and metabolic markers — guide every treatment decision. No guessing." },
  { title: "Phyto-Molecular Therapy", desc: "Concentrated plant compounds targeting inflammation, cartilage repair, muscle regeneration, and pain reduction at a cellular level." },
  { title: "Bio-Musculo Index (BMI) Optimisation", desc: "Your biological muscle age vs. your chronological age. We reverse the gap using personalised nutritional and movement protocols." },
  { title: "Movement RX", desc: "Evidence-based progressive exercise programmes building joint stability, restoring biomechanics, and preventing recurrence." },
  { title: "Nutritional Therapy", desc: "Condition-specific nutrition protocols that change the inflammatory environment — the foundation all other treatments build on." },
  { title: "Advanced Fibrosis Management", desc: "Targeted manual and therapeutic techniques to break down scar tissue and restore tissue mobility in post-injury or post-surgical cases." },
];

export default function NonSurgicalTreatmentsHub() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Non-Surgical Pain Treatments | Complete Guide | OPTM Healthcare"
        description="Explore OPTM Healthcare's full range of non-surgical treatments for knee, spine, shoulder and joint pain. AI diagnostics, phyto-molecular therapy, and personalised rehab without surgery."
        keywords="non-surgical treatment, surgery alternative India, non-surgical knee treatment, non-surgical back pain, natural joint treatment, pain management without surgery"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[{ name: "Non-Surgical Treatments", url: "/non-surgical-treatments" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-700 to-emerald-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Complete Non-Surgical Care
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Treat the Root Cause.{' '}<br />
              <span className="text-green-200">Not Just the Symptom.</span>
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-8">
              Surgery treats structure. Our protocols treat biology. That's why 89% of patients who were told surgery was their only option — recovered without it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-lg">
                Book ₹990 Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Surgery vs OPTM */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Surgery vs. OPTM Non-Surgical Protocol</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-7">
              <h3 className="text-xl font-bold text-red-700 mb-5 flex items-center gap-2"><XCircle className="w-6 h-6" /> Conventional Surgery</h3>
              {["Weeks to months of painful recovery", "Significant risk of infection, blood clots, nerve damage", "Addresses structural damage — not underlying biology", "Up to 30% of patients experience persistent post-op pain", "Expensive with long work absence"].map(p => (
                <div key={p} className="flex items-start gap-3 mb-3">
                  <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{p}</span>
                </div>
              ))}
            </div>
            <div className="bg-green-50 border border-green-200 rounded-2xl p-7">
              <h3 className="text-xl font-bold text-green-700 mb-5 flex items-center gap-2"><CheckCircle className="w-6 h-6" /> OPTM Non-Surgical Protocol</h3>
              {["Pain relief within 2–3 weeks in most cases", "Zero surgical risk — fully non-invasive", "Targets the biological root cause of degeneration", "89% surgery-avoidance rate across 50,000+ patients", "Cost-effective with minimal disruption to daily life"].map(p => (
                <div key={p} className="flex items-start gap-3 mb-3">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Portfolio */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Treatment Portfolio</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatments.map(({ title, desc }) => (
              <div key={title} className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-green-300 hover:shadow-md transition-all">
                <CheckCircle className="w-7 h-7 text-green-500 mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Condition Links */}
      <section className="py-16 bg-green-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Conditions We Treat Without Surgery</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              ["/knee-pain", "Knee Pain"],
              ["/knee-osteoarthritis", "Knee Osteoarthritis"],
              ["/knee-bursitis", "Knee Bursitis"],
              ["/knee-tendonitis", "Knee Tendonitis"],
              ["/knee-cartilage-damage", "Knee Cartilage Damage"],
              ["/knee-osteoarthritis", "Advanced Knee OA"],
              ["/degenerative-disc-disease", "Degenerative Disc Disease"],
              ["/cervical-spondylosis", "Cervical Spondylosis"],
              ["/sciatica", "Sciatica"],
              ["/regenerative-medicine", "Regenerative Medicine →"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="flex items-center justify-between bg-white rounded-xl px-5 py-4 text-sm font-medium text-gray-800 hover:text-green-700 hover:border-green-400 border border-gray-200 transition-all shadow-sm hover:shadow-md">
                {label} <ArrowRight className="w-4 h-4 text-green-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Find Out if You Can Avoid Surgery</h2>
          <p className="text-green-100 mb-8 text-lg">₹990 for 40+ biomarker tests, expert consultation, and a personalised non-surgical plan.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-green-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}