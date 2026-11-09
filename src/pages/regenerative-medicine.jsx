import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Leaf, Dna, Activity, Brain, ArrowRight, ChevronDown } from 'lucide-react';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { QuickAnswerBlock, SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';
const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "FAQPage"],
  "name": "Regenerative Medicine – OPTM Healthcare",
  "description": "Non-surgical regenerative work at OPTM: biomarker mapping, isolated plant compounds, movement, and nutrition. Dr. Apurba Ganguly's 35+ years of research.",
  "about": { "@type": "MedicalCondition", "name": "Tissue Degeneration" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "mainEntity": [
    { "@type": "Question", "name": "How is OPTM's regenerative medicine different from stem cell therapy?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM's phyto-molecular therapy doesn't require injections, stem cells, or any invasive procedures. Our pharmaceutical-grade plant compounds stimulate your body's own natural repair mechanisms at the cellular level, promoting tissue regeneration without the risks or costs of stem cell therapy." } },
    { "@type": "Question", "name": "What conditions can regenerative medicine treat?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM's regenerative approach treats knee osteoarthritis, cartilage degeneration, disc degeneration, tendon injuries, ligament tears, frozen shoulder, and more. Our AI biomarker diagnostics identify exactly which tissues need repair and how to target treatment." } },
    { "@type": "Question", "name": "How long does regenerative treatment take?", "acceptedAnswer": { "@type": "Answer", "text": "Most patients experience initial improvement within 3-4 weeks. True tissue regeneration is a gradual process — optimal results typically develop over 3-6 months of treatment. OPTM provides a personalized timeline based on your condition severity and biomarker profile." } }
  ]
};

const pillars = [
  { icon: Dna, title: "AI Biomarker Diagnostics", desc: "60+ biomarkers measure your biological age, inflammatory status, and tissue repair capacity — the foundation of all regenerative therapy." },
  { icon: Leaf, title: "Phyto-Molecular Therapy", desc: "Clinically studied plant compounds (boswellia, curcumin, proteolytic enzymes, collagen precursors) that activate the body's own repair mechanisms." },
  { icon: Activity, title: "Bio-Musculo Index", desc: "Dr. Ganguly's proprietary metric measuring muscle-to-biological-age ratio. Reversing your BMI is the cornerstone of lasting joint regeneration." },
  { icon: Brain, title: "Nutritional Regeneration", desc: "Condition-specific micronutrient protocols that change the biochemical environment — enabling cartilage, tendon, and muscle regeneration." },
];

const faqs2 = [
  { q: "Is phyto-molecular therapy the same as herbal medicine?", a: "No. Our compounds are pharmaceutical-grade, clinically dosed plant extracts — standardised to active compound levels and supported by published peer-reviewed research, not traditional herbal medicine." },
  { q: "How is this different from PRP (platelet-rich plasma)?", a: "PRP is an injection-based procedure relying on growth factors in your own blood. Our approach is fully oral and systemic — treating the whole biochemical environment, not just the injection site. No needles required." },
  { q: "Is there published research behind OPTM's approach?", a: "Yes. Dr. Apurba Ganguly's research has been published in PubMed-indexed journals including the Caspian Journal of Internal Medicine. Studies document significant improvements in OA biomarkers, pain scores, and functional outcomes." },
  { q: "How quickly does regenerative medicine work?", a: "Most patients experience initial improvement within 3-4 weeks. True tissue regeneration takes 3-6 months. Unlike surgery which has a fixed recovery timeline, regenerative healing continues to improve for 12+ months." },
  { q: "Who is a good candidate for regenerative medicine?", a: "Good candidates include patients with Grade 1-3 osteoarthritis, tendon degeneration, disc degeneration, and those wanting to avoid surgery. We evaluate each patient's regenerative potential through our AI biomarker panel." },
  { q: "Are there any side effects of phyto-molecular therapy?", a: "Side effects are extremely rare and mild when they occur — typically minor digestive sensitivity that resolves quickly. Unlike NSAIDs, steroids, or surgery, there are no significant risks." },

  // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
  ...getFaqsForPath('/regenerative-medicine').map((f) => ({ q: f.question, a: f.answer })),
];

const faqs = [
  { q: "Is phyto-molecular therapy the same as herbal medicine?", a: "No. Our compounds are pharmaceutical-grade, clinically dosed plant extracts — standardised to active compound levels and supported by published peer-reviewed research, not traditional herbal medicine." },
  { q: "How is this different from PRP (platelet-rich plasma)?", a: "PRP is an injection-based procedure relying on growth factors in your own blood. Our approach is fully oral and systemic — treating the whole biochemical environment, not just the injection site. No needles required." },
  { q: "Is there published research behind OPTM's approach?", a: "Yes. Dr. Apurba Ganguly's research has been published in PubMed-indexed journals including the Caspian Journal of Internal Medicine. Studies document significant improvements in OA biomarkers, pain scores, and functional outcomes." },
];

export default function RegenerativeMedicinePage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [openFaq2, setOpenFaq2] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Regenerative Medicine India – Phyto-Molecular Therapy | OPTM Healthcare"
        description="Regenerative work without injections or stem cells: a 60+ marker panel, then plant compounds and movement. For arthritis, disc issues, cartilage damage. Book an assessment."
        keywords="regenerative medicine India, phyto-molecular therapy, natural tissue regeneration, joint regeneration treatment, cartilage repair naturally, non-surgical regenerative medicine"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[{ name: "Home", url: "/" }, { name: "Regenerative Medicine", url: "/regenerative-medicine" }]} />
      <SpeakableSchema />

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-700 to-cyan-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              35 Years of Clinical Regenerative Research
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Regenerative Medicine – Joint & Tissue Repair Naturally
            </h1>
            <p className="text-xl text-teal-100 max-w-3xl mx-auto mb-8">
              Joint pain, sports injuries, and tissue wear — treated without injections or surgery. The method is to change the biochemical environment (inflammation, nutrition, muscle load) so repair has a chance. It is slow. Cartilage does not grow back in a week.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-teal-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-lg">
                Book Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-teal-50 border-b border-teal-100">
        <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["100,000+", "Patients Treated"], ["89%", "Surgery Avoided"], ["35 Years", "Research Foundation"], ["3 Pubs", "PubMed-Indexed Studies"]].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-teal-700">{val}</div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* The 4 Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">The 4 Pillars of OPTM Regenerative Medicine for Joint Pain</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">None of these works well alone. Markers without a plan are a lab bill. Compounds without load management are a bottle. Together they set conditions for repair.</p>
          <div className="grid sm:grid-cols-2 gap-8">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-teal-50 rounded-2xl p-8 border border-teal-100 hover:border-teal-300 transition-all">
                <div className="w-14 h-14 rounded-xl bg-teal-600 flex items-center justify-center mb-5">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions Treated Regeneratively */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Conditions Treated with Regenerative Medicine for Joint & Sports Injury Recovery</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">Grade 1–3 wear responds better than bone-on-bone. We say no when the joint is past what biology can reasonably do.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              "Knee Osteoarthritis", "Cartilage Degeneration", "Disc Degeneration", "Tendon Injuries",
              "Ligament Tears", "Frozen Shoulder", "Rotator Cuff Injury", "Meniscus Tears",
              "Plantar Fasciitis", "Achilles Tendinopathy", "Muscle Degeneration", "Joint Stiffness"
            ].map(condition => (
              <div key={condition} className="bg-teal-50 rounded-lg p-3 border border-teal-100 text-center">
                <span className="text-gray-800 font-medium text-sm">{condition}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Regenerative Medicine Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">The Regenerative Protocol: Timeline & Process</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">Your body's natural repair mechanisms, activated and accelerated by precise molecular targeting</p>
          <div className="max-w-4xl mx-auto space-y-5">
            {[
              { phase: "Week 1–2", title: "Biomarker mapping", detail: "A 60+ marker blood panel: inflammatory cytokines, growth factors, oxidative stress, tissue-repair capacity. That score is your starting point — not a promise of regeneration." },
              { phase: "Week 2–6", title: "Cellular Activation Phase", detail: "Pharmaceutical-grade phyto-molecular compounds target specific regeneration pathways. Anti-inflammatory compounds reduce catabolic environment while growth-promoting compounds activate tissue repair. Most patients feel initial improvements." },
              { phase: "Week 6–12", title: "Active Tissue Regeneration", detail: "During this critical phase, collagen synthesis increases, cartilage matrix rebuilding occurs, and tendon/ligament structure strengthens. Movement RX begins to guide proper tissue alignment during regeneration." },
              { phase: "Week 12–24", title: "Functional Remodeling", detail: "Newly regenerated tissue undergoes functional remodeling. Strengthening exercises integrate the repaired tissue into normal movement patterns. Follow-up biomarker panel confirms regenerative progress." },
            ].map(({ phase, title, detail }) => (
              <div key={phase} className="bg-white rounded-xl p-6 shadow-md border-l-4 border-teal-500">
                <div className="flex items-start gap-4">
                  <div className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">{phase}</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                    <p className="text-gray-600 leading-relaxed">{detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">Cost of Regenerative Medicine at OPTM</h2>
            <p className="text-center text-gray-600 mb-8">Priced as a programme, not a single shot. Relief from a steroid is cheaper this month and more expensive over two years.</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-teal-50 rounded-xl p-6 border border-teal-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Initial Assessment</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-teal-600 mr-2">✓</span> Head to Toe Checkup</li>
                  <li className="flex items-start"><span className="text-teal-600 mr-2">✓</span> Head to Toe Diagnosis</li>
                  <li className="flex items-start"><span className="text-teal-600 mr-2">✓</span> Consultation</li>
                  <li className="flex items-start"><span className="text-teal-600 mr-2">✓</span> Registration Fees</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Regenerative Program</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Custom-priced by condition and extent</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> All pharmaceutical-grade compounds included</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Movement RX sessions included</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Biomarker monitoring throughout</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> EMI options available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research backing */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Published Research Backing</h2>
          <div className="space-y-4">
            {[
              { title: "Management of muscular dystrophy during osteoarthritis disorder", journal: "Caspian J Intern Med, 2019", pmid: "31363397" },
              { title: "Role of Jumpstart Nutrition® in Ca:P ratio and PTH in OA patients", journal: "Med Sci (Basel), 2019", pmid: "31766751" },
              { title: "Outcome measures in OA patients with Jumpstart Nutrition® supplementation", journal: "Caspian J Intern Med, 2024", pmid: "38440199" },
            ].map(({ title, journal, pmid }) => (
              <div key={pmid} className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <p className="font-semibold text-gray-900 text-sm mb-1">{title}</p>
                <p className="text-gray-500 text-xs">{journal}</p>
                <a href={`https://pubmed.ncbi.nlm.nih.gov/${pmid}/`} target="_blank" rel="noopener noreferrer" className="text-teal-600 text-xs font-medium mt-1 inline-block hover:underline">
                  PubMed ID: {pmid} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuickAnswerBlock
        question="How is OPTM's regenerative medicine different from stem cell therapy?"
        answer="OPTM's phyto-molecular therapy doesn't require injections, stem cells, or any invasive procedures. Our pharmaceutical-grade plant compounds stimulate your body's own natural repair mechanisms at the cellular level, promoting tissue regeneration without the risks or costs of stem cell therapy."
      />
      <VoiceSearchQA
        questions={[
          { question: "What conditions can regenerative medicine treat?", answer: "OPTM's regenerative approach treats knee osteoarthritis, cartilage degeneration, disc degeneration, tendon injuries, ligament tears, frozen shoulder, and more. Our AI biomarker diagnostics identify exactly which tissues need repair and how to target treatment." },
          { question: "How long does regenerative treatment take?", answer: "Most patients experience initial improvement within 3-4 weeks. True tissue regeneration is a gradual process — optimal results typically develop over 3-6 months of treatment. OPTM provides a personalized timeline based on your condition severity and biomarker profile." },
          { question: "Is phyto-molecular therapy the same as herbal medicine?", answer: "No. Our compounds are pharmaceutical-grade, clinically dosed plant extracts — standardised to active compound levels and supported by published peer-reviewed research, not traditional herbal medicine." }
        ]}
      />

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs2.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq2(openFaq2 === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 flex justify-between items-center">
                  {faq.q} <ChevronDown className={`w-5 h-5 text-teal-600 flex-shrink-0 transition-transform ${openFaq2 === i ? 'rotate-180' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq2 === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Silo */}
      <section className="py-12 bg-teal-50 text-center">
        <div className="max-w-5xl mx-auto px-4">
          <h3 className="text-lg font-bold text-gray-900 mb-5">Explore Conditions We Treat Regeneratively</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "Knee Pain"], ["/knee-osteoarthritis", "Knee OA"], ["/knee-cartilage-damage", "Cartilage Damage"], ["/non-surgical-treatments", "Non-Surgical Treatments"], ["/advanced-phytotherapy", "Advanced Phytotherapy"], ["/bio-musculo-index", "Bio-Musculo Index"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-white text-teal-700 rounded-full text-sm font-medium hover:bg-teal-100 border border-teal-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalSafetyDisclaimer
          condition="tissue degeneration"
          emergencySymptoms={[
            "Sudden, severe pain with trauma",
            "Signs of infection (fever, swelling, redness)",
            "Sudden inability to bear weight or use a limb",
            "Progressive weakness or numbness"
          ]}
          surgeryIndications={[
            "Grade 4 osteoarthritis with bone-on-bone",
            "Complete tendon/ligament rupture",
            "Structural instability requiring surgical correction",
            "Failed regenerative protocol after 6 months"
          ]}
          contraindications={[
            "Active pregnancy — requires medical clearance",
            "Blood thinning medications — full disclosure required",
            "Active cancer or chemotherapy",
            "Active infection or recent surgery (within 6 weeks)"
          ]}
        />
      </div>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-cyan-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Start with the blood panel</h2>
          <p className="text-teal-100 mb-8 text-lg">Assessment: biomarker mapping, then a written plan. If the joint is past this method, we will say so in that visit.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-teal-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      {/* Internal Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Explore Related Treatments</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link to="/natural-pain-relief" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-green-700 font-medium">Natural Pain Relief</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition" />
          </Link>
          <Link to="/knee-osteoarthritis" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-green-700 font-medium">Knee Osteoarthritis Treatment</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition" />
          </Link>
          <Link to="/chronic-pain-treatment" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-green-700 font-medium">Chronic Pain Treatment</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition" />
          </Link>
          <Link to="/avoid-knee-surgery-protocol" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-green-700 font-medium">Avoid Knee Surgery Protocol</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition" />
          </Link>
          <Link to="/cartilage-regeneration-knee" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-green-700 font-medium">Cartilage Regeneration</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition" />
          </Link>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

