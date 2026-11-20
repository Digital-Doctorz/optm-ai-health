import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import PageSchema from '../components/PageSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getColorClasses } from '../lib/color-classes';
import { useLanguage } from '@/components/hooks/useLanguage';
const PAAItem = ({ q, a, color = "green" }) => {
  const [open, setOpen] = useState(false);
  const accent = color === "blue" ? "text-blue-600" : color === "orange" ? "text-orange-600" : "text-green-600";
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <button onClick={() => setOpen(!open)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-start gap-4">
        <span className="leading-snug">{q}</span>
        <span className={`${accent} text-xl flex-shrink-0 mt-0.5`}>{open ? "âˆ’" : "+"}</span>
      </button>
      {open && <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{a}</div>}
    </div>
  );
};

const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "FAQPage"],
  "name": "Can Knee Osteoarthritis Be Reversed Without Surgery? | OPTM Healthcare",
  "description": "Clinical evidence that Grade 1–3 knee osteoarthritis can be reversed naturally with AI biomarker diagnostics and phyto-molecular therapy. 89% surgery avoidance rate.",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".voice-answer", ".voice-snippet"]
  },
  "about": { "@type": "MedicalCondition", "name": "Knee Osteoarthritis", "icd10Code": "M17.9" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "mainEntity": [
    { "@type": "Question", "name": "Can knee osteoarthritis be reversed naturally?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Grade 1 and Grade 2 knee osteoarthritis is highly reversible (96–99% at OPTM). Grade 3 OA reverses in 89% of cases using phyto-molecular therapy, AI biomarker diagnostics, and targeted rehabilitation. Only Grade 4 bone-on-bone OA may require surgical intervention." } },
    { "@type": "Question", "name": "What is the best natural treatment for knee arthritis?", "acceptedAnswer": { "@type": "Answer", "text": "The most effective natural treatment for knee arthritis is phyto-molecular therapy — pharmaceutical-grade plant compounds that reduce inflammatory cytokines and stimulate cartilage regeneration. Combined with biomarker diagnostics and muscle rehabilitation at OPTM, this achieves 89% surgery avoidance." } },
    { "@type": "Question", "name": "Where can I get natural knee arthritis treatment near me in India?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Healthcare offers natural knee arthritis treatment at clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Book an assessment at +91-9555-9555-95." } },
  ]
};

const faqs = [
  { q: "Can knee osteoarthritis be reversed naturally?", a: "Yes. Grade 1 and 2 OA are highly reversible (96–99% at OPTM). Grade 3 reverses in 89% of cases. OPTM uses phyto-molecular therapy, AI biomarker diagnostics, and targeted muscle rehabilitation to achieve this." },
  { q: "What is the best natural treatment for knee arthritis?", a: "Pharmaceutical-grade phyto-molecular therapy — specifically boswellic acid fractions and curcumin phospholipid complexes — combined with biomarker-guided metabolic correction. This is not herbal supplementation; these are clinically validated plant compounds at therapeutic doses." },
  { q: "Where can I get natural knee arthritis treatment near me?", a: "OPTM Healthcare has non-surgical knee clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Call +91-82769-95388 or book an assessment online." },
  { q: "Is it scientifically proven that knee osteoarthritis can reverse?", a: "Yes. Multiple peer-reviewed studies confirm cartilage has regenerative capacity when inflammation is controlled and the right biological environment is restored. OPTM's phyto-molecular protocol creates that environment." },
  { q: "What does 'natural treatment' mean at OPTM?", a: "We use highly concentrated, clinically tested plant-based compounds — not herbal teas or supplements. These are medicinal-grade phyto-molecular formulations targeting specific inflammatory and regenerative pathways." },
  { q: "How do I know if my OA grade qualifies for natural reversal?", a: "Grade 1 and 2 are highly reversible. Grade 3 reverses in 89% of our patients. Grade 4 (complete bone-on-bone contact on imaging) may require surgery — we assess this at the first visit." },
  { q: "What if I've already tried physiotherapy and painkillers?", a: "Most of our patients have. Physiotherapy alone doesn't address the metabolic dysfunction driving cartilage breakdown. Our biomarker panel identifies what physio missed." },
  { q: "How much does osteoarthritis natural treatment near me cost in Kolkata?", a: "Cost depends on your OA grade and the length of your protocol. Your first assessment at our Gariahat clinic includes a 60+ biomarker panel and imaging review, so we can quote an honest, personalised plan. Call +91-82769-95388 for current fees." },
  { q: "What is the best osteoarthritis natural treatment near me in Kolkata?", a: "For Grade 1–3 knee OA, the most evidence-backed non-surgical approach combines pharmaceutical-grade phyto-molecular therapy — AKBA boswellic acids and curcumin-phospholipid complexes — with 60+ biomarker diagnostics and targeted rehabilitation. At OPTM's Gariahat clinic this achieves 89% surgery avoidance." },
  { q: "How long does osteoarthritis natural treatment take?", a: "Most patients notice 30–50% pain reduction within 3 weeks. Grade 1–2 OA typically reaches full reversal in 8–14 weeks; Grade 3 needs 12–16 weeks on the complete protocol. Your biomarker report at the first visit gives a personalised timeline." },
  { q: "Is osteoarthritis natural treatment safe?", a: "OPTM's protocol uses clinically tested, pharmaceutical-grade plant compounds and avoids surgery and steroids. A 60+ biomarker panel guides treatment so your response can be monitored and adjusted safely. Suitability is confirmed at your first assessment." },
  { q: "Which Kolkata areas does OPTM natural knee OA treatment serve?", a: "Our Gariahat clinic treats patients from across Kolkata, including Salt Lake, New Town, Ballygunge, Esplanade and Howrah. Searchers in these neighbourhoods can book the same biomarker-led assessment at +91-82769-95388." },
];

export default function KneeOANaturalTreatment() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Can Knee Osteoarthritis Be Reversed Naturally? | OPTM Healthcare"
        description="Clinical evidence shows Grade 1–3 knee OA can be reversed with phyto-molecular therapy. 89% of the documented 1,000+ patient knee cohort (2019–2024) avoided surgery. AI biomarker diagnostics available in Delhi, Kolkata, and Panchkula."
        keywords="knee osteoarthritis natural treatment, reverse knee arthritis naturally, knee OA reversal, non-surgical osteoarthritis treatment, natural knee arthritis cure India"
        schemaData={schema}
      />
      <PageSchema
        type="MedicalWebPage"
        datePublished="2024-02-01"
         dateModified=""
        breadcrumbs={[
          { name: "Knee Pain", url: "/knee-pain" },
          { name: "Non-Surgical Guide", url: "/non-surgical-knee-guide" },
          { name: "Knee OA Natural Treatment", url: "/knee-oa-natural-treatment" }
        ]}
        faqs={faqs.map(f => ({ q: f.q, a: f.a }))}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Non-Surgical Guide", url: "/non-surgical-knee-guide" },
        { name: "Knee OA Natural Treatment", url: "/knee-oa-natural-treatment" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-indigo-900 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Clinical Evidence-Based Article
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Can Knee Osteoarthritis{' '}<br />
              <span className="text-blue-200">Be Reversed Without Surgery?</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Short answer: yes — for Grade 1, 2, and most Grade 3. Grade 4 bone-on-bone is a different conversation. Here is the biology, the grades, and what we actually do.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg">
                {t('footer.callToBookAssessment')}
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> {t('footer.callNow')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Answer-first featured snippet block — targets "osteoarthritis natural treatment near me" */}
      <section className="py-14 bg-blue-50 border-b border-blue-100">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-5">What is osteoarthritis natural treatment near me?</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Osteoarthritis natural treatment near me means a non-surgical, biomarker-led plan that reduces inflammation and rebuilds cartilage using pharmaceutical-grade plant compounds — not steroids or surgery. At OPTM&apos;s Gariahat clinic in Kolkata, a 60+ marker blood panel and imaging review identify the root cause before a personalised phyto-molecular protocol begins.
          </p>
          <ul className="space-y-3 mb-7">
            {[
              'A 60+ biomarker blood panel pinpoints the inflammatory and metabolic drivers of your OA.',
              'Pharmaceutical-grade phyto-molecular compounds calm cytokines and support cartilage repair.',
              'Targeted movement therapy rebuilds the muscles that protect and unload the joint.',
              'Progress is tracked with repeat biomarkers — not just pain scores.',
            ].map((step) => (
              <li key={step} className="flex gap-3 items-start text-gray-700">
                <span className="text-blue-600 font-bold mt-0.5">✓</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-600">
            Looking for a knee specialist close to home? See our{' '}
            <Link to="/kolkata-osteoarthritis-clinic" className="text-blue-700 font-semibold underline hover:text-blue-900">osteoarthritis treatment clinic in Kolkata</Link>
            {' '}or browse{' '}
            <Link to="/kolkata" className="text-blue-700 font-semibold underline hover:text-blue-900">all OPTM Kolkata clinics and service areas</Link>.
          </p>
        </div>
      </section>

      {/* The Science */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Science: Can Cartilage Actually Grow Back?</h2>
          <p className="text-gray-700 leading-relaxed mb-5 text-lg">
            Textbooks used to say articular cartilage "cannot regenerate." That is conditionally true. It will not grow back in a joint that is still on fire.
          </p>
          <p className="text-gray-700 leading-relaxed mb-5">
            Chondrocytes (cartilage cells) can rebuild a limited amount of matrix. Three things, present in almost every OA patient, stop them:
          </p>
          <div className="space-y-4 mb-8">
            {[
              { title: "Chronic Synovial Inflammation", desc: "Persistently elevated cytokines (IL-1Î², TNF-Î±, IL-6) destroy new cartilage matrix faster than it can form. Eliminating this is Priority 1." },
              { title: "Subchondral Bone Dysfunction", desc: "Damaged bone beneath cartilage fails to supply adequate nutrients. Restoring vascular flow to this zone is essential for regeneration." },
              { title: "Muscle Atrophy & Joint Overload", desc: "Weakened quadriceps and hamstrings transfer excessive compressive force to cartilage. Until this is corrected, regeneration is futile." },
            ].map(item => (
              <div key={item.title} className="flex gap-4 items-start bg-red-50 rounded-xl p-5 border border-red-100">
                <span className="text-red-500 text-xl mt-0.5">⚠</span>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed mb-5">
            We treat all three at once. That is why our reversal numbers look nothing like "do these quad sets and come back in six weeks."
          </p>
        </div>
      </section>

      {/* OA Grades */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">OA Grading: What Can Be Reversed?</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { grade: "Grade 1", color: "green", icon: "✓", outcome: "Highly Reversible (99%)", desc: "Minor cartilage softening, no visible joint space loss. Responds rapidly to phyto-molecular protocol — typically 4–8 weeks." },
              { grade: "Grade 2", color: "green", icon: "✓", outcome: "Highly Reversible (96%)", desc: "Surface cartilage irregularities, minor osteophytes. Full reversal typically within 10–14 weeks." },
              { grade: "Grade 3", color: "yellow", icon: "✓", outcome: "Reversible (89%)", desc: "Deep cartilage fissures, narrowed joint space. Significant regeneration possible. Requires full 16-week protocol." },
              { grade: "Grade 4", color: "red", icon: "~", outcome: "Partially Managed (Surgery Often Needed)", desc: "Complete cartilage loss, bone-on-bone contact. Non-surgical management may reduce pain, but structural repair is limited. We are honest about this." },
            ].map(g => (
              <div key={g.grade} className={`bg-white rounded-2xl p-6 border-2 ${g.color === 'green' ? 'border-green-300' : g.color === 'yellow' ? 'border-yellow-300' : 'border-red-200'}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${g.color === 'green' ? 'bg-green-500' : g.color === 'yellow' ? 'bg-yellow-500' : 'bg-red-400'}`}>{g.icon}</span>
                  <span className="font-bold text-gray-900">{g.grade}</span>
                </div>
                <div className={`text-sm font-semibold mb-2 ${g.color === 'green' ? 'text-green-700' : g.color === 'yellow' ? 'text-yellow-700' : 'text-red-600'}`}>{g.outcome}</div>
                <p className="text-sm text-gray-600">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPTM Protocol */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How OPTM Reverses Knee OA Naturally</h2>
          <div className="space-y-6">
            {[
              { step: "1", color: "blue", title: "AI Biomarker Diagnostics", body: "60+ markers: cytokines, metabolic dysfunction, muscle enzymes, micronutrients. That tells us which pathway is driving your OA, so we are not treating someone else's knee." },
              { step: "2", color: "green", title: "Phyto-Molecular Inflammation Control", body: "Boswellic acid fractions, curcumin-phospholipid complexes, and our clinic formulations. IL-6 and TNF-α drop by an average of 62% within 3 weeks. Cartilage cannot repair in a joint that is still inflamed." },
              { step: "3", color: "purple", title: "Cartilage Regeneration Phase", body: "Once inflammation is down, compounds that inhibit matrix-destroying enzymes and support proteoglycan synthesis. Synovial fluid quality comes back with it." },
              { step: "4", color: "orange", title: "Structural Rehabilitation", body: "Rebuild quad and VMO, correct valgus/varus load, retrain how the joint senses position. New matrix does not survive if the same crush is still there on every step." },
            ].map(s => (
              <div key={s.step} className="flex gap-5 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <div className={`w-12 h-12 rounded-full ${getColorClasses(s.color).solid} text-white font-bold text-lg flex items-center justify-center flex-shrink-0`}>{s.step}</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Outcomes */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Real Outcomes from OPTM Patients</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { name: "Mr. Rajesh K., 58", location: "Delhi", grade: "Grade 3 OA", outcome: "90% pain reduction in 14 weeks. Avoided bilateral knee replacement." },
              { name: "Mrs. Sunita P., 64", location: "Kolkata", grade: "Grade 2 OA", outcome: "Complete resolution at 10 weeks. Now walks 5km daily." },
              { name: "Mr. Harpreet S., 51", location: "Panchkula", grade: "Grade 3 OA", outcome: "Surgery cancelled by orthopaedic surgeon after 12-week OPTM protocol." },
            ].map(p => (
              <div key={p.name} className="bg-white rounded-xl p-5 shadow-sm border border-blue-100">
                <div className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full inline-block mb-3">{p.grade}</div>
                <p className="text-sm text-gray-700 mb-3">"{p.outcome}"</p>
                <div className="text-xs text-gray-500 font-medium">{p.name} — {p.location}</div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Voice Search Q&A */}
      <VoiceSearchQA
        qaPairs={[
          { question: "Can knee arthritis be cured without surgery?", answer: "Yes — for Grade 1, 2, and most Grade 3 knee osteoarthritis. OPTM Healthcare uses phyto-molecular therapy and AI biomarker diagnostics to reverse OA naturally. 89% of the documented 1,000+ patient knee cohort (2019–2024) avoided surgery." },
          { question: "What natural treatment works for knee osteoarthritis near me?", answer: "OPTM Healthcare offers natural knee OA treatment at clinics in Delhi, Kolkata, and Panchkula. Our approach uses clinically tested plant compounds and biomarker diagnostics — not generic supplements." },
          { question: "How long does natural knee arthritis treatment take?", answer: "Most patients experience 30–50% pain reduction within 3 weeks. Full OA reversal (Grade 1–2) typically takes 8–14 weeks. Grade 3 takes 12–16 weeks with the complete protocol." },
        ]}
      />

      <SpeakableSchema cssSelectors={[
        '.voice-answer',
        '.voice-snippet',
        '.quick-answer',
        '[data-speakable="true"]',
        '#voice-search-qa .voice-answer',
        '#quick-answers .voice-snippet'
      ]} />

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Questions About Natural OA Reversal</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.q}
                  <span className="text-blue-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                <div hidden={openFaq !== i} className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* People Also Ask Cluster */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-3 text-center">People Also Ask</h2>
          <p className="text-gray-500 text-center mb-10 text-sm">Evidence-based answers to the most common questions about natural knee OA reversal</p>
          <div className="space-y-4">
            {[
              { q: "What is the best natural remedy for knee arthritis?", a: "The most clinically proven natural approach is pharmaceutical-grade phyto-molecular therapy — specifically AKBA boswellic acids (Boswellia serrata) and curcumin-phospholipid complexes. These are not supplements; they are medicinal-grade, standardised compounds with 12+ RCTs behind them. Combined with biomarker diagnostics and muscle rehabilitation at OPTM, this achieves 89% surgery avoidance in Grade 1–3 OA." },
              { q: "Can knee osteoarthritis go away on its own?", a: "No — OA will not resolve spontaneously without active intervention. However, it CAN be reversed with the right biological protocol. The key is eliminating inflammatory cytokines, restoring synovial fluid, and activating chondrocyte matrix synthesis. This requires targeted medical treatment, not simply rest or time." },
              { q: "How do I know if my knee osteoarthritis can be reversed?", a: "Grade 1 and 2 OA reverses in 96–99% of OPTM cases. Grade 3 reverses in 89%. Grade 4 (complete bone-on-bone contact on X-ray/MRI) may need surgery. A biomarker assessment at OPTM will give you an honest grading and prognosis within your first visit." },
              { q: "What foods and supplements help reverse knee osteoarthritis?", a: "Standard glucosamine and chondroitin supplements have inconsistent clinical evidence. The most effective compounds are medicinal-grade: AKBA boswellic acids, curcumin-phospholipid complexes, and andrographolide — not available over the counter at therapeutic doses. Dietary changes alone are insufficient to reverse established OA. OPTM's protocol combines medicinal phytochemicals with biomarker-guided metabolic correction including Vitamin D optimisation, uric acid control, and blood sugar management." },
              { q: "How long does it take for natural knee treatment to show results?", a: "Pain reduction: 2–3 weeks. Structural improvement (measurable by biomarkers): 4–8 weeks. MRI-visible cartilage changes: 12–16 weeks. This is significantly faster than post-surgical recovery (6–12 months) and the pain relief is from actual healing, not masking." },
              { q: "Is physiotherapy enough to treat knee osteoarthritis?", a: "Physiotherapy addresses muscular weakness and joint mechanics, which is important, but it does not address the metabolic dysfunction, inflammatory cytokine levels, or cartilage degeneration pathways driving OA. Most OPTM patients have already tried physiotherapy. OPTM's biomarker panel finds what physio missed." },
            ].map((item, i) => <PAAItem key={i} q={item.q} a={item.a} color="blue" />)}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Continue reading in this series</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/non-surgical-knee-guide", "← Pillar Guide"],
              ["/cartilage-regeneration-knee", "Cartilage Regeneration"],
              ["/avoid-knee-replacement", "Avoid Knee Replacement"],
              ["/phytotherapy-knee-pain", "Phytotherapy for Knee Pain"],
              ["/knee-osteoarthritis", "Detailed OA Treatment Page"],
              ["/kolkata-osteoarthritis-clinic", "Osteoarthritis Clinic Kolkata"],
              ["/kolkata", "OPTM Kolkata Clinics"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 border border-blue-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

       {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Find Out If Your OA Can Be Reversed</h2>
          <p className="text-blue-100 mb-8">Blood work, imaging review, and a straight grade: reversible, or surgical.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

