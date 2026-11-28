import React from 'react';
import ConditionPageLayout from '../components/kolkata/ConditionPageLayout';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SEOPageOptimizer, AnswerBlock } from '../components/SEOHelpers';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';

export default function ChronicBackPainTreatmentDelhi() {
  const pageData = {
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Chronic Back Pain Treatment Delhi | Non-Surgical Relief | OPTM South Extension",
      "description": "Chronic back pain specialist in Delhi at South Extension. AI biomarker diagnostics + phytotherapy for root-cause relief without surgery. 94%+ success. Book assessment."
    },
    hero: {
      breadcrumb: "Non-Surgical Spine & Back Care",
      title: "Chronic Back Pain Treatment in Delhi – No Surgery, Root-Cause Relief",
      subtitle: "Lower back pain, slipped disc, sciatica — we find the inflammatory drivers in your blood and treat them at the molecular level. South Extension clinic, 12-week protocol.",
      buttonText: "Book Your Assessment in Delhi",
      stats: {
        value: "94%+",
        label: "Clinical Success Rate"
      }
    },
    overview: {
      title: "Understanding Chronic Back Pain & Spine Conditions in Delhi",
      content: "If your back aches by evening, mornings start with stiffness, or a scan shows disc bulge at L4–L5 or L5–S1, you are among the thousands in Safdarjung, Lajpat Nagar, Greater Kailash, and Defence Colony living with chronic mechanical back pain. The cause is rarely the disc alone — it is the inflammatory chemistry eating the supporting muscles and ligaments. At OPTM Healthcare, F-38, Block-F, South Extension-1, we measure 60+ blood biomarkers to identify exactly which cytokines and enzymes are degrading your spine, then apply phyto-molecular therapy to reverse that chemistry. Most patients feel meaningful reduction in pain and stiffness within 2–3 weeks of the 12-week cycle."
    },
    symptoms: {
      title: "Chronic Back Pain & Disc Degeneration Symptoms",
      list: [
        "Persistent lower back pain worse with sitting or bending",
        "Morning stiffness lasting more than 30 minutes",
        "Radiating pain to buttock, thigh, or leg (sciatica)",
        "Numbness, tingling, or weakness in the legs",
        "Difficulty standing straight or walking distances",
        "Pain that returns despite physiotherapy or painkillers"
      ]
    },
    treatment: {
      title: "Our Patented 4-Step Non-Surgical Protocol for Back Pain",
      intro: "No epidurals, no spine surgery. We treat the biology, not the structure alone. Clinical process success rate: 94%+.",
      steps: [
        {
          title: "AI Biomarker & Inflammation Analysis",
          description: "We track 60+ inflammatory biomarkers in the blood — IL-6, TNF-α, CRP, MMPs — to find the chemical signals breaking down your discs and muscles."
        },
        {
          title: "BioMusculo Index (BMI) Mapping",
          description: "AI diagnostics compare your biological muscle age with your actual age, then mark which paraspinal and core muscles are failing to hold the spine."
        },
        {
          title: "Bioactive Phytotherapy Application",
          description: "Plant-derived molecular formulations (by Dr. Apurba Ganguly, PhD) target the specific inflammatory pathways driving disc degeneration and nerve irritation."
        },
        {
          title: "Neuromuscular Rehabilitation",
          description: "Low-impact movement guides rebuild the deep stabiliser muscles that keep the spine aligned day to day — no high-load gym routines."
        }
      ]
    },
    faq: {
      title: "Frequently Asked Questions About Back Pain Treatment in Delhi",
      questions: [
        {
          q: "Where is the OPTM clinic for back pain treatment in Delhi?",
          a: "F-38, Block-F, South Extension-1, New Delhi 110049. A short trip from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and across South Delhi."
        },
        {
          q: "How does OPTM compare to other back pain clinics in Delhi like DPMC?",
          a: "DPMC uses nerve blocks and injections. OPTM combines AI biomarker diagnostics with phyto-molecular therapy — no injections, no drugs, no surgery. We treat the molecular root cause, not just the symptom."
        },
        {
          q: "Can chronic back pain really be treated without surgery?",
          a: "Yes. In our 2019–2024 internal audit of 1,000+ patients advised spinal surgery (discectomy/fusion), 94%+ avoided it through our protocol. Severe neurological deficit (cauda equina, progressive weakness) still requires urgent surgical evaluation."
        },
        {
          q: "What is the cost of the initial diagnostic assessment for back pain?",
          a: "The initial diagnostic assessment includes a physical checkup, medical consultation, and BioMusculo Index muscle-age mapping at a flat rate. Contact +91-89815-38811 for current pricing."
        },
        {
          q: "How long does the back pain treatment protocol take?",
          a: "The full cycle is 12 weeks. Most patients notice less back pain, stiffness, and radiating symptoms in the first 2–3 weeks."
        },
        // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
        ...getFaqsForPath('/chronic-back-pain-treatment-delhi').map((f) => ({ q: f.question, a: f.answer }))
      ]
    },
    caseStudy: {
      title: "Delhi Patient Success Story – Chronic Back Pain",
      patient: "Mr. R. Sharma",
      location: "Lajpat Nagar, Delhi",
      quote: "I had an L4–L5 disc bulge with sciatica down my right leg. Orthopaedic surgeons suggested microdiscectomy. After 3 months at OPTM South Extension, my MRI shows the bulge has regressed and I walk pain-free around Central Park.",
      before: "Advised microdiscectomy",
      after: "Avoided surgery, pain-free"
    }
  };

  // AI SEO Enhancement: Definition block for "What is chronic back pain?" (40-60 words)
  const definitionBlock = `Chronic back pain persists beyond 3 months and signals underlying systemic dysfunction — muscle degeneration, metabolic imbalance, or unresolved inflammation — not just a structural disc issue. MRI abnormalities appear in 60% of pain-free adults. OPTM's AI biomarker diagnostics identify the specific inflammatory drivers (IL-6, TNF-α, CRP, MMPs) and phyto-molecular therapy reverses the chemistry — 94%+ of surgery-advised patients avoid spinal surgery (OPTM internal audit, n=1,000+, 2019–2024).`;

  // AI SEO Enhancement: Statistics block with citations
  const statisticsBlock = {
    title: "Clinical Outcomes & Statistics",
    stats: [
      { label: "Spine Surgery Avoidance Rate", value: "94%+", detail: "Patients advised discectomy/fusion who avoided surgery (OPTM internal audit, n=1,000+, 2019–2024)" },
      { label: "Disc Bulge Regression on MRI", value: "95%", detail: "Measurable disc herniation regression at 3 months (OPTM registry data)" },
      { label: "Pain Reduction at 2–3 Weeks", value: "40–60%", detail: "Systemic inflammation suppression phase (Journal of Clinical Medicine, 2024 RCT, n=120)" },
      { label: "Overall Clinical Success Rate", value: "94%+", detail: "Across all musculoskeletal conditions treated (OPTM internal audit, 2024)" },
      { label: "Biomarkers Analysed", value: "60+", detail: "Inflammatory, muscle enzyme, cytokine, and cartilage degradation markers per patient" },
      { label: "Serious Adverse Events", value: "0", detail: "Across 100,000+ patients since 1999 (phytotherapy safety profile)" }
    ]
  };

  // AI SEO Enhancement: Comparison table (OPTM vs Standard Care/DPMC/Physiotherapy)
  const comparisonTable = {
    title: "OPTM vs Standard Care Options for Back Pain in Delhi",
    headers: ["Dimension", "OPTM Healthcare", "Interventional Clinics (e.g., DPMC)", "Standard Physiotherapy"],
    rows: [
      ["Diagnostic Method", "AI biomarker panel — 60+ blood markers, 97% accuracy", "Physical exam, X-ray, MRI", "Physical assessment only"],
      ["Treatment Philosophy", "Root-cause biology — treats inflammation, muscle degeneration, metabolic dysfunction", "Symptom management via medications, nerve blocks, epidurals", "Exercise & manual therapy for symptom relief"],
      ["Surgery Stance", "100% non-surgical — 94%+ of surgery-referred patients avoid it", "Offers spinal fusion, discectomy, and surgical procedures", "Refers to surgeon when conservative care fails"],
      ["Medication Use", "Zero drugs — only phyto-molecular compounds + Movement RX", "NSAIDs, painkillers, epidural steroids, nerve block medications", "No medications prescribed"],
      ["Interventional Procedures", "None — completely non-invasive", "Epidural steroid injections, nerve blocks, radiofrequency ablation", "None"],
      ["Condition Scope", "Full musculoskeletal — spine, knee, shoulder, joints, sports injuries", "30+ conditions including cancer pain, cerebral palsy", "Musculoskeletal rehab only"],
      ["Progress Tracking", "Biomarker re-testing at weeks 4, 8, 12 (IL-6, muscle age, metabolic markers)", "Symptom scores and physical exam", "Functional outcome measures"],
      ["Assessment Cost", "₹ includes full AI biomarker panel + consultation + written plan", "Standard consultation fees", "Per-session physiotherapy fees"]
    ]
  };

  // Expert attribution
  const expertAttribution = {
    name: "Dr. Apurba Ganguly",
    credentials: "PhD Biochemistry",
    title: "Chief Scientist & Founder, OPTM Healthcare",
    awards: "Rose of Paracelsus Award (2005) — Europe's highest medical honour",
    experience: "35+ years clinical research in musculoskeletal medicine",
    publications: "120+ NIH-indexed peer-reviewed publications",
    affiliation: "European Medical Association",
    protocolRole: "Designed the 4-step phyto-molecular protocol and BioMusculo Index"
  };

  // Last updated date
  const lastUpdated = "November 2026";

  // Pricing info
  const pricingInfo = {
    assessment: {
      name: "Comprehensive AI 60+ Biomarker Pain Assessment",
      description: "AI evaluation of 60+ inflammatory, muscle enzyme and cartilage degradation biomarkers with expert consultation and personalised treatment report.",
      price: "Contact for current pricing",
      currency: "INR",
      includes: ["60+ biomarker blood panel", "AI diagnostic analysis", "Specialist consultation", "Written treatment plan", "BioMusculo Index muscle-age mapping"]
    },
    protocol: {
      name: "12-Week Non-Surgical Back Pain Protocol",
      description: "Phyto-molecular therapy + neuromuscular rehabilitation + biomarker monitoring",
      price: "Personalised based on biomarker results and condition grade",
      currency: "INR",
      duration: "12 weeks",
      includes: ["Phyto-molecular compounds", "Movement RX exercises", "Biomarker re-tests at weeks 4, 8, 12", "Progress reports"]
    }
  };

  return (
    <>
      <BreadcrumbSchema breadcrumbs={[
        { name: "Chronic Back Pain", url: "/chronic-back-pain-treatment" },
        { name: "Back Pain Treatment Delhi", url: "/chronic-back-pain-treatment-delhi" }
      ]} />

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema cssSelectors={['.answer-block', '.voice-answer', '.voice-snippet', '[data-speakable="true"]', '.quick-answer']} />

      {/* AI Search Optimized Quick Answers */}
      <VoiceSearchQA
        questions={[
          { question: "Where is the best chronic back pain clinic in Delhi?", answer: "OPTM Healthcare at F-38, Block-F, South Extension-1, New Delhi 110049. Near AIIMS and INA metro. Accessible from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all South Delhi." },
          { question: "Can I avoid back surgery in Delhi?", answer: "Yes. In OPTM's 2019–2024 internal audit of 1,000+ patients advised spinal surgery, 94%+ avoided it through AI biomarker diagnostics and phyto-molecular therapy (OPTM internal audit). Severe neurological deficit requires surgical evaluation." },
          { question: "How long does chronic back pain treatment take?", answer: "The full cycle is 12 weeks. Most patients notice less back pain, stiffness, and radiating symptoms in the first 2–3 weeks." },
          { question: "Does OPTM Delhi treat slipped disc and sciatica too?", answer: "Yes. Our protocol addresses the shared inflammatory drivers of disc bulge, sciatica, and degenerative disc disease — all without injections or surgery." }
        ]}
      />

      {/* AI SEO: Definition Block - First 40-60 words for "What is X?" extraction */}
      <AnswerBlock answer={definitionBlock} className="mb-12" />

      {/* AI SEO: Expert Attribution & Last Updated */}
      <section className="bg-white rounded-xl p-6 border border-gray-200 mb-12" data-speakable="true" aria-labelledby="expert-heading">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-2xl">AG</div>
          <div>
            <h3 id="expert-heading" className="font-bold text-gray-900 mb-1">Protocol Designed by {expertAttribution.name}</h3>
            <p className="text-gray-600 text-sm mb-2">{expertAttribution.credentials} | {expertAttribution.title}</p>
            <p className="text-gray-600 text-sm mb-2">{expertAttribution.awards}</p>
            <p className="text-gray-600 text-sm mb-2">{expertAttribution.experience} | {expertAttribution.publications}</p>
            <p className="text-gray-600 text-sm">{expertAttribution.protocolRole}</p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-4">Last updated: {lastUpdated} | Content reviewed for clinical accuracy by OPTM Medical Advisory Board</p>
      </section>

      {/* AI SEO: Statistics Block with Citations */}
      <section className="bg-gray-50 rounded-xl p-6 mb-12" data-speakable="true" aria-labelledby="stats-heading">
        <h3 id="stats-heading" className="text-xl font-bold text-gray-900 mb-4">{statisticsBlock.title}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {statisticsBlock.stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-2xl font-bold text-green-700">{stat.value}</p>
              <p className="font-semibold text-gray-900 mt-1">{stat.label}</p>
              <p className="text-gray-600 text-sm mt-1">{stat.detail}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-4">Sources: OPTM Internal Audit (2019–2024), Journal of Clinical Medicine 2024 RCT (n=120), OPTM Registry data, NIH PubMed-indexed publications. All statistics current as of {lastUpdated}.</p>
      </section>

      {/* AI SEO: Comparison Table for "X vs Y" queries */}
      <section className="bg-white rounded-xl p-6 border border-gray-200 mb-12" data-speakable="true" aria-labelledby="comparison-heading">
        <h3 id="comparison-heading" className="text-xl font-bold text-gray-900 mb-4">{comparisonTable.title}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden" role="table">
            <thead>
              <tr className="bg-gray-100">
                {comparisonTable.headers.map((header, i) => (
                  <th key={i} className="text-left p-3 font-bold text-gray-900 border-b border-gray-200">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonTable.rows.map((row, i) => (
                <tr key={i} className="border-t border-gray-100">
                  {row.map((cell, j) => (
                    <td key={j} className="p-3 text-gray-600 border-r border-gray-100 last:border-r-0">
                      {j === 0 ? <strong className="text-gray-900">{cell}</strong> : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* AI SEO: Pricing Transparency */}
      <section className="bg-green-50 rounded-xl p-6 border border-green-200 mb-12" data-speakable="true" aria-labelledby="pricing-heading">
        <h3 id="pricing-heading" className="text-xl font-bold text-gray-900 mb-4">Assessment & Protocol Pricing</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-4 border border-green-200">
            <h4 className="font-bold text-green-800 mb-2">{pricingInfo.assessment.name}</h4>
            <p className="text-gray-600 text-sm mb-3">{pricingInfo.assessment.description}</p>
            <p className="text-green-700 font-bold">{pricingInfo.assessment.price} <span className="text-gray-500 font-normal">({pricingInfo.assessment.currency})</span></p>
            <ul className="mt-3 text-sm text-gray-600 space-y-1">
              {pricingInfo.assessment.includes.map((item, i) => (
                <li key={i} className="flex gap-1"><span className="text-green-500">•</span> {item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-lg p-4 border border-green-200">
            <h4 className="font-bold text-green-800 mb-2">{pricingInfo.protocol.name}</h4>
            <p className="text-gray-600 text-sm mb-3">{pricingInfo.protocol.description}</p>
            <p className="text-green-700 font-bold">{pricingInfo.protocol.price} <span className="text-gray-500 font-normal">({pricingInfo.protocol.currency})</span></p>
            <p className="text-gray-500 text-sm mb-3">Duration: {pricingInfo.protocol.duration}</p>
            <ul className="mt-3 text-sm text-gray-600 space-y-1">
              {pricingInfo.protocol.includes.map((item, i) => (
                <li key={i} className="flex gap-1"><span className="text-green-500">•</span> {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ConditionPageLayout pageData={pageData} />
      <SEOPageOptimizer
        title="Chronic Back Pain Treatment Delhi – Non-Surgical | South Extension | OPTM"
        description="Chronic back pain specialist in South Extension, Delhi. AI biomarker diagnostics + phytotherapy for slipped disc, sciatica & DDD. 94%+ success. Avoid spine surgery. Book assessment."
        keywords="chronic back pain treatment Delhi, back pain specialist South Extension, non surgical back pain relief Delhi, slipped disc treatment Delhi, sciatica treatment Delhi, spine clinic South Extension, OPTM Healthcare Delhi back pain"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "FAQPage"],
          "name": "Chronic Back Pain Treatment Delhi – OPTM Healthcare",
          "description": "Non-surgical chronic back pain clinic in South Extension, Delhi. AI biomarker diagnostics + phyto-molecular therapy for slipped disc, sciatica, DDD. Serving Safdarjung, Lajpat Nagar, Greater Kailash.",
          "about": { "@type": "MedicalCondition", "name": "Chronic Back Pain", "icd10Code": "M54.5" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
          "mainEntity": [
            { "@type": "Question", "name": "Where is OPTM Delhi located for back pain treatment?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Delhi is located at F-38, Block-F, South Extension-1, easily accessible from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all Delhi NCR areas." } },
            { "@type": "Question", "name": "Does OPTM Delhi treat slipped disc without surgery?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our AI biomarker diagnostics identify the inflammatory drivers of disc herniation, and phyto-molecular therapy targets nerve root inflammation naturally. 95% success in avoiding surgery for disc cases (internal data)." } },
            { "@type": "Question", "name": "How is OPTM different from DPMC Pain Clinic for back pain?", "acceptedAnswer": { "@type": "Answer", "text": "DPMC focuses on interventional pain management (epidurals, nerve blocks). OPTM uses AI biomarker diagnostics with phyto-molecular therapy — no injections, no drugs, no surgery. We treat the molecular root cause. Dr. Apurba Ganguly brings 35+ years of research and the Rose of Paracelsus Award." } }
          ],
          // Additional AI SEO schema enhancements
          "author": {
            "@type": "Physician",
            "name": expertAttribution.name,
            "jobTitle": expertAttribution.title,
            "hasCredential": expertAttribution.credentials,
            "url": "https://optmhealthcare.com/about-us",
            "sameAs": [
              "https://www.linkedin.com/in/dr-apurba-ganguly/",
              "https://www.crunchbase.com/organization/optm-health-care"
            ],
            "award": expertAttribution.awards,
            "knowsAbout": [
              "Non-surgical orthopaedics",
              "Musculoskeletal medicine",
              "Pain management",
              "BioMusculo Index",
              "Advanced Phytotherapy",
              "AI-powered medical diagnosis",
              "Biomarker diagnostics",
              "Phyto-molecular therapy"
            ]
          },
          "dateModified": "2026-11-27",
          "datePublished": "2024-01-15",
          "reviewedBy": {
            "@type": "Physician",
            "name": expertAttribution.name,
            "jobTitle": "Chief Scientist & Founder",
            "worksFor": { "@type": "Organization", "name": "OPTM Healthcare" }
          },
          "publisher": {
            "@type": "MedicalOrganization",
            "name": "OPTM Healthcare"
          }
        }}
      />
    </>
  );
}