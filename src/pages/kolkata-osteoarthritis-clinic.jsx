
import React from 'react';
import ConditionPageLayout from '../components/kolkata/ConditionPageLayout';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';
export default function KolkataOsteoarthritisClinic() {
  const pageData = {
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Knee Osteoarthritis Treatment in Kolkata | Avoid Surgery | OPTM Healthcare",
      "description": "Get patented non-surgical knee osteoarthritis treatment in Kolkata. AI diagnostics + phytotherapy at Gariahat clinic. 89% surgery avoidance. Book an assessment."
    },
    hero: {
      breadcrumb: "Specialized Non-Surgical Joint Care",
      title: "Knee Pain Specialist Kolkata – Osteoarthritis Treatment That Avoids Surgery",
      subtitle: "Stiff knees, stairs that hurt, a surgeon already talking replacement. At Gariahat we treat osteoarthritis with phytotherapy and AI diagnostics — not another painkiller.",
      buttonText: "Book Your Assessment in Kolkata",
      stats: {
        value: "89%",
        label: "Surgery Avoidance Rate"
      }
    },
    overview: {
      title: "Understanding Knee Osteoarthritis & Joint Pain in Kolkata",
      content: "If your knee is stiff in the morning, swollen by evening, or aching on the stairs at home in Ballygunge or Tollygunge, that is often osteoarthritis — cartilage wearing down until bone starts to grind. The US National Institute of Arthritis and Musculoskeletal and Skin Diseases explains the condition here: https://www.niams.nih.gov/health-topics/osteoarthritis. At OPTM Healthcare, 145 Rash Behari Avenue, Gariahat, we treat the chemistry behind that wear, not only the pain. Patients come from Dhakuria, Jadavpur, Lake Gardens, and the rest of South Kolkata. Painkillers dull the signal. A total knee replacement is a last step, not a first one. Our protocol works to calm joint inflammation and support cartilage over a 12-week cycle. Most people feel less swelling and morning stiffness in 2 to 3 weeks."
    },
    symptoms: {
      title: "Knee Joint Degeneration & Osteoarthritis Symptoms",
      list: [
        "Severe joint pain when walking, climbing stairs, or standing",
        "Morning stiffness and loss of flexibility in the knee joint",
        "Swelling, tenderness, and grating sensation (crepitus)",
        "Bone spurs and cartilage thinning around the joint",
        "Inability to walk long distances without support",
        "Difficulty bending the knee or sitting cross-legged"
      ]
    },
    treatment: {
      title: "Our Patented 4-Step Non-Surgical Protocol",
      intro: "No drugs. No steroids. We work on the biology of a worn knee. Clinical process success rate: 94%+.",
      steps: [
        { 
          title: "AI Biomarker & Inflammation Analysis", 
          description: "We track 60+ inflammatory biomarkers in the blood to find which chemical signals are breaking the joint down." 
        },
        { 
          title: "BioMusculo Index (BMI) Mapping", 
          description: "AI diagnostics compare your biological muscle age with your actual age, then mark which muscles are failing to hold the knee." 
        },
        { 
          title: "Bioactive Phytotherapy Application", 
          description: "Plant-derived molecular formulations (by biochemist Dr. Apurba Ganguly) are used to slow inflammatory damage and support synovial fluid." 
        },
        { 
          title: "Neuromuscular Rehabilitation", 
          description: "Low-impact physiotherapy and movement guides build the muscles that keep the knee stable day to day." 
        }
      ]
    },
    faq: {
      title: "Frequently Asked Questions About Knee OA Treatment in Kolkata",
      questions: [
        { 
          q: "Where is the OPTM clinic located in Kolkata?", 
          a: "145, Rash Behari Avenue, Gariahat, Kolkata 700029, near Gariahat Crossing. Short trip from Ballygunge, Dhakuria, Tollygunge, Jadavpur, and Lake Gardens." 
        },
        { 
          q: "How does OPTM compare to interventional pain clinics in Kolkata like Daradia?", 
          a: "Daradia uses nerve blocks and joint injections. We do not. OPTM is non-invasive, drug-free, and steroid-free. AI-guided diagnostics and phytotherapy go after the molecular cause of the pain." 
        },
        { 
          q: "What is the cost of the initial diagnostic assessment?", 
          a: "The initial diagnostic assessment includes a physical checkup, medical consultation, and BioMusculo Index muscle age mapping at a flat rate." 
        },
        {
          q: "Is it really possible to avoid knee replacement surgery?",
          a: "For many people, yes. In our 2019–2024 cohort of 1,000+ Grade 1–3 knee OA patients advised knee replacement, 89% avoided it through our protocol (OPTM internal audit). Grade 4 bone-on-bone disease may require surgical evaluation."
        },
        { 
          q: "How long does the treatment protocol take?", 
          a: "The full cycle is 12 weeks. Most patients notice less joint pain, swelling, and morning stiffness in the first 2 to 3 weeks." 
        },
        // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
        ...getFaqsForPath('/kolkata-osteoarthritis-clinic').map((f) => ({ q: f.question, a: f.answer }))
      ]
    },
    caseStudy: {
      title: "Kolkata Patient Success Story",
      patient: "Mrs. Banerjee",
      location: "Gariahat, Kolkata",
      quote: "I was advised to undergo total knee replacement surgery by orthopedic surgeons. I could hardly walk up the stairs of my Ballygunge home. After 3 months at OPTM Gariahat, I can climb stairs and walk around Dhakuria Lake completely pain-free.",
      before: "Suggested for surgery",
      after: "Avoided surgery, pain-free"
    }
  };
  
  return (
    <>
      <BreadcrumbSchema breadcrumbs={[
        { name: "Osteoarthritis", url: "/knee-osteoarthritis" },
        { name: "Osteoarthritis Clinic Kolkata", url: "/kolkata-osteoarthritis-clinic" }
      ]} />

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Knee OA Treatment in Kolkata</h2>
            <VoiceSearchQA
              questions={[
                { question: "Where is the best osteoarthritis clinic in Kolkata?", answer: "OPTM Healthcare at 145 Rash Behari Avenue, Gariahat, Kolkata 700029. Near Gariahat Crossing. Accessible from Ballygunge, Dhakuria, Tollygunge, Jadavpur, and Lake Gardens." },
                { question: "Can I avoid knee replacement surgery in Kolkata?", answer: "Yes. In OPTM's 2019–2024 cohort of 1,000+ Grade 1–3 knee OA patients advised knee replacement, 89% avoided it through our protocol combining AI diagnostics and phytotherapy (OPTM internal audit). Grade 4 bone-on-bone disease may require surgical evaluation." },
                { question: "How long does knee OA treatment take?", answer: "The full cycle is 12 weeks. Most patients notice less joint pain, swelling, and morning stiffness in the first 2–3 weeks." },
                { question: "Does OPTM Kolkata offer the same treatment as Delhi?", answer: "Yes. All OPTM clinics (Delhi, Kolkata, Panchkula) offer the same AI biomarker diagnostics and phyto-molecular protocol." }
              ]}
            />
          </div>
        </div>
      </section>

      <ConditionPageLayout pageData={pageData} />
      <SEOPageOptimizer
        title="Knee Osteoarthritis Clinic Kolkata – Non-Surgical | Dr. Apurba Ganguly | OPTM"
        description="OPTM Kolkata's osteoarthritis clinic in Gariahat. AI biomarker diagnostics + natural phyto-molecular therapy. 89% avoid knee surgery. 100,000+ patients. Book assessment."
        keywords="osteoarthritis clinic Kolkata, knee osteoarthritis treatment Kolkata, OA treatment Kolkata, arthritis clinic Gariahat Kolkata, non-surgical arthritis treatment Kolkata, joint pain treatment Ballygunge Kolkata"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "FAQPage"],
          "name": "Osteoarthritis Clinic Kolkata – OPTM Healthcare",
          "description": "Non-surgical osteoarthritis clinic in Gariahat, Kolkata. AI biomarker diagnostics + phyto-molecular therapy for knee, hip & joint OA. Serving Ballygunge, Tollygunge, Jadavpur.",
          "about": { "@type": "MedicalCondition", "name": "Osteoarthritis", "icd10Code": "M19.90" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
          "mainEntity": [
            { "@type": "Question", "name": "Where is OPTM Kolkata located?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Kolkata is located at 145, Rash Behari Avenue, Gariahat, easily accessible from Ballygunge, Tollygunge, Jadavpur, Lake Gardens, Southern Avenue, and all Kolkata areas. We serve patients from across West Bengal and neighboring states." } },
            { "@type": "Question", "name": "Does OPTM Kolkata treat all osteoarthritis types?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. We treat knee, hip, spine, and other joint osteoarthritis conditions. Our AI biomarker diagnostics identify exactly which inflammatory pathways are affecting your joints, allowing precise, personalized treatment." } },
            { "@type": "Question", "name": "How is OPTM different from Daradia Pain Clinic in Kolkata?", "acceptedAnswer": { "@type": "Answer", "text": "Daradia focuses on interventional pain management (injections, nerve blocks). OPTM uses AI biomarker diagnostics with phyto-molecular therapy — no injections, no drugs, no surgery. We treat the molecular root cause rather than blocking pain signals. Dr. Apurba Ganguly brings 35+ years of research and the prestigious Rose of Paracelsus Award." } }
          ]
        }}
      />
    </>
  );
}

