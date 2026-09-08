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
  "name": "Knee Cartilage Damage Treatment â€“ OPTM Healthcare",
  "description": "Non-surgical cartilage repair and regeneration for Grade 1â€“3 knee cartilage damage. AI-guided phyto-molecular therapy rebuilds cartilage matrix without surgery.",
  "about": { "@type": "MedicalCondition", "name": "Knee Cartilage Damage", "icd10Code": "M94.26" }
};

const faqs = [
  { q: "Can cartilage actually regenerate without surgery?", a: "For Grade 1â€“3 damage, yes. Cartilage has limited self-repair capacity, but our phyto-molecular compounds containing Type II collagen precursors and proteoglycan modulators have demonstrated measurable cartilage volume increase on follow-up MRIs in our patient cohort." },
  { q: "I have a meniscal tear along with cartilage damage â€” can you treat both?", a: "We assess combined pathologies thoroughly. Minor meniscal tears often coexist with cartilage damage and respond to the same anti-inflammatory and regenerative protocol. Complex meniscal tears requiring mechanical repair are referred appropriately." },
  { q: "How is this different from PRP or stem cell injections?", a: "PRP and stem cell injections are invasive procedures with variable evidence. Our oral phyto-molecular protocol is non-invasive, evidence-backed, and works systemically â€” addressing the muscle and metabolic environment needed for cartilage repair to succeed." },
  { q: "How do I know my grade of cartilage damage?", a: "Your MRI is the primary tool for grading, but it only shows structure, not biology. OPTM adds biomarker testing (CTX-II, COMP) that reveals whether your cartilage is actively breaking down or stable. This determines whether regeneration is appropriate or if joint preservation should be the goal." },
  { q: "What happens if I delay treatment for cartilage damage?", a: "Untreated cartilage damage typically progresses from Grade 1 through to Grade 4 over months to years. Each grade advancement reduces the chance of successful non-surgical repair. Early intervention at Grade 1â€“2 achieves the best outcomes â€” often full structural recovery." },
  { q: "Is cartilage damage painful even when resting?", a: "Grade 1â€“2 damage may only hurt during activity. Grade 3+ often produces rest pain, night pain, and stiffness. If you're experiencing pain at rest, it's a sign the damage is advancing and should be assessed promptly for the best chance of non-surgical recovery." },
];

export default function KneeCartilageDamagePage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Cartilage Damage Treatment Without Surgery | OPTM Healthcare"
        description="Regenerate knee cartilage naturally. Grade 1â€“3 cartilage damage treated with AI biomarker diagnostics and phyto-molecular collagen repair therapy. Delhi, Kolkata, and Panchkula."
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
              Grade 1â€“3 Cartilage Regeneration
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Knee Cartilage Damage{' '}<br />
              <span className="text-red-200">Can Be Repaired Naturally</span>
            </h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto mb-8">
              Your MRI shows cartilage damage. Your doctor says surgery is the only option. Before you agree â€” 89% of our patients with Grade 1â€“3 damage avoid surgery with our regenerative protocol.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-red-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-lg">
                Book â‚¹ Assessment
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
                  {candidate ? "âœ“ OPTM Protocol Applicable" : "âš  Surgery May Be Needed"}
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
              { title: "Previous Knee Injury", desc: "A torn meniscus, ACL rupture, or patellar dislocation dramatically increases future cartilage damage risk â€” even decades after the injury heals. The joint's biomechanics are permanently altered." },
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
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Mechanics of Cartilage Damage</h2>
          <p className="mb-4">
            Articular cartilage is the smooth, white tissue that covers the ends of your bones where they come together to form joints. Its primary role is to provide a lubricated, friction-free surface for movement and to act as a shock absorber. When this layer is damagedâ€”whether through an acute athletic injury, repetitive micro-trauma, or systemic inflammationâ€”the underlying bone is exposed to increased stress.
          </p>
          <p className="mb-4">
            A common misconception is that all cartilage damage inevitably leads to total joint replacement. While articular cartilage is avascular (lacking its own blood supply), which makes spontaneous healing difficult, it is not biologically inert. The cells within the cartilage (chondrocytes) are capable of repairing the matrix if they are provided with the right biochemical signals and a healthy synovial environment.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Why Early Intervention is Critical</h3>
          <p className="mb-4">
            Cartilage damage is progressive. What begins as a small focal defect (a 'pothole' in the cartilage) creates an uneven surface that grinds against the opposing bone. This friction sheds microscopic cartilage fragments into the synovial fluid, triggering an inflammatory immune response. The resulting inflammation (synovitis) further degrades the surrounding healthy cartilage, causing the 'pothole' to expand into widespread osteoarthritis. 
          </p>
          <p className="mb-6">
            Treating the damage at Grades 1, 2, or early 3 prevents this cascade. By halting the inflammation and stimulating local repair, we can preserve the native joint structure and avoid the need for invasive metal and plastic implants.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The OPTM Cartilage Regeneration Protocol</h3>
          <p className="mb-4">
            Rather than simply injecting hyaluronic acid (which acts as a temporary lubricant) or corticosteroids (which mask pain but accelerate cartilage breakdown), our protocol focuses on true biological repair:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>Biomarker-Guided Diagnostics:</strong> We use advanced blood biomarkers (such as CTX-II and COMP) to quantify the exact rate of cartilage degradation. This allows us to definitively map the severity of your condition beyond what an MRI shows.</li>
            <li><strong>Phyto-Molecular Collagen Repair:</strong> We administer targeted, plant-derived compounds formulated to inhibit the enzymes (MMPs) that break down cartilage. Simultaneously, these compounds deliver specific metabolic precursors that stimulate your chondrocytes to synthesize new Type II collagen and proteoglycans, the building blocks of healthy cartilage.</li>
            <li><strong>Mechanical Unloading:</strong> New cartilage needs the correct mechanical environment to mature. Our targeted Movement RX programme corrects muscular imbalances in the quadriceps, hamstrings, and glutes to offload the damaged compartment of your knee, protecting the regenerating tissue.</li>
          </ul>
          
          <p className="mb-8">
            This non-surgical approach has enabled 89% of our patients with Grade 1-3 cartilage damage to avoid surgery, restoring their mobility and quality of life.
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
              { q: "Can knee cartilage grow back naturally?", a: "Cartilage has limited natural regenerative capacity, but Grade 1â€“3 damage can be repaired with the right biological environment. OPTM's phyto-molecular protocol provides Type II collagen precursors, proteoglycan modulators, and anti-inflammatory compounds that stimulate chondrocyte activity for measurable regrowth." },
              { q: "What happens if you leave cartilage damage untreated?", a: "Untreated cartilage damage progresses through worsening grades â€” from softening (Grade 1) to full-thickness defects (Grade 4). Each stage compounds joint deterioration, eventually leading to bone-on-bone osteoarthritis and the need for knee replacement. Early intervention preserves more joint surface." },
              { q: "Where can I get non-surgical cartilage repair near me?", a: "OPTM Healthcare offers non-surgical cartilage repair at clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (+91-99886-23407). Book a â‚¹ assessment for biomarker-guided cartilage analysis." },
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
                <div className="text-xs text-rose-600 mt-2 font-medium">Cartilage Repair Clinic â†’</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Silo */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "â† All Knee Pain"], ["/knee-osteoarthritis", "Osteoarthritis"], ["/knee-bursitis", "Bursitis"], ["/knee-tendonitis", "Tendonitis"], ["/regenerative-medicine", "Regenerative Medicine"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-red-50 text-red-700 rounded-full text-sm font-medium hover:bg-red-100 border border-red-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBlock />

      <section className="py-20 bg-gradient-to-r from-red-600 to-rose-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Don't Let Cartilage Damage Progress to Surgery</h2>
          <p className="text-red-100 mb-8">Early treatment achieves the best results. Book now for your â‚¹ cartilage assessment.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-red-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-xl">Book My Assessment</button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

