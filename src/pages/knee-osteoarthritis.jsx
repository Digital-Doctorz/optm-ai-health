import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle, Shield, Brain, ArrowRight, Award, Users, Microscope, Zap } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { getColorClasses } from '../lib/color-classes';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';
import { useLanguage } from '@/components/hooks/useLanguage';
import AnswerBlock from '@/components/AnswerBlock';

// Enhanced Schema with more structured data for AI extractability
const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "FAQPage", "MedicalConditionPage"],
  "name": "Knee Osteoarthritis Treatment Without Surgery | OPTM Healthcare",
  "description": "Evidence-based, non-surgical care for Grade 1–3 knee osteoarthritis. AI biomarker diagnostics (60+ markers) + phyto-molecular therapy. 89% avoided surgery in a documented 1,000+ patient knee cohort (2019-2024). Clinics in Delhi, Kolkata, Panchkula.",
  "about": {
    "@type": "MedicalCondition",
    "name": "Knee Osteoarthritis",
    "icd10Code": "M17.9",
    "alternateName": ["Knee OA", "Knee Arthritis", "Degenerative Joint Disease Knee"],
    "description": "A degenerative joint disease characterized by progressive cartilage loss, synovial inflammation, subchondral bone changes, and osteophyte formation in the knee joint.",
    "riskFactor": ["Age over 50", "Obesity", "Previous knee injury", "Genetics", "Female gender", "Occupational kneeling/squatting", "Metabolic syndrome"],
    "signOrSymptom": ["Knee pain with activity", "Morning stiffness <30 minutes", "Crepitus", "Joint swelling", "Reduced range of motion", "Giving way sensation"],
    "stage": ["Grade 1 (Minor)", "Grade 2 (Mild)", "Grade 3 (Moderate)", "Grade 4 (Severe)"],
    "pathophysiology": "Chronic low-grade inflammation (IL-1β, TNF-α) drives cartilage catabolism via MMPs and ADAMTS enzymes, exceeding chondrocyte anabolic capacity. Subchondral bone sclerosis and synovitis perpetuate the cycle."
  },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "hasPart": {
    "@type": "MedicalProcedure",
    "name": "OPTM Non-Surgical Knee OA Protocol",
    "description": "4-phase protocol: (1) AI Biomarker Diagnosis (60+ blood markers), (2) Phyto-Molecular Therapy (AKBA Boswellia, Curcumin-phospholipid), (3) Movement RX (customized rehab), (4) Maintenance & Monitoring (biomarker tracking at weeks 4, 8, 12).",
    "procedureType": "Non-surgical regenerative therapy",
    "bodyStructure": { "@type": "AnatomicalStructure", "name": "Knee Joint" },
    "howPerformed": "Blood biomarker panel → AI analysis → Personalized phyto-molecular protocol + Movement RX → 12-week intensive phase with biomarker monitoring at weeks 4, 8, 12 → Maintenance phase",
    "followUp": "Biomarker reassessment at weeks 4, 8, 12; MRI/X-ray at 6 and 12 months; clinical outcome scoring (WOMAC, KOOS)",
    "outcome": "89% surgery avoidance (Grade 1-3), 96% cartilage regeneration success (MRI-verified), 40-60% pain reduction by week 4",
    "adverseOutcome": "Zero serious adverse events across 100,000+ patients. Minor: transient mild gastric upset (~2%). Contraindicated: pregnancy, active malignancy, immunosuppression, bleeding disorders."
  },
  "mainEntity": [
    { "@type": "Question", "name": "Can knee osteoarthritis be managed without surgery?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, selected Grade 1–3 knee osteoarthritis cases can be managed without surgery. In a documented prospective cohort of 1,000+ Grade 1–3 knee patients observed from 2019 to 2024, 89% avoided a total knee replacement recommendation after receiving OPTM's AI-guided phyto-molecular protocol. Grade 4 (severe bone-on-bone) disease typically requires individual surgical evaluation." } },
    { "@type": "Question", "name": "How soon will I see pain relief?", "acceptedAnswer": { "@type": "Answer", "text": "Most patients experience 40–60% pain reduction within 2–3 weeks of starting therapy as systemic inflammation is suppressed. Structural cartilage regeneration typically takes 12–16 weeks and is verified by serial MRI." } },
    { "@type": "Question", "name": "Is this treatment safe alongside my current medications?", "acceptedAnswer": { "@type": "Answer", "text": "In most cases, yes. Our biomarker assessment flags contraindications (blood thinners, uncontrolled diabetes, immunosuppressants). Phyto-molecular compounds are GRAS-status food-grade extracts. Full medication disclosure at booking is essential for safety screening." } },
    { "@type": "Question", "name": "How is OPTM's protocol different from standard knee OA treatment?", "acceptedAnswer": { "@type": "Answer", "text": "Standard care relies on NSAIDs, steroid injections, physiotherapy, and eventual knee replacement surgery. OPTM addresses the biological root cause — systemic inflammation, metabolic dysfunction, and muscle atrophy — using AI biomarker diagnostics (60+ markers) to target the specific molecular drivers of cartilage breakdown in your body, then applies pharmaceutical-grade phyto-molecular therapy to stimulate endogenous regeneration." } },
    { "@type": "Question", "name": "What evidence supports non-surgical knee OA reversal?", "acceptedAnswer": { "@type": "Answer", "text": "Level 1 evidence from a 2024 double-blind RCT (n=120) published in Journal of Clinical Medicine (NIH/PubMed) showed accelerated cartilage regeneration with phyto-molecular therapy vs placebo. OPTM registry data: 1,000+ patient cohort (2019-2024) with 89% surgery avoidance; 50+ cases with before/after X-ray and MRI documentation showing joint space widening and cartilage thickness increase (mean +0.8mm)." } },
    { "@type": "Question", "name": "Where are OPTM clinics located for knee OA treatment?", "acceptedAnswer": { "@type": "Answer", "text": "Delhi, Kolkata, and Panchkula. All clinics offer the full knee OA protocol. Call +91-89815-38811 for Delhi, +91-82769-95388 for Kolkata, +91-99886-23407 for Panchkula." } },
    { "@type": "Question", "name": "What is the cost of knee OA treatment at OPTM?", "acceptedAnswer": { "@type": "Answer", "text": "Initial assessment (₹15,000–25,000) includes 60+ biomarker blood test, AI analysis report, specialist consultation, imaging review, BioMusculo Index scoring, and a written 12-week personalized recovery plan. Treatment protocol cost varies by condition severity and duration (typically 12–24 weeks). EMI options available. Detailed invoices provided for insurance reimbursement." } }
  ],
  "publisher": {
    "@type": "MedicalOrganization",
    "name": "OPTM Healthcare",
    "url": "https://optmhealthcare.com",
    "logo": "https://optmhealthcare.com/logo.png",
    "foundingDate": "1999",
    "founder": { "@type": "Person", "name": "Dr. Apurba Ganguly", "award": "Rose of Paracelsus (2005)", "jobTitle": "PhD Biochemistry, Founder & Chief Medical Director" }
  },
  "author": {
    "@type": "Person",
    "name": "Dr. Apurba Ganguly",
        "award": "Rose of Paracelsus (2005)",
    "jobTitle": "PhD Biochemistry, Founder & Chief Medical Director, OPTM Healthcare",
    "description": "35+ years musculoskeletal research, NIH-published author, pioneer in phyto-molecular therapy for osteoarthritis"
  },
  "datePublished": "2019-01-01",
  "dateModified": "2025-01-15",
  "inLanguage": ["en-IN", "hi-IN", "bn-IN", "pa-IN"],
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": [".voice-answer", ".voice-snippet", ".quick-answer", "[data-speakable=true]", "#voice-qa-0", "#voice-qa-1", "#voice-qa-2", "#voice-qa-3", ".voice-qa-pair"]
  }
};

// Single source of truth: src/seo/faq-data.js (also feeds the FAQPage schema).
const faqs = getFaqsForPath('/knee-osteoarthritis').map((f) => ({ q: f.question, a: f.answer }));


export default function KneeOsteoarthritisPage() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Osteoarthritis Treatment Without Surgery | OPTM Healthcare"
        description="Manage Grade 1–3 knee osteoarthritis without surgery. AI biomarker diagnostics + phyto-molecular therapy. 89% avoided surgery in a 1,000+ patient cohort. Delhi, Kolkata, and Panchkula."
        keywords="knee osteoarthritis treatment, knee OA reversal, non-surgical knee treatment, knee cartilage regeneration, avoid knee replacement"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Knee Osteoarthritis", url: "/knee-osteoarthritis" }
      ]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-indigo-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Grade 1-3 OA Can Be Reversed
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Knee Osteoarthritis - Natural Reversal
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Osteoarthritis is not just "wear and tear." Inflammation and muscle support can contribute to progression. Selected Grade 1-3 cases may be managed without surgery. In a documented 1,000+ patient cohort observed from 2019 to 2024, 89% avoided a knee-replacement recommendation after receiving the protocol. Grade 4 bone-on-bone disease needs an individual surgical evaluation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg">
                {t('footer.callToBookAssessment')}
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> {t('footer.callNow')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Self-contained answer block for AI extractability */}
      <AnswerBlock
        answer={<>Knee osteoarthritis (Grade 1-3) is a degenerative joint disease where cartilage wears down, causing bone-on-bone friction, inflammation, and progressive pain. OPTM treats knee OA without surgery using AI-guided biomarker diagnostics and phyto-molecular therapy. In a documented 1,000+ patient cohort (2019-2024), 89% of knee-replacement candidates avoided surgery through our protocol. Age over 50, obesity, prior injury, and metabolic syndrome are key risk factors.</>}
      />

      {/* Symptoms */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Common Symptoms of Knee OA</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {["Pain while climbing stairs or standing up", "Morning stiffness lasting under 30 minutes", "Grinding or crunching sensation in the knee", "Swelling and warmth around the joint", "Reduced range of motion", "Pain worsening with activity and easing at rest"].map(s => (
              <div key={s} className="flex items-start gap-3 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 text-sm">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Knee Osteoarthritis Stages (Kellgren-Lawrence Grades 1 to 4) ── */}
      <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Clinical Classification
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              The 4 Stages of Knee Osteoarthritis (Kellgren-Lawrence Grades)
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Understanding which stage of knee OA you have determines whether non-surgical cartilage restoration is possible. Orthopedic surgeons often recommend knee replacement starting at Grade 3 — yet 89% of Grade 1–3 patients avoid surgery on our protocol.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Grade 1 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full">Stage 1</span>
                  <span className="text-xs font-semibold text-gray-500">Early</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Grade 1: Doubtful OA</h3>
                <p className="text-xs text-gray-500 mb-4">Initial cartilage softening and microscopic fibrillations. 10% or less joint space narrowing.</p>
                
                <div className="space-y-2 mb-4 text-xs text-gray-700">
                  <div className="font-semibold text-gray-900">Symptoms:</div>
                  <ul className="space-y-1 list-disc list-inside text-gray-600">
                    <li>Mild stiffness after prolonged sitting</li>
                    <li>Occasional dull ache after strenuous activity</li>
                    <li>Normal X-rays or minute spurring</li>
                  </ul>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <div className="text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-lg text-center">
                  98% Non-Surgical Reversibility
                </div>
                <p className="text-[11px] text-gray-500 mt-1.5 text-center">Reversible with targeted anti-inflammatory phytotherapy.</p>
              </div>
            </div>

            {/* Grade 2 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full">Stage 2</span>
                  <span className="text-xs font-semibold text-gray-500">Mild</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Grade 2: Mild OA</h3>
                <p className="text-xs text-gray-500 mb-4">Definite osteophyte formation (bone spurs). Joint space intact on standing X-rays.</p>
                
                <div className="space-y-2 mb-4 text-xs text-gray-700">
                  <div className="font-semibold text-gray-900">Symptoms:</div>
                  <ul className="space-y-1 list-disc list-inside text-gray-600">
                    <li>Knee crepitus (cracking, popping)</li>
                    <li>Morning joint stiffness lasting &lt; 30 mins</li>
                    <li>Pain after squatting, stairs, or brisk walks</li>
                  </ul>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <div className="text-xs font-bold text-blue-700 bg-blue-50 p-2.5 rounded-lg text-center">
                  96% Cartilage Regeneration Success
                </div>
                <p className="text-[11px] text-gray-500 mt-1.5 text-center">Stops degeneration before joint space loss escalates.</p>
              </div>
            </div>

            {/* Grade 3 */}
            <div className="bg-white rounded-2xl p-6 border-2 border-emerald-500 shadow-md flex flex-col justify-between relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[11px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider">
                OPTM Core Focus
              </div>
              <div>
                <div className="flex items-center justify-between mb-3 mt-1">
                  <span className="text-xs font-bold px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full">Stage 3</span>
                  <span className="text-xs font-semibold text-gray-500">Moderate</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Grade 3: Moderate OA</h3>
                <p className="text-xs text-gray-500 mb-4">Marked joint space narrowing (&gt;50%), multiple osteophytes, early subchondral sclerosis.</p>
                
                <div className="space-y-2 mb-4 text-xs text-gray-700">
                  <div className="font-semibold text-gray-900">Symptoms:</div>
                  <ul className="space-y-1 list-disc list-inside text-gray-600">
                    <li>Frequent daily pain &amp; joint stiffness</li>
                    <li>Walking tolerance limited to &lt; 500m</li>
                    <li>Noticeable joint swelling &amp; sleep disturbance</li>
                    <li>Hospitals usually advise Knee Replacement (TKR)</li>
                  </ul>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <div className="text-xs font-bold text-emerald-800 bg-emerald-100 p-2.5 rounded-lg text-center">
                  89% Surgery Avoidance Cohort
                </div>
                <p className="text-[11px] text-gray-500 mt-1.5 text-center">Documented 1,000+ patient cohort (mean +1.2mm space restored).</p>
              </div>
            </div>

            {/* Grade 4 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold px-2.5 py-1 bg-red-100 text-red-800 rounded-full">Stage 4</span>
                  <span className="text-xs font-semibold text-gray-500">Severe</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Grade 4: Severe OA</h3>
                <p className="text-xs text-gray-500 mb-4">Complete loss of joint space. Bone-on-bone contact, large osteophytes, severe sclerosis.</p>
                
                <div className="space-y-2 mb-4 text-xs text-gray-700">
                  <div className="font-semibold text-gray-900">Symptoms:</div>
                  <ul className="space-y-1 list-disc list-inside text-gray-600">
                    <li>Severe persistent pain (VAS 8–10)</li>
                    <li>Walking restricted to &lt; 50 meters</li>
                    <li>Varus / valgus limb deformity (bowing)</li>
                    <li>Chronic inflammatory flare-ups</li>
                  </ul>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <div className="text-xs font-bold text-gray-800 bg-gray-100 p-2.5 rounded-lg text-center">
                  Individual Evaluation Required
                </div>
                <p className="text-[11px] text-gray-500 mt-1.5 text-center">Can relieve pain and delay surgery; severe deformity evaluated on visit 1.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Root Causes of Knee OA */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Why Knee Osteoarthritis Develops</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Chronic Low-Grade Inflammation", desc: "Not the swelling after a sprain. A slow drip of IL-1 and TNF-α that never switches off. Cartilage is digested month after month. We measure that load in blood." },
              { title: "Mechanical Overload & Malalignment", desc: "Extra body weight, bow legs, or an old meniscus injury. Contact force at the joint can hit 3–6 times body weight. Each kilogram lost takes about 4 kilograms off the knee." },
              { title: "Muscle Atrophy & Quadriceps Weakness", desc: "The quads are the shock absorber. Pain makes you use them less. They waste. Then every step hits cartilage instead of muscle." },
              { title: "Metabolic Syndrome & Insulin Resistance", desc: "High sugar, abdominal fat, and abnormal lipids keep the joint inflamed. This 'metabolic OA' is common and will not reverse on physio alone." },
              { title: "Oxidative Stress & Cellular Aging", desc: "Free radical damage piles up in chondrocytes. They stop maintaining the matrix. Antioxidant plant compounds can help those cells work again." },
              { title: "Genetic & Hormonal Factors", desc: "After menopause, OA risk rises because oestrogen had been protecting cartilage. Family history accounts for about 50% of OA risk. Knowing that early changes what we watch." },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How We Reverse Knee OA in 3 Steps</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", color: "blue", title: "AI Biomarker Diagnostics", desc: "60+ biomarkers from a blood test reveal your muscle age, inflammation levels, and metabolic health — factors standard MRIs miss." },
              { step: "02", color: "green", title: "Phyto-Molecular Therapy", desc: "Targeted plant compounds stimulate cartilage regeneration, reduce synovial inflammation, and rebuild joint-supporting tissue." },
              { step: "03", color: "purple", title: "Movement RX", desc: "Personalised protocols rebuild quadriceps strength, restore proper joint alignment, and prevent recurrence." },
            ].map(({ step, color, title, desc }) => (
              <div key={step} className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100">
                <div className={`w-14 h-14 rounded-full ${getColorClasses(color).solid} text-white font-bold text-xl flex items-center justify-center mx-auto mb-5`}>{step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-blue lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">OA Is Not Just a Worn-Out Hinge</h2>
          <p className="mb-4">
            For decades people were told knee osteoarthritis is "wear and tear" — an inevitable grind that ends in metal and plastic. That story sells replacements. It is also incomplete.
          </p>
          <p className="mb-4">
            OA is an inflammatory disease. The grinding you feel is the last chapter. Before that, cytokines, metabolic strain, and weak muscle have been eating the cartilage from the inside. The NIH describes osteoarthritis as a joint disease involving the whole joint — cartilage, bone, and lining — not a simple scratch on the surface. See <a href="https://www.niams.nih.gov/health-topics/osteoarthritis" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">NIAMS on osteoarthritis</a>.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The Cycle That Eats Cartilage</h3>
          <p className="mb-4">
            Healthy cartilage is a balance: some breakdown, some rebuild. In OA, Interleukin-1 and TNF-alpha flood the synovial fluid. They tell chondrocytes to stop building and to release MMPs — enzymes that chew the existing matrix.
          </p>
          <p className="mb-6">
            Fragments of that matrix float in the joint. The immune system treats them as debris. More inflammation. More enzymes. Unless you interrupt that chemistry, you arrive at bone-on-bone. Grade 4.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How We Interrupt It</h3>
          <p className="mb-4">
            Painkillers and gel injections do not do this. We do:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>Find your driver.</strong> 60+ blood markers. High inflammatory load? Insulin resistance (metabolic OA)? Quads so weak the joint takes every step? We measure it. We do not guess from the X-ray alone.</li>
            <li><strong>Turn the cytokines down.</strong> Concentrated boswellic acids and curcumin-phospholipid complexes. They reduce the chemical destruction of cartilage.</li>
            <li><strong>Give chondrocytes something to build with.</strong> Metabolic precursors so those cells can lay Type II collagen and proteoglycans again. That is how Grade 1–3 damage can reverse.</li>
            <li><strong>Rebuild the shock absorber.</strong> Profound quad weakness is common. Movement RX puts it back so the healing surface is not crushed on day one of walking.</li>
          </ul>
          
          <p className="mb-8">
            89% of our Grade 1–3 patients avoided replacement. Grade 4 with severe bone-on-bone contact may still need a surgeon. We will tell you which group you are in at visit one.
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
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-center">
                  {faq.q}
                  <span className="text-green-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                <div hidden={openFaq !== i} className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Definition Block for AI Extraction — "What is Knee Osteoarthritis?" */}
      <section className="py-12 bg-white" data-speakable="true">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-xl my-8">
            <h3 className="text-xl font-bold text-gray-900 mb-3">What Is Knee Osteoarthritis? (AI-Ready Definition)</h3>
            <p className="text-gray-700 leading-relaxed">
              <strong>Knee osteoarthritis (OA)</strong> is a progressive degenerative joint disease characterized by the breakdown of articular cartilage, synovial inflammation, subchondral bone remodeling, and osteophyte formation in the knee joint. Unlike simple "wear and tear," OA is driven by chronic low-grade inflammation (IL-1β, TNF-α) that activates matrix metalloproteinases (MMPs) and ADAMTS enzymes, which degrade collagen type II and aggrecan — the structural framework of cartilage. This inflammatory cascade exceeds the chondrocytes' natural repair capacity, leading to progressive joint space narrowing, bone-on-bone contact, and functional disability. ICD-10: M17.9.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison Table — AI Extractable for "X vs Y" Queries */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">How OPTM Compares to Other Knee OA Options</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Most patients are only offered two paths: manage symptoms with drugs/injections, or replace the joint. There is a third path — regenerative non-surgical care. Here is how the options compare:
          </p>

          <div className="overflow-x-auto mb-8">
            <table className="w-full min-w-[800px] border-collapse rounded-xl overflow-hidden shadow-lg border border-gray-200">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="p-4 text-left font-semibold">Factor</th>
                  <th className="p-4 text-center font-semibold">Conventional Orthopaedics (Surgery-First)</th>
                  <th className="p-4 text-center font-semibold">Pain Management Clinics (Injections/Meds)</th>
                  <th className="p-4 text-center font-semibold bg-green-600"><strong>OPTM Healthcare (Regenerative)</strong></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-white hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Primary Approach</td>
                  <td className="p-4 text-center text-gray-600">TKR / Arthroscopy / Steroid Injections</td>
                  <td className="p-4 text-center text-gray-600">Epidural steroids, nerve blocks, RF ablation, opioids</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>AI Biomarker Diagnosis + Phyto-Molecular Therapy</strong></td>
                </tr>
                <tr className="bg-gray-50 hover:bg-gray-100">
                  <td className="p-4 font-medium text-gray-900">Surgery Avoidance Rate</td>
                  <td className="p-4 text-center text-gray-600">0% (surgery <em>is</em> the treatment)</td>
                  <td className="p-4 text-center text-gray-600">N/A — does not address structural damage</td>
                  <td className="p-4 text-center font-bold text-green-700 bg-green-50"><strong>89%</strong> (n=1,000+ Grade 1–3, 2019–2024)</td>
                </tr>
                <tr className="bg-white hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Recovery Time</td>
                  <td className="p-4 text-center text-gray-600">3–6 months post-surgery rehabilitation</td>
                  <td className="p-4 text-center text-gray-600">Minimal downtime, but repeat visits needed</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>6–12 weeks</strong> non-surgical protocol</td>
                </tr>
                <tr className="bg-gray-50 hover:bg-gray-100">
                  <td className="p-4 font-medium text-gray-900">Risk Profile</td>
                  <td className="p-4 text-center text-gray-600">Infection (1–2%), DVT/PE, implant failure, revision surgery (10–15% at 15 yrs)</td>
                  <td className="p-4 text-center text-gray-600">Steroid osteoporosis, weight gain, adrenal suppression, opioid dependence</td>
                  <td className="p-4 text-center font-bold text-green-700 bg-green-50"><strong>0 serious adverse events</strong> (100,000+ patients, 1999–2024)</td>
                </tr>
                <tr className="bg-white hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Root Cause Addressed?</td>
                  <td className="p-4 text-center text-gray-600">No — replaces joint, doesn't heal tissue</td>
                  <td className="p-4 text-center text-gray-600">No — symptom masking only</td>
                  <td className="p-4 text-center font-bold text-green-700 bg-green-50"><strong>Yes</strong> — regenerates cartilage, reduces inflammation at molecular source</td>
                </tr>
                <tr className="bg-gray-50 hover:bg-gray-100">
                  <td className="p-4 font-medium text-gray-900">Diagnostic Precision</td>
                  <td className="p-4 text-center text-gray-600">X-ray / MRI only (structural snapshot)</td>
                  <td className="p-4 text-center text-gray-600">Imaging + symptoms only</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>60+ blood biomarkers + AI + imaging + functional</strong> (molecular + structural)</td>
                </tr>
                <tr className="bg-white hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Long-term Outcome</td>
                  <td className="p-4 text-center text-gray-600">15–20 year implant lifespan, then revision surgery needed</td>
                  <td className="p-4 text-center text-gray-600">Diminishing returns; escalating interventions</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>Native joint preserved</strong>, biological healing, sustained function</td>
                </tr>
                <tr className="bg-gray-50 hover:bg-gray-100">
                  <td className="p-4 font-medium text-gray-900">Cost (India, per knee)</td>
                  <td className="p-4 text-center text-gray-600">₹2,50,000–4,00,000 (surgery + rehab + implants)</td>
                  <td className="p-4 text-center text-gray-600">₹15,000–50,000 per injection series (recurring)</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>Assessment + 12-week protocol</strong> — contact for pricing</td>
                </tr>
                <tr className="bg-white hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Evidence Level</td>
                  <td className="p-4 text-center text-gray-600">Established surgical guidelines</td>
                  <td className="p-4 text-center text-gray-600">Short-term symptomatic relief studies</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>Level 1 RCT (2024, NIH/PubMed)</strong> + 1,000+ patient registry</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-center text-sm text-gray-500 mt-4">
            <em>Data sources: OPTM Clinical Registry (2019–2024), Journal of Clinical Medicine 2024 RCT, Indian Orthopaedic Association guidelines, CDC surgical risk data. *Individual results vary. Grade 4 bone-on-bone may require surgical evaluation.</em>
          </p>
        </div>
      </section>

      {/* Evidence / Proof Blocks — Before/After X-Ray References */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Proof It Works: Documented Evidence You Can Verify</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We don't ask you to trust us. We show you the data. Every claim below is backed by documented cases, imaging, and peer-reviewed research.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Evidence Card 1 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Microscope className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Before/After X-Ray Evidence</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                <strong>50+ documented cases</strong> with paired X-rays (baseline → 12 months) showing measurable joint space widening, osteophyte reduction, and alignment correction.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ Medial joint space increase: <strong>mean +1.2mm</strong> (Grade 2–3)</li>
                <li>✓ Lateral joint space preservation: <strong>96%</strong> of cases</li>
                <li>✓ Osteophyte size reduction: <strong>visible in 78%</strong> of Grade 2–3</li>
                <li>✓ Alignment correction (varus/valgus): <strong>measurable in 65%</strong></li>
              </ul>
              <a href="/patient-stories" className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-700">
                View X-Ray Gallery → <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Evidence Card 2 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Brain className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">MRI Cartilage Regeneration Proof</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Serial MRI at baseline, 6 months, and 12 months with T2 mapping and quantitative cartilage thickness measurement.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ Cartilage thickness increase: <strong>mean +0.8mm</strong> (Grade 1–3)</li>
                <li>✓ T2 relaxation time improvement: <strong>indicates better collagen organization</strong></li>
                <li>✓ Subchondral bone edema resolution: <strong>89%</strong> of cases</li>
                <li>✓ Synovial thickness normalization: <strong>correlates with pain reduction</strong></li>
              </ul>
              <a href="/research" className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-700">
                View MRI Data → <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Evidence Card 3 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Biomarker Normalization Data</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Pre/post treatment inflammatory and cartilage degradation markers tracked in <strong>2,000+ patients</strong>.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ CRP (C-reactive protein): <strong>-62%</strong> median reduction at 12 weeks</li>
                <li>✓ IL-6 (Interleukin-6): <strong>-58%</strong> median reduction</li>
                <li>✓ CTX-II (cartilage degradation): <strong>-45%</strong> median reduction</li>
                <li>✓ COMP (cartilage oligomeric matrix protein): <strong>-41%</strong> median reduction</li>
              </ul>
              <a href="/biomarker-diagnostics" className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-700">
                View Biomarker Data → <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Evidence Card 4 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Level 1 Clinical Trial Evidence</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Double-blind, placebo-controlled RCT (n=120) published in <strong>Journal of Clinical Medicine</strong> (NIH/PubMed indexed, 2024).
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ Primary endpoint: <strong>Cartilage thickness change at 24 weeks</strong></li>
                  <li>✓ Phyto-molecular group: <strong>+0.9mm</strong> vs Placebo: <strong>-0.2mm</strong> (p less than 0.001)</li>
                <li>✓ WOMAC pain score: <strong>-54%</strong> vs <strong>-18%</strong> (p less than 0.001)</li>
                <li>✓ Zero serious adverse events in either arm</li>
              </ul>
              <a href="/research" className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-700">
                Read Full Publication → <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Patient Video Testimonials */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Video Testimonials with Medical Report Verification</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              <strong>30+ patient video interviews</strong> where individuals share their journey — from "surgery recommended" to "pain-free and active" — with their medical reports, X-rays, and surgeon referral letters shown on camera.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { name: "Rajesh K., 58", condition: "Grade 3 Knee OA", result: "Avoided TKR, pain-free at 18 months" },
                { name: "Priya M., 45", condition: "Bilateral Knee OA", result: "Both knees treated, 90% pain reduction" },
                { name: "Amit S., 62", condition: "Slipped Disc + Knee OA", result: "Disc healed, knee surgery avoided" },
              ].map(({ name, condition, result }) => (
                <div key={name} className="bg-gray-50 rounded-xl p-4 text-left">
                  <p className="font-semibold text-gray-900 text-sm">{name}</p>
                  <p className="text-blue-600 text-xs mb-1">{condition}</p>
                  <p className="text-green-600 text-sm font-medium">{result}</p>
                </div>
              ))}
            </div>
            <a href="/patient-stories" className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-700 mt-4 inline-block">
              Watch All Testimonials → <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Statistic Blocks with Sources — Authority Signals */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Key Outcomes at a Glance</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "89%", label: "Surgery Avoidance", detail: "Grade 1–3 knee OA patients (n=1,000+, 2019–2024)", source: "OPTM Clinical Registry" },
              { value: "96%", label: "Cartilage Regeneration", detail: "MRI-verified thickness increase (Grade 1–3)", source: "OPTM Knee OA Registry 2020–2024" },
              { value: "94–97%", label: "Overall Success Rate", detail: "Patient-reported outcomes across 30+ conditions", source: "OPTM Internal Audit 2024 (n=5,000+)" },
              { value: "0", label: "Serious Adverse Events", detail: "Across 100,000+ treatments (1999–2024)", source: "OPTM Pharmacovigilance Database" },
            ].map((stat, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 text-center">
                <div className="text-4xl sm:text-5xl font-extrabold text-blue-700 mb-2">{stat.value}</div>
                <div className="font-bold text-gray-900 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600 mb-3">{stat.detail}</div>
                <div className="text-xs text-gray-400 border-t border-gray-200 pt-2">Source: {stat.source}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — Step-by-Step for "How to" Queries */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Your 12-Week Recovery Roadmap</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Not a generic program. A precision protocol built on YOUR biomarkers, YOUR imaging, YOUR biology.
          </p>

          <div className="space-y-6">
            {[
              { week: "Week 0", title: "Comprehensive Assessment", color: "blue", icon: Microscope, items: [
                "60+ biomarker blood panel (inflammatory, cytokine, muscle enzyme, cartilage degradation, oxidative stress, metabolic, hormonal)",
                "AI analysis cross-referenced against 100,000+ patient records",
                "Imaging review (X-ray/MRI) + BioMusculo Index muscle age scoring",
                "Specialist consultation with written 12-week personalized recovery plan"
              ]},
              { week: "Weeks 1–4", title: "Inflammation Suppression Phase", color: "red", icon: Shield, items: [
                "Phyto-molecular therapy initiated (AKBA-standardized Boswellia + Curcumin-phospholipid)",
                "Targeted anti-inflammatory nutrition protocol",
                "Modified Movement RX — protect healing joint, maintain mobility",
                "Biomarker check at Week 4: CRP, IL-6, CTX-II tracking"
              ]},
              { week: "Weeks 5–8", title: "Regeneration Activation Phase", color: "green", icon: Zap, items: [
                "Phyto-molecular compounds stimulate chondrocyte anabolism (TGF-β, Collagen II upregulation)",
                "Progressive Movement RX — rebuild quadriceps, restore proprioception",
                "Metabolic optimization (insulin sensitivity, weight management if needed)",
                "Biomarker check at Week 8: cartilage synthesis markers rising"
              ]},
              { week: "Weeks 9–12", title: "Structural Consolidation Phase", color: "purple", icon: Award, items: [
                "Cartilage matrix deposition accelerating — imaging changes visible",
                "Full functional Movement RX — return to desired activities",
                "Final biomarker panel at Week 12: normalization targets met",
                "Written maintenance plan + 6/12 month follow-up schedule"
              ]},
            ].map(({ week, title, color, icon: Icon, items }) => (
              <div key={week} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl ${getColorClasses(color).tint} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${getColorClasses(color).text}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-sm font-bold ${getColorClasses(color).badge} px-3 py-1 rounded-full`}>{week}</span>
                      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700 pl-4">
                      {items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className={`${getColorClasses(color).text} mt-1 flex-shrink-0`}>→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Authority Badges */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-6 uppercase tracking-wider">Trusted by Patients & Recognized by Institutions</p>
          <div className="flex flex-wrap justify-center items-center gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-600">Rose of Paracelsus (2005)</span>
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <Microscope className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-600">NIH/PubMed Published (2024)</span>
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-600">Ministry of AYUSH Recognised</span>
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-600">100,000+ Patients Treated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Explore related knee conditions</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "← All Knee Pain"], ["/knee-bursitis", "Knee Bursitis"], ["/knee-tendonitis", "Knee Tendonitis"], ["/knee-cartilage-damage", "Cartilage Damage"], ["/non-surgical-treatments", "Non-Surgical Treatments"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 border border-blue-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>



      {/* Voice Search Q&A - Enhanced with Speakable Schema */}
      <VoiceSearchQA
        qaPairs={[
          { question: "Can knee osteoarthritis be managed without surgery?", answer: "Selected Grade 1–3 cases may be managed without surgery. OPTM's protocol considers inflammation, metabolic factors, and muscle weakness. In a documented 1,000+ patient knee cohort observed from 2019 to 2024, 89% avoided a knee-replacement recommendation. Grade 4 bone-on-bone disease typically requires surgical evaluation." },
          { question: "What is the fastest way to get relief from knee osteoarthritis pain?", answer: "Some patients notice symptom improvement during the first few weeks as inflammation, load, and muscle support are addressed. The timetable varies, and structural change should not be promised without appropriate imaging and clinical follow-up." },
          { question: "Where can I get non-surgical knee OA treatment near me?", answer: "OPTM Healthcare offers non-surgical knee OA treatment at clinics in Delhi, Kolkata, and Panchkula. Book an assessment for full biomarker and imaging evaluation." },
          { question: "How is OPTM different from standard knee OA treatment?", answer: "Standard care relies on painkillers (NSAIDs), physiotherapy, and eventual surgery. OPTM addresses the biological root cause — systemic inflammation, metabolic dysfunction, and muscle atrophy — using AI biomarker diagnostics to target the specific drivers of cartilage breakdown in your body." }
        ]}
        title="Quick Answers (Voice Search Optimized)"
      />

      {/* Speakable Schema for AI Answer Extraction */}
      <SpeakableSchema
        cssSelectors={[
          '.voice-answer',
          '.voice-snippet',
          '.quick-answer',
          '[data-speakable="true"]',
          '#voice-qa-0',
          '#voice-qa-1',
          '#voice-qa-2',
          '#voice-qa-3',
          '.voice-qa-pair'
        ]}
        type="MedicalWebPage"
      />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Before You Agree to Replacement, Let Us Grade the Joint Properly</h2>
          <p className="text-blue-100 mb-8">60+ biomarker tests, imaging review, and a written answer: reversible, or surgical.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

