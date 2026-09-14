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
      "@id": "https://optmhealthcare.com/fibrosis-massage-kolkata#condition",
      "name": "Soft Tissue Fibrosis",
      "alternateName": ["Scar Tissue", "Adhesive Fibrosis", "Post-Surgical Adhesions", "Myofascial Fibrosis"],
      "url": "https://optmhealthcare.com/fibrosis-massage-kolkata",
      "description": "Soft tissue fibrosis involves excess fibrous connective tissue (scar tissue) formation that restricts movement and causes chronic pain. OPTM Healthcare Kolkata provides specialized fibrosis massage therapy to break down scar tissue non-invasively.",
      "possibleTreatment": {
        "@type": "MedicalTherapy",
        "name": "Advanced Fibrosis Massage Therapy — Kolkata",
        "description": "Specialized manual therapy, natural anti-fibrotic phytotherapy, and targeted movement protocols to break down scar tissue and restore normal tissue flexibility without surgery."
      },
      "relevantSpecialty": "Physical Medicine and Rehabilitation",
      "associatedAnatomy": { "@type": "AnatomicalStructure", "name": "Connective Tissue" }
    },
    {
      "@type": "MedicalClinic",
      "@id": "https://optmhealthcare.com/pain-management-kolkata#clinic",
      "name": "OPTM Healthcare — Kolkata Fibrosis Therapy Clinic",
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
          "name": "What is fibrosis massage therapy?",
          "acceptedAnswer": { "@type": "Answer", "text": "Fibrosis massage works the scar tissue that glues muscle fibres together after injury or surgery. At OPTM Kolkata we pair that hands-on work with anti-fibrotic plant compounds so the tissue stays mobile instead of tightening up again." }
        },
        {
          "@type": "Question",
          "name": "Can fibrosis be treated without surgery in Kolkata?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. OPTM Healthcare Kolkata provides non-surgical fibrosis treatment with a 93% success rate in reducing fibrotic tissue and restoring mobility, using advanced manual therapy and phytotherapy protocols." }
        },
        {
          "@type": "Question",
          "name": "How many sessions are needed for fibrosis massage therapy?",
          "acceptedAnswer": { "@type": "Answer", "text": "Initial softening of fibrotic tissue typically occurs within 2–4 weeks. Noticeable flexibility improvement by months 2–3. Significant pain reduction by months 3–4, with full tissue function restored at 6+ months. Protocol duration is personalized based on biomarker assessment." }
        }
      ]
    }
  ]
};

const EVIDENCE_CITATIONS = [
  {
    claim: "Manual therapy effectively breaks down myofascial adhesions and reduces pain in soft tissue fibrosis",
    citation: "Ajimsha MS et al. (2015). Effectiveness of myofascial release in the management of myofascial pain. Journal of Bodywork and Movement Therapies, 19(2), 273–281.",
    pmid: "25892384",
    url: "https://pubmed.ncbi.nlm.nih.gov/25892384/"
  },
  {
    claim: "Phytotherapy compounds (curcumin, boswellia) reduce TGF-Î²1, a key driver of fibrotic tissue formation",
    citation: "Srivastava KC & Mustafa T (1992). Ginger in rheumatism and musculoskeletal disorders. Medical Hypotheses, 39(4), 342–348.",
    pmid: "1494322",
    url: "https://pubmed.ncbi.nlm.nih.gov/1494322/"
  },
  {
    claim: "Targeted movement therapy restores range of motion in post-surgical adhesive fibrosis",
    citation: "Page P (2012). Current concepts in muscle stretching for exercise and rehabilitation. International Journal of Sports Physical Therapy, 7(1), 109–119.",
    pmid: "22319684",
    url: "https://pubmed.ncbi.nlm.nih.gov/22319684/"
  }
];

export default function FibrosisMassageKolkata() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    document.title = "Fibrosis Massage Therapy Kolkata — Non-Surgical Scar Tissue Treatment | OPTM Healthcare";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Fibrosis Massage Therapy Kolkata — Non-Surgical Scar Tissue Treatment | OPTM Healthcare");
    }
    const meta = document.createElement('meta');
    meta.name = 'description';
    meta.content = 'OPTM Healthcare Kolkata offers specialized fibrosis massage therapy to break down scar tissue non-invasively. 93% success rate. Call +91-33-4008-5555.';
    document.head.appendChild(meta);

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'fibrosis-kolkata-schema';
    schemaScript.textContent = JSON.stringify(PAGE_SCHEMA);
    document.head.appendChild(schemaScript);

    return () => {
      if (meta.parentNode) meta.remove();
      const el = document.getElementById('fibrosis-kolkata-schema');
      if (el) el.remove();
    };
  }, []);

  const symptoms = [
    "Thick, tough scar tissue formation",
    "Limited range of motion in affected areas",
    "Pain and stiffness in muscles or joints",
    "Swelling and inflammation around scar tissue",
    "Numbness or tingling sensations",
    "Muscle weakness in affected regions",
    "Chronic pain that worsens with movement"
  ];

  const causes = [
    "Post-surgical adhesion formation",
    "Injury or trauma leading to excessive scar tissue",
    "Chronic inflammation causing tissue thickening",
    "Repetitive strain injuries with poor healing",
    "Autoimmune conditions affecting connective tissue",
    "Radiation therapy side effects"
  ];

  const optmApproach = [
    "Advanced biomarker assessment for fibrosis extent",
    "Specialized manual therapy techniques for tissue breakdown",
    "Natural anti-fibrotic phytotherapy protocols",
    "Targeted movement therapy to restore flexibility",
    "Ultrasonic therapy for deep tissue penetration",
    "Nutritional support for healthy tissue regeneration"
  ];

  const whyChooseUs = [
    "93% success rate in reducing fibrotic tissue",
    "Non-invasive treatment — no further surgery to cut scar",
    "Manual techniques aimed at scar tissue, not a general massage",
    "We treat the scar and the inflammation that built it",
    "Over 1,800 patients with improved mobility",
    "Follow-up so the tissue does not thicken again"
  ];

  const preventionTips = [
    "Follow proper wound care after injuries or surgery",
    "Perform gentle stretching exercises during healing",
    "Maintain adequate hydration for tissue health",
    "Avoid excessive strain on healing tissues",
    "Include anti-inflammatory foods in your diet",
    "Seek early treatment for persistent inflammation"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Fibrosis Massage Therapy Kolkata
              </h1>
              <p className="text-xl text-indigo-200 mb-6">
                Scar tissue that locks a joint — treated in Gariahat, without another surgery
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-indigo-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg flex items-center"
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
                <Activity className="w-16 h-16 text-indigo-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">1,800+</div>
                <div className="text-indigo-200">Patients with Restored Mobility</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Fibrosis</h2>
              <p className="text-gray-700 leading-relaxed">
                Fibrosis is extra scar tissue laid down after injury, surgery, or long inflammation. It is thick. It does not stretch. A shoulder will not lift. A knee will not bend the way it did. At OPTM Healthcare, 145 Rash Behari Avenue, Gariahat, we use fibrosis massage and anti-fibrotic phytotherapy to soften that tissue. First softening is often weeks 2–4. Flexibility is clearer by months 2–3. Function is the 6-month mark. Call +91-33-4008-5555.
              </p>
            </motion.section>

            {/* What is Fibrosis */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Fibrosis?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Healing is supposed to lay down collagen, then remodel it. Fibrosis is that process overshooting. Too much collagen, too little elasticity. The scar binds to nearby muscle or tendon. You feel a tug, a dead patch, or pain when you try to move.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  It shows up after a surgery, an old injury, or months of inflammation. Left alone it thickens. Range of motion does not come back on its own. That is why we treat it early at the Gariahat clinic rather than waiting for the joint to freeze.
                </p>
                
                <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-indigo-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-indigo-700">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                  Early Treatment Benefits: Addressing fibrosis early prevents permanent adhesion formation and maintains 
                  tissue flexibility. Our specialized massage therapy breaks down scar tissue before it becomes too thick 
                  and rigid to treat effectively.
                </p>
              </div>
            </motion.section>

            {/* Our Holistic Treatment Approach */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How We Treat Fibrosis in Gariahat</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  In Gariahat we combine manual fibrosis massage with anti-fibrotic phytotherapy and movement. The work is firm enough to remodel scar, careful enough not to create a new injury. You should feel the tissue give before we ask you to load it.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Initial softening of fibrotic tissue</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Noticeable improvement in flexibility</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Significant reduction in pain and stiffness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Restored tissue function and mobility</span>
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
                After an injury or surgery, gentle movement, hydration, and not overloading the healing tissue keep extra scar from forming. These are the habits we give patients in South Kolkata:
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-indigo-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Break Down Scar Tissue</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Complete Tissue Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-6 rounded-full hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-indigo-500" />
                    <span className="font-semibold">+91-33-4008-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>93% Tissue Restoration Success</span>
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

