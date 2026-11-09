import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Quote, Phone } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import PageFAQ from '../components/PageFAQ';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Patient Stories – OPTM Healthcare",
  "description": "Video stories from OPTM patients. People who skipped a replacement date and went through the non-surgical protocol instead.",
  "about": { "@type": "MedicalOrganization", "name": "OPTM Healthcare" }
};

const stories = [
  { id: "ppkCZRvpgvI", name: "Sri Sunil Shastri", age: "65", location: "Delhi", condition: "Knee Pain", category: "knee", quote: "Within 15 days, I felt five years younger. His therapy is nothing short of a blessing for those living with chronic pain." },

  { id: "udzLFMiYb4Y", name: "Press Conference Patient", age: "55", location: "OPTM Clinic", condition: "Chronic Pain", category: "back", quote: "Press conference footage: patients describing what changed after the non-surgical protocol." },
  { id: "hcDEnkWIn5E", name: "Susama Paul", age: "56", location: "Kolkata", condition: "Osteoarthritis", category: "knee", quote: "I was diagnosed with severe osteoarthritis. OPTM's non-surgical treatment helped me recover and get back to my normal life." },
  { id: "7lqhVo2wyB0", name: "Ms. Reenu", age: "50", location: "Delhi", condition: "Joint Pain & Knee Osteoarthritis", category: "knee", quote: "The joint pain and osteoarthritis were making daily tasks impossible. OPTM changed everything for me and restored my mobility." },
  { id: "4NmyRp7E-KU", name: "Ms. Ruchi", age: "45", location: "Delhi", condition: "Muscle Pain & Dystrophy", category: "back", quote: "Living with muscle pain and dystrophy was a constant struggle. Finding OPTM gave me a new lease on life." },
];

const filters = [
  { key: "all", label: "All Stories" },
  { key: "knee", label: "Knee Pain" },
  { key: "back", label: "Back & Spine" },
  { key: "shoulder", label: "Shoulder" },
];

export default function PatientStoriesPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredStories = activeFilter === "all" ? stories : stories.filter(s => s.category === activeFilter);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Patient Stories — In Their Own Words | OPTM Healthcare"
        description="Video stories from OPTM patients. 100,000+ treated since 1999. 89% of a 2019–2024 knee cohort avoided replacement. Delhi, Kolkata, and Panchkula."
        keywords="OPTM patient stories, knee replacement avoided, back pain recovery, patient testimonials India, non-surgical recovery stories"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[{ name: "Patient Stories", url: "/patient-stories" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              <Star className="w-4 h-4 text-yellow-400 fill-current" /> Patients, on camera, in their own words
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Patient Success Stories: Real Results
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mt-2">from Non-Surgical Pain Treatment</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              These are clinic patients, not actors. 100,000+ people treated since 1999. In a 2019–2024 knee cohort, 89% avoided replacement. Watch the videos. Then decide if the bloodwork visit is worth it.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {filters.map(f => (
                <button key={f.key} onClick={() => setActiveFilter(f.key)}
                  className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all ${activeFilter === f.key ? 'bg-green-500 text-white shadow-lg' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStories.map((story, i) => (
              <motion.div key={story.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group flex flex-col">
                <div className="relative pt-[56.25%] bg-gray-900 w-full">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${story.id}?rel=0`}
                    title={`${story.name} - OPTM Healthcare Patient Testimonial - ${story.condition}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current text-yellow-400" />)}
                  </div>
                  <Quote className="w-6 h-6 text-green-200 mb-2" />
                  <p className="text-gray-700 italic text-sm mb-4 flex-1">"{story.quote}"</p>
                  <div className="border-t border-gray-100 pt-4 mt-auto">
                    <p className="font-bold text-gray-900">{story.name}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-xs">
                      <span className="bg-gray-100 px-2.5 py-1 rounded-full text-gray-600">Age {story.age} · {story.location}</span>
                      <span className="bg-green-100 text-green-700 px-2.5 py-1 rounded-full">{story.condition}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">What these visits actually involved</h2>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-10">
            Most of the people above had already been told to book a replacement. They did the same three things: a 60+ biomarker assessment, plant-molecular therapy for the biology we found, and Movement RX so the pain did not walk back in. That took weeks, not a weekend.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              ["100,000+", "Patients treated since 1999"],
              ["89%", "Avoided knee replacement surgery (2019–2024 cohort)"],
              ["94–97%", "Reported treatment success (OPTM internal audit)"],
            ].map(([val, label]) => (
              <div key={label} className="bg-green-50 rounded-2xl p-6 text-center border border-green-100">
                <div className="text-3xl font-bold text-green-700 mb-2">{val}</div>
                <p className="text-sm text-gray-600">{label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 text-center mt-6">
            Outcome figures are drawn from OPTM internal cohort and audit data. Individual results vary — see our{" "}
            <Link to="/research" className="text-green-600 underline">research</Link> and{" "}
            <Link to="/bio-musculo-index" className="text-green-600 underline">Bio-Musculo Index</Link> pages for methodology.
          </p>
        </div>
      </section>

      {/* How these stories are collected */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">How to read these patient stories</h2>
          <div className="grid md:grid-cols-3 gap-5 text-sm text-gray-600 leading-relaxed">
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <p className="font-semibold text-gray-900 mb-1.5">Why stories, not ads</p>
              <p>These recordings were made in clinic with written patient consent, before and after treatment. Nothing is scripted, and names are shown only with permission. What you hear is what actually happened in that person's recovery.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <p className="font-semibold text-gray-900 mb-1.5">What the numbers mean</p>
              <p>The 100,000+ figure counts patients seen across OPTM clinics since 1999. The 89% surgery-avoidance figure comes from a documented Grade 1–3 knee osteoarthritis cohort tracked from 2019 to 2024. The 94–97% satisfaction range is from internal audits, not external regulators.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <p className="font-semibold text-gray-900 mb-1.5">Results vary, and here is why</p>
              <p>Outcomes depend on grade of degeneration, metabolic health, how early treatment starts, and how consistently the protocol is followed. A Grade 1 knee and a Grade 4 knee will not follow the same timeline. Bring your blood work and MRIs — the assessment will tell you honestly whether you are a candidate.</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed mt-5 max-w-3xl mx-auto text-center">
            Every story in this library follows the same arc: an initial assessment that maps the biology of the pain, a written protocol built from those markers, and a re-test at twelve weeks to confirm the change rather than hope for it. If you want to see whether your situation fits, the fastest route is a first assessment — bring whatever scans and blood reports you already have, and we will tell you plainly what they show.
          </p>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-gray-500 text-sm mb-4">Conditions featured in these stories</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "Knee Pain"], ["/knee-osteoarthritis", "Knee OA"], ["/non-surgical-treatments", "Non-Surgical Treatments"], ["/regenerative-medicine", "Regenerative Medicine"], ["/patient-stories", "Full Video Library"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium hover:bg-green-100 border border-green-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-700 to-emerald-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">If this sounds like your week, book the assessment</h2>
          <p className="text-green-100 mb-8 text-lg">The first visit is bloodwork and a written plan. Not a surgery date. Assessment includes the 60+ biomarker panel.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-green-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-xl">
              Book Assessment
            </button>
            <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
              <Phone className="w-5 h-5" /> Call Now
            </a>
          </div>
        </div>
      </section>

      <PageFAQ path="/patient-stories" title="Questions About Our Patient Stories" className="py-16 bg-white" />

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

