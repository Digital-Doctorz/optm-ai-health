import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, CheckCircle } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';
const conditions = [
  {
    title: "Knee Osteoarthritis",
    desc: "The cartilage that cushions the joint thins. Bone starts grinding on bone. Stairs, sitting down, getting up — all of it hurts. Affects 22.7% of adults over 40.",
    href: "/knee-osteoarthritis",
    color: "blue",
  },
  {
    title: "Knee Bursitis",
    desc: "A small fluid sac next to the joint swells. The kneecap looks puffy. Direct pressure — kneeling, even a bedsheet — can make you wince.",
    href: "/knee-bursitis",
    color: "purple",
  },
  {
    title: "Knee Tendonitis",
    desc: "The tendon below or above the kneecap is irritated from overuse. Often called jumper's knee. Rest alone rarely finishes the job.",
    href: "/knee-tendonitis",
    color: "orange",
  },
  {
    title: "Knee Cartilage Damage",
    desc: "A patch of cartilage is worn or torn. The knee can lock, catch, or swell after walking. Left alone, the defect usually widens.",
    href: "/knee-cartilage-damage",
    color: "red",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Knee Pain Treatment – OPTM Healthcare",
  "description": "Non-surgical knee pain treatment covering osteoarthritis, bursitis, tendonitis, and cartilage damage. Clinics in Delhi, Kolkata, and Panchkula.",
  "about": { "@type": "MedicalCondition", "name": "Knee Pain" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" }
};

export default function KneePainHub() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Pain Treatment Without Surgery | OPTM Healthcare"
        description="Knee pain is not one condition. We diagnose osteoarthritis, bursitis, tendonitis, and cartilage damage, then treat the one you actually have. 100,000+ patients treated without surgery."
        keywords="knee pain treatment, knee pain specialist, non-surgical knee treatment, knee osteoarthritis, knee bursitis, knee tendonitis, knee cartilage"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[{ name: "Knee Pain", url: "/knee-pain" }]} />
      <SpeakableSchema />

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
              Knee pain is a symptom, not a diagnosis. Osteoarthritis, bursitis, tendonitis, and cartilage damage each need a different plan. 89% of our knee patients avoided surgery. We start by finding which of those four you actually have.
            </p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg"
              >
                Book Assessment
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
          {[["89%", "Surgery Avoided"], ["100,000+", "Knee Patients"], ["35 Years", "Clinical Research"], ["3 Weeks", "Average Relief"]].map(([val, label]) => (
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
              Painkillers treat all of these the same way. We don't. Pick the condition that matches what you feel — swelling, grinding, catching, or a sharp tug below the kneecap.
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
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What We Actually Do Differently</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "AI Biomarker Diagnostics", desc: "A blood panel of 60+ markers. Inflammation, muscle age, cartilage breakdown. An X-ray cannot show any of that." },
              { title: "Phyto-Molecular Therapy", desc: "Plant compounds at medical doses — not a turmeric capsule from a chemist. They calm joint inflammation without cortisone." },
              { title: "Movement RX", desc: "The quads that should protect your knee are usually weak. We rebuild them so the joint is not taking every step alone." }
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
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10 text-lg">A niggle after a long walk can wait. These signs should not.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: "⚠", title: "Pain Lasting Over 2 Weeks", desc: "Ice and rest should settle a simple strain. If it hasn't in two weeks, something in the joint is still inflamed or damaged." },
              { icon: "🛌", title: "Night Pain or Rest Pain", desc: "Waking at 3am with a throbbing knee is not 'overuse'. That pattern often points to cartilage damage or inflammatory arthritis." },
              { icon: "🔒", title: "Knee Locking or Giving Way", desc: "If the knee catches, locks, or folds under you on stairs, that is mechanical. Meniscus, a loose fragment, or a ligament that is not holding." },
              { icon: "📉", title: "Sudden Swelling After Injury", desc: "A knee that balloons within hours of a twist or fall needs imaging. Ligament, meniscus, or fracture until proven otherwise." },
              { icon: "🚶", title: "Difficulty Walking Normally", desc: "Limping to spare the knee loads the other hip, the back, and the opposite knee. That compensation is how one sore joint becomes three." },
              { icon: "💊", title: "Relying on Painkillers Daily", desc: "Daily NSAIDs quiet the alarm. They do not stop cartilage from thinning. A biomarker panel tells us what is actually driving the pain." },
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
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Your Knee Hurts — and Why Painkillers Don't Fix It</h2>
          <p className="mb-4">
            Knee pain is not one disease. It is a warning from cartilage, a bursa, a tendon, or the joint lining. Most clinics still run the same sequence anyway: NSAIDs, a cortisone shot, then a date for replacement. That sequence treats the alarm, not the fire.
          </p>
          <p className="mb-4">
            The knee is a hinge. Femur, tibia, kneecap. Cartilage and menisci in between. Four ligaments holding it. Tendons pulling it. Pain can start in any of those parts, or in the synovial fluid bathing them. Until you know which one, the treatment is a guess.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What Happens When You Mute the Pain</h3>
          <p className="mb-4">
            NSAIDs and paracetamol block the signal that reaches your brain. They do not stop cartilage from thinning. Once the warning is quiet, people walk farther than the joint can handle. Micro-tears in the tendon keep accumulating. The X-ray six months later looks worse, not better.
          </p>
          <p className="mb-6">
            Long-term painkillers also hit the stomach and the heart. Cortisone shots can feel like a miracle for a few weeks. They also speed cartilage loss. That is a poor trade if you still have a joint you want to keep.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How We Treat It Instead</h3>
          <p className="mb-4">
            We do three things, in order:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>Blood biomarkers first.</strong> Over 40 inflammatory and structural markers. Cartilage breakdown, tendon inflammation, synovial chemistry, mechanical overload — we measure which one is driving your pain before we prescribe anything.</li>
            <li><strong>Phyto-molecular therapy next.</strong> Plant compounds matched to that profile. They lower inflammatory cytokines such as IL-1β inside the joint and give cartilage and tendon cells the raw material to repair.</li>
            <li><strong>Then we rebuild the muscle.</strong> Pain changes how you walk. The quadriceps, especially the VMO, waste quickly. Movement RX puts that shock absorber back so the joint is not taking the full load once the tissue has calmed down.</li>
          </ul>
          
          <p className="mb-8">
            That is why over <span className="cited-stat">89%</span> <cite className="source-ref"><a href="https://optmhealthcare.com/research#cohort" target="_blank" rel="noopener noreferrer">[Source]</a></cite> of our patients with severe knee conditions skip joint replacement. Not everyone qualifies. Grade 4 bone-on-bone often still needs a surgeon. We will tell you that at the first visit.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Treatment Approach Comparison</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <figure className="bg-white rounded-xl p-6 shadow-md">
              <figcaption className="text-center font-semibold text-gray-900 mb-4">Traditional Approach</figcaption>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm text-gray-700">Painkillers (NSAIDs) — quiet the pain, do not heal the joint</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm text-gray-700">Corticosteroid injections — short relief, cartilage-loss risk</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm text-gray-700">Surgery — last option; 89% of our patients never needed it</span>
                </div>
              </div>
            </figure>
            <figure className="bg-green-50 rounded-xl p-6 shadow-md border border-green-200">
              <figcaption className="text-center font-semibold text-gray-900 mb-4">OPTM Approach</figcaption>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-600"></div>
                  <span className="text-sm text-gray-700">AI biomarker analysis — finds what the X-ray missed</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-600"></div>
                  <span className="text-sm text-gray-700">Phyto-molecular therapy — calms the joint lining</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-600"></div>
                  <span className="text-sm text-gray-700">Movement RX — rebuilds the muscle that should protect the joint</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-600"></div>
                  <span className="text-sm text-gray-700">89% of treated patients avoided replacement</span>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 flex justify-between items-center">
                  {faq.q} <span className="text-blue-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                <div hidden={openFaq !== i} className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <VoiceSearchQA
        questions={[
          { question: "When should I worry about knee pain?", answer: "If it lasts more than two weeks, wakes you at night, locks, gives way, or you need a painkiller every day. Those are not 'wait and see' signs." },
          { question: "Can knee pain go away without treatment?", answer: "A simple overuse ache can settle with rest and ice in 1–2 weeks. Cartilage damage, bursitis, and tendonitis usually come back and get louder if you only rest." },
          { question: "How does OPTM diagnosis differ from an orthopaedic consult?", answer: "Most consults start with an X-ray and how you describe the pain. We add 40+ blood markers for inflammation and tissue breakdown, so we are not treating a picture of bone while the biology is still on fire." }
        ]}
      />


      {/* Silo Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Explore related guides</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/non-surgical-knee-guide", "Non-Surgical Knee Guide"],
              ["/knee-osteoarthritis", "Knee Osteoarthritis"],
              ["/cartilage-regeneration-knee", "Cartilage Regeneration"],
              ["/phytotherapy-knee-pain", "Phytotherapy Science"],
              ["/phytotherapy-side-effects", "Safety Profile"],
              ["/avoid-knee-replacement", "Avoid Knee Replacement"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 border border-blue-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Find Out If Your Knee Can Heal Without Surgery</h2>
          <p className="text-blue-100 mb-8 text-lg">One visit. Blood work, exam, and a straight answer — including if we are not the right clinic for you.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

// Add FAQ constant for knee-pain.jsx
// Single source of truth: src/seo/faq-data.js (also feeds the FAQPage schema).
// Keep these in sync by editing faq-data, not here.
const faqs = getFaqsForPath('/knee-pain').map((f) => ({ q: f.question, a: f.answer }));

