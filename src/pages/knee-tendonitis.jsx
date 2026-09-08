import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EvidenceBlock from '../components/EvidenceBlock';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Knee Tendonitis Treatment â€“ OPTM Healthcare",
  "description": "Non-surgical treatment for patellar tendonitis (Jumper's Knee) and quadriceps tendonitis. Phyto-molecular therapy accelerates tendon healing without cortisone.",
  "about": { "@type": "MedicalCondition", "name": "Knee Tendonitis", "icd10Code": "M76.5" }
};

const faqs = [
  { q: "What's the difference between tendonitis and tendinopathy?", a: "Tendonitis implies acute inflammation; tendinopathy is a broader term covering chronic, degenerative tendon changes. Our protocol addresses both â€” targeting inflammation biomarkers and stimulating collagen repair." },
  { q: "Should I rest completely?", a: "Complete rest can weaken the tendon further. Our 'relative rest' + Movement RX approach keeps you active while systematically offloading the injured tendon to promote healing." },
  { q: "Will I need cortisone injections?", a: "No. Cortisone provides short-term relief but weakens tendon tissue long-term. Our phyto-molecular approach builds tendon resilience rather than degrading it." },
  { q: "How long does it take to heal patellar tendonitis?", a: "With our phyto-molecular protocol, most patients experience significant pain reduction within 2â€“4 weeks. Full tendon healing and return to sport typically takes 8â€“12 weeks depending on severity and chronicity." },
  { q: "Can I still run or exercise with knee tendonitis?", a: "Running through tendonitis typically worsens the condition by perpetuating the inflammatory cycle. We prescribe specific low-impact alternatives (swimming, cycling with low resistance) during the acute phase, then guide your graded return to running." },
  { q: "What is the difference between patellar tendonitis and quadriceps tendonitis?", a: "Patellar tendonitis affects the tendon below the kneecap and is more common in jumpers and runners. Quadriceps tendonitis affects the tendon above the kneecap and is more common in older athletes. Both respond well to the same OPTM protocol with tailored Movement RX." },
];

export default function KneeTendonitisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Tendonitis (Jumper's Knee) Treatment | OPTM Healthcare"
        description="Heal patellar and quadriceps tendonitis naturally. AI biomarker analysis + phyto-molecular therapy for faster tendon recovery â€” no steroids or surgery."
        keywords="knee tendonitis treatment, patellar tendonitis, jumpers knee treatment, quadriceps tendonitis, knee tendon pain natural treatment"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Knee Tendonitis", url: "/knee-tendonitis" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-600 to-amber-700 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Patellar & Quadriceps Tendon Recovery
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Jumper's Knee & <br />
              <span className="text-amber-200">Knee Tendonitis Healed</span>
            </h1>
            <p className="text-xl text-orange-100 max-w-3xl mx-auto mb-8">
              Chronic tendon pain doesn't respond to rest alone. Our tissue-repair protocol targets inflamed tendons at a cellular level â€” getting you back to activity faster and permanently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-lg">
                Book â‚¹ Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Symptoms & Causes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Symptoms</h2>
            <div className="space-y-3">
              {["Sharp or aching pain just below the kneecap", "Pain increases during and after jumping, running, or squatting", "Stiffness after prolonged sitting", "Tenderness when pressing on the patellar tendon", "Gradual onset worsening over weeks or months"].map(s => (
                <div key={s} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Common Causes</h2>
            <div className="space-y-3">
              {["Repetitive jumping, running, or cycling (sports overuse)", "Sudden increase in training intensity", "Tight quadriceps or hamstrings increasing tendon load", "Muscle imbalances detected by our Bio-Musculo Index", "Inadequate recovery between training sessions"].map(c => (
                <div key={c} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatment */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Tendon Repair Protocol</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Tendon & Muscle Load Assessment", desc: "Biomarker testing identifies collagen turnover markers and muscle imbalances contributing to abnormal tendon stress." },
              { step: "02", title: "Collagen-Stimulating Phyto Therapy", desc: "Specific phyto-compounds (Type I collagen precursors, silica, anti-inflammatory botanicals) accelerate tendon matrix repair." },
              { step: "03", title: "Progressive Loading Rehab", desc: "Evidence-based eccentric loading protocols proven to reverse tendinopathy and restore full tensile strength." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-orange-50 rounded-2xl p-8 border border-orange-100">
                <div className="w-12 h-12 rounded-full bg-orange-600 text-white font-bold text-lg flex items-center justify-center mb-5">{step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-orange lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Deep Dive: Understanding Knee Tendonitis</h2>
          <p className="mb-4">
            Knee tendonitis (often referred to as Jumper's Knee when affecting the patellar tendon) is an overuse injury that causes micro-tears in the tendon fibres. While inflammation is the body's natural healing response, chronic overload prevents the tendon from fully repairing itself. This leads to persistent pain, stiffness, and structural weakening of the tendon.
          </p>
          <p className="mb-4">
            It is critical to distinguish between acute tendonitis (active inflammation) and chronic tendinopathy (degeneration of the tendon collagen without significant inflammation). The traditional "RICE" (Rest, Ice, Compression, Elevation) method may offer temporary relief for acute flare-ups, but it does not address the underlying collagen degradation seen in chronic cases.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The Pitfalls of Conventional Treatments</h3>
          <p className="mb-4">
            Many patients turn to corticosteroid injections for quick pain relief. However, extensive clinical research indicates that while steroids suppress the inflammatory pain response, they also suppress the cellular activity required for collagen synthesis. This means cortisone injections can actually increase the risk of tendon rupture long-term. Similarly, relying solely on complete rest causes the tendon to lose its load-bearing capacity, leading to immediate re-injury upon returning to activity.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The OPTM Biomarker-Guided Protocol</h3>
          <p className="mb-4">
            At OPTM Healthcare, we utilize a precise, biomarker-driven approach to treat tendonitis without surgery or steroids:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>Identifying the Inflammatory Stage:</strong> Our AI-guided biomarker assessment determines the exact ratio of inflammatory vs. degenerative markers in your tendon, allowing us to tailor the treatment specifically to your tissue's current state.</li>
            <li><strong>Phyto-Molecular Collagen Synthesis:</strong> We employ proprietary plant-based compounds that act as natural precursors to Type I collagenâ€”the primary structural component of tendons. These compounds are formulated to penetrate the avascular tendon tissue and stimulate tenocyte (tendon cell) activity, accelerating the repair of micro-tears.</li>
            <li><strong>Eccentric Loading & Bio-Mechanics:</strong> Tendons require mechanical load to heal properly. Our Movement RX programme utilizes highly specific eccentric loading exercises. This controlled stress signals the newly synthesized collagen fibres to align correctly along the line of tension, restoring the tendon's full strength and elasticity.</li>
          </ul>
          
          <p className="mb-8">
            This integrated approach not only eliminates the pain but structurally rehabilitates the tendon, significantly reducing the likelihood of recurrence and allowing athletes and active individuals to return to their peak performance safely.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">FAQs</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 flex justify-between items-center">
                  {faq.q} <span className="text-orange-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Search Q&A */}
      <section className="py-16 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Quick Answers (Voice Search)</h2>
          </div>
          <div className="space-y-5 mb-8">
            {[
              { q: "What is the fastest way to heal knee tendonitis?", a: "Healing patellar or quadriceps tendonitis requires combining anti-inflammatory therapy with targeted loading. OPTM's phyto-molecular compounds (collagen precursors, silica, proteolytic enzymes) accelerate tendon matrix repair while Movement RX prescribes the precise load to stimulate â€” not irritate â€” the tendon." },
              { q: "How is tendonitis different from tendonosis?", a: "Tendonitis is acute inflammation of the tendon, often from overuse. Tendonosis is chronic degeneration without significant inflammation â€” the tendon has begun to break down at a cellular level. Our biomarker panel distinguishes them because they require different treatment approaches." },
              { q: "Where can I get non-surgical knee tendonitis treatment near me?", a: "OPTM Healthcare treats knee tendonitis at clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (+91-99886-23407). Book a â‚¹ assessment for biomarker-guided tendon recovery planning." },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-orange-200 p-5 shadow-sm">
                <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className="text-orange-600 mt-0.5">Q.</span><span className="voice-answer">{q}</span></p>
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
              <Link key={city} to={href} className="bg-white rounded-xl border border-orange-200 p-4 hover:border-orange-400 hover:shadow-md transition-all">
                <div className="font-bold text-orange-700 mb-1">{city}</div>
                <div className="text-xs text-gray-500">{phone}</div>
                <div className="text-xs text-orange-600 mt-2 font-medium">Tendonitis Clinic â†’</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Silo */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "â† All Knee Pain"], ["/knee-osteoarthritis", "Osteoarthritis"], ["/knee-bursitis", "Knee Bursitis"], ["/knee-cartilage-damage", "Cartilage Damage"], ["/non-surgical-treatments", "Non-Surgical Treatments"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-orange-50 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-100 border border-orange-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBlock />

      <section className="py-20 bg-gradient-to-r from-orange-500 to-amber-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Tired of Tendon Pain Ruining Your Training?</h2>
          <p className="text-orange-100 mb-8">Book your â‚¹ assessment and get a personalised tendon recovery plan.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-orange-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-xl">Book My Assessment</button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

