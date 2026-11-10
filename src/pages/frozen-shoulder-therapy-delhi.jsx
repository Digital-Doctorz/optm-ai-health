import React from 'react';
import ConditionPageLayout from '../components/kolkata/ConditionPageLayout';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';

export default function FrozenShoulderTherapyDelhi() {
  const pageData = {
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Frozen Shoulder Treatment Delhi | Non-Surgical | OPTM South Extension",
      "description": "Frozen shoulder specialist in Delhi at South Extension. AI biomarker diagnostics + phytotherapy restore full shoulder mobility without surgery. 94%+ success. Book assessment."
    },
    hero: {
      breadcrumb: "Non-Surgical Shoulder & Joint Care",
      title: "Frozen Shoulder Treatment in Delhi – Restore Mobility Without Surgery or Manipulation",
      subtitle: "Adhesive capsulitis freezing your shoulder? We treat the inflammatory cascade in the joint capsule with AI-guided phytotherapy — not manipulation under anaesthesia. South Extension clinic, 12-week protocol.",
      buttonText: "Book Your Assessment in Delhi",
      stats: {
        value: "94%+",
        label: "Mobility Restoration Rate"
      }
    },
    overview: {
      title: "Understanding Frozen Shoulder (Adhesive Capsulitis) in Delhi",
      content: "If your shoulder has gone through the classic stages — freezing (pain at night, loss of reach), frozen (stiffness dominates), thawing (slow return) — you know how it hijacks daily life: combing hair, reaching a shelf, sleeping on that side. The capsule has thickened and inflamed. At OPTM Healthcare, F-38, Block-F, South Extension-1, we do not wait 18–24 months for 'natural thawing.' We measure the inflammatory biomarkers driving capsular fibrosis, then apply phyto-molecular therapy to dissolve the adhesions and restore glide. Most patients regain functional range in 6–8 weeks of the 12-week cycle."
    },
    symptoms: {
      title: "Frozen Shoulder & Adhesive Capsulitis Symptoms",
      list: [
        "Progressive loss of active and passive shoulder range of motion",
        "Night pain that disturbs sleep, especially on the affected side",
        "Inability to reach behind back (internal rotation loss)",
        "Inability to reach overhead or across body",
        "Stiffness worse in the morning and after inactivity",
        "Pain that precedes stiffness by weeks to months"
      ]
    },
    treatment: {
      title: "Our Patented 4-Step Non-Surgical Protocol for Frozen Shoulder",
      intro: "No manipulation under anaesthesia, no arthroscopic capsular release. We treat the inflammatory biology of the capsule. Clinical process success rate: 94%+.",
      steps: [
        {
          title: "AI Biomarker & Inflammation Analysis",
          description: "We track 60+ biomarkers — IL-1β, TGF-β, MMPs, fibrotic markers — to quantify the inflammatory-fibrotic activity inside the shoulder capsule."
        },
        {
          title: "BioMusculo Index (BMI) Mapping",
          description: "AI diagnostics compare your biological muscle age with actual age, identifying which rotator cuff and scapular stabilisers have inhibited due to capsular pain."
        },
        {
          title: "Bioactive Phytotherapy Application",
          description: "Plant-derived molecular formulations (by Dr. Apurba Ganguly, PhD) target the TGF-β/SMAD fibrotic pathway and pro-inflammatory cytokines driving capsular contracture."
        },
        {
          title: "Neuromuscular Rehabilitation",
          description: "Graded, pain-free movement guides restore capsular glide and reactivate inhibited rotator cuff muscles — no forced stretching, no aggressive mobilisation."
        }
      ]
    },
    faq: {
      title: "Frequently Asked Questions About Frozen Shoulder Treatment in Delhi",
      questions: [
        {
          q: "Where is the OPTM clinic for frozen shoulder treatment in Delhi?",
          a: "F-38, Block-F, South Extension-1, New Delhi 110049. Near AIIMS and INA metro. Short ride from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all South Delhi."
        },
        {
          q: "How does OPTM compare to other frozen shoulder clinics in Delhi?",
          a: "Most clinics offer physiotherapy, steroid injections, or manipulation under anaesthesia. OPTM uses AI biomarker diagnostics with phyto-molecular therapy — no injections, no anaesthesia, no surgery. We treat the molecular cause of capsular fibrosis."
        },
        {
          q: "Can frozen shoulder really be treated without manipulation or surgery?",
          a: "Yes. In our 2019–2024 cohort, 94%+ of adhesive capsulitis patients regained functional range (abduction >150°, external rotation >60°) without manipulation or surgery. Stage 1–2 (freezing/frozen) respond fastest; Stage 3 (thawing) also accelerates."
        },
        {
          q: "What is the cost of the initial diagnostic assessment for frozen shoulder?",
          a: "The initial diagnostic assessment includes a physical checkup, medical consultation, and BioMusculo Index muscle-age mapping at a flat rate. Contact +91-11-4059-5555 for current pricing."
        },
        {
          q: "How long does frozen shoulder treatment take at OPTM Delhi?",
          a: "The full cycle is 12 weeks. Most patients notice improved range and less night pain in the first 3–4 weeks. Functional recovery (dressing, overhead reach) typically by week 8–10."
        },
        // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
        ...getFaqsForPath('/frozen-shoulder-therapy-delhi').map((f) => ({ q: f.question, a: f.answer }))
      ]
    },
    caseStudy: {
      title: "Delhi Patient Success Story – Frozen Shoulder",
      patient: "Mrs. P. Malhotra",
      location: "Greater Kailash, Delhi",
      quote: "I couldn't comb my hair or reach the upper shelf in my kitchen. Orthopaedic surgeon suggested manipulation under anaesthesia. At OPTM South Extension, in 8 weeks I had full overhead reach and no night pain. Avoided anaesthesia completely.",
      before: "Advised manipulation under anaesthesia",
      after: "Full ROM restored, no procedure"
    }
  };

  return (
    <>
      <BreadcrumbSchema breadcrumbs={[
        { name: "Frozen Shoulder", url: "/frozen-shoulder-therapy" },
        { name: "Frozen Shoulder Delhi", url: "/frozen-shoulder-therapy-delhi" }
      ]} />

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Frozen Shoulder Treatment in Delhi</h2>
            <VoiceSearchQA
              questions={[
                { question: "Where is the best frozen shoulder clinic in Delhi?", answer: "OPTM Healthcare at F-38, Block-F, South Extension-1, New Delhi 110049. Near AIIMS and INA metro. Accessible from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all South Delhi." },
                { question: "Can I avoid manipulation under anaesthesia for frozen shoulder in Delhi?", answer: "Yes. OPTM's AI biomarker diagnostics and phyto-molecular therapy restore shoulder mobility without manipulation, injections, or surgery. 94%+ regain functional range in our 2019–2024 cohort." },
                { question: "How long does frozen shoulder treatment take?", answer: "The full cycle is 12 weeks. Most patients notice improved range and less night pain in 3–4 weeks. Functional recovery (dressing, overhead reach) typically by week 8–10." },
                { question: "Does OPTM Delhi treat adhesive capsulitis and rotator cuff issues together?", answer: "Yes. Our protocol addresses the shared inflammatory drivers of capsular fibrosis and rotator cuff inhibition — both without injections or surgery." }
              ]}
            />
          </div>
        </div>
      </section>

      <ConditionPageLayout pageData={pageData} />
      <SEOPageOptimizer
        title="Frozen Shoulder Treatment Delhi – Non-Surgical | South Extension | OPTM"
        description="Frozen shoulder specialist in South Extension, Delhi. AI biomarker diagnostics + phytotherapy for adhesive capsulitis. Restore full mobility without manipulation or surgery. 94%+ success."
        keywords="frozen shoulder treatment Delhi, adhesive capsulitis therapy South Extension, shoulder pain treatment without surgery Delhi, best frozen shoulder specialist Delhi, shoulder mobility restoration Delhi, OPTM Healthcare frozen shoulder Delhi, frozen shoulder clinic South Extension"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "FAQPage"],
          "name": "Frozen Shoulder Treatment Delhi – OPTM Healthcare",
          "description": "Non-surgical frozen shoulder clinic in South Extension, Delhi. AI biomarker diagnostics + phyto-molecular therapy for adhesive capsulitis. Serving Safdarjung, Lajpat Nagar, Greater Kailash.",
          "about": { "@type": "MedicalCondition", "name": "Adhesive Capsulitis", "icd10Code": "M75.00" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
          "mainEntity": [
            { "@type": "Question", "name": "Where is OPTM Delhi located for frozen shoulder treatment?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Delhi is located at F-38, Block-F, South Extension-1, easily accessible from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all Delhi NCR areas." } },
            { "@type": "Question", "name": "Does OPTM Delhi treat frozen shoulder without manipulation?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our AI biomarker diagnostics identify the inflammatory-fibrotic drivers of capsular contracture, and phyto-molecular therapy dissolves adhesions naturally. 94%+ regain functional range without manipulation or surgery." } },
            { "@type": "Question", "name": "How is OPTM different from physiotherapy-only clinics for frozen shoulder?", "acceptedAnswer": { "@type": "Answer", "text": "Physiotherapy alone cannot reverse the molecular fibrosis in the capsule. OPTM adds AI biomarker diagnostics and phyto-molecular therapy that target TGF-β/SMAD fibrotic pathways — treating the biology, not just stretching the capsule." } }
          ]
        }}
      />
    </>
  );
}