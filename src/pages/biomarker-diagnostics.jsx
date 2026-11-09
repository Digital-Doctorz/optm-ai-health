import React, { useState } from "react";
import { motion } from "framer-motion";
import { TestTube2, BrainCircuit, FileText, CheckCircle, ArrowRight } from "lucide-react";
import AppointmentModal from '../components/AppointmentModal';
import { useLanguage } from '../components/hooks/useLanguage';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';

export default function BiomarkerDiagnosticsPage() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const keyBiomarkers = [
    "Inflammatory Markers (e.g., hs-CRP, IL-6)",
    "Muscle Health & Degeneration Indicators",
    "Metabolic & Nutritional Status",
    "Cellular Stress & Oxidative Markers",
    "Nerve Health Indicators",
    "Connective Tissue Health Markers"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      <SpeakableSchema />

      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            Advanced Biomarker Diagnostics
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl sm:text-2xl text-indigo-200 max-w-4xl mx-auto leading-relaxed mb-8"
          >
            MRI and X-ray show structure. A 60+ marker blood panel shows the chemistry — inflammation, muscle breakdown, metabolic drift — that often explains chronic pain when the scan is 'normal'.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <button
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-white text-indigo-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Book Your Biomarker Test
            </button>
          </motion.div>
        </div>
      </section>

      {/* What are Biomarkers Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                What Are Biomarkers and Why Do They Matter?
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Biomarkers are measurable signals in blood. For chronic pain, the useful ones are inflammatory cytokines, muscle enzymes, oxidative-stress markers, and cartilage-turnover proteins. They describe what is happening in tissue this week, not what a photograph of bone looked like last month.
              </p>
              <p className="text-lg text-gray-600">
                An MRI can show a disc bulge. It cannot tell you whether IL-6 is high, whether muscle is breaking down, or whether cartilage is actively degrading. Those are often the reasons the same bulge hurts in one person and not in another.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-100 p-6 rounded-lg text-center">
                    <h3 className="text-xl font-bold">MRI/X-Ray</h3>
                    <p className="text-gray-600 mt-2">Shows structure (the "what")</p>
                </div>
                <div className="bg-indigo-50 p-6 rounded-lg text-center border-2 border-indigo-200">
                    <h3 className="text-xl font-bold text-indigo-700">Biomarkers</h3>
                    <p className="text-gray-600 mt-2">Shows function (the "why")</p>
                </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Process Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Our Diagnostic Process
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} viewport={{ once: true }} className="bg-white p-8 rounded-xl border border-gray-100">
              <TestTube2 className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">1. Simple Blood Test</h3>
              <p className="text-gray-600">A blood draw. No fasting for most of the panel. Ten minutes. That sample is what the rest of the visit is built on.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} viewport={{ once: true }} className="bg-white p-8 rounded-xl border border-gray-100">
              <BrainCircuit className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">2. AI-Powered Analysis</h3>
              <p className="text-gray-600">Software compares 60+ markers against a large prior-case set. It is looking for combinations a single clinician cannot hold at once. A doctor still reads the report.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} viewport={{ once: true }} className="bg-white p-8 rounded-xl border border-gray-100">
              <FileText className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">3. Detailed Report</h3>
              <p className="text-gray-600">You get a written report: which markers are off, a muscle-age estimate, and a plan aimed at those findings. If the numbers do not support a non-surgical path, that is in the report too.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Biomarkers Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Key Biomarkers We Analyze</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">The panel is built for musculoskeletal pain, not a general executive checkup. These are the marker families we actually use.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {keyBiomarkers.map((marker, index) => (
                    <div key={index} className="flex items-center bg-gray-50 p-4 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{marker}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Conditions Diagnosed */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Conditions Diagnosed Through Biomarker Analysis</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Same panel, different patterns. Knee osteoarthritis does not look like sciatica on the lab sheet, even when both hurt.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Chronic Back Pain", desc: "Identifies inflammatory markers and muscle degeneration patterns that indicate the true source of persistent back pain beyond disc pathology." },
              { title: "Knee Osteoarthritis", desc: "Measures cartilage breakdown markers, synovial inflammation, and oxidative stress to stage OA progression and guide treatment." },
              { title: "Muscle Fibrosis", desc: "Detects fibrotic activity markers and connective tissue turnover rates that indicate abnormal scar tissue formation." },
              { title: "Sciatica & Nerve Pain", desc: "Pinpoints neuro-inflammatory markers and nerve health indicators to distinguish nerve root irritation from peripheral nerve dysfunction." },
              { title: "Inflammatory Joint Conditions", desc: "Measures markers like IL-6, TNF-alpha, and CRP levels to differentiate inflammatory joint conditions from degenerative wear and tear." },
              { title: "Post-Surgical Complications", desc: "Tracks healing markers, infection indicators, and fibrosis development to guide safe post-operative recovery." }
            ].map((condition, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{condition.title}</h3>
                <p className="text-gray-600 text-sm">{condition.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Understanding Your Results */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Understanding Your Biomarker Results</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Your results are presented in a clear, actionable format — not a confusing lab report.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-700">1</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Personalized Reference Ranges</h3>
              <p className="text-gray-600 text-sm">Your biomarkers are compared against age-matched and activity-matched reference populations, not generic lab ranges.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-700">2</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Muscle Age Score</h3>
              <p className="text-gray-600 text-sm">Your biological muscle age is calculated and compared to your chronological age — a powerful predictor of mobility and fall risk.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-700">3</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Inflammation Index</h3>
              <p className="text-gray-600 text-sm">A composite score of all inflammatory markers shows your systemic inflammation level and tracks improvement over time.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-700">4</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Treatment Roadmap</h3>
              <p className="text-gray-600 text-sm">Each biomarker finding is linked to a specific treatment recommendation — phyto-molecular therapy, nutritional support, or movement protocol.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions About Biomarker Testing</h2>
          <div className="space-y-4">
            {[
              { q: "Is biomarker testing the same as genetic testing?", a: "No. Biomarker testing measures current biological activity in your body — inflammation levels, muscle health, metabolic function. Genetic testing looks at your DNA predisposition. Biomarkers tell us what is happening right now; genetics tell us what might happen in the future." },
              { q: "Do I need a doctor's referral for biomarker testing?", a: "No. You can book directly. The visit includes the blood panel, software analysis, and a specialist consult to walk through the report." },
              { q: "How often should I repeat biomarker testing?", a: "We recommend a follow-up test every 3-6 months during active treatment to track progress, and annually for maintenance monitoring. This allows us to adjust your protocol based on objective data rather than subjective feedback alone." },
              { q: "Can biomarker testing detect early-stage osteoarthritis?", a: "Yes. Biomarkers like COMP (cartilage oligomeric matrix protein), MMPs, and inflammatory cytokines can indicate early cartilage breakdown years before X-ray shows joint space narrowing. This enables preventive intervention before significant damage occurs." },
              { q: "Is fasting required before the blood test?", a: "A 10-12 hour fast is recommended for accurate metabolic and inflammatory marker readings. Water is permitted. Our team will provide full preparation instructions when you book." }
            ].map((faq, i) => (
              <details key={i} className="bg-white rounded-xl border border-gray-200 group">
                <summary className="px-6 py-5 font-semibold text-gray-900 cursor-pointer hover:bg-gray-50 transition-colors rounded-xl list-none flex justify-between items-center">
                  <span>{faq.q}</span>
                  <span className="text-indigo-600 text-xl ml-4 group-open:rotate-180 transition-transform">+</span>
                </summary>
                <div className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <VoiceSearchQA
        questions={[
          { question: "How does biomarker testing help with chronic pain diagnosis?", answer: "Biomarker testing measures current biological activity — inflammation levels, muscle health, metabolic function — that MRI and X-ray cannot detect. It identifies the biochemical drivers of pain that imaging misses." },
          { question: "What blood markers are tested in OPTM's biomarker panel?", answer: "The panel tests 60+ biomarkers including inflammatory cytokines (hs-CRP, IL-6), muscle degradation markers, metabolic hormones, nutrient status, oxidative stress indicators, and cartilage turnover proteins." },
          { question: "Do I need a doctor's referral for biomarker testing at OPTM?", answer: "No. You can book directly. The visit includes the blood panel, software analysis, and a specialist consult to walk through the report." }
        ]}
      />

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-indigo-700 via-purple-800 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            If the scan was normal, measure the blood.
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
            Symptom management is what happens when nobody measured the chemistry. This visit is that measurement, then a plan.
          </p>
          <button
            onClick={() => window.location.href = 'tel:+919555955595'}
            className="bg-white text-indigo-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Schedule Your Biomarker Test Today
            <ArrowRight className="inline ml-2 w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}

