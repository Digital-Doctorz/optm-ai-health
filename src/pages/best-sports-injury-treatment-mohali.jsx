import React from 'react';
import ConditionPageLayout from '../components/kolkata/ConditionPageLayout'; // Re-using the generic layout component

const pageData = {
  hero: {
    breadcrumb: "Specialized Sports Injury Care in Mohali",
    title: "Best Sports Injury Treatment in Mohali",
    subtitle: "Get back in the game faster with our AI-powered diagnostics and rapid natural healing protocols for sports injuries at our Aerocity clinic, serving the entire Tricity area."
  },
  overview: {
    title: "Advanced Treatment for Sports Injuries",
    content: "From ligament tears to muscle strains, sports injuries require precise diagnosis and accelerated healing. Our Mohali clinic is a hub for athletes and active individuals from Chandigarh and Panchkula, offering cutting-edge, non-invasive treatments that promote rapid tissue repair and reduce recovery time, getting you back to peak performance safely."
  },
  symptoms: {
    title: "We Treat All Types of Sports Injuries",
    list: [
      "ACL / PCL Ligament Tears",
      "Meniscus Tears and Knee Injuries",
      "Rotator Cuff and Shoulder Injuries",
      "Tennis Elbow and Golfer's Elbow",
      "Ankle Sprains and Plantar Fasciitis",
      "Hamstring and Groin Strains"
    ]
  },
  treatment: {
    title: "OPTM's Accelerated Sports Injury Recovery Protocol",
    intro: "Traditional rest and ice can be slow. Our protocol accelerates natural healing for athletes in the Mohali-Chandigarh region, focusing on swift, strong, and resilient recovery.",
    steps: [
      {
        title: "AI-Powered Damage Assessment",
        description: "Our advanced AI diagnostics go beyond MRI to quantify the exact extent of tissue damage and inflammation, allowing for a highly targeted treatment plan from day one."
      },
      {
        title: "Accelerated Phytotherapy",
        description: "We use a potent combination of natural, plant-based molecules to rapidly reduce inflammation and swelling, and kick-start the tissue regeneration process."
      },
      {
        title: "Strength & Conditioning RX",
        description: "Our sports physiotherapists create a dynamic rehab program focused on rebuilding strength, restoring full range of motion, and preventing re-injury, tailored to your specific sport."
      }
    ]
  },
  caseStudy: {
    title: "Athlete Success Story",
    patient: "Rohan Gill",
    location: "Panchkula",
    quote: "A severe ACL tear nearly ended my cricket career. The team at OPTM Mohali had me back on the field in 4 months without surgery. Their technology and expertise are unmatched in the Tricity.",
    before: "Grade 2 ACL Tear, unable to run",
    after: "Full recovery, returned to competitive cricket"
  },
  faq: {
    title: "Mohali Sports Injury FAQs",
    questions: [
      { q: "Can you treat ligament tears without surgery at your Mohali clinic?", a: "Yes, for many grade 1 and 2 tears, our regenerative protocol can effectively heal the ligament without invasive surgery. We use AI to assess if you are a suitable candidate." },
      { q: "How fast is the recovery for a sports injury with your treatment?", a: "Our AI-driven natural protocols can reduce recovery times by up to 40-50% compared to traditional methods, getting athletes from Mohali and Chandigarh back to their sport faster and stronger." }
    ]
  },
  schema: {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": "OPTM Health Care - Best Sports Injury Treatment Mohali",
    "description": "Mohali's leading clinic for non-surgical sports injury treatment. Serving Chandigarh and Panchkula from our Aerocity location with AI diagnostics and rapid natural healing.",
    "url": "https://app--optm-ai-health-e11389cf.base44.app/best-sports-injury-treatment-mohali",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "JQFC+WHC BLOCK-H, 7614, Gamada, Gmada Aerocity",
      "addressLocality": "Sahibzada Ajit Singh Nagar",
      "addressRegion": "Punjab",
      "postalCode": "140306",
      "addressCountry": "IN"
    },
    "telephone": "+91-172-505-5555",
    "medicalSpecialty": "SportsMedicine",
    "availableService": {
      "@type": "MedicalTherapy",
      "name": "Non-Surgical Sports Injury Treatment",
      "description": "An advanced, non-invasive treatment for sports injuries like ligament tears, muscle strains, and more, using AI-diagnostics and phytotherapy in Mohali."
    },
    "hasMap": "https://www.google.com/maps/search/?api=1&query=OPTM+Healthcare+Mohali"
  }
};

export default function BestSportsInjuryTreatmentMohaliPage() {
  return <ConditionPageLayout pageData={pageData} />;
}