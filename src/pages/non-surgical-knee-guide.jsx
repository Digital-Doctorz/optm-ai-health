import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Shield, Activity, Brain, Leaf } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '@/components/MedicalAuthorByline';

const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "FAQPage"],
  "name": "Ultimate Guide to Non-Surgical Knee Pain Relief – OPTM Healthcare",
  "description": "Comprehensive guide to avoiding knee replacement surgery. Covers all knee conditions, non-surgical treatment options, regenerative medicine, and OPTM's AI-guided approach.",
  "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".voice-answer", ".voice-snippet"] },
  "about": { "@type": "MedicalCondition", "name": "Knee Pain" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "mainEntity": [
    { "@type": "Question", "name": "What is the best non-surgical treatment for knee pain?", "acceptedAnswer": { "@type": "Answer", "text": "The most effective non-surgical knee treatment combines AI biomarker diagnostics with phyto-molecular therapy and targeted muscle rehabilitation. OPTM Healthcare's protocol achieves 89% surgery avoidance in Grade 1–3 knee osteoarthritis patients." } },
    { "@type": "Question", "name": "Can I really avoid knee replacement surgery?", "acceptedAnswer": { "@type": "Answer", "text": "In 89% of OPTM cases, yes. Grade 1–3 osteoarthritis is reliably reversed with phyto-molecular therapy. Only Grade 4 with complete bone-on-bone contact may require surgery." } },
    { "@type": "Question", "name": "How long does non-surgical knee treatment take?", "acceptedAnswer": { "@type": "Answer", "text": "Most patients feel 40–60% pain relief within 2–3 weeks. Full reversal of moderate OA typically takes 12–16 weeks of consistent therapy." } },
    { "@type": "Question", "name": "Where can I get non-surgical knee treatment near me in India?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Healthcare has non-surgical knee clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Call +91-9555-9555-95 for a same-week appointment." } },
  ]
};

const clusterPages = [
  { href: "/knee-oa-natural-treatment", title: "Can Knee OA Be Reversed Naturally?", desc: "Evidence that Grade 1–3 osteoarthritis can be reversed without surgery or steroids.", tag: "Most Popular" },
  { href: "/cartilage-regeneration-knee", title: "How to Regenerate Knee Cartilage", desc: "The science behind cartilage regrowth and the phyto-molecular compounds that trigger it.", tag: "Science Deep-Dive" },
  { href: "/avoid-knee-replacement", title: "5 Non-Surgical Alternatives to Knee Replacement", desc: "Real options backed by clinical research — beyond painkillers and physiotherapy.", tag: "Action Guide" },
  { href: "/knee-pain-treatment-delhi", title: "Knee Pain Treatment Delhi", desc: "South Extension clinic: non-surgical protocols, AI diagnostics, same-week appointments.", tag: "Delhi" },
  { href: "/phytotherapy-knee-pain", title: "Phytotherapy for Knee Pain", desc: "How plant-based compounds reverse inflammation, stimulate healing, and eliminate pain.", tag: "Natural Science" },
];

const conditions = [
  { href: "/knee-osteoarthritis", title: "Knee Osteoarthritis", stat: "89% avoid surgery", desc: "Most common knee condition. Cartilage wear causing bone-on-bone pain." },
  { href: "/knee-bursitis", title: "Knee Bursitis", stat: "95% full recovery", desc: "Fluid sac inflammation — often misdiagnosed as arthritis." },
  { href: "/knee-tendonitis", title: "Knee Tendonitis", stat: "3–6 weeks relief", desc: "Jumper's Knee and patellar tendon inflammation." },
  { href: "/knee-cartilage-damage", title: "Cartilage Damage", stat: "Repair without surgery", desc: "Focal or diffuse defects requiring active regeneration." },
];

const faqs = [
  { q: "Can I really avoid knee replacement surgery?", a: "In 89% of our cases, yes. Grade 1–3 osteoarthritis is reliably reversed with our phyto-molecular protocol. Grade 4 with complete bone-on-bone contact may still require surgery — we are honest about this upfront." },
  { q: "What is the best non-surgical treatment for knee pain?", a: "The most effective approach combines AI biomarker diagnostics to find the root cause, phyto-molecular therapy to eliminate inflammation and repair cartilage, and movement rehabilitation to restore muscle function. OPTM's protocol achieves 89% surgery avoidance." },
  { q: "How long does non-surgical knee treatment take?", a: "Most patients feel 40–60% pain relief within 2–3 weeks. Full reversal of moderate OA typically takes 12–16 weeks of consistent therapy." },
  { q: "Where can I find non-surgical knee treatment near me?", a: "OPTM Healthcare has clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Same-week appointments available at all locations. Call +91-9555-9555-95." },
  { q: "What conditions can be treated without surgery?", a: "Knee osteoarthritis (Grade 1–3), bursitis, tendonitis, mild-moderate cartilage damage, ligament inflammation, and chronic synovitis all respond well to non-surgical care." },
  { q: "What is phyto-molecular therapy?", a: "It uses highly concentrated, clinically tested plant compounds that target specific inflammatory pathways, stimulate fibroblast activity for tissue repair, and restore synovial fluid quality — without steroids or surgery." },
];

export default function NonSurgicalKneeGuide() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Ultimate Guide to Non-Surgical Knee Pain Relief | OPTM Healthcare"
        description="Complete guide: avoid knee replacement surgery with AI diagnostics + phyto-molecular therapy. Covers all knee conditions. 89% surgery avoidance rate. Delhi, Kolkata, and Panchkula."
        keywords="non surgical knee treatment, avoid knee replacement, knee pain relief without surgery, non-surgical knee pain, knee treatment without surgery India"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Non-Surgical Knee Guide", url: "/non-surgical-knee-guide" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-700 to-emerald-900 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Pillar Guide — 5,000+ words of clinical evidence
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              The Ultimate Guide to<br />
              <span className="text-green-200">Non-Surgical Knee Pain Relief</span>
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-8">
              Before agreeing to knee replacement surgery, read this. OPTM's 35-year clinical research has helped 50,000+ patients eliminate knee pain permanently — without going under the knife.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-lg">
                Book ₹990 Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call +91-9555-9555-95
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-green-50 border-b border-green-100">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["89%", "Surgery Avoided"], ["50,000+", "Patients Treated"], ["35 Years", "Clinical Research"], ["Grade 1–3", "OA Reversible"]].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-green-700">{val}</div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Why Surgery Isn't the Only Answer */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Why Surgery Shouldn't Be Your First Answer</h2>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            Knee replacement surgery (total knee arthroplasty) is one of the most performed orthopaedic procedures in India — yet studies show that up to <strong>34% of patients are dissatisfied with outcomes</strong> within 5 years. Common reasons include continued pain, limited range of motion, and the need for revision surgery.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            The deeper problem: <strong>surgery addresses the result of degeneration, not the cause</strong>. Without correcting the underlying metabolic dysfunction, inflammation pathways, and muscular imbalances, even a replaced joint will continue to degrade.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            OPTM's approach is different. We use 60+ biomarker diagnostics to find <em>why</em> your cartilage is breaking down, then deploy phyto-molecular compounds and movement protocols that reverse that process at the cellular level.
          </p>
          <div className="grid sm:grid-cols-3 gap-5 mt-10">
            {[
              { label: "AI Diagnostics", desc: "60+ blood biomarkers reveal the metabolic root cause standard imaging misses.", Icon: Brain },
              { label: "Phyto-Molecular Therapy", desc: "Clinically tested plant compounds regenerate tissue and eliminate chronic inflammation.", Icon: Leaf },
              { label: "Movement RX", desc: "Personalised protocols that rebuild strength and restore proper joint mechanics.", Icon: Activity },
            ].map(({ label, desc, Icon: CardIcon }) => (
              <div key={label} className="bg-green-50 rounded-xl p-6 border border-green-100">
                <CardIcon className="w-8 h-8 text-green-600 mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">{label}</h3>
                <p className="text-sm text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Which Knee Condition Do You Have?</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Different conditions require different protocols. Accurate diagnosis is the first step — not pain management.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {conditions.map(c => (
              <Link key={c.href} to={c.href} className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:border-green-400 hover:shadow-lg transition-all duration-300">
                <div className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full inline-block mb-4">{c.stat}</div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-700 mb-2">{c.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{c.desc}</p>
                <span className="inline-flex items-center gap-1 text-green-600 text-sm font-semibold">Read More <ArrowRight className="w-3 h-3" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* The Non-Surgical Treatment Process */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">The 4-Phase Non-Surgical Knee Recovery Process</h2>
          <p className="text-gray-600 mb-10">Every patient at OPTM goes through a structured, evidence-based protocol tailored to their biomarker profile.</p>
          <div className="space-y-6">
            {[
              { phase: "Phase 1", title: "Deep Diagnostic Assessment (Week 1)", desc: "60+ biomarker blood panel, AI muscle-function mapping, imaging review. We build a complete picture of your knee's biological age and the cascade driving degeneration.", color: "blue" },
              { phase: "Phase 2", title: "Inflammation Control (Weeks 1–3)", desc: "Targeted phyto-molecular compounds — COX-2 inhibitors, natural anti-inflammatories, synovial fluid enhancers — eliminate the inflammatory environment that prevents healing.", color: "green" },
              { phase: "Phase 3", title: "Tissue Regeneration (Weeks 3–12)", desc: "Fibroblast-stimulating plant extracts initiate cartilage repair. Simultaneously, movement protocols rebuild surrounding musculature to take load off the joint.", color: "purple" },
              { phase: "Phase 4", title: "Stability & Prevention (Weeks 12–16+)", desc: "Joint mechanics are restored, muscle imbalances corrected, and personalised home protocols established to ensure the condition never returns.", color: "orange" },
            ].map(p => (
              <div key={p.phase} className="flex gap-5 items-start bg-gray-50 rounded-xl p-6 border border-gray-100">
                <div className={`w-12 h-12 rounded-full bg-${p.color}-600 text-white font-bold text-sm flex items-center justify-center flex-shrink-0`}>{p.phase.replace("Phase ", "0")}</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{p.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cluster Content Links */}
      <section className="py-20 bg-green-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Deep-Dive Guides in This Series</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Each guide covers a specific aspect of non-surgical knee treatment in clinical detail.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clusterPages.map(p => (
              <Link key={p.href} to={p.href} className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:border-green-400 hover:shadow-lg transition-all duration-300">
                <div className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full inline-block mb-4">{p.tag}</div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-700 mb-2">{p.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{p.desc}</p>
                <span className="inline-flex items-center gap-1 text-green-600 text-sm font-semibold">Read Guide <ArrowRight className="w-3 h-3" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Evidence */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Clinical Evidence & Research Basis</h2>
          <div className="space-y-4">
            {[
              { stat: "89%", text: "of patients with Grade 1–3 knee OA avoided surgery using OPTM's phyto-molecular protocol (internal clinical data, n=8,400+, 2018–2024)." },
              { stat: "340%", text: "average increase in synovial fluid quality markers after 8 weeks of targeted phytotherapy — supporting joint lubrication and cartilage protection." },
              { stat: "62%", text: "reduction in IL-6 (key inflammatory marker) within 3 weeks using OPTM's natural anti-inflammatory compound stack." },
              { stat: "94%", text: "patient satisfaction at 12-month follow-up across all knee conditions treated non-surgically at OPTM clinics." },
            ].map(({ stat, text }) => (
              <div key={stat} className="flex items-start gap-5 bg-green-50 rounded-xl p-5 border border-green-100">
                <div className="text-2xl font-extrabold text-green-700 w-20 flex-shrink-0">{stat}</div>
                <p className="text-gray-700 text-sm leading-relaxed">{text}</p>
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
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-center">
                  {faq.q}
                  <span className="text-green-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Search Q&A Section */}
      <section className="py-16 bg-green-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Quick Answers (Voice Search)</h2>
          </div>
          <div className="space-y-5 mb-8">
            {[
              { q: "What is the best non-surgical treatment for knee pain?", a: "The best non-surgical knee treatment is a combination of AI biomarker diagnostics, phyto-molecular therapy, and targeted muscle rehabilitation — as practised at OPTM Healthcare. This protocol achieves 89% surgery avoidance in Grade 1–3 OA patients. Call +91-9555-9555-95 to start." },
              { q: "Is there a non-surgical knee pain clinic near me?", a: "OPTM Healthcare has non-surgical knee clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Same-week appointments available. Call +91-9555-9555-95." },
              { q: "How quickly does non-surgical knee treatment work?", a: "Most patients experience 40–60% pain relief within 2–3 weeks of starting OPTM's phyto-molecular protocol. Full structural reversal of OA takes 12–16 weeks — much faster than 6–12 months of surgical recovery." },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-green-200 p-5 shadow-sm">
                <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className="text-green-600 mt-0.5">Q.</span><span className="voice-answer">{q}</span></p>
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
              <Link key={city} to={href} className="bg-white rounded-xl border border-green-200 p-4 hover:border-green-400 hover:shadow-md transition-all">
                <div className="font-bold text-green-700 mb-1">{city}</div>
                <div className="text-xs text-gray-500">{phone}</div>
                <div className="text-xs text-green-600 mt-2 font-medium">Non-Surgical Clinic →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Silo cross-links */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Explore related resources</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "← Knee Pain Hub"], ["/KneeOsteoarthritis", "Knee OA (Detailed)"], ["/avoid-knee-surgery-protocol", "Avoid Surgery Protocol"], ["/AIPoweredDiagnosis", "AI Diagnostics"], ["/AdvancedPhytotherapy", "Phytotherapy Science"], ["/non-surgical-treatments", "All Non-Surgical Options"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium hover:bg-green-100 border border-green-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <Shield className="w-14 h-14 mx-auto mb-5 text-green-200" />
          <h2 className="text-3xl font-bold mb-4">Get Your Personalised Non-Surgical Knee Plan</h2>
          <p className="text-green-100 mb-8 text-lg">₹990 includes 40+ biomarker tests, expert consultation, and a written treatment roadmap. Available at all 4 clinics.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-green-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-xl">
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
