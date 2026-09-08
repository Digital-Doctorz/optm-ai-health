import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, CheckCircle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EvidenceBlock from '../components/EvidenceBlock';

const conditions = [
  {
    title: "Knee Osteoarthritis",
    desc: "Cartilage breakdown causing bone-on-bone friction, pain, and stiffness. Affects 22.7% of adults over 40.",
    href: "/knee-osteoarthritis",
    color: "blue",
  },
  {
    title: "Knee Bursitis",
    desc: "Inflammation of fluid-filled sacs (bursae) cushioning the knee joint, causing localised swelling and tenderness.",
    href: "/knee-bursitis",
    color: "purple",
  },
  {
    title: "Knee Tendonitis",
    desc: "Overuse-related inflammation of the patellar or quadriceps tendon, commonly called 'Jumper's Knee'.",
    href: "/knee-tendonitis",
    color: "orange",
  },
  {
    title: "Knee Cartilage Damage",
    desc: "Focal or diffuse cartilage defects causing pain, locking, and long-term degeneration if untreated.",
    href: "/knee-cartilage-damage",
    color: "red",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Knee Pain Treatment â€“ OPTM Healthcare",
  "description": "Comprehensive non-surgical knee pain treatment hub covering osteoarthritis, bursitis, tendonitis, and cartilage damage. Expert care across Delhi, Kolkata, and Panchkula.",
  "about": { "@type": "MedicalCondition", "name": "Knee Pain" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" }
};

export default function KneePainHub() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Pain Treatment Without Surgery | OPTM Healthcare"
        description="Find the right non-surgical knee pain solution â€” from osteoarthritis to cartilage damage. OPTM's AI-guided protocols have helped 10,000+ patients avoid surgery."
        keywords="knee pain treatment, knee pain specialist, non-surgical knee treatment, knee osteoarthritis, knee bursitis, knee tendonitis, knee cartilage"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[{ name: "Knee Pain", url: "/knee-pain" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-blue-500/30 border border-blue-300/40 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Non-Surgical Knee Care
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Knee Pain Doesn't Have to{' '}<br />
              <span className="text-blue-200">Mean Surgery</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              89% of our knee patients avoided surgery entirely. Discover which condition is causing your pain and how we treat it â€” naturally and permanently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg"
              >
                Book â‚¹ Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-blue-50 border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["89%", "Surgery Avoided"], ["10,000+", "Knee Patients"], ["35 Years", "Clinical Research"], ["3 Weeks", "Average Relief"]].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-blue-700">{val}</div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Condition Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What's Causing Your Knee Pain?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Different knee conditions need different treatments. Select your condition to learn about symptoms, root causes, and our targeted protocol.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {conditions.map((c) => (
              <Link key={c.href} to={c.href} className="group bg-white border border-gray-200 hover:border-blue-400 rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 mb-3">{c.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{c.desc}</p>
                <span className="inline-flex items-center gap-1 text-blue-600 font-semibold text-sm group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why OPTM */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why OPTM's Approach is Different</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "AI Biomarker Diagnostics", desc: "60+ biomarkers identify the true root cause â€” not just what an X-ray can show." },
              { title: "Phyto-Molecular Therapy", desc: "Plant-based compounds that regenerate tissue and reduce inflammation without steroids." },
              { title: "Movement RX", desc: "Personalised muscle-rebuilding protocols that restore joint stability permanently." }
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-md">
                <CheckCircle className="w-8 h-8 text-green-500 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When to Seek Help */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">When to See a Knee Specialist</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10 text-lg">Not all knee pain requires professional care, but these signs indicate it's time for a thorough assessment.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: "âš ", title: "Pain Lasting Over 2 Weeks", desc: "If rest, ice, and activity modification haven't resolved your pain within two weeks, the underlying cause likely needs professional diagnosis." },
              { icon: "ðŸ›Œ", title: "Night Pain or Rest Pain", desc: "Pain that wakes you at night or hurts when you're not bearing weight suggests more than simple overuse â€” often cartilage damage or inflammatory arthritis." },
              { icon: "ðŸ”’", title: "Knee Locking or Giving Way", desc: "Your knee buckling unexpectedly or catching/locking during movement indicates a mechanical problem â€” torn meniscus, loose body, or ligament instability." },
              { icon: "ðŸ“‰", title: "Sudden Swelling After Injury", desc: "Rapid swelling (within hours) after a twist or fall often signals ligament damage, meniscal tear, or fracture and requires prompt imaging." },
              { icon: "ðŸš¶", title: "Difficulty Walking Normally", desc: "Changing your gait to avoid pain creates secondary problems in your hips, back, and opposite knee. Early treatment prevents compensation patterns." },
              { icon: "ðŸ’Š", title: "Relying on Painkillers Daily", desc: "Daily NSAID or paracetamol use for knee pain masks the underlying problem while it continues to progress. Biomarker testing identifies the true cause." },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="text-2xl mb-3">{icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-blue lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Understanding the Root Causes of Knee Pain</h2>
          <p className="mb-4">
            Knee pain is not a single condition; it is a symptom with multiple potential underlying causes. Unfortunately, the traditional medical approach often treats all chronic knee pain with a generic sequence: painkillers, corticosteroid injections, and eventually surgery. At OPTM Healthcare, we recognise that treating knee pain effectively requires precision diagnostics to uncover the exact biological or mechanical failure.
          </p>
          <p className="mb-4">
            The knee is a complex hinge joint, comprising bones (femur, tibia, patella), articular cartilage, menisci, ligaments (ACL, PCL, MCL, LCL), and tendons. Pain can originate from structural damage to any of these components or from systemic inflammatory conditions affecting the synovial fluid.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The Dangers of Masking the Pain</h3>
          <p className="mb-4">
            Relying on Non-Steroidal Anti-Inflammatory Drugs (NSAIDs) or paracetamol to manage knee pain creates a dangerous cycle. While these medications temporarily block pain signals to the brain, they do absolutely nothing to halt the underlying tissue degeneration. In fact, by muting the body's natural warning system, patients often overexert the damaged joint, accelerating cartilage breakdown or tendon micro-tears. 
          </p>
          <p className="mb-6">
            Furthermore, long-term use of painkillers poses significant risks to gastrointestinal and cardiovascular health. Corticosteroid injections, while offering temporary relief by aggressively suppressing inflammation, have been shown in multiple clinical studies to actually accelerate cartilage loss over time.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The OPTM Non-Surgical Protocol</h3>
          <p className="mb-4">
            Our approach shifts the focus from managing symptoms to reversing the pathology. We achieve this through a three-pillared system:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>AI-Powered Biomarker Analysis:</strong> Before prescribing any treatment, we conduct a comprehensive assessment measuring over 40 distinct inflammatory and structural biomarkers. This allows us to pinpoint precisely whether your pain is driven by cartilage degradation, tendon inflammation, synovial toxicity, or mechanical overload.</li>
            <li><strong>Targeted Phyto-Molecular Therapy:</strong> Based on your specific biomarker profile, we administer proprietary plant-derived compounds. These compounds are clinically proven to neutralise inflammatory cytokines (like IL-1Î²) within the joint capsule and stimulate the cellular repair processes for cartilage and soft tissue.</li>
            <li><strong>Bio-Mechanical Restoration:</strong> Pain leads to altered movement patterns, which inevitably cause muscular atrophy (particularly in the quadriceps and VMO). Our targeted rehabilitation protocols rebuild joint stability, ensuring that once the tissue heals, the mechanical forces that caused the original injury are permanently corrected.</li>
          </ul>
          
          <p className="mb-8">
            This comprehensive, root-cause approach is why over 89% of our patients with severe knee conditions successfully avoid joint replacement surgery, returning to active, pain-free lives.
          </p>
        </div>
      </section>

      {/* Voice Search Q&A */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Quick Answers About Knee Pain</h2>
          </div>
          <div className="space-y-5 mb-8">
            {[
              { q: "What is the most common cause of knee pain?", a: "Knee osteoarthritis is the most common cause, affecting 22.7% of adults over 40. Other common causes include bursitis, tendonitis, cartilage damage, and meniscal tears. OPTM's AI biomarker analysis can identify the specific cause in a single assessment." },
              { q: "When should I worry about knee pain?", a: "Worry if your pain persists beyond 2 weeks despite rest, occurs at night or while resting, causes knee locking or giving way, or requires daily painkillers. These signs suggest the problem won't resolve on its own and needs professional evaluation." },
              { q: "Can knee pain go away without treatment?", a: "Mild knee pain from temporary overuse can resolve with rest and ice within 1-2 weeks. However, if the pain is caused by an underlying structural problem â€” cartilage damage, bursitis, or tendonitis â€” it typically recurs and worsens without targeted treatment." },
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
                <div className="text-xs text-blue-600 mt-2 font-medium">Knee Pain Clinic â†’</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Silo Links */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Related Treatment Approaches</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/non-surgical-knee-guide", "Ultimate Non-Surgical Knee Guide"],
              ["/non-surgical-treatments", "Non-Surgical Treatments"],
              ["/regenerative-medicine", "Regenerative Medicine"],
              ["/patient-stories", "Patient Stories"],
              ["/avoid-knee-surgery-protocol", "Avoid Knee Surgery Protocol"],
              ["/avoid-knee-replacement", "5 Alternatives to Knee Replacement"],
              ["/phytotherapy-knee-pain", "Phytotherapy for Knee Pain"],
              ["/ai-powered-diagnosis", "AI-Powered Diagnosis"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="px-5 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors border border-blue-200">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBlock />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Get a â‚¹ AI Knee Assessment</h2>
          <p className="text-blue-100 mb-8 text-lg">Find out if your knee can heal without surgery â€” in a single visit.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

