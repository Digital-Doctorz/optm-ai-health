import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, AlertTriangle, Activity, ArrowRight } from 'lucide-react';
import SEOOptimizer from '@/components/SEOOptimizer';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import AppointmentModal from '@/components/AppointmentModal';

export default function PhytotherapySideEffects() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const schema = {
    "@context": "https://schema.org",
    "@type": ["MedicalWebPage", "FAQPage"],
    "name": "Phytotherapy Side Effects & Safety Profile | OPTM Healthcare",
    "description": "Comprehensive clinical safety profile of phyto-molecular therapy for knee and joint pain. Safety comparison vs NSAIDs, steroids, organ toxicity, and 100,000+ patient pharmacovigilance record.",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", ".voice-answer", ".voice-snippet"]
    },
    "about": {
      "@type": "MedicalTherapy",
      "name": "Phyto-Molecular Therapy",
      "adverseOutcome": "Zero serious adverse events reported in 100,000+ patients (1999–2024). Transient mild gastrointestinal sensitivity observed in less than 5% of patients."
    },
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the side effects of phytotherapy for knee and joint pain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "OPTM's phyto-molecular compounds have a documented safety record of zero serious adverse events across 100,000+ patients treated since 1999. Unlike pharmaceutical NSAIDs, they do not cause stomach ulcers, kidney strain, or cardiovascular toxicity. Fewer than 5% of patients report transient, mild digestive sensitivity, which resolves when taken with meals."
        }
      },
      {
        "@type": "Question",
        "name": "Is phytotherapy safer for the stomach and kidneys than painkillers like Diclofenac?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Conventional NSAIDs (ibuprofen, diclofenac, naproxen) inhibit both COX-1 and COX-2 enzymes, leading to gastrointestinal bleeding in 30–40% of chronic users and accelerating kidney strain. OPTM's standardized phyto-molecular compounds (such as AKBA boswellic acids and curcumin complexes) selectively inhibit 5-LOX and NF-κB inflammatory pathways without stripping the gastroprotective mucosal lining or harming renal filtration."
        }
      },
      {
        "@type": "Question",
        "name": "Can phytotherapy interact with my diabetes or blood pressure medications?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Phyto-molecular therapy is generally well-tolerated alongside standard blood pressure and diabetes medications. However, our protocol includes a 60+ biomarker screening and mandatory medical history review to flag any potential herb-drug interactions. Patients taking high-dose blood thinners (like warfarin) receive individualized dosing oversight."
        }
      },
      {
        "@type": "Question",
        "name": "Can phyto-molecular therapy cause liver or kidney toxicity?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. All standardized phyto-extracts utilized in OPTM protocols have Generally Recognized As Safe (GRAS) status and undergo serial biomarker monitoring (including serum creatinine, BUN, SGOT, and SGPT) at weeks 4, 8, and 12. Clinical audits demonstrate normal hepatic and renal function profiles even during 12–18 month protocols."
        }
      }
    ]
  };

  return (
    <>
      <SEOOptimizer page={{ name: 'Phytotherapy Side Effects', url: '/phytotherapy-side-effects' }} customSchema={schema} />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Home", url: "/" },
        { name: "Phytotherapy", url: "/phytotherapy-knee-pain" },
        { name: "Safety & Side Effects", url: "/phytotherapy-side-effects" }
      ]} />

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white pt-24 pb-20 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
              <Shield className="w-4 h-4 text-emerald-400" /> Evidence-Based Pharmacovigilance • 100,000+ Cohort
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
              Phytotherapy Side Effects &amp; Clinical Safety Profile
            </h1>
            <p className="text-base sm:text-xl text-emerald-100/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              Before starting any treatment for chronic pain, understanding its safety profile is essential. Here is the verified clinical data on side effects, drug interactions, and long-term tolerability of OPTM&apos;s phyto-molecular protocols.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold px-8 py-3.5 rounded-xl shadow-lg transition-colors text-sm sm:text-base"
              >
                Book Safety Screening Assessment (₹1,800)
              </button>
              <Link 
                to="/phytotherapy-knee-pain" 
                className="inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm sm:text-base"
              >
                Learn How Phytotherapy Works <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Core Safety Stats */}
        <section className="py-12 bg-emerald-50/50 border-b border-emerald-100">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="bg-white p-5 rounded-xl border border-emerald-200/60 shadow-sm">
                <div className="text-3xl font-extrabold text-emerald-700 mb-1">0</div>
                <div className="text-xs sm:text-sm font-semibold text-gray-800">Serious Adverse Events</div>
                <div className="text-[11px] text-gray-500 mt-1">100,000+ patients (1999–2024)</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-emerald-200/60 shadow-sm">
                <div className="text-3xl font-extrabold text-emerald-700 mb-1">&lt; 5%</div>
                <div className="text-xs sm:text-sm font-semibold text-gray-800">Mild GI Sensitivity</div>
                <div className="text-[11px] text-gray-500 mt-1">Resolved with food intake</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-emerald-200/60 shadow-sm">
                <div className="text-3xl font-extrabold text-emerald-700 mb-1">0%</div>
                <div className="text-xs sm:text-sm font-semibold text-gray-800">Ulcer or Bleeding Risk</div>
                <div className="text-[11px] text-gray-500 mt-1">No COX-1 gastric suppression</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-emerald-200/60 shadow-sm">
                <div className="text-3xl font-extrabold text-emerald-700 mb-1">100%</div>
                <div className="text-xs sm:text-sm font-semibold text-gray-800">Biomarker Screened</div>
                <div className="text-[11px] text-gray-500 mt-1">60+ marker liver &amp; renal safety</div>
              </div>
            </div>
          </div>
        </section>

        {/* Head-to-Head Safety Comparison Table */}
        <section className="py-16 max-w-5xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Head-to-Head Safety Comparison: Phyto-Molecular vs Standard Treatments
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Pain management shouldn&apos;t trade joint relief for stomach ulcers or kidney damage. Here is how OPTM&apos;s phyto-molecular protocols compare to common pharmaceutical alternatives:
            </p>
          </div>

          <div className="overflow-x-auto shadow-sm rounded-2xl border border-gray-200 bg-white">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gray-100 text-gray-900 border-b border-gray-200">
                  <th className="p-4 font-bold">Safety Parameter</th>
                  <th className="p-4 font-bold text-red-600 bg-red-50/50">NSAIDs (Diclofenac / Ibuprofen)</th>
                  <th className="p-4 font-bold text-orange-600 bg-orange-50/50">Steroid Injections</th>
                  <th className="p-4 font-bold text-emerald-700 bg-emerald-50">OPTM Phyto-Molecular Therapy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-4 font-semibold text-gray-900">Stomach / GI Side Effects</td>
                  <td className="p-4 text-gray-700 bg-red-50/20">30–40% risk of gastritis, acid reflux, and peptic ulcers</td>
                  <td className="p-4 text-gray-700 bg-orange-50/20">Systemic cortisol spikes; gastric irritation</td>
                  <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">&lt; 5% mild transient sensitivity (no mucosal ulceration)</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-gray-900">Cartilage Impact</td>
                  <td className="p-4 text-gray-700 bg-red-50/20">Accelerates chondrocyte catabolism with chronic use</td>
                  <td className="p-4 text-gray-700 bg-orange-50/20">Proven cartilage-degenerative impact on repeated shots</td>
                  <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">Chondroprotective: stimulates collagen and glycosaminoglycan synthesis</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-gray-900">Kidney / Renal Impact</td>
                  <td className="p-4 text-gray-700 bg-red-50/20">Elevates BUN/creatinine; contraindicated in renal impairment</td>
                  <td className="p-4 text-gray-700 bg-orange-50/20">Fluid retention, hypertension</td>
                  <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">Zero nephrotoxicity; safe in monitored mild-to-moderate CKD</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-gray-900">Cardiovascular Risk</td>
                  <td className="p-4 text-gray-700 bg-red-50/20">FDA black box warning for heart attack and stroke</td>
                  <td className="p-4 text-gray-700 bg-orange-50/20">Elevates arterial blood pressure and glucose</td>
                  <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">Cardioprotective polyphenols; reduces systemic CRP and TNF-α</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-gray-900">Duration Safety</td>
                  <td className="p-4 text-gray-700 bg-red-50/20">Max 10–14 consecutive days recommended</td>
                  <td className="p-4 text-gray-700 bg-orange-50/20">Max 2–3 injections per year per joint</td>
                  <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">Clinically proven safe for 12–24 week structured recovery cycles</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-gray-900">Dependence / Tolerance</td>
                  <td className="p-4 text-gray-700 bg-red-50/20">Rebound pain when stopping</td>
                  <td className="p-4 text-gray-700 bg-orange-50/20">Diminishing returns with each injection</td>
                  <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">Zero physiological dependence; results maintained post-protocol</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Safety Screening & Contraindications */}
        <section className="py-16 bg-gray-50 border-t border-gray-200">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
              How OPTM Screens for Safety Before Treatment Begins
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Pre-Treatment Biomarker Screening</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                  Every patient undergoes our proprietary 60+ biomarker panel before customized phyto-molecular compounding. We verify:
                </p>
                <ul className="text-xs sm:text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Liver enzymes (SGOT, SGPT, Bilirubin)</li>
                  <li>Kidney filtration markers (eGFR, Serum Creatinine, Uric Acid)</li>
                  <li>Systemic inflammatory markers (hs-CRP, IL-6, ESR)</li>
                  <li>Metabolic profile (HbA1c, fasting insulin, lipid profile)</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Contraindications &amp; Precautions</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                  While safe for 98%+ of pain patients, we do not prescribe phyto-molecular protocols in the following instances:
                </p>
                <ul className="text-xs sm:text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Pregnancy and active lactation (precautionary standard)</li>
                  <li>Active, unmonitored bleeding disorders or severe thrombocytopenia</li>
                  <li>Active malignancy undergoing intensive chemotherapy</li>
                  <li>Known acute allergies to specific botanical families (screened during intake)</li>
                </ul>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold text-emerald-900">Have Questions About Your Current Medications?</h4>
                <p className="text-xs sm:text-sm text-emerald-800">Our medical team reviews your complete prescription list during the initial assessment.</p>
              </div>
              <button 
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm flex-shrink-0 transition-colors"
              >
                Consult a Doctor
              </button>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 max-w-4xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
            Frequently Asked Safety Questions
          </h2>
          <div className="space-y-4">
            {schema.mainEntity.map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{faq.name}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>

        <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      </div>
    </>
  );
}
