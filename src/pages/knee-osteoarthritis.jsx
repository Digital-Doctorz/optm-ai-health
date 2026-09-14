import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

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
  { q: "How is OPTM's protocol different from standard knee OA treatment?", a: "Standard care relies on painkillers (NSAIDs), physiotherapy, and eventual surgery. OPTM addresses the biological root cause — systemic inflammation, metabolic dysfunction, and muscle atrophy — using AI biomarker diagnostics to target the specific drivers of cartilage breakdown in your body." },
  { q: "Will I need to take supplements or medications long-term?", a: "The active treatment phase is 12–16 weeks. After that, most patients transition to a simplified maintenance protocol. Our goal is to restore your joint health so you need minimal ongoing intervention. Reassessment at 6 and 12 months guides tapering." },
  { q: "Can I continue my current physiotherapy while on this protocol?", a: "Yes, and we coordinate with your physiotherapist. However, standard PT exercises that load the knee may need modification during the early inflammation-suppression phase. OPTM prescribes a customised Movement RX that aligns with your biomarker profile and imaging findings." },
];

export default function KneeOsteoarthritisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Osteoarthritis Treatment Without Surgery | OPTM Healthcare"
        description="Reverse Grade 1–3 knee osteoarthritis naturally. AI biomarker diagnostics + phyto-molecular therapy. 89% of 10,000+ patients avoided surgery. Delhi, Kolkata, and Panchkula."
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
              Knee Osteoarthritis — Natural Reversal
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Osteoarthritis is not just "wear and tear." It is inflammation eating cartilage. Grade 1–3 can still be turned around. 89% of patients who were booked for replacement did not need it after this protocol. Grade 4 bone-on-bone is a different conversation — we will have it honestly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg">
                Book Assessment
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

      {/* Root Causes of Knee OA */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Why Knee Osteoarthritis Develops</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Chronic Low-Grade Inflammation", desc: "Not the swelling after a sprain. A slow drip of IL-1 and TNF-α that never switches off. Cartilage is digested month after month. We measure that load in blood." },
              { title: "Mechanical Overload & Malalignment", desc: "Extra body weight, bow legs, or an old meniscus injury. Contact force at the joint can hit 3–6 times body weight. Each kilogram lost takes about 4 kilograms off the knee." },
              { title: "Muscle Atrophy & Quadriceps Weakness", desc: "The quads are the shock absorber. Pain makes you use them less. They waste. Then every step hits cartilage instead of muscle." },
              { title: "Metabolic Syndrome & Insulin Resistance", desc: "High sugar, abdominal fat, and abnormal lipids keep the joint inflamed. This 'metabolic OA' is common and will not reverse on physio alone." },
              { title: "Oxidative Stress & Cellular Aging", desc: "Free radical damage piles up in chondrocytes. They stop maintaining the matrix. Antioxidant plant compounds can help those cells work again." },
              { title: "Genetic & Hormonal Factors", desc: "After menopause, OA risk rises because oestrogen had been protecting cartilage. Family history accounts for about 50% of OA risk. Knowing that early changes what we watch." },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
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

      {/* Extended Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-blue lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">OA Is Not Just a Worn-Out Hinge</h2>
          <p className="mb-4">
            For decades people were told knee osteoarthritis is "wear and tear" — an inevitable grind that ends in metal and plastic. That story sells replacements. It is also incomplete.
          </p>
          <p className="mb-4">
            OA is an inflammatory disease. The grinding you feel is the last chapter. Before that, cytokines, metabolic strain, and weak muscle have been eating the cartilage from the inside. The NIH describes osteoarthritis as a joint disease involving the whole joint — cartilage, bone, and lining — not a simple scratch on the surface. See <a href="https://www.niams.nih.gov/health-topics/osteoarthritis" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">NIAMS on osteoarthritis</a>.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The Cycle That Eats Cartilage</h3>
          <p className="mb-4">
            Healthy cartilage is a balance: some breakdown, some rebuild. In OA, Interleukin-1 and TNF-alpha flood the synovial fluid. They tell chondrocytes to stop building and to release MMPs — enzymes that chew the existing matrix.
          </p>
          <p className="mb-6">
            Fragments of that matrix float in the joint. The immune system treats them as debris. More inflammation. More enzymes. Unless you interrupt that chemistry, you arrive at bone-on-bone. Grade 4.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How We Interrupt It</h3>
          <p className="mb-4">
            Painkillers and gel injections do not do this. We do:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>Find your driver.</strong> 60+ blood markers. High inflammatory load? Insulin resistance (metabolic OA)? Quads so weak the joint takes every step? We measure it. We do not guess from the X-ray alone.</li>
            <li><strong>Turn the cytokines down.</strong> Concentrated boswellic acids and curcumin-phospholipid complexes. They reduce the chemical destruction of cartilage.</li>
            <li><strong>Give chondrocytes something to build with.</strong> Metabolic precursors so those cells can lay Type II collagen and proteoglycans again. That is how Grade 1–3 damage can reverse.</li>
            <li><strong>Rebuild the shock absorber.</strong> Profound quad weakness is common. Movement RX puts it back so the healing surface is not crushed on day one of walking.</li>
          </ul>
          
          <p className="mb-8">
            89% of our Grade 1–3 patients avoided replacement. Grade 4 with severe bone-on-bone contact may still need a surgeon. We will tell you which group you are in at visit one.
          </p>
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
                  <span className="text-green-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Search Q&A */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Quick Answers (Voice Search)</h2>
          </div>
          <div className="space-y-5 mb-8">
            {[
              { q: "Can knee osteoarthritis be reversed without surgery?", a: "Grade 1–3 knee OA can be reversed with the right protocol. OPTM's AI-guided phyto-molecular therapy targets the root causes — inflammation, metabolic dysfunction, and muscle weakness — with 89% of patients avoiding surgery. Grade 4 bone-on-bone typically requires surgical evaluation." },
              { q: "What is the fastest way to get relief from knee osteoarthritis pain?", a: "Pain relief begins within 2–3 weeks of starting OPTM's protocol through targeted anti-inflammatory compounds (curcumin-phospholipid, boswellic acids) and activity modification. Long-term reversal requires 12–16 weeks for structural repair to show on MRI." },
              { q: "Where can I get non-surgical knee OA treatment near me?", a: "OPTM Healthcare offers non-surgical knee OA treatment at clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (+91-99886-23407). Book an assessment for full biomarker and imaging evaluation." },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
                <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className="text-blue-600 mt-0.5">Q.</span><span className="voice-answer">{q}</span></p>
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
              <Link key={city} to={href} className="bg-white rounded-xl border border-blue-200 p-4 hover:border-blue-400 hover:shadow-md transition-all">
                <div className="font-bold text-blue-700 mb-1">{city}</div>
                <div className="text-xs text-gray-500">{phone}</div>
                <div className="text-xs text-blue-600 mt-2 font-medium">Knee OA Clinic →</div>
              </Link>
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
          <h2 className="text-3xl font-bold mb-4">Before You Agree to Replacement, Let Us Grade the Joint Properly</h2>
          <p className="text-blue-100 mb-8">60+ biomarker tests, imaging review, and a written answer: reversible, or surgical.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

