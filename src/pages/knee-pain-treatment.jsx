import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle, MapPin, Clock, ArrowRight, Star } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SpeakableSchema } from '@/components/SpeakableSchema';
import { useLanguage } from '@/components/hooks/useLanguage';
const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "LocalBusiness", "FAQPage"],
  "name": "Knee Pain Treatment Delhi – Non-Surgical | OPTM Healthcare",
  "description": "Non-surgical knee pain treatment in Delhi (South Extension). AI biomarker diagnostics + phyto-molecular therapy. Same-week appointments. 89% surgery avoidance rate.",
  "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".voice-answer", ".voice-snippet"] },
  "about": { "@type": "MedicalCondition", "name": "Knee Pain" },
  "areaServed": [
    { "@type": "City", "name": "Delhi" },
    { "@type": "City", "name": "Gurgaon" },
    { "@type": "City", "name": "Noida" },
    { "@type": "City", "name": "Faridabad" }
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "South Extension Part 1",
    "addressLocality": "New Delhi",
    "addressRegion": "Delhi",
    "postalCode": "110049",
    "addressCountry": "IN"
  },
  "telephone": "+918420253297",
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "mainEntity": [
    { "@type": "Question", "name": "Where is the best knee pain treatment clinic in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Healthcare's Delhi clinic is in South Extension Part 1, New Delhi (near AIIMS Metro). It is Delhi's leading non-surgical knee clinic, with 3,500+ knee patients treated, 89% surgery avoidance, and a 4.8-star Google rating. Call +91-84202-53297 for a same-week appointment." } },
    { "@type": "Question", "name": "Can I get non-surgical knee treatment in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. OPTM Healthcare, South Extension, Delhi offers AI biomarker diagnostics and phyto-molecular therapy for knee osteoarthritis (Grade 1–3), bursitis, tendonitis, and cartilage damage. 89% of patients avoid surgery. Full assessment. Call +91-84202-53297." } },
    { "@type": "Question", "name": "How do I find a knee pain specialist near me in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Healthcare at South Extension, New Delhi is a specialist non-surgical knee clinic. Accessible from South Delhi, Noida, Gurgaon, and Faridabad. Metro: AIIMS or INA station. Call +91-84202-53297." } },
  ]
};

const faqs = [
  { q: "Where is the best knee pain clinic in Delhi?", a: "OPTM Healthcare at F-38, Block-F, South Extension-1, New Delhi 110049. 3,500+ knee patients, 89% surgery avoidance, 4.8★ Google rating. Near AIIMS and INA metro. Call +91-89815-38811 or +91-84202-53297." },
  { q: "Can I avoid knee surgery with treatment in Delhi?", a: "Often, yes. 89% of people sent to us for knee replacement at the South Extension clinic did not need the operation. AI biomarkers plus phyto-molecular therapy. Call +91-84202-53297 for a same-week assessment." },
  { q: "Where is the OPTM knee pain clinic in Delhi?", a: "F-38, Block-F, South Extension-1, New Delhi 110049. South Delhi, Central Delhi, Gurgaon, and Noida all reach us. Metro: AIIMS or INA." },
  { q: "How quickly can I get an appointment for knee pain in Delhi?", a: "Usually within 2–4 working days. If it is urgent, call +91-8420-253-297." },
  { q: "What knee conditions do you treat at the Delhi clinic?", a: "Non-surgical knees: osteoarthritis (Grade 1–3), bursitis, tendonitis, cartilage damage, ligament inflammation, and pain that stayed after an injury." },
  { q: "Is this different from physiotherapy clinics in Delhi?", a: "Yes. Physio treats the ache. We run 60+ biomarker tests to find the biology underneath, then use phyto-molecular compounds on that — not another heat-and-exercise sheet." },
  { q: "Do you offer home visits for knee pain treatment in Delhi?", a: "The first diagnostic tests need to be in clinic. Later, some compounds can be delivered and movement work done at home." },
];

export default function KneePainTreatmentDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Pain Treatment Delhi – Non-Surgical | OPTM Healthcare South Extension"
        description="Non-surgical knee pain treatment in South Extension, Delhi. AI biomarker diagnostics + phyto-molecular therapy. 89% avoid surgery. Book assessment. Same-week appointments."
        keywords="knee pain treatment Delhi, knee doctor Delhi, non-surgical knee treatment Delhi, knee pain specialist Delhi, knee osteoarthritis treatment Delhi, avoid knee surgery Delhi"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Non-Surgical Guide", url: "/non-surgical-knee-guide" },
        { name: "Knee Pain Treatment Delhi", url: "/knee-pain-treatment" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-700 to-green-900 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              <MapPin className="w-4 h-4" /> South Extension, New Delhi
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Knee Pain Treatment{' '}<br />
              <span className="text-green-200">Without Surgery</span>
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-8">
              Stairs, a grind, a knee that will not last a market walk. We test the biology, then treat that. 89% of patients skip replacement. Every OPTM clinic offers the same protocol.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-lg">
                {t('footer.callToBookAssessment')}
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> {t('footer.callNow')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-green-50 border-b border-green-100">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["89%", "Surgery Avoided"], ["4.8★", "Google Rating Delhi"], ["Same Week", "Appointments Available"], ["1 Visit", "Full AI Assessment"]].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-green-700">{val}</div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Clinic Info */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">The clinic</h2>
              <div className="space-y-4 mb-8">
                {[
                  { icon: MapPin, text: "South Extension Part 1, New Delhi 110049" },
                  { icon: Phone, text: "+91-84202-53297 | +91-89815-38811" },
                  { icon: Clock, text: "Mon–Sat: 9:00 AM – 6:00 PM" },
                  { icon: Star, text: "4.8/5 Google Rating — 800+ reviews" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-gray-700">
                    <Icon className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-sm">{text}</span>
                  </div>
                ))}
              </div>
              <div className="bg-green-50 rounded-xl p-5 border border-green-200">
                <h3 className="font-bold text-gray-900 mb-2">Getting Here</h3>
                <p className="text-sm text-gray-600">Metro access available. Gurgaon, Noida, and Central Delhi come in via Ring Road.</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-5">Conditions Treated at Delhi Clinic</h3>
              <div className="space-y-3">
                {[
                  ["Knee Osteoarthritis (Grade 1–3)", "/knee-osteoarthritis"],
                  ["Knee Bursitis", "/knee-bursitis"],
                  ["Knee Tendonitis / Jumper's Knee", "/knee-tendonitis"],
                  ["Cartilage Damage", "/knee-cartilage-damage"],
                  ["Chronic Knee Pain", "/knee-osteoarthritis"],
                  ["Post-surgical chronic pain", "/knee-osteoarthritis"],
                ].map(([condition, href]) => (
                  <Link key={condition} to={href} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-green-50 hover:border-green-300 border border-gray-200 transition-all group">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium text-gray-700 group-hover:text-green-700">{condition}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-green-600" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Delhi Patients Choose OPTM */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Why South Delhi patients try this before replacement</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Find what the MRI missed", desc: "60+ biomarker panel: blood sugar, inflammation, muscle enzymes, vitamin gaps. An MRI shows structure. This shows why the joint is failing." },
              { title: "Faster than months of physio", desc: "Average 30–50% pain drop within 3 weeks. Not a long physio course with no clear end." },
              { title: "No theatre, no downtime", desc: "Plant compounds, no anaesthesia, no hospital bed. You keep walking through treatment." },
              { title: "Numbers from this clinic", desc: "Over 3,500 knee patients at South Extension. 89% avoided surgery. 4.8★ Google rating." },
              { title: "Same-week appointments", desc: "No three-month wait. Most people are seen in 2–4 working days. Call +91-89815-38811." },
              { title: "We will say if surgery is the better option", desc: "If replacement is truly the right next step, we say so. We only take knees we can help." },
            ].map(item => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <CheckCircle className="w-7 h-7 text-green-500 mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Delhi Patient Stories</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { name: "Rajiv M., 62", area: "Greater Kailash, Delhi", grade: "Grade 3 OA", story: "My orthopaedic surgeon had booked knee replacement. After 14 weeks at OPTM Delhi the surgery was cancelled — the follow-up MRI showed clear cartilage improvement." },
              { name: "Anita S., 55", area: "Dwarka, Delhi", grade: "Grade 2 OA + Bursitis", story: "Three years of physiotherapy and injections with no lasting relief. OPTM found high inflammatory markers driving both. Ten weeks later I was walking without that pain." },
              { name: "Col. Suresh P. (Retd.)", area: "Noida (treated at Delhi)", grade: "Grade 3 OA", story: "A military career punished my knees. The biomarker work at OPTM was the first treatment that actually looked at what was happening inside the joint." },
            ].map(p => (
              <div key={p.name} className="bg-green-50 rounded-xl p-6 border border-green-100">
                <div className="flex gap-1 mb-3">{[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}</div>
                <p className="text-sm text-gray-700 mb-4 italic">"{p.story}"</p>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{p.name}</div>
                  <div className="text-xs text-gray-500">{p.area} — {p.grade}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Area Keywords */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Patients come from across Delhi NCR</h2>
          <p className="text-gray-600 mb-6">Every clinic sees patients from:</p>
          <div className="flex flex-wrap gap-2">
            {["South Delhi", "Greater Kailash", "Hauz Khas", "Saket", "Vasant Kunj", "Dwarka", "Rohini", "Pitampura", "Karol Bagh", "Connaught Place", "Lajpat Nagar", "Defence Colony", "Noida", "Gurgaon", "Faridabad", "Ghaziabad"].map(area => (
              <span key={area} className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600">{area}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Delhi Clinic FAQs</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.q}
                  <span className="text-green-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                <div hidden={openFaq !== i} className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Search Local Q&A Section */}
      <section className="py-16 bg-green-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Quick answers — OPTM knee clinic</h2>
          </div>
          <div className="space-y-5">
            {[
              { q: "Where can I find a knee pain specialist near me in Delhi?", a: "OPTM Healthcare, F-38, Block-F, South Extension-1, New Delhi. Near AIIMS Metro (Violet) and INA Metro (Pink). South Delhi, Noida, Gurgaon, Faridabad, and the rest of NCR. Call +91-84202-53297 for a same-week appointment." },
              { q: "Is there a non-surgical knee clinic in Delhi?", a: "Yes. OPTM at South Extension is a specialist non-surgical knee clinic. AI biomarker tests, phyto-molecular therapy, movement rehab — no surgery, no steroids. Assessment includes 60+ biomarker tests. Call +91-84202-53297." },
              { q: "How much does knee pain treatment cost in Delhi?", a: "The first visit covers a head-to-toe checkup, diagnosis, consultation, and registration. Full treatment packages typically range from ₹15,000–50,000 — against ₹3–8 lakh for knee replacement." },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-green-200 p-5 shadow-sm">
                <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className="text-green-600 mt-0.5">Q.</span><span className="voice-answer">{q}</span></p>
                <p className="text-gray-700 text-sm leading-relaxed pl-6 voice-snippet">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      <SpeakableSchema cssSelectors={[
        '.voice-answer',
        '.voice-snippet',
        '.quick-answer',
        '[data-speakable="true"]',
        '#voice-search-qa .voice-answer',
        '#quick-answers .voice-snippet'
      ]} />

      {/* Silo Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Related resources</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/non-surgical-knee-guide", "← Non-Surgical Guide"],
              ["/delhi", "Delhi Clinic (Full)"],
              ["/knee-oa-natural-treatment", "OA Natural Treatment"],
              ["/avoid-knee-replacement", "Avoid Knee Replacement"],
              ["/osteoarthritis-clinic", "Osteoarthritis Clinic Delhi"],
              ["/knee-joint-degeneration-therapy", "Knee Degeneration Therapy Delhi"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium hover:bg-green-100 border border-green-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Book a knee assessment in South Extension</h2>
          <p className="text-green-100 mb-2 text-lg">60+ biomarker tests, AI read, consult, written report.</p>
          <p className="text-green-200 mb-8 text-sm">F-38, Block-F, South Extension-1, New Delhi. Mon–Sat 9AM–6PM. Same-week slots. Call +91-89815-38811.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-green-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-xl">
              {t('footer.callToBookAssessment')}
            </button>
            <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
              <Phone className="w-5 h-5" /> {t('footer.callNow')}
            </a>
          </div>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

