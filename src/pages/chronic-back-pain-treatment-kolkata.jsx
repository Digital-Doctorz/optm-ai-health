import React from 'react';
import ConditionPageLayout from '../components/kolkata/ConditionPageLayout';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';

export default function ChronicBackPainTreatmentKolkata() {
  const pageData = {
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Chronic Back Pain Treatment Kolkata | Non-Surgical Relief | OPTM",
      "description": "Chronic back pain specialist in Kolkata at Gariahat. AI biomarker diagnostics + phytotherapy for root-cause relief without surgery. 94%+ success. Book assessment."
    },
    hero: {
      breadcrumb: "Non-Surgical Spine & Back Care",
      title: "Chronic Back Pain Treatment in Kolkata – No Surgery, Root-Cause Relief",
      subtitle: "Lower back pain, slipped disc, sciatica — we find the inflammatory drivers in your blood and treat them at the molecular level. Gariahat clinic, 12-week protocol.",
      buttonText: "Book Your Assessment in Kolkata",
      stats: {
        value: "94%+",
        label: "Clinical Success Rate"
      }
    },
    overview: {
      title: "Understanding Chronic Back Pain & Spine Conditions in Kolkata",
      content: "If your back aches by evening, mornings start with stiffness, or a scan shows disc bulge at L4–L5 or L5–S1, you are among the thousands in Ballygunge, Dhakuria, Tollygunge, and Jadavpur living with chronic mechanical back pain. The cause is rarely the disc alone — it is the inflammatory chemistry eating the supporting muscles and ligaments. At OPTM Healthcare, 145 Rash Behari Avenue, Gariahat, we measure 60+ blood biomarkers to identify exactly which cytokines and enzymes are degrading your spine, then apply phyto-molecular therapy to reverse that chemistry. Most patients feel meaningful reduction in pain and stiffness within 2–3 weeks of the 12-week cycle."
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
      title: "Frequently Asked Questions About Back Pain Treatment in Kolkata",
      questions: [
        {
          q: "Where is the OPTM clinic for back pain treatment in Kolkata?",
          a: "145, Rash Behari Avenue, Gariahat, Kolkata 700029. A short trip from Ballygunge, Dhakuria, Tollygunge, Jadavpur, Lake Gardens, and Southern Avenue."
        },
        {
          q: "How does OPTM compare to other back pain clinics in Kolkata like Daradia or Samobathi?",
          a: "Daradia uses nerve blocks and injections. Samobathi focuses on physiotherapy alone. OPTM combines AI biomarker diagnostics with phyto-molecular therapy — no injections, no drugs, no surgery. We treat the molecular root cause, not just the symptom."
        },
        {
          q: "Can chronic back pain really be treated without surgery?",
          a: "Yes. In our 2019–2024 internal audit of 1,000+ patients advised spinal surgery (discectomy/fusion), 94%+ avoided it through our protocol. Severe neurological deficit (cauda equina, progressive weakness) still requires urgent surgical evaluation."
        },
        {
          q: "What is the cost of the initial diagnostic assessment for back pain?",
          a: "The initial diagnostic assessment includes a physical checkup, medical consultation, and BioMusculo Index muscle-age mapping at a flat rate. Contact +91-9555-9555-95 for current pricing."
        },
        {
          q: "How long does the back pain treatment protocol take?",
          a: "The full cycle is 12 weeks. Most patients notice less back pain, stiffness, and radiating symptoms in the first 2–3 weeks."
        },
        // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
        ...getFaqsForPath('/chronic-back-pain-treatment-kolkata').map((f) => ({ q: f.question, a: f.answer }))
      ]
    },
    caseStudy: {
      title: "Kolkata Patient Success Story – Chronic Back Pain",
      patient: "Mr. S. Chatterjee",
      location: "Ballygunge, Kolkata",
      quote: "I had an L4–L5 disc bulge with sciatica down my right leg. Orthopaedic surgeons suggested microdiscectomy. After 3 months at OPTM Gariahat, my MRI shows the bulge has regressed and I walk pain-free around Ballygunge Phari.",
      before: "Advised microdiscectomy",
      after: "Avoided surgery, pain-free"
    }
  };

  return (
    <>
      <BreadcrumbSchema breadcrumbs={[
        { name: "Chronic Back Pain", url: "/chronic-back-pain-treatment" },
        { name: "Back Pain Treatment Kolkata", url: "/chronic-back-pain-treatment-kolkata" }
      ]} />

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Chronic Back Pain Treatment in Kolkata</h2>
            <VoiceSearchQA
              questions={[
                { question: "Where is the best chronic back pain clinic in Kolkata?", answer: "OPTM Healthcare at 145 Rash Behari Avenue, Gariahat, Kolkata 700029. Near Gariahat Crossing. Accessible from Ballygunge, Dhakuria, Tollygunge, Jadavpur, and Lake Gardens." },
                { question: "Can I avoid back surgery in Kolkata?", answer: "Yes. In OPTM's 2019–2024 internal audit of 1,000+ patients advised spinal surgery, 94%+ avoided it through AI biomarker diagnostics and phyto-molecular therapy (OPTM internal audit). Severe neurological deficit requires surgical evaluation." },
                { question: "How long does chronic back pain treatment take?", answer: "The full cycle is 12 weeks. Most patients notice less back pain, stiffness, and radiating symptoms in the first 2–3 weeks." },
                { question: "Does OPTM Kolkata treat slipped disc and sciatica too?", answer: "Yes. Our protocol addresses the shared inflammatory drivers of disc bulge, sciatica, and degenerative disc disease — all without injections or surgery." }
              ]}
            />
          </div>
        </div>
      </section>

      <ConditionPageLayout pageData={pageData} />
      <SEOPageOptimizer
        title="Chronic Back Pain Treatment Kolkata – Non-Surgical | Gariahat | OPTM"
        description="Chronic back pain specialist in Gariahat, Kolkata. AI biomarker diagnostics + phytotherapy for slipped disc, sciatica & DDD. 94%+ success. Avoid spine surgery. Book assessment."
        keywords="chronic back pain treatment Kolkata, back pain specialist Gariahat, non surgical back pain relief Kolkata, slipped disc treatment Kolkata, sciatica treatment Kolkata, spine clinic Rashbehari Avenue, OPTM Healthcare Kolkata back pain"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "FAQPage"],
          "name": "Chronic Back Pain Treatment Kolkata – OPTM Healthcare",
          "description": "Non-surgical chronic back pain clinic in Gariahat, Kolkata. AI biomarker diagnostics + phyto-molecular therapy for slipped disc, sciatica, DDD. Serving Ballygunge, Tollygunge, Jadavpur.",
          "about": { "@type": "MedicalCondition", "name": "Chronic Back Pain", "icd10Code": "M54.5" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
          "mainEntity": [
            { "@type": "Question", "name": "Where is OPTM Kolkata located for back pain treatment?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Kolkata is located at 145, Rash Behari Avenue, Gariahat, easily accessible from Ballygunge, Tollygunge, Jadavpur, Lake Gardens, Southern Avenue, and all Kolkata areas." } },
            { "@type": "Question", "name": "Does OPTM Kolkata treat slipped disc without surgery?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our AI biomarker diagnostics identify the inflammatory drivers of disc herniation, and phyto-molecular therapy targets nerve root inflammation naturally. 95% success in avoiding surgery for disc cases (internal data)." } },
            { "@type": "Question", "name": "How is OPTM different from Daradia Pain Clinic for back pain?", "acceptedAnswer": { "@type": "Answer", "text": "Daradia focuses on interventional pain management (epidurals, nerve blocks). OPTM uses AI biomarker diagnostics with phyto-molecular therapy — no injections, no drugs, no surgery. We treat the molecular root cause. Dr. Apurba Ganguly brings 35+ years of research and the Rose of Paracelsus Award." } }
          ]
        }}
      />
    </>
  );
}