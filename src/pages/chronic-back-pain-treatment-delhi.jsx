import React from 'react';
import ConditionPageLayout from '../components/kolkata/ConditionPageLayout';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SEOPageOptimizer } from '../components/SEOHelpers';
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
          a: "The initial diagnostic assessment includes a physical checkup, medical consultation, and BioMusculo Index muscle-age mapping at a flat rate. Contact +91-11-4059-5555 for current pricing."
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

  return (
    <>
      <BreadcrumbSchema breadcrumbs={[
        { name: "Chronic Back Pain", url: "/chronic-back-pain-treatment" },
        { name: "Back Pain Treatment Delhi", url: "/chronic-back-pain-treatment-delhi" }
      ]} />

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Chronic Back Pain Treatment in Delhi</h2>
            <VoiceSearchQA
              questions={[
                { question: "Where is the best chronic back pain clinic in Delhi?", answer: "OPTM Healthcare at F-38, Block-F, South Extension-1, New Delhi 110049. Near AIIMS and INA metro. Accessible from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all South Delhi." },
                { question: "Can I avoid back surgery in Delhi?", answer: "Yes. In OPTM's 2019–2024 internal audit of 1,000+ patients advised spinal surgery, 94%+ avoided it through AI biomarker diagnostics and phyto-molecular therapy (OPTM internal audit). Severe neurological deficit requires surgical evaluation." },
                { question: "How long does chronic back pain treatment take?", answer: "The full cycle is 12 weeks. Most patients notice less back pain, stiffness, and radiating symptoms in the first 2–3 weeks." },
                { question: "Does OPTM Delhi treat slipped disc and sciatica too?", answer: "Yes. Our protocol addresses the shared inflammatory drivers of disc bulge, sciatica, and degenerative disc disease — all without injections or surgery." }
              ]}
            />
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
          ]
        }}
      />
    </>
  );
}