import React from 'react';
import ConditionPageLayout from '../components/kolkata/ConditionPageLayout'; // Reusing this layout for consistency

export default function PsychosomaticPainTherapistMohali() {
  // SEO: Set document title and meta description
  React.useEffect(() => {
    document.title = "Expert Psychosomatic Pain Therapist in Mohali | OPTM Healthcare";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Find lasting relief from stress-induced and psychosomatic pain in Mohali. OPTM Healthcare offers AI-driven diagnosis and holistic mind-body therapies. Book now.");
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = "Find lasting relief from stress-induced and psychosomatic pain in Mohali. OPTM Healthcare offers AI-driven diagnosis and holistic mind-body therapies. Book now.";
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
  }, []);

  const pageData = {
    hero: {
      breadcrumb: "Mind-Body Pain Solutions in Mohali",
      title: "Expert Psychosomatic Pain Therapist in Mohali",
      subtitle: "Heal physical pain rooted in emotional and mental stress. Our AI-driven, non-invasive approach addresses the mind-body connection for lasting relief.",
      buttonText: "Book a Mind-Body Assessment",
      stats: {
        value: "92%",
        label: "Success in Mind-Body Pain Relief"
      }
    },
    overview: {
      title: "Is Your Mind Causing Your Physical Pain?",
      content: "Psychosomatic pain is real physical pain that is caused, worsened, or prolonged by mental and emotional factors. At OPTM Healthcare in Mohali, our specialists understand the intricate link between your mind and body. We use advanced diagnostics to first rule out other physical causes, then create a holistic therapy plan to address the root psychological stressors that manifest as physical symptoms."
    },
    whatIsOsteoarthritis: { // The layout uses this key, but the content is for Psychosomatic Pain
      title: "What is Psychosomatic Pain?",
      content1: "Psychosomatic pain isn't 'imagined'—it is a genuine physical sensation. It occurs when your brain converts emotional distress, such as stress, anxiety, or depression, into physical symptoms. This can happen through mechanisms like increased muscle tension, elevated stress hormones (like cortisol), and a hyper-sensitive nervous system.",
      content2: "Our Mohali clinic specializes in identifying and treating these complex conditions without judgment, focusing on healing both the mind and the body simultaneously.",
      causes: [
        "Chronic stress and burnout",
        "Anxiety and panic disorders",
        "Depression and unresolved grief",
        "Post-traumatic stress disorder (PTSD)",
        "Internalized emotions and conflict",
        "High-pressure lifestyle or work environment"
      ]
    },
    symptoms: {
      title: "Common Symptoms of Psychosomatic Pain",
      list: [
        "Chronic back or neck pain with no clear injury",
        "Tension headaches and persistent migraines",
        "Stomach pain, cramps, and digestive issues (like IBS)",
        "Unexplained muscle aches and widespread tenderness (like Fibromyalgia)",
        "Chronic fatigue that isn't relieved by rest",
        "Chest pain or a racing heart (when cardiac issues are ruled out)",
        "Jaw pain and teeth grinding (bruxism)"
      ],
      earlyDetectionNote: "Important: The first step is always a thorough medical evaluation. Our AI-powered biomarker testing helps conclusively rule out other underlying physical diseases, making the diagnosis of psychosomatic pain accurate and reliable."
    },
    holisticApproach: {
      title: "Our Integrated Mind-Body Treatment Protocol",
      intro: "OPTM Healthcare Mohali provides a safe, confidential, and effective treatment path that integrates physical and psychological therapies.",
      methods: [
        "AI Biomarker Testing to rule out other pathologies",
        "Nervous System Regulation Techniques",
        "Personalized Stress-Reduction Movement Therapy",
        "Nutritional Support for Brain and Nerve Health",
        "Mindfulness and Body Awareness Training",
        "Collaboration with mental health professionals"
      ],
      improvements: [
        { time: "Week 1-2:", description: "Initial reduction in pain intensity and stress levels." },
        { time: "Week 3-6:", description: "Improved sleep, mood, and ability to manage symptoms." },
        { time: "Week 8-12:", description: "Significant, sustained pain relief and new coping strategies." },
        { time: "3-6 Months:", description: "Restored quality of life and resilience against future stress." }
      ]
    },
    preventionTips: {
      title: "Managing and Preventing Stress-Induced Pain",
      intro: "Learning to manage emotional health is key to preventing psychosomatic pain. Our therapists in Mohali recommend:",
      list: [
        "Practicing daily stress-reduction techniques (e.g., deep breathing, meditation).",
        "Engaging in regular, gentle exercise like walking or yoga.",
        "Ensuring consistent, high-quality sleep.",
        "Keeping a journal to process thoughts and emotions.",
        "Maintaining a balanced diet to support nervous system health.",
        "Setting healthy boundaries in personal and professional life."
      ]
    },
    ctaCard: {
      title: "Start Your Healing Journey in Mohali",
      price: "₹990/-",
      packageDescription: "Comprehensive Mind-Body Pain Assessment",
      buttonText: "Book Your Mohali Appointment",
      phoneNumber: "+91-172-505-5555",
      satisfactionRate: "92% Patient Success Rate"
    },
    whyChooseUs: {
      title: "Why Choose OPTM Mohali for Psychosomatic Pain?",
      list: [
        "Expertise in the complex mind-body connection.",
        "Advanced AI diagnostics to provide clear answers.",
        "A confidential, non-judgmental, and supportive environment.",
        "Personalized, holistic treatment plans—not a one-size-fits-all approach.",
        "Focus on long-term wellness and resilience.",
        "Proven success in treating pain where other methods have failed."
      ]
    }
  };
  
  return <ConditionPageLayout pageData={pageData} />;
}