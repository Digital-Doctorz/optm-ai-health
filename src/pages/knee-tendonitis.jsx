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
  "name": "Knee Tendonitis Treatment – OPTM Healthcare",
  "description": "Non-surgical treatment for patellar tendonitis (Jumper's Knee) and quadriceps tendonitis. Phyto-molecular therapy accelerates tendon healing without cortisone.",
  "about": { "@type": "MedicalCondition", "name": "Knee Tendonitis", "icd10Code": "M76.5" }
};

const faqs = [
  { q: "What's the difference between tendonitis and tendinopathy?", a: "Tendonitis is acute inflammation. Tendinopathy is chronic degeneration of the collagen, often with little inflammation left. We treat both, but the first weeks look different depending on which one you have." },
  { q: "Should I rest completely?", a: "No. Complete rest weakens the tendon. Relative rest: drop the jumping and sprinting, keep swimming or easy cycling, then add eccentric loading when the tissue can take it." },
  { q: "Will I need cortisone injections?", a: "We do not use them for this. Cortisone dulls pain and also slows collagen repair. That is the opposite of what a tendon needs." },
  { q: "How long does it take to heal patellar tendonitis?", a: "Pain usually eases in 2–4 weeks. Return to sport is typically 8–12 weeks. Longer if this has been chronic." },
  { q: "Can I still run or exercise with knee tendonitis?", a: "Running through it usually makes it worse. Swim or cycle with low resistance in the acute phase. We add running back in stages, not all at once." },
  { q: "What is the difference between patellar tendonitis and quadriceps tendonitis?", a: "Patellar is below the kneecap — jumpers and runners. Quadriceps is above it — more common in older athletes. Same protocol, different loading angles." },
];

export default function KneeTendonitisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Tendonitis (Jumper's Knee) Treatment | OPTM Healthcare"
        description="Patellar and quadriceps tendonitis treated without cortisone. Relative rest, collagen-stimulating compounds, and graded loading — not complete rest."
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
              Rest does not rebuild a tendon. Complete rest actually weakens it. We treat the inflammation, then load the tendon in a way that makes collagen line up instead of fray.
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
              { step: "01", title: "Tendon & Muscle Load Assessment", desc: "Blood markers for collagen turnover, plus which muscles are dumping extra load onto the tendon. Acute inflammation and chronic degeneration need different plans." },
              { step: "02", title: "Collagen-Stimulating Phyto Therapy", desc: "Type I collagen precursors, silica, anti-inflammatory botanicals. Tendons have poor blood supply. These compounds are chosen because they reach that tissue." },
              { step: "03", title: "Progressive Loading Rehab", desc: "Eccentric loading — slow lengthening under load. That is the signal a tendon needs to lay new collagen in the right direction. Complete rest is the opposite of that." },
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
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Jumper's Knee Is a Load Problem, Not a Rest Problem</h2>
          <p className="mb-4">
            The patellar tendon (below the kneecap) and the quadriceps tendon (above it) take the hit every time you jump, run, or squat. Tiny tears appear. Inflammation is supposed to repair them. Keep loading the same way, and the tears never catch up. Pain under the kneecap, stiffness after sitting, a wince on the first step of stairs.
          </p>
          <p className="mb-4">
            Acute tendonitis is inflamed. Chronic tendinopathy is degenerated collagen with little inflammation left. RICE helps a flare. It does nothing for a tendon that has already started to fray.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Why Cortisone Is a Bad Deal Here</h3>
          <p className="mb-4">
            A cortisone shot can make the pain vanish for a few weeks. It also slows the cells that make collagen. That is how a painful tendon becomes a tendon at higher risk of rupture. Complete rest is the other common mistake. Unload the tendon entirely and it loses tensile strength. First training session back, it tears again.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What We Do Instead</h3>
          <p className="mb-4">
            Blood work first, then repair, then load:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>Stage the tissue.</strong> Inflammatory markers vs degenerative markers. An angry tendon and a degenerated tendon do not get the same protocol.</li>
            <li><strong>Feed collagen synthesis.</strong> Plant compounds that act as Type I collagen precursors, formulated to reach poorly vascularised tendon. Tenocytes (tendon cells) need that signal to close micro-tears.</li>
            <li><strong>Eccentric loading.</strong> Slow, controlled lengthening under load. New collagen aligns along the line of tension. That is how the tendon gets strong again, not from sitting on the sofa.</li>
          </ul>
          
          <p className="mb-8">
            Pain usually drops in 2–4 weeks. Full tendon healing and return to sport is typically 8–12 weeks, longer if this has been going on for years. This is not for a complete tendon rupture. That still needs a surgeon.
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
              { q: "What is the fastest way to heal knee tendonitis?", a: "Calm the inflammation, then load the tendon on purpose. Collagen precursors, silica, and enzyme compounds help the matrix repair. Movement RX sets the load high enough to stimulate collagen, low enough not to re-tear it." },
              { q: "How is tendonitis different from tendonosis?", a: "Tendonitis is inflamed. Tendonosis (tendinosis) is degenerated collagen with little inflammation. Blood markers distinguish them. Treating a degenerated tendon as if it were only inflamed is why rest-and-ice cycles fail." },
              { q: "Where can I get non-surgical knee tendonitis treatment near me?", a: "Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (+91-99886-23407)." },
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
                <div className="text-xs text-orange-600 mt-2 font-medium">Tendonitis Clinic →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Silo */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "← All Knee Pain"], ["/knee-osteoarthritis", "Osteoarthritis"], ["/knee-bursitis", "Knee Bursitis"], ["/knee-cartilage-damage", "Cartilage Damage"], ["/non-surgical-treatments", "Non-Surgical Treatments"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-orange-50 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-100 border border-orange-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBlock />

      <section className="py-20 bg-gradient-to-r from-orange-500 to-amber-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">If Rest Hasn't Fixed It, Rest Wasn't the Treatment</h2>
          <p className="text-orange-100 mb-8">Assessment, loading plan, and a clear timeline for getting back to running or sport.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-orange-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-xl">Book My Assessment</button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

