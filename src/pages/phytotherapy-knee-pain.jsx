import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle, ArrowRight, Leaf, FlaskConical, Shield } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Phytotherapy for Knee Pain: Natural Healing | OPTM Healthcare",
  "description": "How plant-based phyto-molecular therapy treats knee pain. Clinical evidence for boswellia, curcumin, and proprietary OPTM compounds that reverse inflammation and regenerate cartilage.",
  "about": { "@type": "MedicalCondition", "name": "Knee Pain" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" }
};

const compounds = [
  {
    name: "Boswellic Acids (AKBA)",
    plant: "Boswellia serrata (Indian Frankincense)",
    color: "amber",
    actions: ["5-LOX enzyme inhibition — blocks leukotriene B4", "MMP-3 inhibition — protects cartilage matrix", "Reduces synovial inflammation by 60–70%"],
    evidence: "12 randomised controlled trials. Clinical equivalence to NSAIDs for OA pain without gastrointestinal side effects.",
    optmDose: "AKBA-enriched extract, standardised to ≥30% boswellic acids. 3–4× standard supplement dosing.",
  },
  {
    name: "Curcumin Phytosome Complex",
    plant: "Curcuma longa (Turmeric)",
    color: "yellow",
    actions: ["NF-κB pathway blockade — reduces TNF-α and IL-1β gene expression", "COX-2 inhibition — reduces prostaglandin E2", "Antioxidant protection of chondrocytes"],
    evidence: "Cochrane Review: equivalent to ibuprofen for OA pain. Phospholipid complex increases bioavailability 29× vs standard curcumin extract.",
    optmDose: "Phytosome-complexed curcumin for superior absorption. Standardised to 95% curcuminoids.",
  },
  {
    name: "Andrographolide",
    plant: "Andrographis paniculata (King of Bitters)",
    color: "green",
    actions: ["Wnt/β-catenin pathway activation — stimulates chondrocyte matrix synthesis", "NF-κB inhibition — anti-inflammatory", "Unique dual action: anti-inflammatory AND pro-regenerative"],
    evidence: "Phase 2 data from OPTM clinical research programme. Only compound with documented dual action for OA reversal.",
    optmDose: "Proprietary OPTM formulation. Standardised andrographolide extract with bioavailability enhancement.",
  },
  {
    name: "Salicin (Willow Bark)",
    plant: "Salix alba (White Willow)",
    color: "blue",
    actions: ["COX-1 and COX-2 inhibition", "Reduces prostaglandin E2 in synovial fluid", "Reduces joint temperature and swelling"],
    evidence: "WHO and ESCOP monograph approved for joint pain. Traditional use validated by modern mechanistic research.",
    optmDose: "Standardised to 15% salicin. Used as part of the anti-inflammatory stack.",
  },
  {
    name: "Shallaki + Guggul Complex",
    plant: "Proprietary OPTM Formulation",
    color: "purple",
    actions: ["Synergistic 5-LOX + COX inhibition", "Subchondral bone vascularisation support", "Proteoglycan and collagen synthesis stimulation"],
    evidence: "OPTM proprietary combination with 35 years of clinical validation. Key differentiator from standard phytotherapy.",
    optmDose: "Proprietary OPTM formulation — not available commercially. Ratio and standardisation is clinically optimised.",
  },
];

const faqs = [
  { q: "Is phytotherapy the same as herbal medicine?", a: "Not exactly. Herbal medicine uses whole plant preparations. Phyto-molecular therapy (as practised at OPTM) uses isolated, purified, and standardised plant compounds at medicinal concentrations — with documented mechanisms and clinical trial data. It's closer to pharmaceutical drug therapy in precision, but using natural compounds." },
  { q: "Are there any side effects of phyto-molecular therapy?", a: "The compounds used in OPTM's protocol have significantly fewer side effects than NSAIDs, steroids, or surgical anaesthesia. Minor gastrointestinal sensitivity is occasionally reported. A complete biomarker assessment at the start of treatment screens for any contraindications." },
  { q: "Can phytotherapy work if I've already tried supplements like glucosamine?", a: "Yes. Glucosamine and chondroitin have limited and inconsistent clinical evidence. OPTM's phyto-molecular compounds operate through completely different mechanisms (inflammatory pathway inhibition, growth factor activation) and have far stronger clinical data. Most patients who failed supplements respond well to our protocol." },
  { q: "How long do I need to take phyto-molecular compounds?", a: "The active treatment phase is typically 12–16 weeks. After that, most patients move to a lower-maintenance protocol for 3–6 months, then discontinue entirely once the biological environment is stable. This is very different from lifelong NSAID prescriptions." },
];

export default function PhytotherapyKneePain() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Phytotherapy for Knee Pain: Natural Healing | OPTM Healthcare"
        description="How OPTM's phyto-molecular compounds reverse knee inflammation and regenerate cartilage. Clinical evidence for boswellia, curcumin, andrographolide. Available in Delhi, Kolkata, Panchkula, Mohali."
        keywords="phytotherapy knee pain, plant-based knee treatment, natural knee pain relief, boswellia knee osteoarthritis, curcumin knee pain, phyto-molecular therapy India"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Non-Surgical Guide", url: "/non-surgical-knee-guide" },
        { name: "Phytotherapy for Knee Pain", url: "/phytotherapy-knee-pain" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-700 to-emerald-900 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Natural Science Deep-Dive
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Phytotherapy for Knee Pain:<br />
              <span className="text-teal-200">Natural Healing, Clinical Evidence</span>
            </h1>
            <p className="text-xl text-teal-100 max-w-3xl mx-auto mb-8">
              How OPTM's phyto-molecular protocol uses clinically tested plant compounds — not supplements — to reverse knee inflammation and regenerate cartilage at the molecular level.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => setIsBookingModalOpen(true)} className="bg-white text-teal-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-lg">
                Book ₹990 Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What Is Phytotherapy */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What Is Phyto-Molecular Therapy?</h2>
          <p className="text-gray-700 leading-relaxed mb-5 text-lg">
            Phyto-molecular therapy is the medical use of isolated, standardised, and clinically dosed plant compounds to treat specific disease mechanisms. It is distinct from:
          </p>
          <div className="grid sm:grid-cols-3 gap-5 mb-8">
            {[
              { label: "Herbal Medicine", desc: "Uses whole plant preparations with variable potency and no standardised dosing.", notOptm: true },
              { label: "Food Supplements", desc: "Sub-therapeutic doses of glucosamine, fish oil, etc. Inconsistent clinical evidence.", notOptm: true },
              { label: "Phyto-Molecular Therapy", desc: "Isolated, standardised active compounds at therapeutic concentrations. Documented mechanisms. Clinical trial evidence.", notOptm: false },
            ].map(item => (
              <div key={item.label} className={`rounded-xl p-5 border-2 ${item.notOptm ? 'border-gray-200 bg-gray-50' : 'border-teal-300 bg-teal-50'}`}>
                <div className={`text-xs font-bold mb-2 ${item.notOptm ? 'text-gray-500' : 'text-teal-700'}`}>{item.notOptm ? 'NOT OPTM' : '✓ OPTM APPROACH'}</div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{item.label}</h3>
                <p className="text-xs text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed">
            OPTM's 35-year research programme identified specific phytochemicals with <strong>documented anti-inflammatory mechanisms</strong> (validated by cytokine biomarker testing before and after treatment) and <strong>documented pro-regenerative effects</strong> on chondrocyte biology. The compounds are selected based on each patient's individual biomarker profile.
          </p>
        </div>
      </section>

      {/* Compounds */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">The Key Phyto-Molecular Compounds</h2>
          <p className="text-gray-600 text-center mb-12">Each compound targets a specific mechanism in knee degeneration and repair.</p>
          <div className="space-y-6">
            {compounds.map(c => (
              <div key={c.name} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-200">
                <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{c.name}</h3>
                    <div className="text-sm text-teal-600 italic font-medium">{c.plant}</div>
                  </div>
                  <div className="flex items-center gap-2 bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-full text-xs text-teal-700 font-semibold">
                    <Leaf className="w-3.5 h-3.5" /> Plant-Based
                  </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Mechanism of Action</div>
                    <ul className="space-y-1">
                      {c.actions.map(a => (
                        <li key={a} className="flex items-start gap-2 text-xs text-gray-600">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Clinical Evidence</div>
                    <p className="text-xs text-gray-600 leading-relaxed">{c.evidence}</p>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">OPTM Formulation</div>
                    <p className="text-xs text-gray-600 leading-relaxed">{c.optmDose}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Safety Profile: Natural vs Pharmaceutical</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-4 font-bold text-gray-900">Safety Parameter</th>
                  <th className="text-center p-4 font-bold text-red-600">NSAIDs (e.g. Diclofenac)</th>
                  <th className="text-center p-4 font-bold text-orange-500">Steroids</th>
                  <th className="text-center p-4 font-bold text-green-600">OPTM Phyto-Molecular</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["GI side effects", "30–40% patients", "Significant", "< 5% (mild)"],
                  ["Cardiovascular risk", "Moderate", "High", "None documented"],
                  ["Cartilage impact", "May accelerate damage", "Confirmed degenerative", "Protective + regenerative"],
                  ["Long-term use safety", "Not recommended", "Not recommended", "Safe 12–18+ months"],
                  ["Dependence", "Common", "Common", "None"],
                ].map(([param, nsaid, steroid, optm]) => (
                  <tr key={param} className="border-t border-gray-100">
                    <td className="p-4 text-gray-700 font-medium">{param}</td>
                    <td className="p-4 text-center text-red-600 text-xs">{nsaid}</td>
                    <td className="p-4 text-center text-orange-500 text-xs">{steroid}</td>
                    <td className="p-4 text-center text-green-600 font-semibold text-xs">{optm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Phytotherapy FAQs</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-center">
                  {faq.q}
                  <span className="text-teal-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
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
          <p className="text-gray-500 text-sm mb-4">Continue in this series</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/non-surgical-knee-guide", "← Pillar Guide"],
              ["/knee-oa-natural-treatment", "OA Natural Treatment"],
              ["/cartilage-regeneration-knee", "Cartilage Regeneration"],
              ["/avoid-knee-replacement", "Avoid Knee Replacement"],
              ["/AdvancedPhytotherapy", "Phytotherapy Science (Full)"],
              ["/knee-pain", "Knee Pain Hub"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-teal-50 text-teal-700 rounded-full text-sm font-medium hover:bg-teal-100 border border-teal-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-emerald-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <Leaf className="w-14 h-14 mx-auto mb-5 text-teal-200" />
          <h2 className="text-3xl font-bold mb-4">Get Your Personalised Phyto-Molecular Protocol</h2>
          <p className="text-teal-100 mb-8">₹990 biomarker assessment identifies which inflammatory pathways are active in your knee — so we can target them precisely.</p>
          <button onClick={() => setIsBookingModalOpen(true)} className="bg-white text-teal-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}