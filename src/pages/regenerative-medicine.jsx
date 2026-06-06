import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Leaf, Dna, Activity, Brain, ArrowRight } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '../components/MedicalAuthorByline';

const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "FAQPage"],
  "name": "Regenerative Medicine – OPTM Healthcare",
  "description": "Advanced regenerative medicine using AI-guided phyto-molecular therapy for natural tissue repair and regeneration. Dr. Apurba Ganguly's 45+ years of research.",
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

const faqs = [
  { q: "Is phyto-molecular therapy the same as herbal medicine?", a: "No. Our compounds are pharmaceutical-grade, clinically dosed plant extracts — standardised to active compound levels and supported by published peer-reviewed research, not traditional herbal medicine." },
  { q: "How is this different from PRP (platelet-rich plasma)?", a: "PRP is an injection-based procedure relying on growth factors in your own blood. Our approach is fully oral and systemic — treating the whole biochemical environment, not just the injection site. No needles required." },
  { q: "Is there published research behind OPTM's approach?", a: "Yes. Dr. Apurba Ganguly's research has been published in PubMed-indexed journals including the Caspian Journal of Internal Medicine. Studies document significant improvements in OA biomarkers, pain scores, and functional outcomes." },
];

export default function RegenerativeMedicinePage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Regenerative Medicine India – Phyto-Molecular Therapy | OPTM Healthcare"
        description="India's advanced regenerative medicine with AI diagnostics + phyto-molecular therapy. Natural tissue repair without injections or stem cells. Treats arthritis, disc issues, cartilage damage. Book ₹990 assessment."
        keywords="regenerative medicine India, phyto-molecular therapy, natural tissue regeneration, joint regeneration treatment, cartilage repair naturally, non-surgical regenerative medicine"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[{ name: "Home", url: "/" }, { name: "Regenerative Medicine", url: "/regenerative-medicine" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-700 to-cyan-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              35 Years of Clinical Regenerative Research
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Your Body Can Repair Itself.<br />
              <span className="text-teal-200">We Show It How.</span>
            </h1>
            <p className="text-xl text-teal-100 max-w-3xl mx-auto mb-8">
              OPTM's regenerative approach doesn't block pain signals or cut out damaged tissue. We change the biological environment — so your body does the healing it was always capable of.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-teal-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-lg">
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
      <div className="bg-teal-50 border-b border-teal-100">
        <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["50,000+", "Patients Treated"], ["89%", "Surgery Avoided"], ["35 Years", "Research Foundation"], ["3 Pubs", "PubMed-Indexed Studies"]].map(([val, label]) => (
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
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">The 4 Pillars of OPTM Regenerative Medicine</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">Each pillar reinforces the others. Together they create conditions where your body's repair mechanisms can work at full capacity.</p>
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

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">FAQs</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 flex justify-between items-center">
                  {faq.q} <span className="text-teal-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>}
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
            {[["/knee-pain", "Knee Pain"], ["/knee-osteoarthritis", "Knee OA"], ["/knee-cartilage-damage", "Cartilage Damage"], ["/non-surgical-treatments", "Non-Surgical Treatments"], ["/AdvancedPhytotherapy", "Advanced Phytotherapy"], ["/BioMusculoIndex", "Bio-Musculo Index"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-white text-teal-700 rounded-full text-sm font-medium hover:bg-teal-100 border border-teal-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-cyan-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Start Your Regenerative Journey</h2>
          <p className="text-teal-100 mb-8 text-lg">₹990 assessment — full biomarker mapping + personalised regenerative plan.</p>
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
          <Link to="/avoid-knee-surgery" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-green-700 font-medium">Avoid Knee Surgery</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition" />
          </Link>
          <Link to="/cartilage-generation" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-green-700 font-medium">Cartilage Regeneration</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition" />
          </Link>
        </div>
      </section>

      <MedicalAuthorByline lastUpdated="2026-05-01" nextReviewDue="2026-08-01" readTime="5 min" />

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}