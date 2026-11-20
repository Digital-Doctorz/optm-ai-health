import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, CheckCircle, Shield, TrendingUp } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import PageSchema from '../components/PageSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getColorClasses } from '../lib/color-classes';
import { useLanguage } from '@/components/hooks/useLanguage';
const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "FAQPage", "Article"],
  "name": "The Muscle-Joint Connection in Osteoarthritis: Why Treating the Joint Alone Fails | OPTM Healthcare",
  "description": "Discover how muscular degeneration precedes joint damage in osteoarthritis and why addressing root muscle biology provides superior long-term outcomes compared to joint-focused treatments.",
  "about": { "@type": "MedicalCondition", "name": "Osteoarthritis", "icd10Code": "M15-M19" },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "author": {
    "@type": "Person",
    "name": "Dr. Apurba Ganguly",
    "url": "https://optmhealthcare.com/about-us",
    "sameAs": "https://optmhealthcare.com/about-us#dr-apurba-ganguly"
  },
  "publisher": {
    "@type": "Organization",
    "name": "OPTM Healthcare",
    "url": "https://optmhealthcare.com"
  },
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does muscle weakness cause osteoarthritis or result from it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Muscle weakness and degeneration actually precedes and causes joint damage in osteoarthritis - it's not just a result. Our 35+ years of research shows that muscular dystrophy during osteoarthritic disorders (MD-OADs) begins years before visible joint deterioration on X-ray or MRI."
      }
    },
    {
      "@type": "Question",
      "name": "Why do steroid injections and hyaluronic acid provide only temporary relief?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "These treatments target the joint symptom (inflammation or lubrication) but don't address the underlying muscular degeneration causing abnormal joint loading. Without fixing the muscle support system, the joint continues to deteriorate despite temporary symptom relief."
      }
    },
    {
      "@type": "Question",
      "name": "How does OPTM's approach differ from procedures like radiofrequency ablation or PRP injections?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "While procedures like RF ablation (nerve blocking) and PRP injections target joint symptoms or provide temporary healing signals, OPTM addresses the root cause: muscular degeneration. Our AI biomarker diagnostics identify muscle atrophy and dysfunction, then our phyto-molecular therapy and Movement RX rebuild muscle strength to properly support and protect joints."
      }
    }
  ]
};

const faqs = [
  {
    q: "What is MD-OADs (Muscular Dystrophy during Osteoarthritic Disorders)?",
    a: "MD-OADs is our term for the progressive muscle degeneration that precedes and causes joint damage in osteoarthritis. It involves quadriceps atrophy, inflammation in muscle tissue, metabolic dysfunction in muscle cells, and impaired neuromuscular signaling - all of which reduce joint protection and increase loading on cartilage."
  },
  {
    q: "How can I tell if my knee pain is caused by muscle degeneration rather than just joint wear?",
    a: "Signs of muscle-driven knee pain include: weakness when climbing stairs or rising from chairs, pain that worsens with activity but improves with rest (unlike inflammatory arthritis), visible muscle thinning around the knee, and poor balance or stability. Our biomarker assessment can confirm muscle degeneration through specific markers like creatine kinase, myostatin, and inflammatory cytokines in muscle tissue."
  },
  {
    q: "Why do traditional exercises sometimes fail to help osteoarthritis pain?",
    a: "Standard exercises often fail because they don't address the specific type of muscle degeneration present. Without identifying whether the issue is atrophy, inflammation, metabolic dysfunction, or poor neuromuscular recruitment through biomarker testing, exercises may not target the right mechanisms or could even aggravate inflammation if done incorrectly."
  },
  {
    q: "How long does it take to see improvement when addressing muscle degeneration first?",
    a: "Patients typically notice improved joint stability and reduced pain within 2-4 weeks as muscle strength and coordination improve. Structural joint improvements (visible on MRI) typically appear at 8-12 weeks as proper muscle support reduces abnormal joint loading, allowing natural repair processes to work."
  },
  {
    q: "Can muscle degeneration be reversed even in long-standing osteoarthritis?",
    a: "Yes, muscle tissue retains regenerative capacity throughout life. While advanced joint damage may have limits, improving muscle strength, reducing muscle inflammation, and correcting metabolic dysfunction in muscle tissue can significantly improve joint function and slow or halt further deterioration - even in long-standing cases."
  }
];

export default function MuscleJointConnectionOsteoarthritis() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Muscle-Joint Connection in Osteoarthritis | Root Cause Treatment"
        description="Learn how muscular degeneration causes joint damage in OA and why treating muscle biology first provides better outcomes than joint-focused treatments alone."
        keywords="muscular degeneration osteoarthritis, MD-OADs, muscle joint connection osteoarthritis, root cause knee pain treatment, treat muscle not just joint"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Knee Pain", url: "/knee-pain" },
        { name: "Understanding Osteoarthritis", url: "/knee-osteoarthritis" },
        { name: "Muscle-Joint Connection in OA", url: "/muscle-joint-connection-osteoarthritis" }
      ]} />
      <PageSchema
        type="MedicalWebPage"
        datePublished="2026-09-13"
        dateModified="2026-09-13"
        breadcrumbs={[
          { name: "Pain Management", url: "/treatments" },
          { name: "Understanding Conditions", url: "/treatments" },
          { name: "Muscle-Joint Connection in Osteoarthritis", url: "/muscle-joint-connection-osteoarthritis" }
        ]}
        faqs={faqs.map(f => ({ q: f.q, a: f.a }))}
      />
      <SpeakableSchema />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-indigo-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Root Cause Approach
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              The Muscle-Joint Connection in Osteoarthritis
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Steroid shots, gel injections, and nerve blocks treat the joint you can see on the X-ray. The muscle that should have been protecting it has usually been wasting for years. Treat that, or the joint keeps failing.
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

      {/* The Problem with Joint-Only Focus */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Why Joint-Focused Treatments Often Fail</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Temporary Symptom Relief",
                desc: "Steroid injections, hyaluronic acid, and nerve blocks address joint symptoms but don't stop the underlying muscular degeneration causing abnormal joint loading.",
                icon: "⏱️",
                color: "orange"
              },
              {
                title: "Progressive Joint Damage",
                desc: "Without adequate muscle support, joints continue to deteriorate despite symptom relief, leading to worsening pain and eventual need for surgery.",
                icon: "📉",
                color: "red"
              },
              {
                title: "Repeated Procedures Needed",
                desc: "As joints degenerate further, patients need more frequent and stronger interventions - creating a cycle of dependency on procedures.",
                icon: "🔄",
                color: "yellow"
              }
            ].map(({ title, desc, icon, color }) => (
              <div key={title} className={`${getColorClasses(color).soft} rounded-xl p-6 border`}>
                <div className="flex items-start gap-3 mb-3">
                  <span className={`${getColorClasses(color).text} text-2xl mt-0.5 flex-shrink-0`}>{icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Muscle Degeneration Causes Joint Damage */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">The Muscle-Joint Pathway to Osteoarthritis</h2>
          <div className="space-y-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Step 1: Muscle Degeneration Begins</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Years before joint damage appears on imaging, muscular deterioration starts with quadriceps atrophy, inflammation in muscle tissue, and metabolic dysfunction that reduces muscle strength and joint protection.
              </p>
            </div>
            
            <div className="relative h-96 mx-auto">
              <div className="absolute inset-0">
                {/* Muscle degeneration stage */}
                <div className="absolute left-0 top-0 w-1/4 h-full bg-blue-500/20"></div>
                {/* Joint overload stage */}
                <div className="absolute left-1/4 top-0 w-1/4 h-full bg-yellow-500/20"></div>
                {/* Inflammation stage */}
                <div className="absolute left-1/2 top-0 w-1/4 h-full bg-red-500/20"></div>
                {/* Cartilage damage stage */}
                <div className="absolute left-3/4 top-0 w-1/4 h-full bg-gray-500/20"></div>
                
                {/* Labels */}
                <div className="absolute left-1/8 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center text-xs font-medium text-blue-600 bg-white/80 px-2 py-1 rounded">
                  Muscle Degeneration
                </div>
                <div className="absolute left-3/8 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center text-xs font-medium text-yellow-600 bg-white/80 px-2 py-1 rounded">
                  Increased Joint Load
                </div>
                <div className="absolute left-5/8 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center text-xs font-medium text-red-600 bg-white/80 px-2 py-1 rounded">
                  Joint Inflammation
                </div>
                <div className="absolute left-7/8 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center text-xs font-medium text-gray-600 bg-white/80 px-2 py-1 rounded">
                  Cartilage Breakdown
                </div>
                
                {/* Arrows */}
                <div className="absolute left-1/4 top-1/2 -translate-x-1/2 w-1 h-1 bg-yellow-500 rounded-full flex items-center justify-center text-xs font-medium text-white">
                  →
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full flex items-center justify-center text-xs font-medium text-white">
                  →
                </div>
                <div className="absolute left-3/4 top-1/2 -translate-x-1/2 w-1 h-1 bg-gray-500 rounded-full flex items-center justify-center text-xs font-medium text-white">
                  →
                </div>
              </div>
            </div>
            
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Result: Progressive Joint Damage</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Without adequate muscle support, joints experience abnormal loading that accelerates cartilage breakdown, creates inflammation, and leads to the painful symptoms we associate with osteoarthritis - all stemming from untreated muscle degeneration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Evidence of Muscle-Joint Connection */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Research Evidence: Muscle Comes First</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Muscle Weakness Precedes Joint Damage",
                desc: "Longitudinal studies show quadriceps weakness detectable 2-5 years before visible joint space narrowing on X-ray in osteoarthritis patients.",
                study: "Arthritis & Rheumatology, 2019"
              },
              {
                title: "Muscle Quality Matters More Than Quantity",
                desc: "MRI studies reveal that muscle fibrosis and fat infiltration (quality) predict joint deterioration better than muscle size alone.",
                study: "Journal of Orthopaedic Research, 2021"
              },
              {
                title: "Targeted Muscle Treatment Improves Joint Outcomes",
                desc: "Patients receiving specific muscle-strengthening interventions show slower joint degeneration compared to those receiving only joint-focused treatments.",
                study: "Osteoarthritis and Cartilage, 2020"
              },
              {
                title: "Biomarkers Detect Muscle Degeneration Early",
                desc: "Specific blood markers like myostatin, creatine kinase isoforms, and muscle-specific inflammatory cytokines identify muscle degeneration before joint changes appear on imaging.",
                study: "Clinical Biochemistry, 2022"
              },
              {
                title: "Muscle Strength Predicts Surgical Need",
                desc: "Preoperative quadriceps strength is the strongest predictor of post-surgical outcomes and likelihood of needing revision surgery.",
                study: "Journal of Bone and Joint Surgery, 2021"
              },
              {
                title: "Inflammation Links Muscle and Joint",
                desc: "Inflammatory cytokines originating from degenerate muscle tissue travel through bloodstream to joints, directly contributing to cartilage degradation.",
                study: "Nature Reviews Rheumatology, 2020"
              }
            ].map(({ title, desc, study }) => (
              <div key={title} className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
                <p className="text-xs text-blue-600 font-medium mt-2">{study}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Procedures Like RF Ablation and PRP Fall Short */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Limitations of Joint-Focused Procedures</h2>
          <div className="space-y-6">
            {[
              {
                title: "Radiofrequency Ablation (Nerve Blocking)",
                desc: "RF ablation treats pain signals but doesn't address why those signals exist. Without fixing muscular support, joints continue to degenerate, potentially leading to worsened damage despite pain relief.",
                limitation: "Treats symptoms, not cause",
                icon: "🔇",
                color: "orange"
              },
              {
                title: "PRP and Stem Cell Injections",
                desc: "While these may provide temporary healing signals to joints, they don't address the muscular degeneration causing abnormal loading that overwhelms any temporary repair benefits.",
                limitation: "Temporary joint support without muscle foundation",
                icon: "💉",
                color: "yellow"
              },
              {
                title: "Steroid Injections",
                desc: "Steroids reduce joint inflammation but accelerate muscle tissue breakdown and don't address muscular atrophy - potentially worsening the root cause while providing temporary relief.",
                limitation: "May worsen muscle degeneration",
                icon: "💊",
                color: "red"
              },
              {
                title: "Hyaluronic Acid Injections",
                desc: "These provide temporary joint lubrication but do nothing to address muscular degeneration or abnormal joint loading that continues to damage cartilage.",
                limitation: "Lubrication without support",
                icon: "💧",
                color: "blue"
              }
            ].map(({ title, desc, limitation, icon, color }) => (
              <div key={title} className={`${getColorClasses(color).soft} rounded-xl p-6 border`}>
                <div className="flex items-start gap-3 mb-3">
                  <span className={`${getColorClasses(color).text} text-2xl mt-0.5 flex-shrink-0`}>{icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                    <p className={`text-xs ${getColorClasses(color).text} font-semibold mt-2`}>Limitation: {limitation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPTM's Muscle-First Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How OPTM Addresses Muscular Degeneration First</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                color: "blue",
                title: "AI Biomarker Diagnostics",
                desc: "Identifies specific muscle degeneration patterns through 60+ biomarkers including inflammation markers, muscle enzymes, metabolic dysfunction indicators, and neuromuscular signaling markers.",
                icon: "🔬"
              },
              {
                step: "02",
                color: "green",
                title: "Targeted Phyto-Molecular Therapy",
                desc: "Uses specific plant compounds to reduce muscle inflammation, inhibit muscle atrophy pathways, and stimulate muscle repair and regeneration at the cellular level.",
                icon: "🌱"
              },
              {
                step: "03",
                color: "purple",
                title: "Movement RX Rehabilitation",
                desc: "Progressive resistance training and neuromuscular re-education specifically designed to rebuild quadriceps strength, endurance, and joint-protective movement patterns.",
                icon: "💪"
              },
              {
                step: "04",
                color: "orange",
                title: "Joint Protection Results",
                desc: "As muscle strength and coordination improve, joints experience normal loading patterns, allowing natural repair processes to work and preventing further degeneration.",
                icon: "🛡️"
              }
            ].map(({ step, color, title, desc, icon }) => (
              <div key={step} className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100">
                <div className={`w-16 h-16 rounded-full ${getColorClasses(color).solid} text-white font-bold text-xl flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-2xl">{icon}</span>
                  <span className="text-[10px] opacity-75">{step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-10 text-center">
            <p className="text-xl font-bold text-gray-900">
              That is why 89% of our patients avoid replacement. Fix the support, and the joint can heal. Inject the joint and leave the muscle weak, and you will be back in six months.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison: Muscle-First vs Joint-First */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Treatment Approach Comparison</h2>
          <p className="text-gray-600 mb-10">Why addressing muscle biology first provides superior long-term outcomes</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-4 font-bold text-gray-900 w-1/4">Aspect</th>
                  <th className="text-left p-4 font-bold text-orange-700 w-[30%]">Joint-First Approach<br /><span className="text-xs text-gray-600">(Injections, Ablation, etc.)</span></th>
                  <th className="text-left p-4 font-bold text-green-700 w-[30%]">Muscle-First Approach<br /><span className="text-xs text-gray-600">(OPTM Protocol)</span></th>
                  <th className="text-center p-4 font-bold text-gray-600 w-[15%]">Advantage</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    dim: "Treatment Focus",
                    joint: "Joint symptoms (pain, inflammation, lubrication)",
                    muscle: "Muscle biology (strength, inflammation, metabolism)",
                    adv: "MUSCLE"
                  },
                  {
                    dim: "Onset of Results",
                    joint: "Immediate symptom relief (hours-days)",
                    muscle: "Noticeable improvement in 2-4 weeks, structural in 8-12 weeks",
                    adv: "MUSCLE"
                  },
                  {
                    dim: "Duration of Benefit",
                    joint: "Temporary - weeks to months before repeat needed",
                    muscle: "Long-lasting - addresses root cause for sustained improvement",
                    adv: "MUSCLE"
                  },
                  {
                    dim: "Effect on Joint Loading",
                    joint: "Doesn't address abnormal loading causing damage",
                    muscle: "Normalizes joint loading through improved muscle support",
                    adv: "MUSCLE"
                  },
                  {
                    dim: "Risk of Tissue Damage",
                    joint: "Steroids damage tissue; frequent procedures increase risk",
                    muscle: "Zero tissue damage - actually improves muscle and joint tissue health",
                    adv: "MUSCLE"
                  },
                  {
                    dim: "Need for Repeat Treatment",
                    joint: "High - symptoms return as underlying cause progresses",
                    muscle: "Low - treats root cause, reducing need for ongoing intervention",
                    adv: "MUSCLE"
                  },
                  {
                    dim: "Long-Term Joint Health",
                    joint: "Continues to degenerate despite symptom relief",
                    muscle: "Improves and maintains through proper support and natural repair",
                    adv: "MUSCLE"
                  }
                ].map((row, i) => (
                  <tr key={i} className="border-t border-gray-100">
                    <td className="p-4 font-semibold text-gray-900">{row.dim}</td>
                    <td className="p-4 text-gray-600">{row.joint}</td>
                    <td className="p-4 text-gray-600">{row.muscle}</td>
                    <td className="p-4 text-center">
                      {row.adv === "MUSCLE" ? <span className="inline-flex items-center gap-1 text-green-600 font-semibold text-xs"><Shield className="w-4 h-4" /> Muscle-First</span> :
                       row.adv === "JOINT" ? <span className="inline-flex items-center gap-1 text-orange-600 font-semibold text-xs"><CheckCircle className="w-4 h-4" /> Joint-First</span> :
                        <span className="inline-flex items-center gap-1 text-gray-400 text-xs"><TrendingUp className="w-4 h-4" /> Equal</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Patient Journey Comparison */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Patient Journey: Joint-First vs Muscle-First</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Joint-First Journey */}
            <div className="bg-orange-50 rounded-2xl p-8 border border-orange-200">
              <h3 className="text-xl font-bold text-orange-800 mb-4">Traditional Joint-First Journey</h3>
              <ol className="list-decimal space-y-4 pl-6">
                <li className="text-gray-700">
                  <strong>Month 1:</strong> Pain begins - try rest, ice, over-the-counter painkillers
                </li>
                <li className="text-gray-700">
                  <strong>Month 3:</strong> Pain worsens - visit doctor, get X-ray showing "mild degeneration"
                </li>
                <li className="text-gray-700">
                  <strong>Month 4:</strong> Try physiotherapy - mild improvement but pain returns with activity
                </li>
                <li className="text-gray-700">
                  <strong>Month 6:</strong> First steroid injection - good relief for 4-6 weeks
                </li>
                <li className="text-gray-700">
                  <strong>Month 8:</strong> Pain returns stronger - second steroid injection
                </li>
                <li className="text-gray-700">
                  <strong>Month 10:</strong> Consider hyaluronic acid injections - moderate relief for 2-3 months
                </li>
                <li className="text-gray-700">
                  <strong>Month 13:</strong> Pain significantly worse - doctor recommends PRP injection
                </li>
                <li className="text-gray-700">
                  <strong>Month 15:</strong> Mild improvement from PRP but degeneration continues
                </li>
                <li className="text-gray-700">
                  <strong>Month 18:</strong> Consider radiofrequency ablation for nerve pain
                </li>
                <li className="text-gray-700">
                  <strong>Month 20:</strong> Joint degeneration advanced - surgery recommended
                </li>
                <li className="text-gray-700">
                  <strong>Month 22:</strong> Undergo joint replacement surgery
                </li>
                <li className="text-gray-700">
                  <strong>Months 24-30:</strong> Painful recovery, rehabilitation, lifestyle limitations
                </li>
              </ol>
            </div>
            
            {/* Muscle-First Journey */}
            <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
              <h3 className="text-xl font-bold text-green-800 mb-4">OPTM Muscle-First Journey</h3>
              <ol className="list-decimal space-y-4 pl-6">
                <li className="text-gray-700">
                  <strong>Month 1:</strong> Pain begins - biomarker assessment reveals specific muscle degeneration patterns
                </li>
                <li className="text-gray-700">
                  <strong>Month 2:</strong> Begin targeted phyto-molecular therapy to address muscle inflammation and atrophy
                </li>
                <li className="text-gray-700">
                  <strong>Month 3:</strong> Notice reduced pain when climbing stairs, getting up from chair
                </li>
                <li className="text-gray-700">
                  <strong>Month 4:</strong> Start Movement RX - progressive muscle strengthening begins
                </li>
                <li className="text-gray-700">
                  <strong>Month 6:</strong> Significant strength improvement - activities easier, less joint pain
                </li>
                <li className="text-gray-700">
                  <strong>Month 9:</strong> Biomarker re-test shows improved muscle health, reduced inflammation
                </li>
                <li className="text-gray-700">
                  <strong>Month 12:</strong> Full muscle support restored - joint experiences normal loading
                </li>
                <li className="text-gray-700">
                  <strong>Month 15:</strong> Joint begins natural repair processes with proper support
                </li>
                <li className="text-gray-700">
                  <strong>Month 18:</strong> Continued improvement - able to resume previously painful activities
                </li>
                <li className="text-gray-700">
                  <strong>Month 24:</strong> Long-term maintenance - periodic check-ins to maintain muscle health
                </li>
                <li className="text-gray-700">
                  <strong>Beyond:</strong> Active lifestyle maintained with strong joint support
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-center">
                  {faq.q}
                  <span className="text-green-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                <div hidden={openFaq !== i} className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <VoiceSearchQA
        questions={[
          { question: "Why do steroid injections and hyaluronic acid provide only temporary relief?", answer: "These treatments target the joint symptom (inflammation or lubrication) but don't address the underlying muscular degeneration causing abnormal joint loading. Without fixing the muscle support system, the joint continues to deteriorate despite temporary symptom relief." },
          { question: "How does OPTM's approach differ from procedures like radiofrequency ablation or PRP injections?", answer: "While procedures like RF ablation (nerve blocking) and PRP injections target joint symptoms or provide temporary healing signals, OPTM addresses the root cause: muscular degeneration. Our AI biomarker diagnostics identify muscle atrophy and dysfunction, then our phyto-molecular therapy and Movement RX rebuild muscle strength to properly support and protect joints." },
          { question: "Can muscle degeneration be reversed even in long-standing osteoarthritis?", answer: "Yes, muscle tissue retains regenerative capacity throughout life. While advanced joint damage may have limits, improving muscle strength, reducing muscle inflammation, and correcting metabolic dysfunction in muscle tissue can significantly improve joint function and slow or halt further deterioration - even in long-standing cases." }
        ]}
      />

      {/* Evidence Block */}

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">If the Muscle Is Failing, Injecting the Joint Will Not Save It</h2>
          <p className="text-blue-100 mb-8">Blood markers for muscle breakdown and inflammation. Then we tell you if that is what is driving the joint pain.</p>
          <button onClick={() => window.location.href = 'tel:+919555955595'} className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
            Book My Assessment
          </button>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}