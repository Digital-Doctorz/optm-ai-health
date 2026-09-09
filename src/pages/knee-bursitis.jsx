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
  "name": "Knee Bursitis Treatment – OPTM Healthcare",
  "description": "Natural, non-surgical treatment for knee bursitis. Phyto-molecular therapy reduces bursal inflammation without steroids or aspiration.",
  "about": { "@type": "MedicalCondition", "name": "Knee Bursitis", "icd10Code": "M70.5" }
};

const faqs = [
  { q: "How is knee bursitis diagnosed at OPTM?", a: "We combine clinical examination with AI-guided biomarker analysis to assess inflammation markers (CRP, IL-6) and rule out septic bursitis or underlying OA." },
  { q: "Do you drain the bursa (aspiration)?", a: "Aspiration is reserved for cases of suspected septic bursitis. In most cases our anti-inflammatory phyto-molecular protocol resolves effusion without needles." },
  { q: "How long does recovery take?", a: "Acute bursitis typically improves within 2–4 weeks. Chronic or recurrent cases may take 6–10 weeks with the full protocol." },
  { q: "Can knee bursitis come back after treatment?", a: "Recurrence is possible if the underlying cause — repetitive pressure, muscle imbalance, or biomechanical issues — is not addressed. OPTM's Movement RX protocol identifies and corrects these root factors to minimise recurrence risk." },
  { q: "What activities should I avoid with knee bursitis?", a: "Avoid direct kneeling, deep squatting, and high-impact activities like jumping or running until inflammation subsides. Our relative rest approach keeps you active by substituting low-load movements (swimming, cycling with low resistance) that don't aggravate the bursa." },
  { q: "Is knee bursitis the same as osteoarthritis?", a: "No, but they can coexist. Bursitis is inflammation of the bursa sac, not the joint itself. OA involves cartilage breakdown within the joint. However, chronic bursitis can accelerate joint issues if left untreated, which is why early intervention is important." },
];

export default function KneeBursitisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Bursitis Treatment Without Steroids | OPTM Healthcare"
        description="Natural non-surgical treatment for prepatellar, infrapatellar, and pes anserine bursitis. Plant-based anti-inflammatory therapy without cortisone injections."
        keywords="knee bursitis treatment, prepatellar bursitis, infrapatellar bursitis, pes anserine bursitis, knee bursitis natural treatment"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Knee Bursitis", url: "/knee-bursitis" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-700 to-purple-900 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              No Steroids Â· No Aspiration Â· No Surgery
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Knee Bursitis{' '}<br />
              <span className="text-purple-200">Treated Naturally</span>
            </h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto mb-8">
              Swollen, tender knee that doesn't improve? Bursitis responds exceptionally well to targeted phyto-molecular anti-inflammatory therapy — no cortisone required.
            </p>
            <hr style="margin:3rem 0;border-color:#e2e8f0" />
            <div className="blog-definition-block">
              <p><strong>Quick Answer:</strong> Knee bursitis is inflammation of the bursa sacs cushioning the knee joint, typically caused by repetitive pressure, trauma, or infection — treatable with targeted anti-inflammatory therapy without surgery.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all shadow-lg">
                Book ₹ Assessment
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is it */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">What is Knee Bursitis?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Bursae are small fluid-filled sacs that cushion bones, tendons, and muscles around your joints. When they become inflamed — due to repetitive pressure, trauma, or infection — the result is bursitis: localised swelling, warmth, and often disabling pain.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The most common types affecting the knee are prepatellar (kneecap), infrapatellar (below kneecap), and pes anserine (inner side) bursitis. Each has a distinct root cause that our diagnostic protocol identifies.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">Symptoms to Watch For</h2>
              <div className="space-y-3">
                {["Localized swelling and puffiness over the kneecap", "Warmth and redness at the affected site", "Pain that worsens with kneeling or prolonged walking", "Stiffness after periods of rest", "Tenderness on direct pressure"].map(s => (
                  <div key={s} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Causes & Risk Factors */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">What Causes Knee Bursitis?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Repetitive Pressure or Kneeling", desc: "Occupations requiring prolonged kneeling (floor work, plumbing, gardening) or sports involving frequent kneeling create sustained compression of the bursa, triggering inflammation." },
              { title: "Direct Trauma or Impact", desc: "A fall onto the knee, a direct blow during contact sports, or minor repetitive impacts can inflame the bursa's lining, causing fluid accumulation and swelling." },
              { title: "Underlying Joint Conditions", desc: "Pre-existing knee osteoarthritis or gout can predispose the bursa to inflammation. OPTM's biomarker panel distinguishes primary bursitis from secondary involvement." },
              { title: "Infection (Septic Bursitis)", desc: "Bacteria entering through a small skin abrasion can infect the bursa, causing severe inflammation with fever. OPTM's assessment immediately rules out infection before beginning any protocol." },
              { title: "Muscle Imbalances", desc: "Weak quadriceps or tight hamstrings alter knee mechanics, concentrating pressure on the bursa. Our Bio-Musculo Index identifies these patterns for targeted correction." },
              { title: "Overuse Without Recovery", desc: "Sudden increases in walking, running, or cycling volume without adequate recovery time can overload the bursa, especially in deconditioned individuals." },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-purple-50 rounded-xl p-6 border border-purple-100">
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
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Non-Surgical Bursitis Protocol</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Inflammation Profiling", desc: "Blood biomarkers (CRP, ESR, IL-6) precisely grade the level of bursal inflammation and rule out infection." },
              { step: "02", title: "Anti-Inflammatory Phyto Therapy", desc: "Curcumin, boswellia, and proteolytic enzyme compounds shown to reduce bursal effusion without steroid side effects." },
              { step: "03", title: "Load Management & Rehab", desc: "Activity modification guidance and progressive strengthening to prevent recurrence and protect surrounding structures." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-purple-50 rounded-2xl p-8 border border-purple-100">
                <div className="w-12 h-12 rounded-full bg-purple-600 text-white font-bold text-lg flex items-center justify-center mb-5">{step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-purple lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">A Deeper Look at Knee Bursitis</h2>
          <p className="mb-4">
            Bursitis is fundamentally an issue of friction and pressure. The bursae in your knee are designed to be friction-reducing glide planes. When they are subjected to repetitive mechanical stress, the synovial lining inside the bursa responds by producing excess fluid. This is an inflammatory cascade: the sac fills with fluid containing white blood cells and inflammatory cytokines, causing it to swell like a water balloon.
          </p>
          <p className="mb-4">
            While draining the fluid (aspiration) may seem like a logical quick fix, it only addresses the symptom, not the underlying biological response. If the inflammatory cascade isn't shut down, the bursa will simply refill with fluid, often within weeks. Furthermore, repeated aspiration or corticosteroid injections carry a significant risk of introducing infection into the bursa (septic bursitis) or causing local tissue atrophy.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The OPTM Anti-Inflammatory Approach</h3>
          <p className="mb-4">
            Our treatment protocol targets the biological mechanism of the swelling, allowing the body to naturally reabsorb the excess fluid without invasive procedures:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>Biomarker Validation:</strong> We first run a blood panel to measure your systemic inflammatory load (CRP, ESR) and local markers (like IL-6). This tells us exactly how aggressively the bursa is inflamed and ensures we are not dealing with a bacterial infection.</li>
            <li><strong>Phyto-Molecular Downregulation:</strong> Instead of synthetic steroids, we use highly concentrated, plant-derived anti-inflammatory molecules (such as specifically formulated boswellic acids and curcumin-phospholipid complexes). These compounds penetrate the bursal sac and actively downregulate the production of inflammatory cytokines. As the inflammation drops, the synovial lining stops producing excess fluid, and the swelling naturally subsides.</li>
            <li><strong>Bio-Mechanical Correction:</strong> A bursa rarely inflames for no reason. Often, an imbalance in the quadriceps or hamstrings is altering the tracking of your patella (kneecap), creating abnormal friction over the bursa. Our Movement RX programme identifies and corrects these muscular imbalances, ensuring the bursa is no longer subjected to the stress that caused the problem in the first place.</li>
          </ul>
          
          <p className="mb-8">
            This comprehensive approach not only resolves the painful swelling of the current episode but permanently alters the joint mechanics to prevent the bursitis from returning.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 flex justify-between items-center">
                  {faq.q} <span className="text-purple-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Search Q&A */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Quick Answers (Voice Search)</h2>
          </div>
          <div className="space-y-5 mb-8">
            {[
              { q: "What is the fastest way to get rid of knee bursitis?", a: "The fastest evidence-based approach is targeted anti-inflammatory therapy combined with activity modification. OPTM's phyto-molecular compounds (curcumin-phospholipid, boswellic acids) reduce bursal inflammation within 2-3 weeks, often without need for aspiration or cortisone. Call +91-9555-9555-95." },
              { q: "Can knee bursitis heal on its own?", a: "Mild acute bursitis may resolve with rest and ice within 1-2 weeks. However, chronic or recurrent bursitis requires addressing the underlying cause — muscle imbalance, overuse patterns, or biomechanical issues — which OPTM's Bio-Musculo Index identifies through AI-guided assessment." },
              { q: "Where can I get non-surgical knee bursitis treatment near me?", a: "OPTM Healthcare specialises in non-surgical bursitis treatment at clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (+91-99886-23407). Book a ₹ assessment for full inflammation biomarker profiling." },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-purple-200 p-5 shadow-sm">
                <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className="text-purple-600 mt-0.5">Q.</span><span className="voice-answer">{q}</span></p>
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
              <Link key={city} to={href} className="bg-white rounded-xl border border-purple-200 p-4 hover:border-purple-400 hover:shadow-md transition-all">
                <div className="font-bold text-purple-700 mb-1">{city}</div>
                <div className="text-xs text-gray-500">{phone}</div>
                <div className="text-xs text-purple-600 mt-2 font-medium">Bursitis Clinic â†’</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "â† All Knee Pain"], ["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/knee-tendonitis", "Knee Tendonitis"], ["/knee-cartilage-damage", "Cartilage Damage"], ["/non-surgical-treatments", "Non-Surgical Treatments"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-100 border border-purple-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBlock />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Stop Living Around Knee Pain</h2>
          <p className="text-purple-100 mb-8">Book your ₹ assessment — biomarker profiling + expert consultation in one visit.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-purple-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

