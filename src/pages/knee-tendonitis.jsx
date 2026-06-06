import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '@/components/MedicalAuthorByline';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Knee Tendonitis Treatment – OPTM Healthcare",
  "description": "Non-surgical treatment for patellar tendonitis (Jumper's Knee) and quadriceps tendonitis. Phyto-molecular therapy accelerates tendon healing without cortisone.",
  "about": { "@type": "MedicalCondition", "name": "Knee Tendonitis", "icd10Code": "M76.5" }
};

const faqs = [
  { q: "What's the difference between tendonitis and tendinopathy?", a: "Tendonitis implies acute inflammation; tendinopathy is a broader term covering chronic, degenerative tendon changes. Our protocol addresses both — targeting inflammation biomarkers and stimulating collagen repair." },
  { q: "Should I rest completely?", a: "Complete rest can weaken the tendon further. Our 'relative rest' + Movement RX approach keeps you active while systematically offloading the injured tendon to promote healing." },
  { q: "Will I need cortisone injections?", a: "No. Cortisone provides short-term relief but weakens tendon tissue long-term. Our phyto-molecular approach builds tendon resilience rather than degrading it." },
];

export default function KneeTendonitisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Tendonitis (Jumper's Knee) Treatment | OPTM Healthcare"
        description="Heal patellar and quadriceps tendonitis naturally. AI biomarker analysis + phyto-molecular therapy for faster tendon recovery — no steroids or surgery."
        keywords="knee tendonitis treatment, patellar tendonitis, jumpers knee treatment, quadriceps tendonitis, knee tendon pain natural treatment"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Knee Tendonitis", url: "/knee-tendonitis" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-600 to-amber-700 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Patellar & Quadriceps Tendon Recovery
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Jumper's Knee &<br />
              <span className="text-amber-200">Knee Tendonitis Healed</span>
            </h1>
            <p className="text-xl text-orange-100 max-w-3xl mx-auto mb-8">
              Chronic tendon pain doesn't respond to rest alone. Our tissue-repair protocol targets inflamed tendons at a cellular level — getting you back to activity faster and permanently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-lg">
                Book ₹990 Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Symptoms & Causes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Symptoms</h2>
            <div className="space-y-3">
              {["Sharp or aching pain just below the kneecap", "Pain increases during and after jumping, running, or squatting", "Stiffness after prolonged sitting", "Tenderness when pressing on the patellar tendon", "Gradual onset worsening over weeks or months"].map(s => (
                <div key={s} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Common Causes</h2>
            <div className="space-y-3">
              {["Repetitive jumping, running, or cycling (sports overuse)", "Sudden increase in training intensity", "Tight quadriceps or hamstrings increasing tendon load", "Muscle imbalances detected by our Bio-Musculo Index", "Inadequate recovery between training sessions"].map(c => (
                <div key={c} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatment */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Tendon Repair Protocol</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Tendon & Muscle Load Assessment", desc: "Biomarker testing identifies collagen turnover markers and muscle imbalances contributing to abnormal tendon stress." },
              { step: "02", title: "Collagen-Stimulating Phyto Therapy", desc: "Specific phyto-compounds (Type I collagen precursors, silica, anti-inflammatory botanicals) accelerate tendon matrix repair." },
              { step: "03", title: "Progressive Loading Rehab", desc: "Evidence-based eccentric loading protocols proven to reverse tendinopathy and restore full tensile strength." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-orange-50 rounded-2xl p-8 border border-orange-100">
                <div className="w-12 h-12 rounded-full bg-orange-600 text-white font-bold text-lg flex items-center justify-center mb-5">{step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">FAQs</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 flex justify-between items-center">
                  {faq.q} <span className="text-orange-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Silo */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "← All Knee Pain"], ["/knee-osteoarthritis", "Osteoarthritis"], ["/knee-bursitis", "Knee Bursitis"], ["/knee-cartilage-damage", "Cartilage Damage"], ["/non-surgical-treatments", "Non-Surgical Treatments"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-orange-50 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-100 border border-orange-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-orange-500 to-amber-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Tired of Tendon Pain Ruining Your Training?</h2>
          <p className="text-orange-100 mb-8">Book your ₹990 assessment and get a personalised tendon recovery plan.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-orange-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-xl">Book My Assessment</button>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalAuthorByline
          lastUpdated="2026-05-01"
          nextReviewDue="2026-08-01"
          readTime="4 min"
        />
      </div>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}