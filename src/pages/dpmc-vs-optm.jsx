import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Shield, CheckCircle, Minus } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '@/components/SEOHelpers';
import PageSchema from '@/components/PageSchema';
import { useLanguage } from '@/components/hooks/useLanguage';
import AnswerBlock from '@/components/AnswerBlock';

const faqs = [
  { q: "How is OPTM different from Delhi Pain Management Centre?", a: "DPMC offers a broad range of treatments including medications, injections, nerve blocks, and even surgical options like knee replacement. OPTM is 100% non-surgical and drug-free — using AI biomarker diagnostics and phyto-molecular therapy to treat the root biological cause of pain rather than managing symptoms with procedures." },
  { q: "Which is better for chronic pain — DPMC or OPTM?", a: "DPMC is excellent if you need interventional procedures like nerve blocks or PRP injections. OPTM is better if you want drug-free, non-invasive treatment that addresses the root biological cause. OPTM's AI biomarker testing reveals cellular-level dysfunction that DPMC's approach doesn't diagnose." },
  { q: "Does Delhi Pain Management Centre use AI diagnostics?", a: "No. DPMC uses standard medical diagnostics — physical examination, imaging (X-ray, MRI), and clinical assessment. OPTM is the only clinic using AI-powered blood biomarker analysis with 97% diagnostic accuracy." },
  { q: "Does DPMC offer drug-free treatment?", a: "DPMC offers a mix of treatments including medications, interventional procedures (nerve blocks, epidurals), and physical therapy — many of which involve drugs or injections. OPTM is completely drug-free, using only phyto-molecular compounds and Movement RX therapy." },
  { q: "Does Delhi Pain Management Centre recommend surgery?", a: "Yes, when they judge it necessary — including partial and total knee replacement. OPTM does not operate and does not list patients for theatre. If avoiding surgery is the goal, that difference in policy is the one that matters." },
  { q: "Which is more affordable — DPMC or OPTM?", a: "DPMC accepts insurance and prices procedures across a wide range. OPTM's first visit includes the 60+ marker panel. Phyto-molecular therapy typically runs ₹15,000-50,000, which is often lower than a stack of interventional procedures — and not comparable to a single consult." },
];

export default function DpmcVsOptm() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Delhi Pain Management Centre vs OPTM — Non-Surgical Pain Treatment Comparison"
        description="Compare Delhi Pain Management Centre (DPMC) vs OPTM Healthcare: treatment approach, technology, conditions, and costs. DPMC offers interventional procedures; OPTM provides AI biomarker diagnostics and drug-free phyto-molecular therapy."
        keywords="Delhi Pain Management Centre vs OPTM, DPMC alternative, pain hospital Delhi comparison, non-surgical pain treatment Delhi, best pain clinic Delhi, DPMC vs OPTM"
        schemaData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Delhi Pain Management Centre vs OPTM — Non-Surgical Pain Treatment Comparison",
          "description": "Detailed comparison between Delhi Pain Management Centre and OPTM Healthcare.",
          "about": { "@type": "MedicalBusiness", "name": "OPTM Healthcare" },
        }}
      />
      <PageSchema
        type="WebPage"
        datePublished="2026-06-12"
        dateModified="2026-06-12"
        breadcrumbs={[
          { name: "Pain Management", url: "/treatments" },
          { name: "Non-Surgical Pain Management", url: "/non-surgical-pain-management" },
          { name: "DPMC vs OPTM", url: "/dpmc-vs-optm" }
        ]}
        faqs={faqs.map(f => ({ q: f.q, a: f.a }))}
      />

      {/* ItemList Schema for AI comparison extraction */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "DPMC vs OPTM Healthcare — Pain Treatment Comparison",
        "description": "Side-by-side comparison of Delhi Pain Management Centre and OPTM Healthcare for non-surgical pain treatment in Delhi.",
        "numberOfItems": 2,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "MedicalBusiness",
              "name": "Delhi Pain Management Centre (DPMC)",
              "description": "Pain clinic offering interventional procedures, medications, PRP, nerve blocks, and surgical options including knee replacement.",
              "foundingDate": "2005",
              "medicalSpecialty": "Interventional Pain Management",
              "availableService": ["Nerve Blocks", "PRP Injections", "Epidurals", "Radiofrequency Ablation", "Knee Replacement Surgery"]
            }
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@type": "MedicalBusiness",
              "name": "OPTM Healthcare",
              "description": "100% non-surgical, drug-free pain management using AI biomarker diagnostics (60+ markers, 97% accuracy) and phyto-molecular therapy. 89% of surgery-referred patients avoid surgery.",
              "foundingDate": "1999",
              "medicalSpecialty": "Non-Surgical Pain Management",
              "availableService": ["AI Biomarker Diagnostics", "Phyto-Molecular Therapy", "Movement RX", "BioMusculo Index"]
            }
          }
        ]
      }) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-600 to-red-700 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Comparison Guide — Delhi's Pain Treatment Options
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Delhi Pain Management Centre vs OPTM:{" "}
              <span className="text-orange-200">Two Approaches to Pain Relief</span>
            </h1>
            <p className="text-xl text-orange-100 max-w-3xl mx-auto mb-8">
              Both treat pain in Delhi. DPMC is an interventional pain practice — blocks, injections, and surgery when needed. OPTM is non-surgical and drug-free, built around a blood panel and plant compounds. Different tools for different patients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-lg">
                {t('footer.callToBookAssessment')}
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> {t('footer.callNow')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Self-contained answer block for AI extractability - Comparison Page */}
      <AnswerBlock
        answer={<>Delhi Pain Management Centre (DPMC) offers interventional pain procedures (nerve blocks, epidurals, PRP injections) and surgical options including knee replacement. OPTM Healthcare is 100% non-surgical and drug-free, using AI biomarker diagnostics (60+ blood markers, 97% accuracy) and phyto-molecular therapy to treat the root biological cause. 89% of surgery-referred OPTM patients avoid surgery. Choose DPMC for procedures; choose OPTM for root-cause, non-surgical healing.</>}
      />

      {/* Summary Comparison Table at Top for AI/Voice Extraction */}
      <section className="py-12 bg-gray-50" aria-labelledby="comparison-summary-heading">
        <div className="max-w-6xl mx-auto px-4">
          <h2 id="comparison-summary-heading" className="sr-only">DPMC vs OPTM Quick Comparison Summary</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden" role="table">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-4 font-bold text-gray-900 w-1/3">Dimension</th>
                  <th className="text-left p-4 font-bold text-orange-700 w-[35%]">Delhi Pain Management Centre (DPMC)</th>
                  <th className="text-left p-4 font-bold text-green-700 w-[35%]">OPTM Healthcare</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { dim: "Diagnostic Method", dpmc: "Physical exam, X-ray, MRI", optm: "AI biomarker panel — 60+ blood markers, 97% accuracy" },
                  { dim: "Treatment Philosophy", dpmc: "Interventional procedures, medications, surgery options", optm: "100% non-surgical, drug-free, root-cause biology" },
                  { dim: "Surgery Stance", dpmc: "Offers knee replacement and surgical procedures", optm: "No surgery — 89% of surgery-referred patients avoid it" },
                  { dim: "Medication Use", dpmc: "NSAIDs, painkillers, nerve block medications", optm: "Zero drugs — only phyto-molecular compounds + Movement RX" },
                  { dim: "Conditions Treated", dpmc: "30+ including cancer pain, cerebral palsy, fibromyalgia", optm: "Full musculoskeletal — spine, knee, shoulder, joints, chronic pain" },
                  { dim: "Experience", dpmc: "Since 2005 (18+ years)", optm: "Since 1999 (25+ years, 35 years research)" },
                  { dim: "Clinic Network", dpmc: "5 locations across Delhi NCR", optm: "3 clinics — Delhi, Kolkata, Panchkula" },
                  { dim: "Assessment Cost", dpmc: "Standard consultation fees", optm: "Includes full AI biomarker panel + consultation + report" },
                ].map((row, i) => (
                  <tr key={i} className="border-t border-gray-100">
                    <td className="p-4 font-semibold text-gray-900">{row.dim}</td>
                    <td className="p-4 text-gray-600">{row.dpmc}</td>
                    <td className="p-4 text-gray-600">{row.optm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Quick Overview</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold text-sm">DP</div>
                <h3 className="text-xl font-bold text-gray-900">Delhi Pain Management Centre</h3>
              </div>
              <div className="space-y-3 text-sm text-gray-600">
                <p><strong>Founded:</strong> 2005</p>
                <p><strong>Focus:</strong> Pain practice covering 30+ conditions, including cancer pain</p>
                <p><strong>Clinics:</strong> 5 in Delhi NCR (South Delhi, West Delhi, Gurgaon, Ghaziabad, Noida)</p>
                <p><strong>Approach:</strong> Interventional procedures, medications, PRP, nerve blocks, physical therapy</p>
                <p><strong>Patients:</strong> 2,50,000+</p>
                <p><strong>Offers Surgery:</strong> Yes — knee replacement and other surgical options</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-green-200 shadow-sm ring-1 ring-green-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-sm">OP</div>
                <h3 className="text-xl font-bold text-gray-900">OPTM Healthcare</h3>
              </div>
              <div className="space-y-3 text-sm text-gray-600">
                <p><strong>Founded:</strong> 1999</p>
                <p><strong>Focus:</strong> Full musculoskeletal — spine, knee, shoulder, joints, chronic pain</p>
                <p><strong>Clinics:</strong> Delhi (South Extension), Kolkata (Gariahat), Panchkula (Sector 11)</p>
                <p><strong>Approach:</strong> AI biomarker diagnostics + phyto-molecular therapy + Movement RX</p>
                <p><strong>Patients:</strong> 1,00,000+</p>
                <p><strong>Offers Surgery:</strong> No — 100% non-surgical, drug-free</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Side-by-Side Comparison</h2>
          <p className="text-gray-600 mb-10">DPMC is broader and more procedure-based. OPTM is narrower and chemistry-based. Neither is 'better' for every case.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-4 font-bold text-gray-900 w-1/4">Dimension</th>
                  <th className="text-left p-4 font-bold text-orange-700 w-[30%]">DPMC</th>
                  <th className="text-left p-4 font-bold text-green-700 w-[30%]">OPTM</th>
                  <th className="text-center p-4 font-bold text-gray-600 w-[15%]">Advantage</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { dim: "Diagnostic Technology", dpmc: "Standard medical exam, X-ray, MRI", optm: "AI biomarker testing — 60+ blood markers for cellular-level diagnosis (97% accuracy)", adv: "OPTM" },
                  { dim: "Root-Cause Treatment", dpmc: "Symptom management via medications, nerve blocks, injections", optm: "Biological root cause — treats inflammation, muscle degeneration, metabolic dysfunction at cellular level", adv: "OPTM" },
                  { dim: "Treatment Philosophy", dpmc: "Mixed approach — offers both non-surgical and surgical options", optm: "100% non-surgical, drug-free — committed to avoiding surgery", adv: "OPTM" },
                  { dim: "Medication Use", dpmc: "Uses NSAIDs, painkillers, nerve block medications", optm: "No drugs — only phyto-molecular compounds and Movement RX", adv: "OPTM" },
                  { dim: "Interventional Procedures", dpmc: "Offers nerve blocks, epidurals, radiofrequency ablation, ozone injections", optm: "No injections or interventional procedures — completely non-invasive", adv: "OPTM" },
                  { dim: "Condition Scope", dpmc: "30+ conditions including cancer pain, cerebral palsy, fibromyalgia", optm: "Full musculoskeletal — spine, knee, shoulder, joints, sports injuries, chronic pain", adv: "DPMC" },
                  { dim: "Experience", dpmc: "Since 2005 — 18+ years in Delhi", optm: "Since 1999 — 25+ years, 35 years of research", adv: "DPMC" },
                  { dim: "Clinic Network", dpmc: "5 locations across Delhi NCR", optm: "3 clinics — Delhi, Kolkata, Panchkula", adv: "DPMC" },
                  { dim: "Assessment Cost", dpmc: "Standard consultation fees", optm: "₹ includes full AI biomarker panel + consultation + report", adv: "Tie" },
                ].map((row, i) => (
                  <tr key={i} className="border-t border-gray-100">
                    <td className="p-4 font-semibold text-gray-900">{row.dim}</td>
                    <td className="p-4 text-gray-600">{row.dpmc}</td>
                    <td className="p-4 text-gray-600">{row.optm}</td>
                    <td className="p-4 text-center">
                      {row.adv === "OPTM" ? <span className="inline-flex items-center gap-1 text-green-600 font-semibold text-xs"><CheckCircle className="w-4 h-4" /> OPTM</span> :
                       row.adv === "DPMC" ? <span className="inline-flex items-center gap-1 text-orange-600 font-semibold text-xs"><CheckCircle className="w-4 h-4" /> DPMC</span> :
                       <span className="inline-flex items-center gap-1 text-gray-400 text-xs"><Minus className="w-4 h-4" /> Tie</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Key Differences */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Key Differences at a Glance</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-orange-50 rounded-2xl p-8 border border-orange-200">
              <h3 className="text-xl font-bold text-orange-800 mb-4">DPMC's Approach</h3>
              <ul className="space-y-4">
                {[
                  { label: "Interventional", desc: "Nerve blocks, radiofrequency, ozone injections, PRP" },
                  { label: "Medication-Based", desc: "Oral medications, topical treatments, injected anaesthetics" },
                  { label: "Surgical Option", desc: "Offers knee replacement and other surgeries" },
                  { label: "Broad Scope", desc: "Treats cancer pain, cerebral palsy, fibromyalgia — rare specialities" },
                  { label: "Delhi Only", desc: "5 locations across Delhi NCR" },
                ].map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-orange-500 font-bold">•</span>
                    <div><strong className="text-gray-900">{item.label}:</strong> <span className="text-gray-600 text-sm">{item.desc}</span></div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
              <h3 className="text-xl font-bold text-green-800 mb-4">OPTM's Approach</h3>
              <ul className="space-y-4">
                {[
                  { label: "Non-Invasive", desc: "No injections, no procedures — only oral phyto-molecular compounds" },
                  { label: "Drug-Free", desc: "No NSAIDs, no steroids, no opioids — zero medication dependency" },
                  { label: "100% Non-Surgical", desc: "Never recommends surgery — committed to non-surgical protocols" },
                  { label: "AI-Guided", desc: "60+ biomarker panel identifies root biological cause with 97% accuracy" },
                  { label: "Multi-City", desc: "Clinics in Delhi, Kolkata, and Panchkula" },
                ].map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-green-500 font-bold">•</span>
                    <div><strong className="text-gray-900">{item.label}:</strong> <span className="text-gray-600 text-sm">{item.desc}</span></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What OPTM Does That DPMC Doesn't */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What OPTM Does That DPMC Doesn't</h2>
          <div className="space-y-6">
            {[
              { title: "AI Biomarker Diagnostics", desc: "DPMC works from exam and imaging, which is standard interventional practice. OPTM adds a 60+ marker blood panel for cytokines, muscle age, and metabolic drivers. If you need a nerve block this week, DPMC is built for that. If you want to know why the joint is inflamed, the blood work is the extra step." },
              { title: "Drug-Free Treatment", desc: "DPMC uses medications, nerve blocks, and injections as core tools — appropriate for acute and cancer pain. OPTM does not use NSAIDs, steroids, or opioids. Isolated plant compounds have no addiction signal. That is a choice of method, not a moral ranking." },
              { title: "100% Non-Surgical Commitment", desc: "DPMC offers surgery, including knee replacement, when they judge it necessary. OPTM does not operate and does not list patients for theatre. Clinic series: 89% of surgery-referred patients who complete the protocol do not go on to the operation. Bone-on-bone Grade 4 is still often a surgical conversation." },
              { title: "Biomarker Progress Tracking", desc: "DPMC follows symptoms and the exam, which is how interventional clinics work. OPTM repeats the blood panel so you can see whether IL-6, muscle age, and metabolic markers actually moved. Both are follow-up. They measure different things." },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="flex items-start gap-4">
                  <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Common Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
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

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <Shield className="w-14 h-14 mx-auto mb-5 text-orange-200" />
          <h2 className="text-3xl font-bold mb-4">If you want the blood-panel path, not a block</h2>
          <p className="text-orange-100 mb-8">Biomarker diagnostics plus consult. Delhi clinic: South Extension. If you need an interventional procedure, DPMC is set up for that.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-orange-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}


