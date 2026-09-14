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
  { q: "How is knee bursitis diagnosed at OPTM?", a: "Exam plus blood markers (CRP, IL-6). We also check whether this is septic bursitis or OA spilling inflammation into the bursa. Those two look similar and are not treated the same." },
  { q: "Do you drain the bursa (aspiration)?", a: "Only if we suspect infection. Most non-infected bursae reabsorb the fluid once inflammation is down. Needles are not the default." },
  { q: "How long does recovery take?", a: "Acute bursitis: 2–4 weeks for most people. Chronic or recurrent: 6–10 weeks, because we also have to stop whatever was rubbing the sac." },
  { q: "Can knee bursitis come back after treatment?", a: "Yes, if you go straight back to kneeling or the kneecap still tracks poorly. We correct the muscle pattern so the sac is not being compressed again." },
  { q: "What activities should I avoid with knee bursitis?", a: "Kneeling, deep squats, jumping, and hard running until the swelling is down. Swim or cycle with light resistance instead. We will tell you when to add load back." },
  { q: "Is knee bursitis the same as osteoarthritis?", a: "No. Bursitis is the sac. OA is the cartilage inside the joint. They can sit together. Untreated bursitis keeps the whole area inflamed, which is unkind to nearby cartilage." },
];

export default function KneeBursitisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Bursitis Treatment Without Steroids | OPTM Healthcare"
        description="Swollen, tender knee that will not settle? Prepatellar, infrapatellar, and pes anserine bursitis treated without cortisone, aspiration, or surgery."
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
              No Steroids · No Aspiration · No Surgery
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Knee Bursitis{' '}<br />
              <span className="text-purple-200">Treated Naturally</span>
            </h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto mb-8">
              A bursa is a small fluid cushion. When it inflames, the kneecap looks puffy and hurts to touch. Most cases settle without a needle or a steroid shot — if we shut down the inflammation and stop whatever is rubbing on it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all shadow-lg">
                Book Assessment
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
                Bursae are tiny sacs of fluid that sit between bone, tendon, and skin so those layers can glide. Kneel too much, take a knock, or pick up an infection through a scratch, and the sac fills like a water balloon. That is bursitis: a puffy, warm, tender lump that makes kneeling and stairs miserable.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Three types show up most at the knee: prepatellar (on the kneecap), infrapatellar (just below it), and pes anserine (inner side). They look similar. They are not caused by the same thing, so we do not treat them the same.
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
              { title: "Repetitive Pressure or Kneeling", desc: "Floor work, plumbing, gardening, or a sport that puts you on your knees. The bursa is being squashed for hours. It inflames." },
              { title: "Direct Trauma or Impact", desc: "A fall onto the kneecap, a tackle, even repeated small knocks. The lining of the sac swells and fills with fluid." },
              { title: "An Already Irritated Joint", desc: "Osteoarthritis or gout next door can spill inflammation into the bursa. Blood markers tell us if this is primary bursitis or a side effect of OA." },
              { title: "Infection (Septic Bursitis)", desc: "A small scratch can let bacteria in. Fever, heat, and a rapidly swelling lump. We rule this out first. Infected bursae need antibiotics, not phytotherapy." },
              { title: "Muscle Imbalances", desc: "Weak quads or tight hamstrings change how the kneecap tracks. Extra friction over the bursa. We measure that pattern and correct it." },
              { title: "A Sudden Jump in Load", desc: "You doubled your walking or started cycling after months off. The bursa did not get a vote. It swells." },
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
              { step: "01", title: "Inflammation Profiling", desc: "CRP, ESR, IL-6. How angry is the bursa, and is there infection? We do not start treatment until that is clear." },
              { step: "02", title: "Anti-Inflammatory Phyto Therapy", desc: "Curcumin, boswellia, and enzyme compounds that reduce the fluid in the sac. No cortisone. No needle in most cases." },
              { step: "03", title: "Stop What Is Rubbing It", desc: "Relative rest, then strength work so the kneecap tracks cleanly. If the friction stays, the bursa refills." },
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
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Draining It Rarely Ends It</h2>
          <p className="mb-4">
            Think of the bursa as a small water balloon sitting where bone and tendon would otherwise rub. Repeat the rub, and the lining inside pours extra fluid. White cells and inflammatory cytokines follow. The balloon gets tight. That is the lump you can see.
          </p>
          <p className="mb-4">
            Aspiration looks like the obvious fix. Empty the balloon. The problem is the lining is still angry, so it refills — often within weeks. Repeat needles and cortisone also raise the chance of introducing bacteria, and they can thin the tissue around the sac.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How We Get the Fluid to Reabsorb</h3>
          <p className="mb-4">
            We treat the lining, not the lump:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>Blood first.</strong> CRP, ESR, IL-6. How high is the inflammatory load, and is this infection? We will not treat a septic bursa with plant compounds.</li>
            <li><strong>Then the compounds.</strong> Concentrated boswellic acids and curcumin-phospholipid complexes. They turn down cytokine production inside the sac. Once the lining stops overproducing fluid, the swelling goes down on its own.</li>
            <li><strong>Then the tracking.</strong> A bursa almost never inflames for no reason. Weak quads or tight hamstrings often pull the kneecap off line. Movement RX fixes that so the sac is not being ground on every step.</li>
          </ul>
          
          <p className="mb-8">
            Acute bursitis usually eases in 2–4 weeks. Chronic or recurrent cases take 6–10 weeks. This is not for an infected bursa, an open wound, or a joint that is already bone-on-bone and mechanically destroyed.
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
              { q: "What is the fastest way to get rid of knee bursitis?", a: "Calm the lining and stop kneeling on it. Our phyto-molecular compounds (curcumin-phospholipid, boswellic acids) usually bring the swelling down in 2–3 weeks, without aspiration or cortisone in most cases. Call +91-9555-9555-95." },
              { q: "Can knee bursitis heal on its own?", a: "A mild flare can settle with rest and ice in 1–2 weeks. If it keeps coming back, something is still rubbing the sac — muscle imbalance or a jump in load. That part does not fix itself." },
              { q: "Where can I get non-surgical knee bursitis treatment near me?", a: "OPTM clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), and Panchkula (+91-99886-23407). The first visit includes inflammation blood work." },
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
                <div className="text-xs text-purple-600 mt-2 font-medium">Bursitis Clinic →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "← All Knee Pain"], ["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/knee-tendonitis", "Knee Tendonitis"], ["/knee-cartilage-damage", "Cartilage Damage"], ["/non-surgical-treatments", "Non-Surgical Treatments"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-100 border border-purple-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBlock />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">If the Kneecap Is Still Puffy, Don't Wait for It to Drain Itself</h2>
          <p className="text-purple-100 mb-8">One visit: exam, inflammation blood work, and a plan — including if this is infection and we should not treat it here.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-purple-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

