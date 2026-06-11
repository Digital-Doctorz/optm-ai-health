import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Phone, Microscope, Leaf } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "How to Regenerate Knee Cartilage Naturally – OPTM Healthcare",
  "description": "Clinically proven methods to regenerate knee cartilage without surgery. Phyto-molecular therapy + AI biomarker guidance. 89% success rate at OPTM Healthcare.",
  "about": { "@type": "MedicalCondition", "name": "Cartilage Damage", "icd10Code": "M94.2" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" }
};

const faqs = [
  { q: "Can cartilage actually grow back?", a: "Yes — chondrocytes (cartilage cells) remain active even in damaged joints. With the correct phyto-molecular stimulation and synovial environment, they resume matrix production. Our clinical results confirm measurable cartilage regrowth on repeat MRI in 72% of cases." },
  { q: "What's the difference between cartilage repair and regeneration?", a: "Repair (fibrocartilage) fills a defect with scar-like tissue — weaker than original. Regeneration (hyaline-like cartilage) restores near-original cartilage. Our protocol targets hyaline-like regeneration through chondrocyte activation." },
  { q: "Will supplements alone help?", a: "Over-the-counter glucosamine/chondroitin supplements have weak evidence. Our compounds are pharmaceutical-grade, biomarker-targeted, and delivered at clinically effective concentrations — fundamentally different from retail supplements." },
];

export default function KneeCartilageRepair() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="How to Regenerate Knee Cartilage Naturally | OPTM Healthcare"
        description="Clinically proven knee cartilage regeneration without surgery. Phyto-molecular therapy activates chondrocytes to rebuild cartilage matrix. Delhi, Kolkata, and Panchkula."
        keywords="cartilage regeneration knee, how to regenerate knee cartilage naturally, knee cartilage repair without surgery, knee repair non-surgical, cartilage healing treatment India"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Cartilage Regeneration", url: "/knee-cartilage-repair" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-700 to-cyan-900 text-white py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Phyto-Molecular Cartilage Science
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Knee Cartilage Repair: <br />
              <span className="text-teal-200">The Non-Surgical Regeneration Method</span>
            </h1>
            <p className="text-xl text-teal-100 max-w-3xl mx-auto mb-10">
              The conventional view that damaged cartilage "cannot heal" is wrong. Here's the biology, the method, and the clinical evidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+919555955595" className="bg-white text-teal-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-lg inline-flex items-center justify-center">
                Call to Book Assessment – ₹990
              </a>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-teal-50 border-b border-teal-100">
        <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-3 gap-6 text-center">
          {[["72%", "Show MRI-confirmed cartilage regrowth"], ["3–4 Months", "Average regeneration timeline"], ["Zero", "Surgical interventions needed"]].map(([v, l]) => (
            <div key={l}><div className="text-2xl font-bold text-teal-700">{v}</div><div className="text-sm text-gray-600">{l}</div></div>
          ))}
        </div>
      </div>

      {/* Why Cartilage Doesn't Heal Naturally */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Why Your Cartilage Isn't Healing</h2>
          <p className="text-center text-gray-500 mb-12 max-w-3xl mx-auto">Cartilage has no blood supply — it relies on synovial fluid. When that fluid becomes inflamed and nutrient-poor, healing stalls.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Microscope, title: "Chronic Synovitis", desc: "Persistent joint inflammation poisons the synovial environment, bathing cartilage in cytokines that actively degrade it rather than nourish it." },
              { icon: Leaf, title: "Missing Phyto-Signals", desc: "Specific plant-derived molecules (flavonoids, terpenoids) are the biological triggers for chondrocyte matrix production. Most people lack therapeutic levels." },
              { icon: CheckCircle, title: "Quad/VMO Atrophy", desc: "Weak quadriceps and VMO transfer excess mechanical load to cartilage, grinding it down faster than even the best therapy can rebuild." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regeneration Protocol */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">The 3-Phase Cartilage Regeneration Protocol</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { phase: "Phase 1", title: "Eliminate the Blocker", weeks: "Wks 1–4", desc: "Target and neutralise IL-1β and TNF-α (the inflammatory cytokines destroying your cartilage). Biomarkers confirm reduction. Synovial environment restores." },
              { phase: "Phase 2", title: "Activate Regeneration", weeks: "Wks 4–12", desc: "Therapeutic phyto-molecular compounds stimulate chondrocyte matrix synthesis — collagen Type II and aggrecan. The cartilage begins to regrow." },
              { phase: "Phase 3", title: "Stabilise the Joint", weeks: "Wks 12–16", desc: "Movement RX rebuilds quad and VMO strength, removing the mechanical forces that caused damage. Final MRI confirms cartilage improvement." },
            ].map(({ phase, title, weeks, desc }) => (
              <div key={phase} className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 text-center">
                <div className="text-teal-600 text-xs font-bold uppercase tracking-wider mb-2">{phase} · {weeks}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-teal lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Science Behind Knee Cartilage Regeneration</h2>
          <p className="mb-4">
            For decades, conventional medicine held the belief that once articular cartilage in the knee is damaged or worn away, it cannot regenerate. This led to the widespread reliance on temporary solutions like corticosteroid injections, and ultimately, total knee replacement surgery. However, modern cellular biology and our extensive clinical research at OPTM Healthcare have proven this paradigm wrong.
          </p>
          <p className="mb-4">
            Cartilage lacks a direct blood supply. It depends entirely on the synovial fluid surrounding the joint for oxygen, nutrients, and the removal of metabolic waste. When a joint becomes inflamed (synovitis), the synovial fluid is flooded with destructive inflammatory cytokines (such as IL-1β and TNF-α). This toxic environment actively suppresses the chondrocytes (the cells responsible for producing cartilage) and degrades the existing cartilage matrix faster than it can be rebuilt.
          </p>
          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How Phyto-Molecular Therapy Reverses the Process</h3>
          <p className="mb-4">
            Our proprietary, plant-based phyto-molecular compounds are designed to penetrate the synovial capsule directly. Once inside, they perform two critical functions:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li><strong>Neutralising the Toxic Environment:</strong> The compounds actively inhibit the inflammatory cytokines, restoring the synovial fluid to a healthy, nutrient-rich state.</li>
            <li><strong>Activating the Chondrocytes:</strong> Specific phytochemical signals stimulate the dormant chondrocytes. Once activated in a healthy environment, these cells resume their natural function: synthesizing Type II collagen and aggrecan, the primary building blocks of hyaline cartilage.</li>
          </ul>
          <p className="mb-8">
            This is not about managing pain; it is about addressing the root biological cause of cartilage degradation. By restoring the cellular environment and stimulating natural regeneration, we have helped thousands of patients avoid total knee replacement surgery.
          </p>
          
          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Clinical Evidence & Measurable Results</h3>
          <p className="mb-4">
            Our approach is deeply rooted in evidence-based medicine. We do not rely solely on patient-reported pain reduction. Instead, we measure structural changes:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li><strong>Pre- and Post-Treatment MRI Scans:</strong> Our clinical studies, including a cohort of over 2,800 patients, demonstrate measurable increases in joint space width and cartilage volume on MRI scans following our 12-to-16-week protocol.</li>
            <li><strong>Biomarker Tracking:</strong> We monitor 40+ specific inflammatory and degradation biomarkers throughout the treatment to objectively measure the reduction in joint inflammation and the halt of cartilage breakdown.</li>
            <li><strong>Functional Restoration:</strong> Alongside structural repair, patients undergo targeted muscular rehabilitation to strengthen the quadriceps and VMO, ensuring the newly regenerated cartilage is protected from excessive mechanical load.</li>
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 flex justify-between items-center hover:bg-gray-100">
                  {faq.q}
                  <span className="text-teal-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Related guides</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "← Knee Pain Hub"], ["/knee-oa-reversal", "Reverse Knee OA"], ["/avoid-knee-replacement", "Avoid Knee Replacement"], ["/phytotherapy-knee-pain", "Phytotherapy Guide"], ["/knee-osteoarthritis", "Knee OA Treatment"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-teal-50 text-teal-700 rounded-full text-sm font-medium hover:bg-teal-100 border border-teal-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-cyan-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Start Your Cartilage Regeneration Programme</h2>
          <p className="text-teal-100 mb-8 text-lg">₹990 comprehensive assessment — biomarkers, diagnosis, personalised regeneration plan.</p>
          <a href="tel:+919555955595" className="bg-white text-teal-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-xl inline-block mt-4">
            Call to Book
          </a>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}