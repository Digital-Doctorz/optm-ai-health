
import React from 'react';
import ConditionPageLayout from '../components/kolkata/ConditionPageLayout';

export default function KolkataOsteoarthritisClinic() {
  const pageData = {
    hero: {
      breadcrumb: "Specialized Osteoarthritis Care in Kolkata",
      title: "Kolkata's #1 Osteoarthritis Clinic",
      subtitle: "Natural Joint Care for Pain-Free Movement. Avoid surgery with our AI-powered diagnosis and advanced regenerative treatments for knee and joint arthritis.",
      buttonText: "Book Your Consultation Today",
      stats: {
        value: "15,000+",
        label: "Patients Successfully Treated"
      }
    },
    overview: {
      title: "Understanding Your Joint Pain",
      content: "Osteoarthritis affects millions of people worldwide and is the most common form of arthritis. It occurs when the protective cartilage that cushions the ends of your bones wears down over time, causing pain, stiffness, and reduced mobility. While conventional medicine often focuses on managing symptoms with medications, at OPTM Healthcare Kolkata, we address the root causes through our revolutionary AI-driven natural treatment approach."
    },
    whatIsOsteoarthritis: {
      title: "What is Osteoarthritis?",
      content1: "Osteoarthritis (OA) is a degenerative joint disease where the cartilage that acts as a cushion between bones gradually breaks down. As cartilage deteriorates, bones begin to rub against each other, causing pain, swelling, and loss of motion in the joint.",
      content2: "Unlike rheumatoid arthritis, which is an autoimmune condition, osteoarthritis is primarily caused by mechanical wear and tear, though inflammation also plays a significant role. The condition most commonly affects weight-bearing joints such as knees, hips, and spine, as well as hands and fingers.",
      causes: [
        "Age-related wear and tear of cartilage",
        "Previous joint injuries or trauma",
        "Obesity putting extra stress on joints",
        "Genetics and family history",
        "Bone deformities or joint abnormalities",
        "Certain occupations with repetitive joint stress"
      ]
    },
    symptoms: {
      title: "Common Symptoms & Warning Signs",
      list: [
        "Joint pain that worsens with activity",
        "Stiffness, especially in the morning or after sitting",
        "Tenderness when applying light pressure to the joint",
        "Loss of flexibility and range of motion",
        "Grating sensation (crepitus) when using the joint",
        "Bone spurs around the affected joint",
        "Swelling around the joint"
      ],
      earlyDetectionNote: "Early Detection Benefits: The sooner osteoarthritis is diagnosed and treated naturally, the better the outcomes. Our AI diagnostics can detect early inflammation patterns even before symptoms become severe."
    },
    holisticApproach: {
      title: "Our Holistic Treatment Approach",
      intro: "At OPTM Healthcare Kolkata, we don't just manage osteoarthritis symptoms – we address the underlying causes through our comprehensive, natural treatment protocol. Our approach combines advanced AI diagnostics with proven natural therapies to restore joint health and function.",
      methods: [
        "AI-powered biomarker analysis to identify inflammation patterns",
        "Natural phytotherapy to reduce joint inflammation",
        "Personalized movement therapy to improve joint mobility",
        "Nutritional guidance for cartilage regeneration",
        "Pain-free manual therapy techniques",
        "Lifestyle modifications for long-term joint health"
      ],
      improvements: [
        { time: "Week 1-2:", description: "Reduced inflammation and initial pain relief" },
        { time: "Week 3-6:", description: "Improved joint mobility and morning stiffness reduction" },
        { time: "Week 8-12:", description: "Significant improvement in daily activities and quality of life" },
        { time: "3-6 Months:", description: "Long-term joint health restoration and cartilage regeneration" }
      ]
    },
    preventionTips: {
      title: "Prevention & Lifestyle Tips",
      intro: "While some risk factors for osteoarthritis can't be changed (like age and genetics), many lifestyle modifications can help prevent progression and maintain joint health:",
      list: [
        "Maintain a healthy weight to reduce joint stress",
        "Stay physically active with low-impact exercises",
        "Eat anti-inflammatory foods rich in omega-3s",
        "Practice good posture and joint protection",
        "Avoid repetitive joint stress when possible",
        "Include strength training to support joints"
      ]
    },
    ctaCard: {
      title: "Start Your Recovery Today",
      price: "₹990/-",
      packageDescription: "Complete AI Assessment Package",
      buttonText: "Book Your Consultation",
      phoneNumber: "+91-33-4008-5555",
      satisfactionRate: "97% Patient Satisfaction Rate"
    },
    whyChooseUs: {
      title: "Why Choose Us?",
      list: [
        "97% success rate in reducing osteoarthritis symptoms",
        "Drug-free, non-surgical treatment approach",
        "Experienced specialists with 35+ years expertise",
        "Personalized treatment plans based on AI diagnostics",
        "Proven results with over 15,000 patients treated",
        "Comprehensive care addressing root causes"
      ]
    }
  };
  
  return <ConditionPageLayout pageData={pageData} />;
}
