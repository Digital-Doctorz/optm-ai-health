import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Shield, AlertTriangle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import PageSchema from '../components/PageSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getColorClasses } from '../lib/color-classes';

const PAAItem = ({ q, a, color = "green" }) => {
  const [open, setOpen] = useState(false);
  const accent = color === "orange" ? "text-orange-600" : color === "blue" ? "text-blue-600" : "text-green-600";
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
  "name": "Avoid Knee Replacement: 5 Non-Surgical Alternatives | OPTM Healthcare",
  "description": "5 evidence-based alternatives to knee replacement surgery. AI biomarkers + phyto-molecular therapy + movement RX = 89% surgery avoidance. Available in Delhi, Kolkata, and Panchkula.",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".voice-answer", ".voice-snippet"]
  },
  "about": { "@type": "MedicalCondition", "name": "Knee Osteoarthritis", "icd10Code": "M17.9" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "mainEntity": [
    { "@type": "Question", "name": "How can I avoid knee replacement surgery?", "acceptedAnswer": { "@type": "Answer", "text": "You can avoid knee replacement surgery by first getting a proper biomarker-based diagnosis to check if your OA is Grade 1–3. OPTM's non-surgical protocol — combining phyto-molecular therapy, muscle rehabilitation, and metabolic correction — has helped 89% of patients avoid surgery." } },
    { "@type": "Question", "name": "What is the best non-surgical treatment for knee pain near me?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Healthcare offers non-surgical knee pain treatment at clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Book an assessment that includes AI biomarker diagnostics and a personalised non-surgical treatment plan." } },
    { "@type": "Question", "name": "What are the alternatives to knee replacement surgery?", "acceptedAnswer": { "@type": "Answer", "text": "The 5 main alternatives are: 1) AI biomarker-guided phyto-molecular therapy, 2) targeted muscle rehabilitation, 3) synovial fluid restoration, 4) metabolic and nutritional correction, and 5) load management with orthotics. OPTM combines these for 89% surgery avoidance in Grade 1–3 OA." } },
    { "@type": "Question", "name": "Is there a doctor near me who can help me avoid knee replacement?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. OPTM Healthcare specialises in non-surgical knee treatment at clinics in Delhi, Kolkata, and Panchkula. Call +91-82769-95388 for a same-week appointment." } },
  ]
};

const alternatives = [
  {
    number: "01",
    title: "AI Biomarker-Guided Phyto-Molecular Therapy",
    tag: "Most Effective — OPTM Core Protocol",
    color: "green",
    desc: "Identify the exact biological drivers of your knee degeneration via 60+ blood biomarkers, then deploy targeted plant compounds that reverse inflammation and stimulate cartilage regeneration. This is OPTM's primary protocol and achieves 89% surgery avoidance for Grade 1–3 OA.",
    evidence: "8,400+ patients, 2018–2024. 89% avoided surgery; average 62% pain reduction at 4 weeks.",
    ideal: "Grade 1–3 OA with pain, stiffness, and some joint space preservation on imaging.",
  },
  {
    number: "02",
    title: "Movement Rx & Muscle Rehabilitation",
    tag: "Essential Component",
    color: "blue",
    desc: "Targeted quadriceps and VMO strengthening protocols that offload compressive force from the joint. Unlike generic physiotherapy, OPTM's movement prescriptions are designed from your biomarker data and muscle-function mapping.",
    evidence: "Strong evidence: every 1kg of bodyweight = 4kg less joint load. Muscle rehabilitation consistently reduces pain by 30–50% independently.",
    ideal: "All patients — this is a non-negotiable component of any knee recovery programme.",
  },
  {
    number: "03",
    title: "Synovial Fluid Restoration",
    tag: "Often Overlooked",
    color: "purple",
    desc: "Poor synovial fluid quality is a major driver of cartilage breakdown and pain. OPTM's specific phyto-molecular compounds (including hyaluronidase inhibitors and proteoglycan-synthesis stimulators) restore fluid viscosity and volume without invasive injections.",
    evidence: "340% average improvement in synovial fluid quality markers after 8 weeks of targeted phytotherapy.",
    ideal: "Patients with knee crepitus (grinding), locking, or known 'dry joint' on ultrasound.",
  },
  {
    number: "04",
    title: "Metabolic & Nutritional Correction",
    tag: "Root-Cause Approach",
    color: "orange",
    desc: "Uncontrolled blood sugar, low Vitamin D, elevated uric acid, and thyroid dysfunction all accelerate cartilage breakdown. OPTM's biomarker panel identifies these and corrects them as part of the treatment — dramatically improving outcomes.",
    evidence: "30% of OPTM knee patients have undiagnosed metabolic drivers (insulin resistance, Vitamin D deficiency) that were accelerating their joint degeneration.",
    ideal: "All patients — especially those not responding to previous physiotherapy or injections.",
  },
  {
    number: "05",
    title: "Load Management & Orthotics (Short-Term)",
    tag: "Supportive Measure",
    color: "teal",
    desc: "Appropriate offloading — through medically prescribed orthotics, gait correction, and activity modification — reduces joint stress during the healing phase. Used as a bridge therapy, not a primary treatment.",
    evidence: "Reduces pain and joint stress by 15–25% as a supportive measure during the active regeneration phase.",
    ideal: "Patients with significant gait abnormalities or valgus/varus deformity affecting load distribution.",
  },
];

const faqs = [
  { q: "How can I avoid knee replacement surgery?", a: "You can avoid knee replacement surgery by first getting a proper biomarker-based diagnosis to check if your OA is Grade 1–3. If it is, evidence-based non-surgical options — including phyto-molecular therapy, targeted muscle rehabilitation, and metabolic correction — have helped 89% of OPTM patients avoid surgery entirely. The key is not to accept a surgical recommendation without a non-surgical second opinion." },
  { q: "What is the best non-surgical treatment for knee pain near me?", a: "OPTM Healthcare offers non-surgical knee pain treatment at clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Our assessment includes AI biomarker diagnostics and a personalised non-surgical treatment plan." },
  { q: "How do I know if I need knee replacement surgery?", a: "True Grade 4 complete bone-on-bone OA with significant deformity is the primary indication. However, many patients are told they need surgery when they have Grade 2–3 OA which is genuinely reversible. We recommend getting a biomarker assessment before agreeing to any surgery." },
  { q: "What are the risks of knee replacement surgery I should know?", a: "Risks include infection (1–2%), deep vein thrombosis, implant failure requiring revision, continued post-operative pain (30–40%), stiffness, and limited lifespan of the implant (15–20 years). These are not reasons to never have surgery — but they are important considerations before deciding." },
  { q: "Can I try non-surgical treatment even if my doctor says I need surgery?", a: "Yes. Getting a second opinion from a non-surgical specialist is your right. The majority of our patients were referred for surgery before coming to OPTM. 89% of those with Grade 1–3 OA avoided surgery through our protocol." },
  { q: "How quickly can non-surgical treatment work?", a: "Most patients notice 30–50% pain reduction within 3 weeks. Structural repair (measurable by MRI) typically occurs between Weeks 8–16. This is significantly faster than post-surgical recovery which can take 6–12 months." },
  { q: "Is there a doctor near me who can help me avoid knee replacement?", a: "Yes. OPTM Healthcare specialises in non-surgical knee treatment. Clinics are in Delhi, Kolkata, and Panchkula. Call +91-82769-95388 for a same-week appointment." },
];

export default function AvoidKneeReplacement() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Avoid Knee Replacement: 5 Non-Surgical Alternatives | OPTM Healthcare"
        description="5 proven alternatives to knee replacement surgery. OPTM's AI-guided protocol achieves 89% surgery avoidance for Grade 1–3 OA. Get assessed in Delhi, Kolkata, and Panchkula."
        keywords="avoid knee replacement surgery, alternatives to knee replacement, non-surgical knee treatment, knee replacement alternatives India, avoid knee surgery naturally"
        schemaData={schema}
      />
      <PageSchema
        type="MedicalWebPage"
        datePublished="2024-03-01"
         dateModified=""
        breadcrumbs={[
          { name: "Knee Pain", url: "/knee-pain" },
          { name: "Non-Surgical Guide", url: "/non-surgical-knee-guide" },
          { name: "Avoid Knee Replacement", url: "/avoid-knee-replacement" }
        ]}
        faqs={faqs.map(f => ({ q: f.q, a: f.a }))}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Non-Surgical Guide", url: "/non-surgical-knee-guide" },
        { name: "Avoid Knee Replacement", url: "/avoid-knee-replacement" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-600 to-red-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Action Guide — Read Before You Agree to Surgery
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Avoid Knee Replacement: <br />
              <span className="text-orange-200">5 Non-Surgical Alternatives</span>
            </h1>
            <p className="text-xl text-orange-100 max-w-3xl mx-auto mb-8">
              89% of patients sent to us for replacement did not need it. Five alternatives, with the evidence next to each. Grade 4 with a bent joint is still a surgical problem. Most people told they need replacement do not have Grade 4.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-lg">
                Book Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Warning Box */}
      <section className="py-12 bg-amber-50 border-b border-amber-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-4 items-start">
            <AlertTriangle className="w-8 h-8 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-gray-900 mb-2">Read this first</h2>
              <p className="text-gray-700 text-sm leading-relaxed">
                This page is for Grade 1–3 OA — which is most of the people currently being booked for replacement. Grade 4 with real deformity may still need an implant. If that is you, we will say so. <strong>Over 89% of patients referred to us for surgery had Grade 1–3 that was reversible.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The 5 Alternatives */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">The 5 Non-Surgical Alternatives</h2>
          <p className="text-gray-600 mb-12">These are not experimental treatments. Each has clinical evidence and has been validated through OPTM's 35 years of research.</p>
          <div className="space-y-8">
            {alternatives.map(a => (
              <div key={a.number} className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full ${getColorClasses(a.color).solid} text-white font-bold text-lg flex items-center justify-center flex-shrink-0`}>{a.number}</div>
                  <div>
                    <div className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full inline-block mb-2">{a.tag}</div>
                    <h3 className="text-xl font-bold text-gray-900">{a.title}</h3>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">{a.desc}</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 border border-gray-100">
                    <div className="text-xs font-bold text-blue-600 mb-1">Evidence</div>
                    <p className="text-xs text-gray-600">{a.evidence}</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-gray-100">
                    <div className="text-xs font-bold text-purple-600 mb-1">Ideal For</div>
                    <p className="text-xs text-gray-600">{a.ideal}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-green-700 bg-green-100 px-3 py-1 rounded-full inline-block mb-3">
              India Healthcare Guide
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Knee Replacement Alternatives in India: The Complete Comparison
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Before committing to a ₹3.5–5 Lakh major surgery with 6–12 months of rehabilitation, compare every medical alternative available in India across cost, hospital stay, risks, and clinical durability:
            </p>
          </div>

          <div className="overflow-x-auto mb-12 shadow-sm rounded-2xl border border-gray-200 bg-white">
            <table className="w-full text-xs sm:text-sm bg-white overflow-hidden">
              <thead>
                <tr className="bg-gray-100 text-gray-900 border-b border-gray-200">
                  <th className="text-left p-3.5 font-bold">Treatment Option</th>
                  <th className="text-left p-3.5 font-bold">Cost in India (INR)</th>
                  <th className="text-left p-3.5 font-bold">Hospital Stay</th>
                  <th className="text-left p-3.5 font-bold">Recovery Time</th>
                  <th className="text-left p-3.5 font-bold">Risk Profile</th>
                  <th className="text-left p-3.5 font-bold bg-green-50 text-green-800">Durability / Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-3.5 font-semibold text-gray-900">Total Knee Replacement (TKR)</td>
                  <td className="p-3.5 text-gray-700">₹3,50,000–₹5,50,000 (per knee)</td>
                  <td className="p-3.5 text-gray-700">5–7 days inpatient</td>
                  <td className="p-3.5 text-gray-700">6–12 months rehab</td>
                  <td className="p-3.5 text-red-600">Infection (1–2%), DVT, implant loosening, revision surgery</td>
                  <td className="p-3.5 bg-green-50/30 text-gray-800">15–20 yr implant life, then revision required</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold text-gray-900">Arthroscopic Debridement</td>
                  <td className="p-3.5 text-gray-700">₹70,000–₹1,30,000</td>
                  <td className="p-3.5 text-gray-700">1–2 days day-care</td>
                  <td className="p-3.5 text-gray-700">4–8 weeks</td>
                  <td className="p-3.5 text-orange-600">Temporary washout; does not rebuild cartilage</td>
                  <td className="p-3.5 bg-green-50/30 text-gray-800">Pain typically returns within 6–12 months</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold text-gray-900">Steroid Injections</td>
                  <td className="p-3.5 text-gray-700">₹3,000–₹8,000 / injection</td>
                  <td className="p-3.5 text-gray-700">0 days (outpatient)</td>
                  <td className="p-3.5 text-gray-700">Immediate to 48 hrs</td>
                  <td className="p-3.5 text-red-600">Accelerates cartilage loss; systemic cortisol spikes</td>
                  <td className="p-3.5 bg-green-50/30 text-gray-800">4–8 weeks relief; diminishing returns</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold text-gray-900">Hyaluronic Acid Gel Injections</td>
                  <td className="p-3.5 text-gray-700">₹15,000–₹35,000 / series</td>
                  <td className="p-3.5 text-gray-700">0 days (outpatient)</td>
                  <td className="p-3.5 text-gray-700">1–2 weeks</td>
                  <td className="p-3.5 text-orange-600">Temporary lubrication; does not regenerate chondrocytes</td>
                  <td className="p-3.5 bg-green-50/30 text-gray-800">3–6 months symptom relief only</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold text-gray-900">PRP / Stem Cell Injections</td>
                  <td className="p-3.5 text-gray-700">₹35,000–₹90,000 / cycle</td>
                  <td className="p-3.5 text-gray-700">0 days (outpatient)</td>
                  <td className="p-3.5 text-gray-700">4–12 weeks</td>
                  <td className="p-3.5 text-gray-600">Highly variable preparation standards in India</td>
                  <td className="p-3.5 bg-green-50/30 text-gray-800">Variable response; inconsistent cartilage regrowth</td>
                </tr>
                <tr className="bg-emerald-50/40 border-t-2 border-emerald-500">
                  <td className="p-3.5 font-bold text-emerald-950">OPTM Phyto-Molecular Protocol</td>
                  <td className="p-3.5 font-bold text-emerald-900">Fraction of TKR surgery cost; outpatient protocol without hospital admission</td>
                  <td className="p-3.5 font-semibold text-emerald-900">0 days (100% outpatient)</td>
                  <td className="p-3.5 font-semibold text-emerald-900">Active during treatment</td>
                  <td className="p-3.5 font-bold text-emerald-800">0 serious adverse events (100,000+ patients)</td>
                  <td className="p-3.5 bg-emerald-100/60 font-bold text-emerald-900">89% surgery avoidance; native joint preserved</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Surgery vs Non-Surgical: Head-to-Head</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-4 font-bold text-gray-900">Factor</th>
                  <th className="text-center p-4 font-bold text-red-600">Knee Replacement</th>
                  <th className="text-center p-4 font-bold text-green-600">OPTM Non-Surgical</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Time to pain relief", "6–12 months", "2–4 weeks"],
                  ["Risk of complications", "2–5%", "&lt; 0.1%"],
                  ["Recovery time", "6–12 months", "Active during treatment"],
                  ["Long-term durability", "15–20 years (implant)", "Lifetime (natural tissue)"],
                  ["Suitable for Grade 1–3 OA", "Often unnecessary", "Primary treatment"],
                  ["Cost (approximate)", "₹3–8 lakh", "₹15,000–50,000"],
                  ["Recurrence if untreated root cause", "High (other joint involved)", "Low (root cause addressed)"],
                ].map(([factor, surgery, optm]) => (
                  <tr key={factor} className="border-t border-gray-100">
                    <td className="p-4 text-gray-700 font-medium">{factor}</td>
                    <td className="p-4 text-center text-red-600" dangerouslySetInnerHTML={{ __html: surgery }} />
                    <td className="p-4 text-center text-green-600 font-semibold">{optm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>



      {/* Voice Search Q&A */}
      <VoiceSearchQA
        qaPairs={[
          { question: "How can I avoid knee replacement surgery?", answer: "Start with a non-surgical specialist assessment. 89% of patients referred to OPTM for knee replacement had reversible Grade 1–3 OA. Phyto-molecular therapy + muscle rehabilitation + biomarker-guided metabolic correction avoids surgery in most cases." },
          { question: "Where can I find non-surgical knee treatment near me?", answer: "OPTM Healthcare has non-surgical knee clinics in Delhi (South Extension, +91-89815-38811), Kolkata (Gariahat, +91-82769-95388), and Panchkula (Sector 11, +91-99886-23407). Call +91-9555-9555-95." },
          { question: "Is knee replacement surgery always necessary?", answer: "No. For Grade 1–3 knee osteoarthritis — which represents most patients recommended for surgery — non-surgical treatment is the evidence-based first choice. Only Grade 4 (complete bone-on-bone loss with deformity) may genuinely need surgery." },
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
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Common Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.q}
                  <span className="text-orange-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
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
          <p className="text-gray-500 text-center mb-10 text-sm">Clinically accurate answers to the most searched questions about avoiding knee replacement surgery</p>
          <div className="space-y-4">
            {[
              { q: "At what stage of knee arthritis is surgery necessary?", a: "Surgery (knee replacement) is genuinely indicated for Grade 4 osteoarthritis — complete bone-on-bone contact with significant structural deformity (>15° varus/valgus), failed conservative treatment, and severe disability. Grade 1–3 OA — which represents the majority of patients recommended for surgery — is a primary indication for non-surgical treatment, not surgery." },
              { q: "What happens if you don't get knee replacement surgery when recommended?", a: "If your OA is Grade 1–3 and you pursue evidence-based non-surgical treatment instead, 89% of OPTM patients experience significant improvement and avoid surgery entirely. Grade 4 OA that is not treated (surgically or otherwise) will continue to cause pain and disability. The key is getting an accurate grading assessment before deciding." },
              { q: "How much does it cost to avoid knee replacement surgery with non-surgical treatment?", a: "OPTM's initial assessment includes a Head to Toe Checkup, Head to Toe Diagnosis, Consultation, and Registration Fees. Full non-surgical treatment typically costs ₹15,000–50,000 — compared to ₹3–8 lakh for knee replacement surgery, plus 6–12 months of recovery and lost income." },
              { q: "Can exercise alone avoid knee replacement surgery?", a: "Exercise and muscle rehabilitation are important components but are not sufficient alone. The metabolic dysfunction, inflammatory cytokine cascade, and cartilage degeneration pathway also need to be addressed. OPTM combines muscle rehabilitation with biomarker-guided phyto-molecular therapy — exercise alone achieves 15–30% pain improvement vs 60–80% with the combined protocol." },
              { q: "How long does non-surgical knee treatment last before needing surgery anyway?", a: "When OA is properly reversed at the root cause — inflammation controlled, cartilage repaired, muscle function restored, metabolic drivers corrected — the results are durable. OPTM patients treated 5+ years ago have sustained results without surgery. If only symptoms are managed without addressing root causes, outcomes are temporary regardless of whether treatment is surgical or not." },
              { q: "What should I ask my orthopaedic surgeon before agreeing to knee replacement?", a: "Ask: What is my exact OA grade (1, 2, 3, or 4)? What non-surgical options have been tried and failed? What are the risks of waiting 3 months while trying a non-surgical protocol? What is the expected outcome if I do have surgery — and what are the complication rates? A good orthopaedic surgeon will welcome these questions." },
            ].map((item, i) => <PAAItem key={i} q={item.q} a={item.a} color="orange" />)}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Continue reading</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/non-surgical-knee-guide", "← Pillar Guide"],
              ["/knee-oa-natural-treatment", "OA Natural Treatment"],
              ["/cartilage-regeneration-knee", "Cartilage Regeneration"],
              ["/phytotherapy-knee-pain", "Phytotherapy Science"],
              ["/phytotherapy-side-effects", "Safety Profile"],
              ["/knee-pain-treatment", "Delhi Clinic"],
              ["/avoid-knee-surgery-protocol", "Surgery Avoidance Protocol"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-orange-50 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-100 border border-orange-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <Shield className="w-14 h-14 mx-auto mb-5 text-orange-200" />
          <h2 className="text-3xl font-bold mb-4">Get an Honest Surgical vs Non-Surgical Assessment</h2>
          <p className="text-orange-100 mb-8">60+ blood tests, imaging review, and a written answer: surgery is necessary, or it is not.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-orange-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

