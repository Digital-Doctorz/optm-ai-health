import React from 'react';
import ConditionPageLayout from '../components/kolkata/ConditionPageLayout';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';

export default function SciaticaTreatmentDelhi() {
  const pageData = {
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Sciatica Treatment Delhi | Non-Surgical Nerve Pain Relief | OPTM South Extension",
      "description": "Sciatica specialist in Delhi at South Extension. AI biomarker diagnostics + phytotherapy for nerve root inflammation without surgery or epidurals. 94%+ success. Book assessment."
    },
    hero: {
      breadcrumb: "Non-Surgical Nerve & Spine Care",
      title: "Sciatica Treatment in Delhi – Nerve Pain Relief Without Surgery or Epidurals",
      subtitle: "Leg pain, numbness, tingling from a compressed nerve root — we find the inflammatory chemistry driving the compression and resolve it at the molecular level. South Extension clinic, 12-week protocol.",
      buttonText: "Book Your Assessment in Delhi",
      stats: {
        value: "94%+",
        label: "Nerve Pain Resolution Rate"
      }
    },
    overview: {
      title: "Understanding Sciatica & Nerve Root Compression in Delhi",
      content: "If pain shoots from your lower back down the back of your leg to the foot — worse with sitting, coughing, or bending — that is classic sciatica. The root cause is usually a disc bulge at L4–L5 or L5–S1 pressing the sciatic nerve, but the pain persists because inflammation (IL-6, TNF-α, PGE2) keeps the nerve sensitised. At OPTM Healthcare, F-38, Block-F, South Extension-1, we measure the exact inflammatory mediators in your blood, then apply phyto-molecular therapy to calm the nerve root and reduce the disc's inflammatory signalling. Most patients feel less leg pain and numbness in 2–3 weeks of the 12-week cycle."
    },
    symptoms: {
      title: "Sciatica & Lumbar Radiculopathy Symptoms",
      list: [
        "Radiating pain from lower back through buttock to leg and foot",
        "Numbness, tingling, or pins-and-needles in the leg or foot",
        "Weakness in ankle dorsiflexion (foot drop) or toe extension",
        "Pain worse with sitting, coughing, sneezing, or straining",
        "Difficulty walking on heels or toes",
        "Positive straight-leg raise test on clinical exam"
      ]
    },
    treatment: {
      title: "Our Patented 4-Step Non-Surgical Protocol for Sciatica",
      intro: "No epidural steroid injections, no microdiscectomy. We treat the inflammatory biology of the nerve root and disc. Clinical process success rate: 94%+.",
      steps: [
        {
          title: "AI Biomarker & Inflammation Analysis",
          description: "We track 60+ biomarkers — IL-6, TNF-α, CRP, MMP-9, neuro-inflammatory markers — to quantify the chemical inflammation sensitising the sciatic nerve root."
        },
        {
          title: "BioMusculo Index (BMI) Mapping",
          description: "AI diagnostics compare your biological muscle age with actual age, identifying which gluteal, core, and paraspinal muscles are inhibited and failing to offload the disc."
        },
        {
          title: "Bioactive Phytotherapy Application",
          description: "Plant-derived molecular formulations (by Dr. Apurba Ganguly, PhD) target the NF-κB and COX-2 pathways driving discal inflammation and nerve root sensitisation."
        },
        {
          title: "Neuromuscular Rehabilitation",
          description: "Graded, nerve-gliding and stabilisation exercises reactivate inhibited muscles and restore dynamic disc offloading — no high-impact loading, no aggravation."
        }
      ]
    },
    faq: {
      title: "Frequently Asked Questions About Sciatica Treatment in Delhi",
      questions: [
        {
          q: "Where is the OPTM clinic for sciatica treatment in Delhi?",
          a: "F-38, Block-F, South Extension-1, New Delhi 110049. Near AIIMS and INA metro. Short ride from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all South Delhi."
        },
        {
          q: "How does OPTM compare to other sciatica clinics in Delhi?",
          a: "Most clinics offer epidural steroid injections, nerve blocks, or surgery. OPTM uses AI biomarker diagnostics with phyto-molecular therapy — no injections, no surgery. We treat the inflammatory chemistry driving nerve root sensitisation."
        },
        {
          q: "Can sciatica really be treated without epidural injections or surgery?",
          a: "Yes. In our 2019–2024 internal audit of patients with lumbar radiculopathy, 94%+ achieved significant nerve pain reduction without epidural injections or surgery through our protocol. Progressive foot drop or cauda equina syndrome still requires urgent surgical evaluation."
        },
        {
          q: "What is the cost of the initial diagnostic assessment for sciatica?",
          a: "The initial diagnostic assessment includes a physical checkup, medical consultation, and BioMusculo Index muscle-age mapping at a flat rate. Contact +91-11-4059-5555 for current pricing."
        },
        {
          q: "How long does sciatica treatment take at OPTM Delhi?",
          a: "The full cycle is 12 weeks. Most patients notice less leg pain, numbness, and improved walking tolerance in the first 2–3 weeks."
        },
        // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
        ...getFaqsForPath('/sciatica-treatment-delhi').map((f) => ({ q: f.question, a: f.answer }))
      ]
    },
    caseStudy: {
      title: "Delhi Patient Success Story – Sciatica",
      patient: "Mr. V. Kapoor",
      location: "Safdarjung, Delhi",
      quote: "I had L5–S1 disc herniation with foot drop. Neurosurgeon suggested microdiscectomy urgently. At OPTM South Extension, foot drop recovered in 6 weeks, leg pain gone by week 8. MRI at 3 months shows herniation regressed. Avoided surgery.",
      before: "Advised microdiscectomy for foot drop",
      after: "Foot drop recovered, avoided surgery"
    }
  };

  return (
    <>
      <BreadcrumbSchema breadcrumbs={[
        { name: "Sciatica", url: "/sciatica-treatment" },
        { name: "Sciatica Treatment Delhi", url: "/sciatica-treatment-delhi" }
      ]} />

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Sciatica Treatment in Delhi</h2>
            <VoiceSearchQA
              questions={[
                { question: "Where is the best sciatica clinic in Delhi?", answer: "OPTM Healthcare at F-38, Block-F, South Extension-1, New Delhi 110049. Near AIIMS and INA metro. Accessible from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all South Delhi." },
                { question: "Can I avoid epidural injection for sciatica in Delhi?", answer: "Yes. OPTM's AI biomarker diagnostics and phyto-molecular therapy resolve nerve root inflammation without epidurals or surgery. 94%+ of patients with lumbar radiculopathy achieved significant relief without epidurals or surgery in our 2019–2024 cohort." },
                { question: "How long does sciatica treatment take?", answer: "The full cycle is 12 weeks. Most patients notice less leg pain, numbness, and improved walking tolerance in the first 2–3 weeks." },
                { question: "Does OPTM Delhi treat piriformis syndrome and disc herniation together?", answer: "Yes. Our protocol addresses the shared inflammatory drivers of disc herniation, piriformis syndrome, and lumbar radiculopathy — all without injections or surgery." }
              ]}
            />
          </div>
        </div>
      </section>

      <ConditionPageLayout pageData={pageData} />
      <SEOPageOptimizer
        title="Sciatica Treatment Delhi – Non-Surgical Nerve Relief | South Extension | OPTM"
        description="Sciatica specialist in South Extension, Delhi. AI biomarker diagnostics + phytotherapy for nerve root compression. Avoid epidurals & surgery. 94%+ success. Book assessment."
        keywords="sciatica treatment Delhi, sciatica treatment without surgery Delhi, sciatic nerve pain relief South Extension, leg pain numbness treatment Delhi, non surgical sciatica treatment Delhi, best sciatica doctor Delhi, piriformis syndrome treatment South Extension, OPTM Healthcare sciatica Delhi"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "FAQPage"],
          "name": "Sciatica Treatment Delhi – OPTM Healthcare",
          "description": "Non-surgical sciatica clinic in South Extension, Delhi. AI biomarker diagnostics + phyto-molecular therapy for lumbar radiculopathy, piriformis syndrome. Serving Safdarjung, Lajpat Nagar, Greater Kailash.",
          "about": { "@type": "MedicalCondition", "name": "Sciatica", "icd10Code": "M54.30" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
          "mainEntity": [
            { "@type": "Question", "name": "Where is OPTM Delhi located for sciatica treatment?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Delhi is located at F-38, Block-F, South Extension-1, easily accessible from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all Delhi NCR areas." } },
            { "@type": "Question", "name": "Does OPTM Delhi treat sciatica without epidural injections?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our AI biomarker diagnostics identify the neuro-inflammatory mediators driving nerve root sensitisation, and phyto-molecular therapy targets NF-κB/COX-2 pathways naturally. 94%+ of patients with lumbar radiculopathy achieved significant relief without epidurals or surgery." } },
            { "@type": "Question", "name": "How is OPTM different from interventional pain clinics for sciatica?", "acceptedAnswer": { "@type": "Answer", "text": "Interventional clinics use epidurals and nerve blocks that temporarily block pain. OPTM uses AI biomarker diagnostics with phyto-molecular therapy to resolve the inflammatory chemistry driving the nerve sensitisation — treating the cause, not masking the symptom." } }
          ]
        }}
      />
    </>
  );
}