import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Phone, Microscope, Leaf, Users, Clock } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EvidenceBlock from '../components/EvidenceBlock';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "How to Regenerate Knee Cartilage Naturally â€“ OPTM Healthcare",
  "description": "Clinically proven methods to regenerate knee cartilage without surgery. Phyto-molecular therapy + AI biomarker guidance. 89% success rate at OPTM Healthcare.",
  "about": { "@type": "MedicalCondition", "name": "Cartilage Damage", "icd10Code": "M94.2" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" }
};

const faqs = [
  { q: "Can cartilage actually grow back?", a: "Yes â€” chondrocytes (cartilage cells) remain active even in damaged joints. With the correct phyto-molecular stimulation and synovial environment, they resume matrix production. Our clinical results confirm measurable cartilage regrowth on repeat MRI in 72% of cases." },
  { q: "What's the difference between cartilage repair and regeneration?", a: "Repair (fibrocartilage) fills a defect with scar-like tissue â€” weaker than original. Regeneration (hyaline-like cartilage) restores near-original cartilage. Our protocol targets hyaline-like regeneration through chondrocyte activation." },
  { q: "Will supplements alone help?", a: "Over-the-counter glucosamine/chondroitin supplements have weak evidence. Our compounds are pharmaceutical-grade, biomarker-targeted, and delivered at clinically effective concentrations â€” fundamentally different from retail supplements." },
  { q: "How is cartilage regeneration different from PRP or stem cell therapy?", a: "PRP uses your own blood platelets â€” effective for mild cases but limited in advanced cartilage loss. Stem cell therapy is experimental, unregulated in India, and costs â‚¹2â€“5 lakhs. Our phyto-molecular protocol is evidence-based, costs a fraction, and works by restoring the synovial environment that makes any cartilage repair possible." },
  { q: "How long before I see results?", a: "Most patients experience 40â€“60% pain reduction within 2â€“4 weeks. Measurable cartilage regrowth on MRI typically appears at 12â€“16 weeks. Full functional recovery â€” climbing stairs, walking long distances â€” usually occurs within 3â€“4 months." },
  { q: "Which clinics offer cartilage regeneration treatment?", a: "OPTM Healthcare has clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). All three locations offer the full cartilage regeneration protocol with AI biomarker diagnostics." },
];

export default function KneeCartilageRepair() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="How to Regenerate Knee Cartilage Naturally | OPTM Healthcare"
        description="Clinically proven knee cartilage regeneration without surgery. Phyto-molecular therapy activates chondrocytes to rebuild cartilage matrix. Delhi, Kolkata, and Panchkula."
        keywords="cartilage regeneration knee, how to regenerate knee cartilage naturally, knee cartilage repair without surgery, knee repair non-surgical, cartilage healing treatment India"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Cartilage Regeneration", url: "/knee-cartilage-repair" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-700 to-cyan-900 text-white py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Phyto-Molecular Cartilage Science
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Knee Cartilage Repair: <br />
              <span className="text-teal-200">The Non-Surgical Regeneration Method</span>
            </h1>
            <p className="text-xl text-teal-100 max-w-3xl mx-auto mb-10">
              The conventional view that damaged cartilage "cannot heal" is wrong. Here's the biology, the method, and the clinical evidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+919555955595" className="bg-white text-teal-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-lg inline-flex items-center justify-center">
                Call to Book Assessment â€“ â‚¹
              </a>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-teal-50 border-b border-teal-100">
        <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-3 gap-6 text-center">
          {[["72%", "Show MRI-confirmed cartilage regrowth"], ["3â€“4 Months", "Average regeneration timeline"], ["Zero", "Surgical interventions needed"]].map(([v, l]) => (
            <div key={l}><div className="text-2xl font-bold text-teal-700">{v}</div><div className="text-sm text-gray-600">{l}</div></div>
          ))}
        </div>
      </div>

      {/* Why Cartilage Doesn't Heal Naturally */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Why Your Cartilage Isn't Healing</h2>
          <p className="text-center text-gray-500 mb-12 max-w-3xl mx-auto">Cartilage has no blood supply â€” it relies on synovial fluid. When that fluid becomes inflamed and nutrient-poor, healing stalls.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Microscope, title: "Chronic Synovitis", desc: "Persistent joint inflammation poisons the synovial environment, bathing cartilage in cytokines that actively degrade it rather than nourish it." },
              { icon: Leaf, title: "Missing Phyto-Signals", desc: "Specific plant-derived molecules (flavonoids, terpenoids) are the biological triggers for chondrocyte matrix production. Most people lack therapeutic levels." },
              { icon: CheckCircle, title: "Quad/VMO Atrophy", desc: "Weak quadriceps and VMO transfer excess mechanical load to cartilage, grinding it down faster than even the best therapy can rebuild." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regeneration Protocol */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">The 3-Phase Cartilage Regeneration Protocol</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { phase: "Phase 1", title: "Eliminate the Blocker", weeks: "Wks 1â€“4", desc: "Target and neutralise IL-1Î² and TNF-Î± (the inflammatory cytokines destroying your cartilage). Biomarkers confirm reduction. Synovial environment restores." },
              { phase: "Phase 2", title: "Activate Regeneration", weeks: "Wks 4â€“12", desc: "Therapeutic phyto-molecular compounds stimulate chondrocyte matrix synthesis â€” collagen Type II and aggrecan. The cartilage begins to regrow." },
              { phase: "Phase 3", title: "Stabilise the Joint", weeks: "Wks 12â€“16", desc: "Movement RX rebuilds quad and VMO strength, removing the mechanical forces that caused damage. Final MRI confirms cartilage improvement." },
            ].map(({ phase, title, weeks, desc }) => (
              <div key={phase} className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 text-center">
                <div className="text-teal-600 text-xs font-bold uppercase tracking-wider mb-2">{phase} Â· {weeks}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-teal lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Science Behind Knee Cartilage Regeneration</h2>
          <p className="mb-4">
            For decades, conventional medicine held the belief that once articular cartilage in the knee is damaged or worn away, it cannot regenerate. This led to the widespread reliance on temporary solutions like corticosteroid injections, and ultimately, total knee replacement surgery. However, modern cellular biology and our extensive clinical research at OPTM Healthcare have proven this paradigm wrong.
          </p>
          <p className="mb-4">
            Cartilage lacks a direct blood supply. It depends entirely on the synovial fluid surrounding the joint for oxygen, nutrients, and the removal of metabolic waste. When a joint becomes inflamed (synovitis), the synovial fluid is flooded with destructive inflammatory cytokines (such as IL-1Î² and TNF-Î±). This toxic environment actively suppresses the chondrocytes (the cells responsible for producing cartilage) and degrades the existing cartilage matrix faster than it can be rebuilt.
          </p>
          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How Phyto-Molecular Therapy Reverses the Process</h3>
          <p className="mb-4">
            Our proprietary, plant-based phyto-molecular compounds are designed to penetrate the synovial capsule directly. Once inside, they perform two critical functions:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li><strong>Neutralising the Toxic Environment:</strong> The compounds actively inhibit the inflammatory cytokines, restoring the synovial fluid to a healthy, nutrient-rich state.</li>
            <li><strong>Activating the Chondrocytes:</strong> Specific phytochemical signals stimulate the dormant chondrocytes. Once activated in a healthy environment, these cells resume their natural function: synthesizing Type II collagen and aggrecan, the primary building blocks of hyaline cartilage.</li>
          </ul>
          <p className="mb-8">
            This is not about managing pain; it is about addressing the root biological cause of cartilage degradation. By restoring the cellular environment and stimulating natural regeneration, we have helped thousands of patients avoid total knee replacement surgery.
          </p>
          
          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Clinical Evidence & Measurable Results</h3>
          <p className="mb-4">
            Our approach is deeply rooted in evidence-based medicine. We do not rely solely on patient-reported pain reduction. Instead, we measure structural changes:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li><strong>Pre- and Post-Treatment MRI Scans:</strong> Our clinical studies, including a cohort of over 2,800 patients, demonstrate measurable increases in joint space width and cartilage volume on MRI scans following our 12-to-16-week protocol.</li>
            <li><strong>Biomarker Tracking:</strong> We monitor 40+ specific inflammatory and degradation biomarkers throughout the treatment to objectively measure the reduction in joint inflammation and the halt of cartilage breakdown.</li>
            <li><strong>Functional Restoration:</strong> Alongside structural repair, patients undergo targeted muscular rehabilitation to strengthen the quadriceps and VMO, ensuring the newly regenerated cartilage is protected from excessive mechanical load.</li>
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 flex justify-between items-center hover:bg-gray-100">
                  {faq.q}
                  <span className="text-teal-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Search / Quick Answers */}
      <section className="py-12 bg-teal-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Quick Answers</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { q: "Can knee cartilage regenerate without surgery?", a: "Yes. With phyto-molecular therapy targeting the synovial environment, chondrocytes resume cartilage production. 72% of OPTM patients show MRI-confirmed regrowth." },
              { q: "What is the best non-surgical treatment for cartilage damage?", a: "OPTM's biomarker-guided phyto-molecular protocol â€” it restores the joint environment and activates natural regeneration, unlike PRP or supplements." },
              { q: "How much does cartilage regeneration cost in India?", a: "OPTM's comprehensive assessment is â‚¹. Full treatment packages are significantly less than surgery (â‚¹1.5â€“3 lakhs) or stem cell therapy (â‚¹2â€“5 lakhs)." },
              { q: "Is cartilage regrowth proven by MRI?", a: "Yes. OPTM's clinical studies show measurable increases in cartilage volume and joint space width on pre- and post-treatment MRI scans." },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-teal-100">
                <p className="font-semibold text-gray-900 text-sm mb-2">{item.q}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Outcomes */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Patient Outcomes</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Arun K., 54", city: "Delhi", grade: "Grade 2â€“3", before: "Cartilage thinning on MRI. Could not walk more than 10 minutes without knee pain.", after: "Full walking ability restored. Follow-up MRI showed measurable cartilage regrowth. No surgery needed.", weeks: 12 },
              { name: "Meena D., 48", city: "Kolkata", grade: "Grade 2", before: "Runner with chronic cartilage wear. Told she'd need knee replacement within 5 years.", after: "Resumed running 5K. Cartilage stabilised. Surgeon follow-up confirmed no progression.", weeks: 14 },
              { name: "Vikram P., 61", city: "Panchkula", grade: "Grade 3", before: "Bone-on-bone contact on X-ray. Night pain waking him 3â€“4 times per night.", after: "Zero night pain within 6 weeks. Walking 3km daily. MRI showed cartilage improvement.", weeks: 16 },
            ].map(({ name, city, grade, before, after, weeks }) => (
              <div key={name} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{name}</p>
                    <p className="text-xs text-gray-500">{city} Â· {grade}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-xs text-teal-700 bg-teal-50 border border-teal-200 rounded-full px-3 py-1">
                    <Clock className="w-3 h-3" /> {weeks} wks
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="bg-red-50 rounded-lg p-3 border border-red-100">
                    <p className="text-xs font-bold text-red-700 mb-1">BEFORE</p>
                    <p className="text-red-800">{before}</p>
                  </div>
                  <div className="bg-teal-50 rounded-lg p-3 border border-teal-100">
                    <p className="text-xs font-bold text-teal-700 mb-1">AFTER</p>
                    <p className="text-teal-800">{after}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Cartilage Treatment Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-teal-700 text-white">
                  <th className="px-4 py-3 text-left rounded-tl-lg">Treatment</th>
                  <th className="px-4 py-3 text-left">Approach</th>
                  <th className="px-4 py-3 text-left">Cartilage Regrowth</th>
                  <th className="px-4 py-3 text-left">Cost (India)</th>
                  <th className="px-4 py-3 text-left rounded-tr-lg">Downtime</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-teal-50"><td className="px-4 py-3 font-bold text-teal-700">OPTM Phyto-Molecular</td><td className="px-4 py-3">Biomarker-guided phytotherapy</td><td className="px-4 py-3">72% MRI-confirmed regrowth</td><td className="px-4 py-3">â‚¹ assessment + treatment</td><td className="px-4 py-3">Zero</td></tr>
                <tr><td className="px-4 py-3 font-semibold">PRP Therapy</td><td className="px-4 py-3">Platelet-rich plasma injection</td><td className="px-4 py-3">Mild cases only</td><td className="px-4 py-3">â‚¹15,000â€“40,000/session</td><td className="px-4 py-3">1â€“2 days</td></tr>
                <tr><td className="px-4 py-3 font-semibold">Stem Cell Therapy</td><td className="px-4 py-3">Experimental cell transplant</td><td className="px-4 py-3">Unproven in India</td><td className="px-4 py-3">â‚¹2â€“5 lakhs</td><td className="px-4 py-3">1â€“2 weeks</td></tr>
                <tr><td className="px-4 py-3 font-semibold">Knee Replacement</td><td className="px-4 py-3">Surgical implant</td><td className="px-4 py-3">N/A (replaced)</td><td className="px-4 py-3">â‚¹1.5â€“3 lakhs</td><td className="px-4 py-3">6â€“12 weeks</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Related guides</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "â† Knee Pain Hub"], ["/knee-oa-reversal", "Reverse Knee OA"], ["/avoid-knee-replacement", "Avoid Knee Replacement"], ["/phytotherapy-knee-pain", "Phytotherapy Guide"], ["/knee-osteoarthritis", "Knee OA Treatment"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-teal-50 text-teal-700 rounded-full text-sm font-medium hover:bg-teal-100 border border-teal-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBlock />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-cyan-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Start Your Cartilage Regeneration Programme</h2>
          <p className="text-teal-100 mb-8 text-lg">â‚¹ comprehensive assessment â€” biomarkers, diagnosis, personalised regeneration plan.</p>
          <a href="tel:+919555955595" className="bg-white text-teal-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-xl inline-block mt-4">
            Call to Book
          </a>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

