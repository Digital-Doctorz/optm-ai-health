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
  "name": "Knee Bursitis Treatment – OPTM Healthcare",
  "description": "Natural, non-surgical treatment for knee bursitis. Phyto-molecular therapy reduces bursal inflammation without steroids or aspiration.",
  "about": { "@type": "MedicalCondition", "name": "Knee Bursitis", "icd10Code": "M70.5" }
};

const faqs = [
  { q: "How is knee bursitis diagnosed at OPTM?", a: "We combine clinical examination with AI-guided biomarker analysis to assess inflammation markers (CRP, IL-6) and rule out septic bursitis or underlying OA." },
  { q: "Do you drain the bursa (aspiration)?", a: "Aspiration is reserved for cases of suspected septic bursitis. In most cases our anti-inflammatory phyto-molecular protocol resolves effusion without needles." },
  { q: "How long does recovery take?", a: "Acute bursitis typically improves within 2–4 weeks. Chronic or recurrent cases may take 6–10 weeks with the full protocol." },
];

export default function KneeBursitisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Bursitis Treatment Without Steroids | OPTM Healthcare"
        description="Natural non-surgical treatment for prepatellar, infrapatellar, and pes anserine bursitis. Plant-based anti-inflammatory therapy without cortisone injections."
        keywords="knee bursitis treatment, prepatellar bursitis, infrapatellar bursitis, pes anserine bursitis, knee bursitis natural treatment"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Knee Bursitis", url: "/knee-bursitis" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-700 to-purple-900 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              No Steroids · No Aspiration · No Surgery
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Knee Bursitis<br />
              <span className="text-purple-200">Treated Naturally</span>
            </h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto mb-8">
              Swollen, tender knee that doesn't improve? Bursitis responds exceptionally well to targeted phyto-molecular anti-inflammatory therapy — no cortisone required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all shadow-lg">
                Book ₹990 Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is it */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">What is Knee Bursitis?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Bursae are small fluid-filled sacs that cushion bones, tendons, and muscles around your joints. When they become inflamed — due to repetitive pressure, trauma, or infection — the result is bursitis: localised swelling, warmth, and often disabling pain.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The most common types affecting the knee are prepatellar (kneecap), infrapatellar (below kneecap), and pes anserine (inner side) bursitis. Each has a distinct root cause that our diagnostic protocol identifies.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">Symptoms to Watch For</h2>
              <div className="space-y-3">
                {["Localized swelling and puffiness over the kneecap", "Warmth and redness at the affected site", "Pain that worsens with kneeling or prolonged walking", "Stiffness after periods of rest", "Tenderness on direct pressure"].map(s => (
                  <div key={s} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Non-Surgical Bursitis Protocol</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Inflammation Profiling", desc: "Blood biomarkers (CRP, ESR, IL-6) precisely grade the level of bursal inflammation and rule out infection." },
              { step: "02", title: "Anti-Inflammatory Phyto Therapy", desc: "Curcumin, boswellia, and proteolytic enzyme compounds shown to reduce bursal effusion without steroid side effects." },
              { step: "03", title: "Load Management & Rehab", desc: "Activity modification guidance and progressive strengthening to prevent recurrence and protect surrounding structures." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-purple-50 rounded-2xl p-8 border border-purple-100">
                <div className="w-12 h-12 rounded-full bg-purple-600 text-white font-bold text-lg flex items-center justify-center mb-5">{step}</div>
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
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 flex justify-between items-center">
                  {faq.q} <span className="text-purple-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "← All Knee Pain"], ["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/knee-tendonitis", "Knee Tendonitis"], ["/knee-cartilage-damage", "Cartilage Damage"], ["/non-surgical-treatments", "Non-Surgical Treatments"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-100 border border-purple-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Stop Living Around Knee Pain</h2>
          <p className="text-purple-100 mb-8">Book your ₹990 assessment — biomarker profiling + expert consultation in one visit.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-purple-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all shadow-xl">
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