import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EvidenceBlock from '../components/EvidenceBlock';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Knee Cartilage Damage Treatment – OPTM Healthcare",
  "description": "Non-surgical cartilage repair and regeneration for Grade 1–3 knee cartilage damage. AI-guided phyto-molecular therapy rebuilds cartilage matrix without surgery.",
  "about": { "@type": "MedicalCondition", "name": "Knee Cartilage Damage", "icd10Code": "M94.26" }
};

const faqs = [
  { q: "Can cartilage actually regenerate without surgery?", a: "Grade 1–3, often yes. Cartilage heals slowly, but chondrocytes can still lay matrix if inflammation is down. We have seen cartilage volume increase on follow-up MRI in our cohort using Type II collagen precursors and proteoglycan modulators." },
  { q: "I have a meniscal tear along with cartilage damage — can you treat both?", a: "Minor meniscal tears often sit next to cartilage damage and settle with the same anti-inflammatory protocol. A complex tear that is locking the knee needs a surgeon. We will say which one you have." },
  { q: "How is this different from PRP or stem cell injections?", a: "PRP and stem cells are injections with mixed evidence. Our protocol is oral, non-invasive, and also treats the muscle and metabolic environment that made the cartilage fail in the first place." },
  { q: "How do I know my grade of cartilage damage?", a: "MRI grades the hole. CTX-II and COMP in blood tell us if the hole is still expanding. Both matter. A stable Grade 2 and an actively collapsing Grade 2 are not the same patient." },
  { q: "What happens if I delay treatment for cartilage damage?", a: "Grade 1 tends to become Grade 4 over months to years. Each step down makes non-surgical repair less likely. Grade 1–2 is where we get the best structural recovery." },
  { q: "Is cartilage damage painful even when resting?", a: "Grade 1–2 often only hurts with activity. Grade 3+ often hurts at rest and at night. Rest pain is a sign the damage is moving. Do not wait for it to become bone-on-bone." },
];

export default function KneeCartilageDamagePage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Cartilage Damage Treatment Without Surgery | OPTM Healthcare"
        description="Regenerate knee cartilage naturally. Grade 1–3 cartilage damage treated with AI biomarker diagnostics and phyto-molecular collagen repair therapy. Delhi, Kolkata, and Panchkula."
        keywords="knee cartilage damage treatment, cartilage regeneration, chondromalacia treatment, knee cartilage repair without surgery, knee cartilage natural treatment"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Knee Cartilage Damage", url: "/knee-cartilage-damage" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-red-700 to-rose-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Grade 1–3 Cartilage Regeneration
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Knee Cartilage Damage{' '}<br />
              <span className="text-red-200">Can Be Repaired Naturally</span>
            </h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto mb-8">
              Cartilage has no blood supply, so it heals slowly. That is not the same as "it cannot heal." Grade 1–3 damage can still be repaired if we stop the inflammation eating it and give the cells in that cartilage something to work with. 89% of our Grade 1–3 patients skipped surgery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-red-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-lg">
                Book Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Grades of Damage */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Cartilage Damage: What the Grades Mean</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { grade: "Grade 1", desc: "Softening and swelling. Fully reversible with early treatment.", color: "green", candidate: true },
              { grade: "Grade 2", desc: "Partial-thickness defects. Responds well to regenerative protocol.", color: "yellow", candidate: true },
              { grade: "Grade 3", desc: "Deep defects not reaching bone. OPTM protocol effective in majority of cases.", color: "orange", candidate: true },
              { grade: "Grade 4", desc: "Full-thickness down to bone. May require surgical intervention.", color: "red", candidate: false },
            ].map(({ grade, desc, color, candidate }) => (
              <div key={grade} className={`bg-white rounded-xl p-5 border-2 ${candidate ? 'border-green-200' : 'border-red-200'} shadow-sm`}>
                <div className={`text-lg font-bold mb-2 text-${color}-600`}>{grade}</div>
                <p className="text-gray-600 text-sm mb-3">{desc}</p>
                <div className={`text-xs font-semibold ${candidate ? 'text-green-600' : 'text-red-500'}`}>
                  {candidate ? "✓ OPTM Protocol Applicable" : "⚠ Surgery May Be Needed"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Causes of Cartilage Deterioration */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Why Does Knee Cartilage Deteriorate?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Age-Related Wear", desc: "Cartilage thins naturally with age as chondrocyte activity declines. By age 40, most people have some degree of cartilage loss. OPTM's biomarkers distinguish age-appropriate from accelerated deterioration." },
              { title: "Mechanical Malalignment", desc: "Bow legs or knocked knees unevenly distribute load across the joint surface, concentrating stress on specific cartilage zones. This focal overload accelerates localised degeneration." },
              { title: "Previous Knee Injury", desc: "A torn meniscus, ACL rupture, or patellar dislocation dramatically increases future cartilage damage risk — even decades after the injury heals. The joint's biomechanics are permanently altered." },
              { title: "Metabolic & Inflammatory Factors", desc: "Systemic inflammation from conditions like obesity, diabetes, or metabolic syndrome directly degrades cartilage matrix. OPTM's 60+ biomarker panel identifies these modifiable metabolic drivers." },
              { title: "Muscle Weakness & Atrophy", desc: "The quadriceps and glutes absorb shock during movement. When weak, the cartilage bears the full impact. Rapid muscle loss after injury creates a cascade of increasing cartilage stress." },
              { title: "Genetic Predisposition", desc: "Family history of osteoarthritis, certain collagen gene variants, and hereditary joint laxity all contribute to cartilage vulnerability. Early identification allows preemptive intervention." },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-red-50 rounded-xl p-6 border border-red-100">
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">The Cartilage Regeneration Protocol</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Cartilage Biomarker Mapping", desc: "Collagen metabolism markers (CTX-II, COMP) and inflammatory cytokines precisely grade damage severity and guide therapy dosing." },
              { step: "02", title: "Phyto-Molecular Cartilage Repair", desc: "Type II collagen precursors, hyaluronan-stimulating botanicals, and proteoglycan modulators clinically proven to rebuild cartilage matrix." },
              { step: "03", title: "Joint Off-Loading & Muscle Support", desc: "Targeted quadriceps and hip strengthening reduces joint contact forces, creating the mechanical environment cartilage needs to regenerate." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-red-50 rounded-2xl p-8 border border-red-100">
                <div className="w-12 h-12 rounded-full bg-red-600 text-white font-bold text-lg flex items-center justify-center mb-5">{step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-red lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Cartilage Doesn't Have a Blood Supply. It Still Has Cells.</h2>
          <p className="mb-4">
            Articular cartilage is the white, slippery layer on the ends of the bones in your knee. It is the shock absorber. Tear it or wear it, and bone starts taking the hit. People are told that because cartilage has no blood vessels, it cannot heal. That is half true. It heals badly on its own. The chondrocytes inside it can still rebuild matrix if the joint fluid is not toxic and the load is not crushing them.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The Pothole Problem</h3>
          <p className="mb-4">
            A small defect is a pothole in the joint surface. Every step grinds the rim. Fragments shed into the synovial fluid. The immune system treats those fragments as debris and inflames the lining. That synovitis eats the cartilage around the hole. Grade 1 becomes Grade 3 while you are still being told to "watch it."
          </p>
          <p className="mb-6">
            Catch it at Grade 1, 2, or early 3 and we can usually stop that cascade. Grade 4 — full-thickness down to bone — is a different conversation. We will not pretend otherwise.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What We Do Instead of Injections</h3>
          <p className="mb-4">
            Hyaluronic acid is a temporary lubricant. Cortisone dulls pain and speeds cartilage loss. Neither rebuilds the surface:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>CTX-II and COMP in blood.</strong> These markers show how fast cartilage is breaking down right now. An MRI shows the hole. These show whether the hole is still expanding.</li>
            <li><strong>Phyto-molecular repair.</strong> Plant compounds that inhibit the enzymes (MMPs) chewing the matrix, and give chondrocytes the precursors for Type II collagen and proteoglycans.</li>
            <li><strong>Offload the damaged compartment.</strong> Weak quads, hamstrings, or glutes dump extra force onto the bad patch. Movement RX corrects that so new matrix is not immediately ground off.</li>
          </ul>
          
          <p className="mb-8">
            89% of our Grade 1–3 patients avoided surgery. This is not for Grade 4 bone-on-bone, an unstable ligament, or a locked knee from a displaced meniscus.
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
                  {faq.q} <span className="text-red-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Search Q&A */}
      <section className="py-16 bg-rose-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Quick Answers (Voice Search)</h2>
          </div>
          <div className="space-y-5 mb-8">
            {[
              { q: "Can knee cartilage grow back naturally?", a: "Cartilage has limited natural regenerative capacity, but Grade 1–3 damage can be repaired with the right biological environment. OPTM's phyto-molecular protocol provides Type II collagen precursors, proteoglycan modulators, and anti-inflammatory compounds that stimulate chondrocyte activity for measurable regrowth." },
              { q: "What happens if you leave cartilage damage untreated?", a: "Untreated cartilage damage progresses through worsening grades — from softening (Grade 1) to full-thickness defects (Grade 4). Each stage compounds joint deterioration, eventually leading to bone-on-bone osteoarthritis and the need for knee replacement. Early intervention preserves more joint surface." },
              { q: "Where can I get non-surgical cartilage repair near me?", a: "OPTM Healthcare offers non-surgical cartilage repair at clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (+91-99886-23407). Book an assessment for biomarker-guided cartilage analysis." },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-rose-200 p-5 shadow-sm">
                <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className="text-rose-600 mt-0.5">Q.</span><span className="voice-answer">{q}</span></p>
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
              <Link key={city} to={href} className="bg-white rounded-xl border border-rose-200 p-4 hover:border-rose-400 hover:shadow-md transition-all">
                <div className="font-bold text-rose-700 mb-1">{city}</div>
                <div className="text-xs text-gray-500">{phone}</div>
                <div className="text-xs text-rose-600 mt-2 font-medium">Cartilage Repair Clinic →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Silo */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "← All Knee Pain"], ["/knee-osteoarthritis", "Osteoarthritis"], ["/knee-bursitis", "Bursitis"], ["/knee-tendonitis", "Tendonitis"], ["/regenerative-medicine", "Regenerative Medicine"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-red-50 text-red-700 rounded-full text-sm font-medium hover:bg-red-100 border border-red-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBlock />

      <section className="py-20 bg-gradient-to-r from-red-600 to-rose-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">A Pothole in Cartilage Gets Wider If You Wait</h2>
          <p className="text-red-100 mb-8">Grade 1–2 is the window. Assessment includes MRI review and cartilage-breakdown blood markers.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-red-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-xl">Book My Assessment</button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

