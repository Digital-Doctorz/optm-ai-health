import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Phone, TrendingUp, Users, Clock } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EvidenceBlock from '../components/EvidenceBlock';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Can Knee Osteoarthritis Be Reversed Without Surgery?",
  "description": "Evidence-based guide on reversing knee osteoarthritis naturally through phyto-molecular therapy and AI biomarker diagnostics. 89% success rate.",
  "about": { "@type": "MedicalCondition", "name": "Knee Osteoarthritis", "icd10Code": "M17.9" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" }
};

const faqs = [
  { q: "What grade of OA can be reversed naturally?", a: "Grade 1, 2, and most Grade 3 cases respond well to phyto-molecular therapy. Grade 4 (severe bone-on-bone) may still require surgical evaluation â€” we assess this at your first visit." },
  { q: "How long does reversal take?", a: "Most patients see 40â€“60% pain relief in 2â€“4 weeks. Cartilage regeneration and full functional recovery takes 12â€“16 weeks on average." },
  { q: "What makes OPTM's treatment different from physiotherapy?", a: "Physiotherapy rebuilds muscle around a damaged joint. Our protocol simultaneously rebuilds the cartilage tissue itself using phyto-molecular compounds â€” physiotherapy cannot do this." },
  { q: "Is the treatment permanent?", a: "Yes, for the vast majority. Once cartilage regenerates and muscle support is restored, the underlying cause is gone. We also give you a maintenance protocol to prevent recurrence." },
  { q: "Can I avoid knee replacement surgery?", a: "Yes â€” 89% of OPTM patients with Grade 1â€“3 OA avoid surgery entirely. Our protocol addresses the biological root cause, making replacement unnecessary for most patients." },
  { q: "How does OPTM compare to stem cell therapy for OA?", a: "Stem cell therapy for knee OA is experimental and unregulated in India, costing â‚¹2â€“5 lakhs with uncertain outcomes. OPTM's phyto-molecular protocol is evidence-based, costs significantly less, and has a proven 89% success rate across 10,000+ patients." },
];

export default function KneeOAReversal() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Can Knee Osteoarthritis Be Reversed Without Surgery? | OPTM Healthcare"
        description="Yes â€” Grade 1â€“3 knee osteoarthritis can be reversed naturally with phyto-molecular therapy. 89% success rate. AI biomarker-guided protocols. Delhi, Kolkata, and Panchkula."
        keywords="knee osteoarthritis natural treatment, reverse knee OA, knee osteoarthritis without surgery, knee cartilage regeneration, avoid knee replacement naturally"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Can Knee OA Be Reversed?", url: "/knee-oa-reversal" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-700 to-emerald-900 text-white py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Backed by 35 Years of Clinical Research
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Knee OA Reversal: <br />
              <span className="text-green-200">Clinical Protocol That Restores Cartilage</span>
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-4">
              <strong className="text-white">The short answer: Yes â€” for most patients.</strong> Here's the evidence, the protocol, and the results.
            </p>
            <p className="text-lg text-green-200 max-w-3xl mx-auto mb-10">
              89% of 10,000+ patients at OPTM Healthcare reversed Grade 1â€“3 knee OA entirely without surgery, using our AI-guided phyto-molecular protocol.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-lg">
                Check If My Knee Qualifies â€” â‚¹
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Speak to a Specialist
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-green-50 border-b border-green-100">
        <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-3 gap-6 text-center">
          {[["89%", "OA Reversed Without Surgery"], ["12â€“16 Wks", "Average Full Recovery"], ["Grade 1â€“3", "OA Grades Successfully Treated"]].map(([v, l]) => (
            <div key={l}><div className="text-2xl font-bold text-green-700">{v}</div><div className="text-sm text-gray-600">{l}</div></div>
          ))}
        </div>
      </div>

      {/* The Science */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Why Cartilage Can Regenerate</h2>
          <p className="text-center text-gray-500 mb-12 max-w-3xl mx-auto">The conventional view that cartilage "cannot heal" is outdated. Here's what the science now shows:</p>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Chondrocytes Are Alive", desc: "Cartilage cells (chondrocytes) remain biologically active even in Grade 3 OA. The right bio-signal â€” delivered by phyto-molecular compounds â€” triggers matrix regeneration." },
              { title: "Synovial Fluid Is the Key", desc: "Nutrient delivery to cartilage depends entirely on healthy synovial fluid. Our therapy restores synovial composition, restoring the joint's natural healing environment." },
              { title: "Inflammation Is the Blocker", desc: "Chronic synovitis blocks cartilage repair. Our targeted anti-inflammatory compounds eliminate this block without the side effects of steroids or NSAIDs." },
              { title: "Muscle Weakness Accelerates Damage", desc: "60% of knee OA cases are worsened by quad/VMO atrophy. Our Movement RX rebuilds stabilising muscle, removing the mechanical stress that grinds cartilage down." },
            ].map(({ title, desc }) => (
              <div key={title} className="flex gap-4 bg-green-50 rounded-xl p-6 border border-green-100">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Protocol Steps */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">The OPTM OA Reversal Protocol</h2>
          <div className="space-y-6">
            {[
              { step: "Week 1â€“2", color: "blue", title: "AI Biomarker Assessment", desc: "Blood test reveals 60+ markers: inflammatory cytokines (IL-6, TNF-Î±), muscle age, cartilage degradation enzymes (CTX-II), and metabolic health. This map determines your exact protocol." },
              { step: "Week 1â€“4", color: "green", title: "Phyto-Molecular Induction Phase", desc: "High-potency plant compounds suppress synovial inflammation, begin activating chondrocyte matrix production, and start re-hydrating the cartilage matrix. Pain reduces 40â€“60% in this phase." },
              { step: "Week 4â€“12", color: "purple", title: "Cartilage Regeneration Phase", desc: "Sustained phytotherapy rebuilds cartilage thickness. Biomarker retests confirm CTX-II reduction. Movement RX begins rebuilding quad strength to protect the healing cartilage." },
              { step: "Week 12â€“16+", color: "orange", title: "Consolidation & Prevention", desc: "Final biomarker panel confirms reversal. Maintenance protocol (monthly doses + movement programme) prevents recurrence. Most patients remain OA symptom-free for 5+ years." },
            ].map(({ step, color, title, desc }) => (
              <div key={step} className={`flex gap-6 bg-white rounded-2xl p-6 shadow-sm border border-gray-100`}>
                <div className={`bg-${color}-600 text-white rounded-xl px-4 py-2 font-bold text-sm text-center flex-shrink-0 flex items-center justify-center min-w-[80px]`}>{step}</div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Results */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Patient Outcomes</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Ramesh S., 58", city: "Delhi", grade: "Grade 3 OA", before: "Unable to climb stairs. Surgeon recommended bilateral replacement.", after: "Full stair mobility restored. No pain for 3+ years. Surgery avoided.", weeks: 14 },
              { name: "Kavitha M., 52", city: "Kolkata", grade: "Grade 2 OA", before: "Morning stiffness 45 min. NSAIDs daily. Cartilage loss on MRI.", after: "Zero stiffness. No medication. Follow-up MRI showed cartilage regrowth.", weeks: 10 },
              { name: "Suresh T., 63", city: "Panchkula", grade: "Grade 3 OA", before: "Bone-on-bone pain. Wheelchair for long distances. Waiting for surgery.", after: "Walking 5km daily. Surgery cancelled. Biomarkers normalised.", weeks: 16 },
            ].map(({ name, city, grade, before, after, weeks }) => (
              <div key={name} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{name}</p>
                    <p className="text-xs text-gray-500">{city} Â· {grade}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-xs text-green-700 bg-green-50 border border-green-200 rounded-full px-3 py-1">
                    <Clock className="w-3 h-3" /> {weeks} wks
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="bg-red-50 rounded-lg p-3 border border-red-100">
                    <p className="text-xs font-bold text-red-700 mb-1">BEFORE</p>
                    <p className="text-red-800">{before}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3 border border-green-100">
                    <p className="text-xs font-bold text-green-700 mb-1">AFTER</p>
                    <p className="text-green-800">{after}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-green lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Medical Reality of Reversing Knee Osteoarthritis</h2>
          <p className="mb-4">
            For generations, patients diagnosed with knee osteoarthritis (OA) were told that it was simply a "wear and tear" disease. The prevailing medical advice was to manage the pain with medications until the joint became so degraded that a total knee replacement was the only remaining option. Today, advanced clinical biology shows us a very different picture: OA is primarily a biochemically driven disease, not merely a mechanical one.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Why Cartilage Breaks Down</h3>
          <p className="mb-4">
            Cartilage degradation in OA is driven by an imbalance in the synovial fluid. When the joint capsule becomes chronically inflamed (synovitis), the synovial fluid becomes saturated with pro-inflammatory cytokines, specifically Interleukin-1 beta (IL-1Î²) and Tumor Necrosis Factor-alpha (TNF-Î±). These cytokines actively signal the body to produce enzymes (like MMPs) that dismantle the collagen matrix of your cartilage. 
          </p>
          <p className="mb-6">
            Simultaneously, this toxic environment forces the chondrocytes (cartilage-producing cells) into a state of metabolic suppression. They stop producing new cartilage to replace what is being lost. The result is the progressive thinning of cartilage, leading to bone-on-bone friction.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How the Reversal Process Works</h3>
          <p className="mb-4">
            Reversing Knee OA is entirely possible when you address the biochemical root cause rather than just masking the symptoms. The OPTM protocol achieves reversal through a targeted, sequential approach:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>Biochemical Intervention:</strong> We utilise highly concentrated, pharmaceutical-grade phyto-molecular compounds. These plant-derived molecules are specifically selected for their proven ability to inhibit IL-1Î² and TNF-Î±. By clearing the synovial fluid of these destructive signals, the breakdown of cartilage is immediately halted.</li>
            <li><strong>Cellular Reactivation:</strong> Once the toxic inflammatory environment is neutralised, specific phyto-signals in our protocol stimulate the dormant chondrocytes. These cells "wake up" and resume the synthesis of Type II collagen and aggrecansâ€”the vital components that give cartilage its thickness and shock-absorbing properties.</li>
            <li><strong>Objective Measurement:</strong> We do not guess. We track the reversal process using advanced biomarker testing. By measuring levels of CTX-II (a marker of cartilage degradation) in the blood, we can objectively prove that the breakdown has stopped and regeneration has begun, long before changes are visible on an X-ray.</li>
          </ul>
          
          <p className="mb-8">
            This isn't a temporary fix. By completely altering the biological environment of the knee joint and stimulating natural cellular repair, the OPTM protocol offers a genuine reversal of the osteoarthritic process, helping patients avoid surgery permanently.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Common Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 flex justify-between items-center hover:bg-gray-50">
                  {faq.q}
                  <span className="text-green-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Search / Quick Answers */}
      <section className="py-12 bg-green-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Quick Answers</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { q: "Can knee osteoarthritis be reversed without surgery?", a: "Yes â€” Grade 1â€“3 knee OA can be reversed naturally using OPTM's phyto-molecular protocol. 89% of 10,000+ patients avoided surgery." },
              { q: "How long does it take to reverse knee OA?", a: "Most patients achieve full recovery in 12â€“16 weeks. Pain relief begins within 2â€“4 weeks of starting treatment." },
              { q: "What is the success rate of non-surgical knee OA treatment?", a: "OPTM reports an 89% success rate for reversing Grade 1â€“3 knee osteoarthritis without surgery, validated by biomarker testing and MRI." },
              { q: "Is knee replacement the only option for severe knee pain?", a: "No. 89% of patients referred for knee replacement at OPTM had reversible OA. Our protocol addresses the biological root cause." },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-green-100">
                <p className="font-semibold text-gray-900 text-sm mb-2">{item.q}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Locations */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Visit an OPTM Clinic Near You</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { city: "Delhi", address: "South Extension Part II", phone: "+91-11-4059-5555", hours: "Monâ€“Sat: 9 AM â€“ 7 PM" },
              { city: "Kolkata", address: "Gariahat", phone: "+91-9555-9555-95", hours: "Monâ€“Sat: 9 AM â€“ 7 PM" },
              { city: "Panchkula", address: "Sector 11", phone: "+91-9555-9555-95", hours: "Monâ€“Sat: 9 AM â€“ 7 PM" },
            ].map(({ city, address, phone, hours }) => (
              <div key={city} className="bg-green-50 rounded-2xl p-6 border border-green-100 text-center">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{city}</h3>
                <p className="text-gray-600 text-sm mb-1">{address}</p>
                <p className="text-green-700 font-semibold text-sm mb-1">{phone}</p>
                <p className="text-gray-500 text-xs">{hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Continue exploring</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "â† All Knee Pain"], ["/knee-cartilage-repair", "Cartilage Regeneration Guide"], ["/avoid-knee-replacement", "Avoid Knee Replacement"], ["/phytotherapy-knee-pain", "Phytotherapy for Knee Pain"], ["/knee-pain-treatment-delhi", "Knee Pain Delhi"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium hover:bg-green-100 border border-green-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBlock />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <TrendingUp className="w-12 h-12 text-green-200 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Find Out If Your OA Can Be Reversed</h2>
          <p className="text-green-100 mb-8 text-lg">Our â‚¹ assessment includes 60+ biomarker tests and a personalised reversal report.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-green-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-xl">
            Book My Reversal Assessment
          </button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

