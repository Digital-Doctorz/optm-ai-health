import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Shield, CheckCircle, Minus } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import PageSchema from '../components/PageSchema';

const faqs = [
  { q: "How is OPTM different from Jiva Ayurveda?", a: "Jiva Ayurveda follows traditional Ayurvedic principles using whole-herb preparations, pulse diagnosis, and Panchakarma detox. OPTM uses modern AI biomarker diagnostics and standardised pharmaceutical-grade phyto-molecular compounds. While Jiva offers general wellness Ayurveda, OPTM specialises in evidence-based pain management with measurable clinical outcomes." },
  { q: "Which is better for chronic pain â€” Jiva or OPTM?", a: "For chronic pain specifically, OPTM's approach is more targeted. Jiva treats pain as part of a general Ayurvedic imbalance. OPTM uses AI diagnostics to identify the exact biological drivers of pain â€” inflammation markers, muscle age, metabolic factors â€” and deploys specific phyto-molecular compounds at therapeutic concentrations to address them." },
  { q: "Does Jiva Ayurveda use AI or biomarker testing?", a: "No. Jiva uses traditional Ayurvedic pulse diagnosis (Nadi Pariksha) and clinical examination. OPTM is the only pain management clinic in India using AI-powered blood biomarker analysis with 60+ markers and 97% diagnostic accuracy." },
  { q: "Is OPTM cheaper than Jiva Ayurveda?", a: "Jiva's consultation fee is â‚¹299 (valid 3 months), which is highly affordable. OPTM's assessment is â‚¹ but includes comprehensive AI biomarker testing. Full treatment costs differ: Jiva prescribes herbal medicines and Panchakarma; OPTM uses standardised phyto-molecular compounds with established clinical dosages." },
  { q: "Does Jiva Ayurveda have clinics near me in Delhi or Kolkata?", a: "Jiva has 120+ clinics across India including locations in Delhi NCR and a clinic in Kolkata (Sarat Bose Road). OPTM has clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Both have a presence in these cities." },
  { q: "Which approach has more scientific evidence?", a: "OPTM uses standardised pharmaceutical-grade compounds with published clinical research in peer-reviewed journals, including RCTs on curcumin-phospholipid complex (equivalent to ibuprofen for OA pain, per Cochrane Review) and standardised AKBA boswellic acids. Jiva's evidence is based on traditional Ayurvedic knowledge with some modern published research on their products." },
];

export default function JivaAyurvedaVsOptm() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Jiva Ayurveda vs OPTM Healthcare â€” Non-Surgical Pain Treatment Comparison"
        description="Compare Jiva Ayurveda vs OPTM Healthcare: approach, diagnostics, treatment methods, and costs. Jiva offers traditional Ayurveda; OPTM provides AI biomarker diagnostics and standardised phyto-molecular therapy for pain relief."
        keywords="Jiva Ayurveda vs OPTM, Jiva Ayurveda alternative, Jiva Ayurveda comparison, Ayurveda vs modern pain treatment, best non-surgical pain clinic, Jiva vs OPTM"
        schemaData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Jiva Ayurveda vs OPTM Healthcare â€” Non-Surgical Pain Treatment Comparison",
          "description": "Detailed comparison between Jiva Ayurveda and OPTM Healthcare for pain management.",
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
          { name: "Jiva Ayurveda vs OPTM", url: "/jiva-ayurveda-vs-optm" }
        ]}
        faqs={faqs.map(f => ({ q: f.q, a: f.a }))}
      />

      {/* ItemList Schema for AI comparison extraction */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Jiva Ayurveda vs OPTM Healthcare â€” Pain Treatment Comparison",
        "description": "Side-by-side comparison of Jiva Ayurveda and OPTM Healthcare for non-surgical pain management.",
        "numberOfItems": 2,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "MedicalBusiness",
              "name": "Jiva Ayurveda",
              "description": "Traditional Ayurvedic clinic using whole-herb preparations, pulse diagnosis (Nadi Pariksha), and Panchakarma detox for general wellness and pain management.",
              "medicalSpecialty": "Ayurveda",
              "availableService": ["Pulse Diagnosis", "Panchakarma Detox", "Herbal Medicine", "General Wellness"]
            }
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@type": "MedicalBusiness",
              "name": "OPTM Healthcare",
              "description": "Modern non-surgical pain management using AI biomarker diagnostics (60+ markers, 97% accuracy) and standardised pharmaceutical-grade phyto-molecular compounds with published clinical research.",
              "foundingDate": "2011",
              "medicalSpecialty": "Non-Surgical Pain Management",
              "availableService": ["AI Biomarker Diagnostics", "Phyto-Molecular Therapy", "Movement RX", "BioMusculo Index"]
            }
          }
        ]
      }) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-600 to-amber-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Comparison Guide â€” Traditional vs Modern Plant-Based Medicine
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Jiva Ayurveda vs OPTM:{" "}
              <span className="text-amber-200">Traditional Wisdom Meets Modern Science</span>
            </h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto mb-8">
              Both Jiva and OPTM use plants for healing â€” but their philosophies, methods, and clinical evidence differ. Here's an honest comparison to help you choose.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-amber-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-50 transition-all shadow-lg">
                Book â‚¹ Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Quick Overview</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center text-white font-bold text-sm">JV</div>
                <h3 className="text-xl font-bold text-gray-900">Jiva Ayurveda</h3>
              </div>
              <div className="space-y-3 text-sm text-gray-600">
                <p><strong>Founded:</strong> 1992 by Dr. Partap Chauhan</p>
                <p><strong>Focus:</strong> General wellness and disease treatment through Ayurveda</p>
                <p><strong>Clinics:</strong> 120+ across India</p>
                <p><strong>Approach:</strong> Ayurvedic pulse diagnosis, Panchakarma detox, herbal medicines</p>
                <p><strong>Consultation:</strong> â‚¹299 (valid 3 months)</p>
                <p><strong>Products:</strong> Wellness product line (herbal supplements, skincare)</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-green-200 shadow-sm ring-1 ring-green-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-sm">OP</div>
                <h3 className="text-xl font-bold text-gray-900">OPTM Healthcare</h3>
              </div>
              <div className="space-y-3 text-sm text-gray-600">
                <p><strong>Founded:</strong> 2011 by Dr. Apurba Ganguly</p>
                <p><strong>Focus:</strong> Evidence-based non-surgical pain management</p>
                <p><strong>Clinics:</strong> Delhi, Kolkata, Panchkula</p>
                <p><strong>Approach:</strong> AI biomarker diagnostics + standardised phyto-molecular therapy + Movement RX</p>
                <p><strong>Assessment:</strong> â‚¹ (includes AI biomarker test + consultation)</p>
                <p><strong>Research:</strong> Published clinical research, AI-validated outcomes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Detailed Comparison</h2>
          <p className="text-gray-600 mb-10">How Jiva Ayurveda and OPTM differ across key dimensions.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-4 font-bold text-gray-900 w-1/4">Dimension</th>
                  <th className="text-left p-4 font-bold text-amber-700 w-[30%]">Jiva Ayurveda</th>
                  <th className="text-left p-4 font-bold text-green-700 w-[30%]">OPTM Healthcare</th>
                  <th className="text-center p-4 font-bold text-gray-600 w-[15%]">Advantage</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { dim: "Diagnostics", jiva: "Pulse diagnosis (Nadi Pariksha) + Ayurvedic constitutional assessment", optm: "AI-powered blood biomarker analysis â€” 60+ markers including cytokines, muscle age, metabolic indicators", adv: "OPTM" },
                  { dim: "Treatment Philosophy", jiva: "Traditional Ayurveda: balance doshas, detox, whole-herb remedies", optm: "Evidence-based: identify biological root cause, deploy targeted phyto-molecular compounds at therapeutic doses", adv: "Differ" },
                  { dim: "Plant Medicine", jiva: "Whole-herb preparations, traditional formulations", optm: "Standardised pharmaceutical-grade extracts: 29x bioavailable curcumin, â‰¥30% AKBA boswellic acids, therapeutic concentrations", adv: "OPTM" },
                  { dim: "Pain Management Focus", jiva: "General wellness â€” pain treated as part of dosha imbalance", optm: "Specialised pain management â€” dedicated protocols for knee, back, spine, shoulder, sciatica, chronic pain", adv: "OPTM" },
                  { dim: "Clinical Evidence", jiva: "Traditional knowledge base; some published research on products", optm: "Published RCTs, AI-validated outcomes, 94-97% success rates, biomarker-verified results", adv: "OPTM" },
                  { dim: "Objective Measurement", jiva: "Subjective â€” pulse reading, symptom reporting", optm: "Quantitative â€” biomarker blood tests track inflammation, muscle age, metabolic improvement objectively", adv: "OPTM" },
                  { dim: "Clinic Network", jiva: "120+ clinics across India â€” largest Ayurvedic network", optm: "3 clinics â€” Delhi, Kolkata, Panchkula", adv: "Jiva" },
                  { dim: "Consultation Cost", jiva: "â‚¹299 (valid 3 months, multiple visits)", optm: "â‚¹ (single assessment with full biomarker panel)", adv: "Jiva" },
                  { dim: "Specialisation", jiva: "General wellness â€” treats 100+ diseases Ayurvedically", optm: "Specialised pain management â€” musculoskeletal and chronic pain only", adv: "Differ" },
                ].map((row, i) => (
                  <tr key={i} className="border-t border-gray-100">
                    <td className="p-4 font-semibold text-gray-900">{row.dim}</td>
                    <td className="p-4 text-gray-600">{row.jiva}</td>
                    <td className="p-4 text-gray-600">{row.optm}</td>
                    <td className="p-4 text-center">
                      {row.adv === "OPTM" ? <span className="inline-flex items-center gap-1 text-green-600 font-semibold text-xs"><CheckCircle className="w-4 h-4" /> OPTM</span> :
                       row.adv === "Jiva" ? <span className="inline-flex items-center gap-1 text-amber-600 font-semibold text-xs"><CheckCircle className="w-4 h-4" /> Jiva</span> :
                       <span className="inline-flex items-center gap-1 text-gray-400 text-xs"><Minus className="w-4 h-4" /> â€”</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* The Critical Difference */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">The Critical Difference: Standardisation</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-amber-200 shadow-sm">
              <h3 className="text-lg font-bold text-amber-800 mb-4">Traditional Ayurveda (Jiva)</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>â€¢ Uses whole-herb powders and traditional formulations</li>
                <li>â€¢ Active compound concentration: 3-5% (varies by batch)</li>
                <li>â€¢ Bioavailability: Low â€” limited absorption in bloodstream</li>
                <li>â€¢ Dosage: Based on tradition and pulse diagnosis</li>
                <li>â€¢ Quality: Depends on raw herb sourcing and preparation</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-green-200 shadow-sm ring-1 ring-green-300">
              <h3 className="text-lg font-bold text-green-800 mb-4">Phyto-Molecular Therapy (OPTM)</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>â€¢ Uses standardised, isolated active compounds</li>
                <li>â€¢ Active compound concentration: â‰¥30% (pharmaceutical-grade)</li>
                <li>â€¢ Bioavailability: 29x higher (phospholipid complex technology)</li>
                <li>â€¢ Dosage: Biomarker-guided, evidence-based therapeutic doses</li>
                <li>â€¢ Quality: GMP-certified, batch-tested for potency and purity</li>
              </ul>
            </div>
          </div>
          <p className="text-center text-gray-500 text-sm mt-8">
            Same plant origins. Entirely different biological impact. This is the difference between traditional herbal medicine and modern phyto-molecular therapy.
          </p>
        </div>
      </section>

      {/* When to Choose Each */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">When to Choose Which</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-amber-50 rounded-2xl p-8 border border-amber-200">
              <h3 className="text-xl font-bold text-amber-800 mb-4">Choose Jiva Ayurveda Ifâ€¦</h3>
              <ul className="space-y-3">
                {[
                  "You prefer traditional Ayurvedic medicine and holistic wellness",
                  "You want very affordable consultations (â‚¹299 for 3 months)",
                  "You are looking for general wellness, not specialised pain treatment",
                  "You want access to a large network of 120+ clinics",
                  "You are interested in Panchakarma detox and lifestyle Ayurveda",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
              <h3 className="text-xl font-bold text-green-800 mb-4">Choose OPTM Ifâ€¦</h3>
              <ul className="space-y-3">
                {[
                  "You want targeted, evidence-based pain treatment â€” not general wellness",
                  "You want AI biomarker diagnostics to find the exact biological cause",
                  "You want standardised pharmaceutical-grade plant compounds, not whole herbs",
                  "You want objective progress tracking through biomarker re-testing",
                  "You have a specific condition: knee OA, back pain, sciatica, frozen shoulder",
                  "You prefer modern clinical evidence over traditional knowledge",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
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
                  <span className="text-amber-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-amber-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <Shield className="w-14 h-14 mx-auto mb-5 text-amber-200" />
          <h2 className="text-3xl font-bold mb-4">Experience Modern Phyto-Molecular Pain Relief</h2>
          <p className="text-amber-100 mb-8">â‚¹ includes AI biomarker diagnostics + consultation. Evidence-based, drug-free, non-surgical.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-amber-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}


