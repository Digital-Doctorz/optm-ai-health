import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '../components/MedicalAuthorByline';

const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "FAQPage"],
  "name": "Knee Osteoarthritis Treatment – OPTM Healthcare",
  "description": "Evidence-based, non-surgical knee osteoarthritis reversal. AI biomarker diagnostics identify the root cause. 89% of patients avoid surgery.",
  "about": { "@type": "MedicalCondition", "name": "Knee Osteoarthritis", "icd10Code": "M17.9" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "mainEntity": [
    { "@type": "Question", "name": "Can Grade 3 knee osteoarthritis really be reversed without surgery?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our phyto-molecular protocol has reversed Grade 1–3 OA in 89% of cases. Grade 4 with severe bone-on-bone contact may still require surgery — we'll tell you honestly at your first visit." } },
    { "@type": "Question", "name": "How soon will I see pain relief?", "acceptedAnswer": { "@type": "Answer", "text": "Most patients experience 40–60% pain reduction within 2–3 weeks of starting therapy. Full reversal typically takes 12–16 weeks." } },
    { "@type": "Question", "name": "Is this treatment safe alongside my current medications?", "acceptedAnswer": { "@type": "Answer", "text": "In most cases, yes. Our biomarker assessment flags any contraindications (blood thinners, uncontrolled diabetes). Full disclosure at booking is essential." } }
  ]
};

const faqs = [
  { q: "Can Grade 3 knee osteoarthritis really be reversed without surgery?", a: "Yes. Our phyto-molecular protocol has reversed Grade 1–3 OA in 89% of cases. Grade 4 with severe bone-on-bone contact may still require surgery — we'll tell you honestly at your first visit." },
  { q: "How soon will I see pain relief?", a: "Most patients experience 40–60% pain reduction within 2–3 weeks of starting therapy. Full reversal typically takes 12–16 weeks." },
  { q: "Is this treatment safe alongside my current medications?", a: "In most cases, yes. Our biomarker assessment flags any contraindications (blood thinners, uncontrolled diabetes). Full disclosure at booking is essential." },
];

export default function KneeOsteoarthritisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Osteoarthritis Treatment Without Surgery | OPTM Healthcare"
        description="Reverse Grade 1–3 knee osteoarthritis naturally. AI biomarker diagnostics + phyto-molecular therapy. 89% of 50,000+ patients avoided surgery. Delhi, Kolkata, and Panchkula."
        keywords="knee osteoarthritis treatment, knee OA reversal, non-surgical knee treatment, knee cartilage regeneration, avoid knee replacement"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Knee Osteoarthritis", url: "/knee-osteoarthritis" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-indigo-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Grade 1–3 OA Can Be Reversed
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Knee Osteoarthritis<br />
              <span className="text-blue-200">Treated Without Replacement</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              89% of patients told they needed knee replacement surgery avoided it through OPTM's AI-guided phyto-molecular protocol. Find out if your knee qualifies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg">
                Book ₹990 Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Symptoms */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Common Symptoms of Knee OA</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {["Pain while climbing stairs or standing up", "Morning stiffness lasting under 30 minutes", "Grinding or crunching sensation in the knee", "Swelling and warmth around the joint", "Reduced range of motion", "Pain worsening with activity and easing at rest"].map(s => (
              <div key={s} className="flex items-start gap-3 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 text-sm">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How We Reverse Knee OA in 3 Steps</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", color: "blue", title: "AI Biomarker Diagnostics", desc: "60+ biomarkers from a blood test reveal your muscle age, inflammation levels, and metabolic health — factors standard MRIs miss." },
              { step: "02", color: "green", title: "Phyto-Molecular Therapy", desc: "Targeted plant compounds stimulate cartilage regeneration, reduce synovial inflammation, and rebuild joint-supporting tissue." },
              { step: "03", color: "purple", title: "Movement RX", desc: "Personalised protocols rebuild quadriceps strength, restore proper joint alignment, and prevent recurrence." },
            ].map(({ step, color, title, desc }) => (
              <div key={step} className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100">
                <div className={`w-14 h-14 rounded-full bg-${color}-600 text-white font-bold text-xl flex items-center justify-center mx-auto mb-5`}>{step}</div>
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
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-center">
                  {faq.q}
                  <span className="text-green-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Explore related knee conditions</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "← All Knee Pain"], ["/knee-bursitis", "Knee Bursitis"], ["/knee-tendonitis", "Knee Tendonitis"], ["/knee-cartilage-damage", "Cartilage Damage"], ["/non-surgical-treatments", "Non-Surgical Treatments"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 border border-blue-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Before You Agree to Surgery, Get a Second Opinion</h2>
          <p className="text-blue-100 mb-8">For ₹990 — 40+ biomarker tests + expert consultation + personalised report.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
            Book My Assessment
          </button>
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