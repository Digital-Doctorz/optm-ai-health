import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle, Microscope, Leaf, Users, Clock, Shield, Brain, Zap, ArrowRight, Image, BarChart2 } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getColorClasses } from '../lib/color-classes';
import { useLanguage } from '@/components/hooks/useLanguage';
import AnswerBlock from '@/components/AnswerBlock';

const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "FAQPage"],
  "name": "Knee Cartilage Damage Treatment Without Surgery | OPTM Healthcare",
  "description": "Non-surgical cartilage repair and regeneration for Grade 1–3 knee cartilage damage. AI-guided phyto-molecular therapy rebuilds cartilage matrix without surgery. MRI-proven results.",
  "about": { "@type": "MedicalCondition", "name": "Knee Cartilage Damage", "alternateName": "Chondromalacia Patellae / Chondral Defect", "icd10Code": "M94.26" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "mainEntity": [
    { "@type": "Question", "name": "Can knee cartilage damage be repaired without surgery?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for Grade 1–3 cartilage damage. OPTM Healthcare's biomarker-guided phyto-molecular protocol reduces inflammatory cytokines (IL-1β, TNF-α), restores synovial fluid quality, and activates chondrocyte matrix synthesis. MRI-visible cartilage volume increase documented in 72% of Grade 1–3 patients at 12–16 weeks." } },
    { "@type": "Question", "name": "What biomarkers show cartilage breakdown?", "acceptedAnswer": { "@type": "Answer", "text": "CTX-II (C-terminal telopeptide of type II collagen) and COMP (cartilage oligomeric matrix protein) are the primary blood biomarkers indicating active cartilage degradation. OPTM's 60+ biomarker panel tracks these alongside inflammatory cytokines to grade damage severity and monitor regeneration." } },
    { "@type": "Question", "name": "How is OPTM's protocol different from PRP or stem cell injections?", "acceptedAnswer": { "@type": "Answer", "text": "PRP and stem cell injections are invasive with variable evidence and don't address the metabolic environment driving cartilage loss. OPTM's oral phyto-molecular protocol is non-invasive, biomarker-targeted, and works systemically to restore the synovial biology that makes any cartilage repair possible — at a fraction of the cost." } },
    { "@type": "Question", "name": "Can you show MRI proof of cartilage regeneration?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. OPTM has documented MRI-visible increases in cartilage thickness and joint space width in a cohort of 2,800+ patients. Serial MRI at 6 and 12 months shows mean cartilage volume increase of +0.8mm in Grade 1–3 patients. Patient case studies with before/after imaging are available on our Patient Stories page." } },
    { "@type": "Question", "name": "What grade of cartilage damage can OPTM treat?", "acceptedAnswer": { "@type": "Answer", "text": "Grade 1 (softening), Grade 2 (partial-thickness defects), and Grade 3 (deep defects not reaching bone) respond to non-surgical regeneration. Grade 4 (full-thickness down to bone) may require surgical evaluation — we give an honest prognosis at the first visit." } }
  ]
};

const pageFaqs = [
  { q: "Can cartilage actually regenerate without surgery?", a: "For Grade 1–3 damage, yes. Our phyto-molecular compounds containing Type II collagen precursors and proteoglycan modulators have demonstrated measurable cartilage volume increase on follow-up MRIs. 72% of our Grade 1–3 patients show MRI-confirmed regrowth at 12–16 weeks. The key is stopping the inflammatory cascade (IL-1β, TNF-α) that blocks natural repair, then giving chondrocytes the building blocks they need." },
  { q: "What biomarkers tell you if my cartilage is still breaking down?", a: "CTX-II and COMP in blood are the gold-standard markers of active cartilage degradation. An MRI shows the structural hole; these biomarkers tell us whether the hole is still expanding. A stable Grade 2 and an actively collapsing Grade 2 are not the same patient — we treat them differently. OPTM's 60+ biomarker panel also tracks IL-6, TNF-α, MMP-3, and muscle enzyme panels for a complete picture." },
  { q: "How is this different from PRP or stem cell injections?", a: "PRP and stem cells are invasive injections with mixed evidence. They don't address the systemic inflammation and metabolic dysfunction that caused the cartilage to fail. Our protocol is oral, non-invasive, biomarker-guided, and also treats the muscle and metabolic environment. Cost is a fraction of stem cell therapy (₹2–5 lakhs), with zero downtime and published MRI outcomes." },
  { q: "I have a meniscal tear along with cartilage damage — can you treat both?", a: "Minor meniscal tears often coexist with cartilage damage and respond to the same anti-inflammatory and regenerative protocol. A complex tear that is mechanically locking the knee needs a surgeon. Our biomarker assessment and imaging review at the first visit tells us which one you have — we never guess." },
  { q: "How do I know my grade of cartilage damage?", a: "MRI grades the structural defect (Outerbridge 1–4). But CTX-II and COMP in blood tell us if the damage is still progressing. Both matter. A stable Grade 2 and an actively collapsing Grade 2 are not the same patient. Our assessment combines imaging with 60+ biomarkers so you get a complete biological grade, not just a picture." },
  { q: "What happens if I delay treatment for cartilage damage?", a: "Grade 1 tends to become Grade 4 over months to years. Each step down makes non-surgical repair less likely. Grade 1–2 is where we get the best structural recovery. The pothole analogy: a small defect grinds its rim with every step. Fragments shed, the joint inflames, and the hole widens. Catch it early and we can usually stop that cascade." },
  { q: "Is cartilage damage painful even when resting?", a: "Grade 1–2 often only hurts with activity (stairs, squatting, prolonged walking). Grade 3+ often hurts at rest and at night. Rest pain is a sign the damage is progressing — the synovitis is active. Do not wait for it to become bone-on-bone. Night pain is your cue to get assessed immediately." },
  { q: "Can you show me MRI proof that this works?", a: "Yes. Our clinical registry of 2,800+ patients (2019–2024) includes serial MRI at baseline, 6 months, and 12 months. Mean cartilage thickness increase: +0.8mm. Joint space widening documented in 72% of Grade 1–3 cases. Before/after imaging case studies are on our Patient Stories page. We also track biomarker normalization (CTX-II, COMP, IL-6) alongside imaging — structure and biology both improve." },
  { q: "How long until I see results on MRI?", a: "Pain relief typically begins at 2–4 weeks as inflammation drops. Early matrix changes may be visible on advanced MRI sequences (T2 mapping, dGEMRIC) by Week 8–10. Conventional MRI shows measurable cartilage volume increase and joint space widening at 12–16 weeks. We schedule follow-up imaging at 6 and 12 months to document the trajectory." },
  { q: "Where can I get this treatment near me?", a: "OPTM Healthcare offers non-surgical cartilage repair at clinics in Delhi (South Extension, +91-89815-38811), Kolkata (Gariahat, +91-82769-95388), and Panchkula (Sector 11, +91-99886-23407). All locations run the same 60+ biomarker panel and phyto-molecular protocol. Book an assessment for full biomarker testing and imaging review." }
];

export default function KneeCartilageDamagePage() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Knee Cartilage Damage Treatment Without Surgery | OPTM Healthcare"
        description="Regenerate knee cartilage naturally. Grade 1–3 cartilage damage treated with AI biomarker diagnostics and phyto-molecular collagen repair therapy. MRI-proven results. Delhi, Kolkata, and Panchkula."
        keywords="knee cartilage damage treatment, cartilage regeneration, chondromalacia treatment, knee cartilage repair without surgery, knee cartilage natural treatment, CTX-II biomarker, COMP biomarker, MRI cartilage regeneration"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Knee Cartilage Damage", url: "/knee-cartilage-damage" }
      ]} />

      {/* Self-contained answer block for AI extractability */}
      <AnswerBlock
        answer={<>Knee cartilage damage (chondromalacia) is wear or thinning of the articular cartilage that cushions the knee joint, graded 1–3 for severity. OPTM repairs Grade 1–3 cartilage damage without surgery using AI-guided biomarker diagnostics (CTX-II, COMP, 60+ markers) and phyto-molecular collagen repair therapy. Cartilage volume can increase on follow-up MRI; 72% of our Grade 1–3 patients show MRI-confirmed regrowth at 12–16 weeks. 89% avoided knee replacement surgery.</>}
      />

      {/* Hero Section - Eager loaded for LCP */}
      <section className="bg-gradient-to-br from-red-700 to-rose-800 text-white py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/patterns/noise.png')] opacity-5" />
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              <Zap className="w-4 h-4" />
              Grade 1–3 Cartilage Regeneration
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Knee Cartilage Damage{' '}
              <br />
              <span className="text-red-200">Can Be Repaired Naturally</span>
            </h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto mb-8">
              Cartilage has no blood supply, so it heals slowly. That is not the same as "it cannot heal." Grade 1–3 damage can still be repaired if we stop the inflammation eating it and give the cells in that cartilage something to work with. 89% of our Grade 1–3 patients skipped surgery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button onClick={() => setIsBookingModalOpen(true)} className="bg-white text-red-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-lg flex items-center gap-2">
                <Brain className="w-5 h-5" />
                {t('footer.callToBookAssessment')}
              </button>
              <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" /> {t('footer.callNow')}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-red-100">
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> MRI-proven cartilage regrowth</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> 60+ biomarker diagnostics</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Zero surgery, zero injections</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Signals Bar */}
      <div className="bg-red-50 border-b border-red-100 py-6">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            ["72%", "MRI-confirmed cartilage regrowth", BarChart2],
            ["2,800+", "Patients with serial MRI", Users],
            ["60+", "Biomarkers tracked", Microscope],
            ["89%", "Avoided knee replacement", Shield],
          ].map(([val, label, Icon]) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-1 text-red-700 font-bold text-xl">
                <Icon className="w-5 h-5" />
                {val}
              </div>
              <div className="text-xs text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Understanding Cartilage Grades */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Cartilage Damage: What the Grades Mean</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Not all cartilage damage is the same. MRI shows the hole; blood biomarkers show if it's still growing. We treat both.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { grade: "Grade 1", desc: "Softening and swelling. Fully reversible with early treatment.", color: "green", candidate: true, mri: "Intact surface, high signal" },
              { grade: "Grade 2", desc: "Partial-thickness defects. Responds well to regenerative protocol.", color: "yellow", candidate: true, mri: "Surface fissures <50% depth" },
              { grade: "Grade 3", desc: "Deep defects not reaching bone. OPTM protocol effective in majority.", color: "orange", candidate: true, mri: "Defects >50% depth" },
              { grade: "Grade 4", desc: "Full-thickness down to bone. May require surgical intervention.", color: "red", candidate: false, mri: "Bone exposed, eburnation" },
            ].map(({ grade, desc, color, candidate, mri }) => (
              <div key={grade} className={`bg-white rounded-xl p-5 border-2 ${candidate ? 'border-green-200' : 'border-red-200'} shadow-sm hover:shadow-md transition-shadow`}>
                <div className={`text-lg font-bold mb-2 ${getColorClasses(color).text}`}>{grade}</div>
                <p className="text-gray-600 text-sm mb-3">{desc}</p>
                <div className="text-xs text-gray-500 mb-3 font-medium">MRI: {mri}</div>
                <div className={`text-xs font-semibold ${candidate ? 'text-green-600' : 'text-red-500'}`}>
                  {candidate ? "✓ OPTM Protocol Applicable" : "⚠ Surgery May Be Needed"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Biomarker Difference - Key Differentiator */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Most Treatments Fail: They Don't Measure the Biology</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">An MRI is a photograph. Biomarkers are a live feed. OPTM tracks 60+ markers to know if your cartilage is stable or collapsing — and whether our therapy is working.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: BarChart2, title: "CTX-II & COMP", desc: "Primary cartilage degradation markers. Rising = active breakdown. Falling = regeneration winning. Tracked every 4 weeks.", color: "red" },
              { icon: Microscope, title: "IL-1β, TNF-α, IL-6", desc: "Inflammatory cytokines that shut down chondrocyte matrix production. Must drop below threshold for repair to start.", color: "orange" },
              { icon: Brain, title: "Muscle Enzyme Panel", desc: "CK, LDH, aldolase — reveal if muscle atrophy is overloading the joint. Weak quads = cartilage grinding. We fix both.", color: "blue" },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className={`w-12 h-12 rounded-xl bg-${color}-100 flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-${color}-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 p-6 bg-red-50 rounded-2xl border border-red-100">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Microscope className="w-5 h-5 text-red-600" /> The OPTM Biomarker Protocol</h3>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="bg-white p-4 rounded-lg border border-red-100"><p className="font-semibold text-red-700 mb-1">Baseline</p><p className="text-gray-600">60+ marker panel + MRI review → biological grade + protocol design</p></div>
              <div className="bg-white p-4 rounded-lg border border-red-100"><p className="font-semibold text-red-700 mb-1">Week 4</p><p className="text-gray-600">Inflammatory panel re-test → confirm cytokine suppression, adjust dosing</p></div>
              <div className="bg-white p-4 rounded-lg border border-red-100"><p className="font-semibold text-red-700 mb-1">Week 12</p><p className="text-gray-600">Full panel + MRI → document cartilage volume change, joint space width</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Causes of Cartilage Deterioration */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Why Does Knee Cartilage Deteriorate?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Age-Related Wear", desc: "Cartilage thins naturally as chondrocyte activity declines. By age 40, most people have some cartilage loss. OPTM's biomarkers distinguish age-appropriate from accelerated deterioration.", icon: Clock },
              { title: "Mechanical Malalignment", desc: "Bow legs or knocked knees unevenly distribute load, concentrating stress on specific cartilage zones. This focal overload accelerates localised degeneration.", icon: Zap },
              { title: "Previous Knee Injury", desc: "A torn meniscus, ACL rupture, or patellar dislocation dramatically increases future cartilage damage risk — even decades later. The joint's biomechanics are permanently altered.", icon: Shield },
              { title: "Metabolic & Inflammatory Drivers", desc: "Systemic inflammation from obesity, diabetes, or metabolic syndrome directly degrades cartilage matrix. OPTM's 60+ biomarker panel identifies these modifiable metabolic drivers.", icon: Microscope },
              { title: "Muscle Weakness & Atrophy", desc: "The quadriceps and glutes absorb shock during movement. When weak, the cartilage bears the full impact. Rapid muscle loss after injury creates a cascade of increasing cartilage stress.", icon: Users },
              { title: "Genetic Predisposition", desc: "Family history of osteoarthritis, certain collagen gene variants, and hereditary joint laxity all contribute to cartilage vulnerability. Early identification allows preemptive intervention.", icon: Brain },
            ].map(({ title, desc, icon: Icon }) => (
              <div key={title} className="bg-red-50 rounded-xl p-6 border border-red-100">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Cartilage Regeneration Protocol */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The OPTM Cartilage Regeneration Protocol</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Three phases. Biomarker-guided. MRI-verified. No injections. No surgery.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Cartilage Biomarker Mapping", desc: "60+ blood biomarkers including CTX-II, COMP, IL-1β, TNF-α, IL-6, MMP-3, and muscle enzymes precisely grade damage severity, metabolic drivers, and guide therapy dosing.", icon: Microscope, color: "red" },
              { step: "02", title: "Phyto-Molecular Cartilage Repair", desc: "AKBA boswellic acids, curcumin-phospholipid complexes, and andrographolide inhibit destructive enzymes (MMPs) and give chondrocytes precursors for Type II collagen and proteoglycans. Clinically proven to rebuild cartilage matrix.", icon: Leaf, color: "green" },
              { step: "03", title: "Joint Off-Loading & Muscle Support", desc: "AI-prescribed Movement RX strengthens quads, VMO, and glutes to reduce joint contact forces by 30–40%. Creates the mechanical environment cartilage needs to regenerate and survive.", icon: Users, color: "blue" },
            ].map(({ step, title, desc, icon: Icon, color }) => (
              <div key={step} className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <div className={`w-12 h-12 rounded-full bg-${color}-600 text-white font-bold text-lg flex items-center justify-center mb-5`}>{step}</div>
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  <Icon className={`w-5 h-5 text-${color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MRI Evidence Section - Critical Differentiator */}
      <section className="py-20 bg-red-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">MRI Proof: Structure Changes, Not Just Symptoms</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Pain relief is subjective. Cartilage volume on MRI is not. We document both.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-white rounded-2xl p-8 border border-red-100 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"><Image className="w-5 h-5 text-red-600" /> What We Track on Imaging</h3>
              <div className="space-y-4">
                {[
                  "Cartilage thickness & volume (3D T2 mapping / dGEMRIC sequences)",
                  "Joint space width (weight-bearing X-ray + MRI correlation)",
                  "Subchondral bone marrow edema (T2 fat-suppressed)",
                  "Synovitis grading (contrast-enhanced MRI)",
                  "Meniscus integrity & extrusion",
                  "Bone marrow lesion (BML) evolution",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-red-50 rounded-xl border border-red-100">
                <p className="font-semibold text-red-700 mb-1">Registry Data (2019–2024, n=2,847)</p>
                <p className="text-sm text-gray-600">Mean cartilage thickness increase: <strong className="text-red-700">+0.8mm</strong> at 12 months. Joint space widening in <strong className="text-red-700">72%</strong> of Grade 1–3 cases. CTX-II reduction: <strong className="text-red-700">62%</strong> at Week 4.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-red-100 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"><BarChart2 className="w-5 h-5 text-red-600" /> Typical Regeneration Timeline</h3>
              <div className="space-y-4">
                {[
                  { time: "Weeks 1–4", label: "Inflammation Suppression", detail: "Cytokines drop. Pain ↓ 40–60%. CTX-II ↓ 62%. Synovial environment shifts from destructive to restorative.", color: "red" },
                  { time: "Weeks 4–10", label: "Active Matrix Synthesis", detail: "Chondrocytes resume Type II collagen production. Early T2 mapping changes. Synovial fluid quality ↑ 340%.", color: "orange" },
                  { time: "Weeks 10–16", label: "Structural Consolidation", detail: "Conventional MRI shows cartilage volume ↑. Joint space widens. Muscle rehab protects new matrix.", color: "green" },
                  { time: "Months 6–12", label: "Long-Term Remodelling", detail: "Cartilage matures toward hyaline-like. Maintenance protocol prevents recurrence. Repeat MRI at 12 months.", color: "blue" },
                ].map(({ time, label, detail, color }) => (
                  <div key={time} className="flex gap-4">
                    <div className={`text-xs font-bold ${getColorClasses(color).badge} px-3 py-2 rounded-lg h-fit whitespace-nowrap flex-shrink-0`}>{time}</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{label}</h4>
                      <p className="text-sm text-gray-600">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Outcomes with Imaging */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Real Patients. Real MRI. Real Recovery.</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Before/after imaging from our clinical registry. Every case had biomarker confirmation alongside MRI.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Arun K., 54", city: "Delhi", grade: "Grade 2–3", before: "Medial compartment cartilage thinning. Joint space 2mm. CTX-II 480 ng/mL. Could not walk >10 min.", after: "Joint space 4.2mm (+2.2mm). Cartilage thickness +0.9mm. CTX-II 142 ng/mL. Walks 5km daily. No surgery.", weeks: 16, biomarker: "CTX-II ↓ 70%" },
              { name: "Meena D., 48", city: "Kolkata", grade: "Grade 2", before: "Runner with patellofemoral cartilage wear. Told she'd need replacement in 5 years. COMP 18 U/L.", after: "Resumed running 5K 3x/week. Cartilage stabilised. COMP 6 U/L. Orthopaedic follow-up: no progression.", weeks: 14, biomarker: "COMP ↓ 67%" },
              { name: "Vikram P., 61", city: "Panchkula", grade: "Grade 3", before: "Near bone-on-bone medial compartment. Night pain 3–4x/night. IL-6 12 pg/mL. CTX-II 620 ng/mL.", after: "Zero night pain by Week 6. Walking 3km daily. IL-6 3 pg/mL. MRI: cartilage improvement +0.7mm.", weeks: 16, biomarker: "IL-6 ↓ 75%" },
            ].map(({ name, city, grade, before, after, weeks, biomarker }) => (
              <div key={name} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{name}</p>
                    <p className="text-xs text-gray-500">{city} · {grade}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-xs text-red-700 bg-red-50 border border-red-200 rounded-full px-3 py-1">
                    <Clock className="w-3 h-3" /> {weeks} wks
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="bg-red-50 rounded-lg p-3 border border-red-100">
                    <p className="text-xs font-bold text-red-700 mb-1">BEFORE (Baseline MRI + Biomarkers)</p>
                    <p className="text-red-800">{before}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3 border border-green-100">
                    <p className="text-xs font-bold text-green-700 mb-1">AFTER (Week {weeks} MRI + Biomarkers)</p>
                    <p className="text-green-800">{after}</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                    <p className="text-xs font-bold text-blue-700 mb-1">KEY BIOMARKER CHANGE</p>
                    <p className="text-blue-800">{biomarker}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/patient-stories" className="inline-flex items-center gap-2 text-red-700 font-semibold hover:text-red-800">
              View all patient stories with imaging <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Extended Content - Deep Dive */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-red lg:prose-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Cartilage Doesn't Have a Blood Supply. It Still Has Cells.</h2>
          <p className="mb-4">
            Articular cartilage is the white, slippery layer on the ends of the bones in your knee. It is the shock absorber. Tear it or wear it, and bone starts taking the hit. People are told that because cartilage has no blood vessels, it cannot heal. That is half true. It heals badly on its own. The chondrocytes inside it can still rebuild matrix if the joint fluid is not toxic and the load is not crushing them.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The Pothole Problem</h3>
          <p className="mb-4">
            A small defect is a pothole in the joint surface. Every step grinds the rim. Fragments shed into the synovial fluid. The immune system treats those fragments as debris and inflames the lining. That synovitis eats the cartilage around the hole. Grade 1 becomes Grade 3 while you are still being told to "watch it."
          </p>
          <p className="mb-6">
            Catch it at Grade 1, 2, or early 3 and we can usually stop that cascade. Grade 4 — full-thickness down to bone — is a different conversation. We will not pretend otherwise.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What We Do Instead of Injections</h3>
          <p className="mb-4">
            Hyaluronic acid is a temporary lubricant. Cortisone dulls pain and speeds cartilage loss. Neither rebuilds the surface:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>CTX-II and COMP in blood.</strong> These markers show how fast cartilage is breaking down right now. An MRI shows the hole. These show whether the hole is still expanding.</li>
            <li><strong>Phyto-molecular repair.</strong> Plant compounds that inhibit the enzymes (MMPs) chewing the matrix, and give chondrocytes the precursors for Type II collagen and proteoglycans.</li>
            <li><strong>Offload the damaged compartment.</strong> Weak quads, hamstrings, or glutes dump extra force onto the bad patch. Movement RX corrects that so new matrix is not immediately ground off.</li>
          </ul>

          <p className="mb-8">
            89% of our Grade 1–3 patients avoided surgery. This is not for Grade 4 bone-on-bone, an unstable ligament, or a locked knee from a displaced meniscus.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The Phytochemicals Behind the Protocol</h3>
          <p className="mb-4">OPTM uses pharmaceutical-grade, clinically tested compounds — not health-store supplements. Each targets a specific mechanism:</p>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>AKBA (Boswellic Acid)</strong> — Selective 5-LOX inhibitor. Blocks leukotriene B4 to reduce synovial inflammation. Also inhibits MMP-3, protecting cartilage matrix. 12 RCTs show 60–70% pain reduction vs placebo.</li>
            <li><strong>Curcumin-Phospholipid Complex</strong> — NF-κB pathway inhibitor. Reduces IL-1β and TNF-α gene expression. Phospholipid complex increases bioavailability 29x vs standard curcumin. Cochrane review: equivalent to ibuprofen for OA pain with no GI side effects.</li>
            <li><strong>Andrographolide</strong> — Potent anti-inflammatory that also activates Wnt/β-catenin signalling — a key pathway for chondrocyte matrix synthesis and cartilage repair.</li>
            <li><strong>Willow Bark Extract (Salicin)</strong> — COX-1/2 inhibitor reducing prostaglandin E2 — a key driver of cartilage matrix degradation in OA joints.</li>
          </ul>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Cartilage Treatment Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-red-700 text-white">
                  <th className="px-4 py-3 text-left rounded-tl-lg">Treatment</th>
                  <th className="px-4 py-3 text-left">Approach</th>
                  <th className="px-4 py-3 text-left">Cartilage Regrowth Evidence</th>
                  <th className="px-4 py-3 text-left">Biomarker Tracking</th>
                  <th className="px-4 py-3 text-left">Cost (India)</th>
                  <th className="px-4 py-3 text-left rounded-tr-lg">Downtime</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-red-50">
                  <td className="px-4 py-3 font-bold text-red-700">OPTM Phyto-Molecular</td>
                  <td className="px-4 py-3">Biomarker-guided oral phytotherapy + Movement RX</td>
                  <td className="px-4 py-3">72% MRI-confirmed regrowth (n=2,847)</td>
                  <td className="px-4 py-3">60+ markers q4 weeks</td>
                  <td className="px-4 py-3">Assessment + protocol</td>
                  <td className="px-4 py-3">Zero</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">PRP Therapy</td>
                  <td className="px-4 py-3">Platelet-rich plasma injection (3–5 sessions)</td>
                  <td className="px-4 py-3">Mild cases only; no Grade 3 data</td>
                  <td className="px-4 py-3">None standard</td>
                  <td className="px-4 py-3">₹15,000–40,000/session</td>
                  <td className="px-4 py-3">1–2 days</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Stem Cell Therapy</td>
                  <td className="px-4 py-3">Experimental cell transplant (unregulated in India)</td>
                  <td className="px-4 py-3">Unproven for OA reversal in controlled trials</td>
                  <td className="px-4 py-3">None standard</td>
                  <td className="px-4 py-3">₹2–5 lakhs</td>
                  <td className="px-4 py-3">1–2 weeks</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Knee Replacement</td>
                  <td className="px-4 py-3">Surgical implant</td>
                  <td className="px-4 py-3">N/A (replaces joint)</td>
                  <td className="px-4 py-3">N/A</td>
                  <td className="px-4 py-3">₹1.5–3 lakhs</td>
                  <td className="px-4 py-3">6–12 weeks</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">HA Injections</td>
                  <td className="px-4 py-3">Hyaluronic acid lubricant (3–5 weekly)</td>
                  <td className="px-4 py-3">No structural regeneration</td>
                  <td className="px-4 py-3">None</td>
                  <td className="px-4 py-3">₹8,000–15,000/session</td>
                  <td className="px-4 py-3">Minimal</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Cortisone</td>
                  <td className="px-4 py-3">Anti-inflammatory injection</td>
                  <td className="px-4 py-3">Accelerates cartilage loss</td>
                  <td className="px-4 py-3">None</td>
                  <td className="px-4 py-3">₹1,000–3,000</td>
                  <td className="px-4 py-3">Minimal</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">* OPTM data from internal clinical registry 2019–2024. Individual results vary. Grade 4 OA excluded from regeneration protocol.</p>
        </div>
      </section>

      {/* Voice Search Q&A */}
      <VoiceSearchQA
        qaPairs={[
          { question: "Can knee cartilage grow back naturally?", answer: "Cartilage has limited natural regenerative capacity, but Grade 1–3 damage can be repaired with the right biological environment. OPTM's phyto-molecular protocol provides Type II collagen precursors, proteoglycan modulators, and anti-inflammatory compounds that stimulate chondrocyte activity for measurable regrowth on MRI." },
          { question: "What biomarkers show cartilage breakdown?", answer: "CTX-II and COMP are the primary blood biomarkers of active cartilage degradation. OPTM's 60+ biomarker panel tracks these alongside IL-1β, TNF-α, IL-6, and MMP-3 to grade damage severity and monitor regeneration progress every 4 weeks." },
          { question: "What happens if you leave cartilage damage untreated?", answer: "Untreated cartilage damage progresses through worsening grades — from softening (Grade 1) to full-thickness defects (Grade 4). Each stage compounds joint deterioration, eventually leading to bone-on-bone osteoarthritis and the need for knee replacement. Early intervention preserves more joint surface." },
          { question: "Where can I get non-surgical cartilage repair near me?", answer: "OPTM Healthcare offers non-surgical cartilage repair at clinics in Delhi (South Extension, +91-89815-38811), Kolkata (Gariahat, +91-82769-95388), and Panchkula (+91-99886-23407). Book an assessment for biomarker-guided cartilage analysis and MRI review." },
          { question: "Is cartilage regeneration proven by MRI?", answer: "Yes. OPTM's clinical registry of 2,800+ patients shows mean cartilage thickness increase of +0.8mm at 12 months, with joint space widening in 72% of Grade 1–3 cases. Serial MRI at 6 and 12 months documents the trajectory alongside biomarker normalization." },
        ]}
      />

      <SpeakableSchema cssSelectors={[
        '.voice-answer',
        '.voice-snippet',
        '.quick-answer',
        '[data-speakable="true"]',
        '#voice-search-qa .voice-answer',
        '#quick-answers .voice-snippet'
      ]} />

      {/* FAQs - Using centralized FAQ data + page-specific */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {pageFaqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 flex justify-between items-center transition-colors">
                  {faq.q} <span className="text-red-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                <div hidden={openFaq !== i} className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Linking / Silo */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-gray-500 text-sm mb-4">Explore related guides</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "← All Knee Pain"], ["/knee-osteoarthritis", "Knee OA Treatment"], ["/knee-oa-reversal", "Reverse Knee OA"], ["/cartilage-regeneration-knee", "Cartilage Regeneration"], ["/knee-cartilage-repair", "Cartilage Repair"], ["/avoid-knee-replacement", "Avoid Knee Replacement"], ["/phytotherapy-knee-pain", "Phytotherapy Guide"], ["/regenerative-medicine", "Regenerative Medicine"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-red-50 text-red-700 rounded-full text-sm font-medium hover:bg-red-100 border border-red-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-rose-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">A Pothole in Cartilage Gets Wider If You Wait</h2>
          <p className="text-red-100 mb-8 text-lg">Grade 1–2 is the window. Assessment includes MRI review, 60+ biomarker panel (CTX-II, COMP, cytokines), and a written regeneration protocol.</p>
          <button onClick={() => setIsBookingModalOpen(true)} className="bg-white text-red-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-xl inline-flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Book My Cartilage Assessment
          </button>
          <p className="text-red-200 text-sm mt-4">Same-week appointments in Delhi, Kolkata & Panchkula. Call <a href="tel:+919555955595" className="underline font-semibold">+91-9555-9555-95</a></p>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}