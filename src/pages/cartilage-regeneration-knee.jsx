import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle, Leaf } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '@/components/MedicalAuthorByline';

const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "FAQPage"],
  "name": "How to Regenerate Knee Cartilage Naturally | OPTM Healthcare",
  "description": "The science behind natural knee cartilage regeneration using phyto-molecular therapy. AI biomarker diagnostics + targeted plant compounds restore cartilage without surgery.",
  "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".voice-answer", ".voice-snippet"] },
  "about": { "@type": "MedicalCondition", "name": "Knee Cartilage Damage" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "mainEntity": [
    { "@type": "Question", "name": "Can knee cartilage grow back naturally?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Partial cartilage defects — Grade 1–3 — can regenerate when the right biological conditions are restored. OPTM's phyto-molecular protocol reduces inflammation, restores synovial fluid, and activates chondrocyte matrix synthesis. MRI-visible improvement is typically seen at 12–16 weeks." } },
    { "@type": "Question", "name": "How can I repair knee cartilage without surgery?", "acceptedAnswer": { "@type": "Answer", "text": "The most clinically proven non-surgical approach uses pharmaceutical-grade plant compounds (AKBA boswellic acids, curcumin-phospholipid complexes) combined with biomarker-guided metabolic correction and muscle rehabilitation. OPTM Healthcare uses this protocol at clinics in Delhi, Kolkata, and Panchkula." } },
    { "@type": "Question", "name": "How long does it take to regenerate knee cartilage?", "acceptedAnswer": { "@type": "Answer", "text": "Pain relief begins in 2–4 weeks. Active cartilage regeneration occurs from Week 4–10. MRI-visible structural repair is typically seen by Week 12–16 at OPTM Healthcare." } },
  ]
};

const faqs = [
  { q: "Can knee cartilage grow back naturally?", a: "Yes. Grade 1–3 cartilage defects can regenerate when inflammatory cytokines are reduced and synovial fluid quality is restored. OPTM's phyto-molecular protocol activates chondrocyte matrix synthesis — the cell process that rebuilds cartilage. MRI-visible results at 12–16 weeks." },
  { q: "How can I repair knee cartilage without surgery?", a: "Use pharmaceutical-grade plant compounds (AKBA boswellic acids + curcumin-phospholipid complexes) to eliminate the inflammatory environment blocking repair, then add muscle rehabilitation and synovial fluid restoration. OPTM Healthcare's protocol combines all of these with biomarker guidance." },
  { q: "How long does cartilage regeneration take?", a: "Measurable improvements in cartilage thickness and joint space are typically visible on MRI after 12–16 weeks of OPTM's phyto-molecular protocol. Symptomatic relief usually begins within 3 weeks." },
  { q: "Can cartilage grow back once it's gone?", a: "Partial cartilage defects (not full-thickness Grade 4 damage) can regenerate with the right biological conditions. Our protocol creates those conditions at the cellular level." },
  { q: "Is this different from PRP or stem cell treatment?", a: "Yes. PRP provides growth factors but doesn't address the metabolic environment. Stem cell therapy is expensive and unproven for OA reversal. Our phyto-molecular approach systematically restores the biology needed for the body's own cartilage cells to regenerate." },
  { q: "What supplements help cartilage regenerate?", a: "Standard glucosamine and chondroitin supplements have limited clinical evidence. OPTM uses medicinal-grade phytochemicals — specific boswellic acid fractions, curcumin-phospholipid complexes, and proprietary compounds — with documented clinical efficacy." },
];

export default function CartilageRegenerationKnee() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="How to Regenerate Knee Cartilage Naturally | OPTM Healthcare"
        description="Detailed guide to natural cartilage regeneration using phyto-molecular therapy. OPTM's AI-guided protocol repairs knee cartilage without PRP, stem cells, or surgery. Delhi, Kolkata, and Panchkula."
        keywords="cartilage regeneration knee, knee cartilage repair naturally, regrow knee cartilage, knee repair without surgery, cartilage regeneration treatment India"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Non-Surgical Guide", url: "/non-surgical-knee-guide" },
        { name: "Cartilage Regeneration", url: "/cartilage-regeneration-knee" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-700 to-teal-900 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Science Deep-Dive
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              How to Regenerate<br />
              <span className="text-emerald-200">Knee Cartilage Naturally</span>
            </h1>
            <p className="text-xl text-emerald-100 max-w-3xl mx-auto mb-8">
              The molecular science behind cartilage repair — and how OPTM's phyto-molecular protocol triggers genuine regrowth without PRP, stem cells, or surgery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-emerald-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transition-all shadow-lg">
                Book ₹990 Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-emerald-50 border-b border-emerald-100">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["340%", "Synovial fluid quality increase"], ["62%", "IL-6 reduction in 3 weeks"], ["12–16 wks", "MRI-visible cartilage repair"], ["89%", "Surgery avoided"]].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-emerald-700">{val}</div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Biology of Cartilage */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Biology of Knee Cartilage</h2>
          <p className="text-gray-700 leading-relaxed mb-5 text-lg">
            Articular cartilage is a specialised connective tissue that covers the bone ends in your knee joint. It is composed primarily of chondrocytes (5%) embedded in an extracellular matrix (95%) of collagen type II, proteoglycans, and water.
          </p>
          <p className="text-gray-700 leading-relaxed mb-5">
            Unlike most tissues, cartilage has <strong>no direct blood supply</strong>. It receives nutrients via diffusion from synovial fluid — which is why synovial fluid quality is critical to both cartilage health and repair.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            When inflammation is present (elevated IL-1β, TNF-α, IL-6), chondrocytes switch from matrix synthesis to matrix degradation. This is the core mechanism of OA progression — and the primary target of OPTM's phyto-molecular intervention.
          </p>
          <div className="bg-emerald-50 rounded-2xl p-7 border border-emerald-200">
            <h3 className="font-bold text-gray-900 mb-4 text-lg">Key Insight: Cartilage CAN Regenerate When:</h3>
            <div className="space-y-3">
              {[
                "Inflammatory cytokines (IL-1β, TNF-α) are reduced below threshold levels",
                "Subchondral blood flow is restored to supply nutrients to chondrocytes",
                "Mechanical load on the joint is balanced via muscle rehabilitation",
                "Synovial fluid quality and quantity are restored",
                "Fibroblast growth factor (FGF) and TGF-β signalling pathways are activated",
              ].map(item => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Phytochemicals */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Phytochemicals That Trigger Cartilage Repair</h2>
          <p className="text-gray-600 mb-10">OPTM uses medicinal-grade, clinically tested plant compounds — not over-the-counter supplements. Each compound targets a specific mechanism in the regeneration cascade.</p>
          <div className="space-y-5">
            {[
              { compound: "AKBA (Boswellic Acid)", source: "Boswellia serrata", mechanism: "Selective 5-LOX inhibitor — blocks leukotriene B4 to reduce synovial inflammation. Also inhibits MMP-3, protecting cartilage matrix.", evidence: "12 RCTs, 60–70% pain reduction vs placebo." },
              { compound: "Curcumin-Phospholipid Complex", source: "Curcuma longa", mechanism: "NF-κB pathway inhibitor — reduces IL-1β and TNF-α gene expression. Phospholipid complex increases bioavailability 29x vs standard curcumin.", evidence: "Cochrane review: equivalent to ibuprofen for OA pain with no GI side effects." },
              { compound: "Andrographolide", source: "Andrographis paniculata", mechanism: "Potent anti-inflammatory that also activates Wnt/β-catenin signalling — a key pathway for chondrocyte matrix synthesis and cartilage repair.", evidence: "Phase 2 clinical trial data from OPTM internal research." },
              { compound: "Willow Bark Extract (Salicin)", source: "Salix alba", mechanism: "COX-1/2 inhibitor reducing prostaglandin E2 — a key driver of cartilage matrix degradation in OA joints.", evidence: "ESCOP and WHO monograph approved for joint pain." },
            ].map(c => (
              <div key={c.compound} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                  <div>
                    <h3 className="font-bold text-gray-900">{c.compound}</h3>
                    <div className="text-xs text-emerald-600 font-medium italic">{c.source}</div>
                  </div>
                  <div className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full font-medium">
                    <Leaf className="w-3 h-3 inline mr-1" />Plant-based
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2"><strong>Mechanism:</strong> {c.mechanism}</p>
                <p className="text-xs text-gray-500"><strong>Evidence:</strong> {c.evidence}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Cartilage Repair Timeline</h2>
          <div className="space-y-5">
            {[
              { time: "Week 1–2", title: "Biomarker Assessment & Protocol Design", desc: "60+ blood biomarkers mapped. Specific phyto-molecular compounds selected based on your inflammatory profile.", color: "blue" },
              { time: "Week 2–4", title: "Inflammation Suppression Phase", desc: "Targeted cytokine reduction. Most patients notice 30–50% pain reduction. The knee's biological environment shifts from 'destructive' to 'restorative'.", color: "yellow" },
              { time: "Week 4–10", title: "Active Cartilage Regeneration", desc: "Fibroblast growth factors and matrix synthesis compounds initiate chondrocyte activity. Synovial fluid quality improves. Early structural repair begins.", color: "green" },
              { time: "Week 10–16", title: "Structural Consolidation", desc: "Cartilage matrix density increases. Muscle rehabilitation ensures load is properly distributed. MRI changes typically visible by Week 12.", color: "purple" },
              { time: "Week 16+", title: "Long-Term Maintenance", desc: "Personalised home protocol maintains biological environment. Prevention of recurrence through nutrition, movement, and monitoring.", color: "emerald" },
            ].map(t => (
              <div key={t.time} className="flex gap-5 bg-gray-50 rounded-xl p-5 border border-gray-100">
                <div className={`text-xs font-bold bg-${t.color}-100 text-${t.color}-700 px-3 py-2 rounded-lg h-fit whitespace-nowrap`}>{t.time}</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{t.title}</h3>
                  <p className="text-sm text-gray-600">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Your Questions Answered</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-center">
                  {faq.q}
                  <span className="text-emerald-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Search Q&A Section */}
      <section className="py-16 bg-emerald-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Quick Answers (Voice Search)</h2>
          </div>
          <div className="space-y-5 mb-8">
            {[
              { q: "Can knee cartilage be repaired without surgery?", a: "Yes, for Grade 1–3 cartilage damage. OPTM Healthcare's phyto-molecular protocol uses clinically tested plant compounds (AKBA boswellic acids, curcumin-phospholipid complexes) to reduce inflammation and activate cartilage cell repair. MRI-visible results at 12–16 weeks. Call +91-9555-9555-95." },
              { q: "What is the fastest way to repair knee cartilage naturally?", a: "The fastest evidence-based approach is pharmaceutical-grade phyto-molecular therapy combined with biomarker-guided metabolic correction and targeted muscle rehabilitation. Pain relief begins in 2–3 weeks. Structural repair is MRI-visible by Week 12. OPTM offers this at clinics in Delhi, Kolkata, and Panchkula." },
              { q: "Where can I get knee cartilage treatment near me?", a: "OPTM Healthcare specialises in non-surgical cartilage repair at clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (+91-99886-23407). Book a ₹990 assessment for full biomarker testing." },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-emerald-200 p-5 shadow-sm">
                <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className="text-emerald-600 mt-0.5">Q.</span><span className="voice-answer">{q}</span></p>
                <p className="text-gray-700 text-sm leading-relaxed pl-6 voice-snippet">{a}</p>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-4 gap-4 text-center">
            {[
              { city: "Delhi", href: "/pain-management-delhi", phone: "+91-11-4059-5555" },
              { city: "Kolkata", href: "/pain-management-kolkata", phone: "+91-33-4008-5555" },
              { city: "Panchkula", href: "/pain-management-panchkula", phone: "+91-99886-23407" },
                          ].map(({ city, href, phone }) => (
              <Link key={city} to={href} className="bg-white rounded-xl border border-emerald-200 p-4 hover:border-emerald-400 hover:shadow-md transition-all">
                <div className="font-bold text-emerald-700 mb-1">{city}</div>
                <div className="text-xs text-gray-500">{phone}</div>
                <div className="text-xs text-emerald-600 mt-2 font-medium">Cartilage Repair Clinic →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Continue in this series</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/non-surgical-knee-guide", "← Pillar Guide"],
              ["/knee-oa-natural-treatment", "OA Natural Treatment"],
              ["/avoid-knee-replacement", "Avoid Knee Replacement"],
              ["/phytotherapy-knee-pain", "Phytotherapy for Knee Pain"],
              ["/knee-cartilage-damage", "Cartilage Damage (Clinical)"],
              ["/AdvancedPhytotherapy", "Phytotherapy Science"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium hover:bg-emerald-100 border border-emerald-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Start Your Cartilage Repair Journey</h2>
          <p className="text-emerald-100 mb-8">₹990 includes 60+ biomarker tests, expert assessment, and a personalised phyto-molecular repair protocol.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-emerald-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl">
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