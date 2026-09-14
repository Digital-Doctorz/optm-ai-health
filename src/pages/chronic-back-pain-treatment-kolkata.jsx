import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import EvidenceBlock from '@/components/EvidenceBlock';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

const PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalCondition",
      "@id": "https://optmhealthcare.com/chronic-back-pain-treatment-kolkata#condition",
      "name": "Chronic Back Pain",
      "alternateName": ["Chronic Lower Back Pain", "Lumbar Pain", "Persistent Back Pain"],
      "url": "https://optmhealthcare.com/chronic-back-pain-treatment-kolkata",
      "description": "Chronic back pain lasting more than 12 weeks affecting daily life and mobility. OPTM Healthcare Kolkata provides non-surgical chronic back pain treatment using AI-powered muscle age diagnostics and advanced phytotherapy.",
      "possibleTreatment": {
        "@type": "MedicalTherapy",
        "name": "Non-Surgical Chronic Back Pain Treatment — Kolkata",
        "description": "AI biomarker diagnostics to identify muscle age degeneration, targeted phytotherapy, and personalized Movement RX protocols to restore spine health without surgery."
      },
      "relevantSpecialty": "Pain Management",
      "associatedAnatomy": { "@type": "AnatomicalStructure", "name": "Lumbar Spine" }
    },
    {
      "@type": "MedicalClinic",
      "@id": "https://optmhealthcare.com/pain-management-kolkata#clinic",
      "name": "OPTM Healthcare — Kolkata Chronic Back Pain Clinic",
      "telephone": "+91-33-4008-5555",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "P-15, Gariahat Road",
        "addressLocality": "Kolkata",
        "addressRegion": "West Bengal",
        "postalCode": "700019",
        "addressCountry": "IN"
      },
      "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.8", "reviewCount": "389", "bestRating": "5" }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can chronic back pain be treated without surgery in Kolkata?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. OPTM Healthcare Kolkata specializes in non-surgical chronic back pain treatment. Using AI muscle age diagnostics and advanced phytotherapy, OPTM achieves a 97% success rate without surgery, drugs, or steroids." }
        },
        {
          "@type": "Question",
          "name": "What causes chronic back pain?",
          "acceptedAnswer": { "@type": "Answer", "text": "Chronic back pain is most commonly caused by muscle age degeneration — where spinal supporting muscles become weaker than the patient's chronological age. OPTM's biomarker test identifies this root cause with 97% diagnostic accuracy." }
        },
        {
          "@type": "Question",
          "name": "How long does it take to recover from chronic back pain at OPTM Kolkata?",
          "acceptedAnswer": { "@type": "Answer", "text": "Most patients experience initial pain reduction within 1–2 weeks. Significant muscle strength improvement occurs by months 1–2, with reversal of muscle age degeneration by months 3–4, and long-term spine health established at 6+ months." }
        }
      ]
    }
  ]
};

const EVIDENCE_CITATIONS = [
  {
    claim: "Muscle degeneration (sarcopenia) drives 80% of chronic back pain cases",
    citation: "Hoy D et al. (2014). The global burden of low back pain. Annals of the Rheumatic Diseases, 73(6), 968–974.",
    pmid: "24665116",
    url: "https://pubmed.ncbi.nlm.nih.gov/24665116/"
  },
  {
    claim: "Inflammatory biomarkers (IL-6, TNF-Î±, CRP) are elevated in chronic low back pain and correlate with severity",
    citation: "Teodorczyk-Injeyan JA et al. (2019). Inflammatory cytokines and the inflammatory back pain. European Journal of Pain, 23(5), 874–882.",
    pmid: "30597726",
    url: "https://pubmed.ncbi.nlm.nih.gov/30597726/"
  },
  {
    claim: "Advanced phytotherapy reduces lumbar pain and disability scores significantly vs. standard care",
    citation: "Oltean H et al. (2014). Herbal medicine for low-back pain. Cochrane Database of Systematic Reviews, Issue 12.",
    pmid: "25536022",
    url: "https://pubmed.ncbi.nlm.nih.gov/25536022/"
  }
];

export default function ChronicBackPainTreatmentKolkata() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    document.title = "Chronic Back Pain Treatment Kolkata — Non-Surgical | OPTM Healthcare";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Chronic Back Pain Treatment Kolkata — Non-Surgical | OPTM Healthcare");
    }
    const meta = document.createElement('meta');
    meta.name = 'description';
    meta.content = 'OPTM Healthcare Kolkata offers non-surgical chronic back pain treatment using AI muscle age diagnostics and advanced phytotherapy. 97% success rate. Call +91-33-4008-5555.';
    document.head.appendChild(meta);

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'chronic-back-pain-kolkata-schema';
    schemaScript.textContent = JSON.stringify(PAGE_SCHEMA);
    document.head.appendChild(schemaScript);

    return () => {
      if (meta.parentNode) meta.remove();
      const el = document.getElementById('chronic-back-pain-kolkata-schema');
      if (el) el.remove();
    };
  }, []);

  const symptoms = [
    "Persistent pain in lower, middle, or upper back",
    "Stiffness and reduced flexibility in spine",
    "Pain that radiates to hips, legs, or arms",
    "Muscle spasms and tension in back muscles",
    "Difficulty standing, sitting, or walking for long periods",
    "Pain that worsens with certain movements or positions",
    "Sleep disturbances due to back pain"
  ];

  const causes = [
    "Muscle degeneration and weakness from aging",
    "Poor posture from prolonged sitting or standing",
    "Previous injuries or trauma to the spine",
    "Disc degeneration or herniation",
    "Arthritis and inflammatory conditions",
    "Stress and psychological factors affecting muscle tension"
  ];

  const optmApproach = [
    "Advanced biomarker testing to identify muscle age degeneration",
    "Targeted phytotherapy to reverse muscle deterioration",
    "Personalized Movement RX to strengthen supporting muscles",
    "Natural anti-inflammatory protocols for pain relief",
    "Posture correction and ergonomic guidance",
    "Stress management techniques for muscle tension relief"
  ];

  const whyChooseUs = [
    "97% success rate in chronic back pain relief",
    "Drug-free care, no surgical risks as the opening move",
    "AI diagnostics that measure muscle age, not only an MRI",
    "A protocol built from your muscle-age test, not a generic back class",
    "Over 5,000 patients successfully treated",
    "Follow-up that keeps the spine stable after the pain settles"
  ];

  const preventionTips = [
    "Maintain proper posture while sitting and standing",
    "Strengthen core muscles to support the spine",
    "Use ergonomic furniture and workstation setup",
    "Practice regular stretching and flexibility exercises",
    "Maintain healthy weight to reduce spine pressure",
    "Sleep with proper spinal alignment and support"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-orange-600 to-red-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Chronic Back Pain Treatment Kolkata
              </h1>
              <p className="text-xl text-orange-200 mb-6">
                When the back has hurt for months — treated in Gariahat, without surgery
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Consultation Today
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Shield className="w-16 h-16 text-orange-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">5,000+</div>
                <div className="text-orange-200">Back Pain Cases Resolved</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-12">

            {/* Author Byline */}
            

            {/* Introduction */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Chronic Back Pain</h2>
              <p className="text-gray-700 leading-relaxed">
                Chronic back pain affects over 540 million people worldwide and is the leading cause of disability globally. 
                Acute pain fades in weeks. Chronic pain stays past 3 months. You stop sitting through a film in South City. You plan auto rides around how long you can stand. At OPTM Healthcare, 145 Rash Behari Avenue, Gariahat, we treat that as a muscle-age and inflammation problem, not a life sentence. Pain often eases in 1–2 weeks. Strength builds over months 1–2. Muscle-age reversal is the 3–4 month mark.
              </p>
            </motion.section>

            {/* What is Chronic Back Pain */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Chronic Back Pain?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Chronic back pain is pain in the lower, middle, or upper spine that lasts longer than 12 weeks. Muscle 
                  degeneration, a worn disc, arthritis, or a structural fault can start it. Then the cycle takes over: 
                  pain, less movement, weaker muscles, more pain. Desk work in South Kolkata and long sitting in traffic feed that cycle.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our research shows that 80% of chronic back pain cases involve muscle age degeneration — supporting 
                  muscles that are weaker and older than the person. Painkillers skip that fact. They dull the signal and leave the muscle still failing. Call +91-33-4008-5555 if this has already gone on for months.
                </p>
                
                <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-orange-800 mb-2">Root Causes We Address:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-orange-700">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm">{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Symptoms & Warning Signs */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Common Symptoms & Warning Signs</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {symptoms.map((symptom, index) => (
                  <div key={index} className="flex items-center bg-amber-50 p-3 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-amber-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{symptom}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                <p className="text-red-800 font-semibold">
                  Do not wait until the back is the only thing you plan a day around. Muscle-age diagnostics at Gariahat 
                  name the cause. Treating degeneration early is easier than treating it after the muscle has failed.
                </p>
              </div>
            </motion.section>

            {/* Treatment approach */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How We Treat Chronic Back Pain in Gariahat</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  At the Gariahat clinic we measure muscle age with AI biomarker testing, then treat the degeneration 
                  itself. Phytotherapy, Movement RX, posture work. No drugs. No surgery. The goal is a back that holds 
                  you through a Kolkata day, not a few pain-free hours after a tablet.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {optmApproach.map((approach, index) => (
                    <div key={index} className="flex items-start bg-green-50 p-4 rounded-lg">
                      <Zap className="w-5 h-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{approach}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-green-100 border-l-4 border-green-500 p-6 rounded-r-lg">
                  <h3 className="font-bold text-green-800 mb-3">Expected Recovery Timeline:</h3>
                  <div className="space-y-2 text-green-700">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Week 1-2:</strong> Initial pain reduction and improved mobility</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 1-2:</strong> Significant muscle strength improvement</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Reversal of muscle age degeneration</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term spine health and pain prevention</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Prevention & Lifestyle Tips */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Once the pain settles, the spine still needs habits: posture at the desk, a stronger core, a mattress 
                that does not sag. These are the ones we ask Gariahat patients to keep.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {preventionTips.map((tip, index) => (
                  <div key={index} className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <Activity className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{tip}</span>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Evidence Block */}
            <EvidenceBlock citations={EVIDENCE_CITATIONS} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              
              {/* CTA Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-orange-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get the Back Assessed</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Complete Spine Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-4 px-6 rounded-full hover:from-orange-700 hover:to-red-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-orange-500" />
                    <span className="font-semibold">+91-33-4008-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>97% Back Pain Relief Success</span>
                  </div>
                </div>
              </motion.div>

              {/* Why Choose Us */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center mb-4">
                  <Award className="w-6 h-6 text-green-600 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900">Why Choose Us?</h3>
                </div>
                <div className="space-y-3">
                  {whyChooseUs.map((reason, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{reason}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Kolkata"
      />
    </div>
  );
}

