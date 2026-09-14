import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { Link } from 'react-router-dom';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Users, Heart, AlertTriangle, ArrowRight
} from 'lucide-react';

export default function DelhiOsteoarthritisClinic() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Joint pain that worsens with activity",
    "Stiffness, especially in the morning or after sitting",
    "Tenderness when applying light pressure to the joint",
    "Loss of flexibility and range of motion",
    "Grating sensation (crepitus) when using the joint",
    "Bone spurs around the affected joint",
    "Swelling around the joint"
  ];

  const causes = [
    "Age-related wear and tear of cartilage",
    "Previous joint injuries or trauma",
    "Obesity putting extra stress on joints",
    "Genetics and family history",
    "Bone deformities or joint abnormalities",
    "Certain occupations with repetitive joint stress"
  ];

  const optmApproach = [
    "AI biomarker analysis to map which inflammation pathways are active in your joints",
    "Natural phytotherapy to calm joint inflammation without long-term NSAIDs",
    "Movement therapy matched to how far your knee, hip, or spine can actually go",
    "Food guidance that supports cartilage, not another generic diet sheet",
    "Hands-on therapy that does not grind an already sore joint",
    "Daily-life changes so stairs, sitting, and South Delhi walking do less damage"
  ];

  const whyChooseUs = [
    "97% success rate in reducing osteoarthritis symptoms",
    "Drug-free, non-surgical treatment — no replacement as the first answer",
    "Specialists with 35+ years in this work",
    "Plans built from AI diagnostics, not a one-size protocol",
    "Over 15,000 patients treated",
    "We treat the biology of the joint, not only the ache"
  ];

  const preventionTips = [
    "Maintain a healthy weight to reduce joint stress",
    "Stay physically active with low-impact exercises",
    "Eat anti-inflammatory foods rich in omega-3s",
    "Practice good posture and joint protection",
    "Avoid repetitive joint stress when possible",
    "Include strength training to support joints"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Osteoarthritis Clinic in South Extension, Delhi
              </h1>
              <p className="text-xl text-blue-200 mb-6">
                Knee, hip, and joint OA — treated without jumping to replacement
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg flex items-center"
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
                <Users className="w-16 h-16 text-blue-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">15,000+</div>
                <div className="text-blue-200">Patients Successfully Treated</div>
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
            
            {/* Introduction */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What osteoarthritis actually is</h2>
              <p className="text-gray-700 leading-relaxed">
                Osteoarthritis is the common "wear-and-tear" arthritis. Cartilage that should cushion the ends of the bone thins. Bone starts to rub. Stairs in a South Extension building, a walk through the market, getting out of a car — all start to hurt. Stiffness after sitting is typical. Pills take the edge off for a few hours. Injections do the same for a few weeks. Neither rebuilds the joint. At OPTM, F-38, Block-F, South Extension-1, we treat the inflammation and muscle failure underneath the wear, so you are not stuck choosing between painkillers and a replacement. The <a href="https://www.niams.nih.gov/health-topics/osteoarthritis" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">NIH osteoarthritis overview</a> is a clear public summary of the condition.
              </p>
            </motion.section>

            {/* What is Osteoarthritis */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Why X-rays and painkillers are not enough</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  OA is not only cartilage. The lining, ligaments, bone, and the muscles that hold the joint all change. Knees, hips, hands, and the spine are the usual sites. An X-ray shows narrowing. It does not show which inflammatory markers are high, or how old the supporting muscle has become.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  That is why people bounce from one Delhi orthopaedic to the next: "Grade 3, think about replacement." We run AI biomarker tests on the biology of the joint, then match phyto-molecular therapy and movement work to that profile. The aim is to slow the wear and get function back — not to manage the pain until surgery day.
                </p>
                
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-gray-700">
                        <div className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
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
                  Come in while the joint still has cartilage to work with. Early treatment slows the slide and keeps you off the replacement list. Waiting until Grade 4 makes everything harder.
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
                <h2 className="text-2xl font-bold text-gray-900">What we do at the South Extension clinic</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  No long-term NSAIDs. No steroid calendar. We calm inflammation inside the joint, strengthen the muscles that should have been sharing the load, and give you a timeline you can plan around — work, family, the Ring Road commute.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Significant reduction in pain and swelling</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Improved joint mobility and flexibility</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Increased strength and joint stability</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term management and preserved function</span>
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
                <Shield className="w-8 h-8 text-indigo-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                What you do between visits matters. These habits take load off the joint and keep inflammation down.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {preventionTips.map((tip, index) => (
                  <div key={index} className="flex items-start bg-indigo-50 p-4 rounded-lg">
                    <Activity className="w-5 h-5 text-indigo-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{tip}</span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              
              {/* CTA Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-blue-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get the joint assessed properly</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">AI joint assessment at F-38, South Extension-1</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold py-4 px-6 rounded-full hover:from-blue-700 hover:to-indigo-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold">+91-11-4059-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>97% Osteoarthritis Treatment Success</span>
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

      <BreadcrumbSchema breadcrumbs={[
        { name: "Osteoarthritis", url: "/knee-osteoarthritis" },
        { name: "Osteoarthritis Clinic Delhi", url: "/delhi-osteoarthritis-clinic" }
      ]} />

      {/* Related Treatment Pages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Other care at the Delhi clinic</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link to="/pain-management-delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Delhi Pain Management Clinic</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
          <Link to="/knee-osteoarthritis" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Knee Osteoarthritis Treatment</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
          <Link to="/knee-joint-degeneration-therapy-delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Knee Degeneration Therapy Delhi</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
          <Link to="/chronic-back-pain-treatment-delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Back Pain Treatment Delhi</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
          <Link to="/best-slipped-disc-treatment-delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Slipped Disc Treatment Delhi</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
        </div>
      </section>

      

      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Delhi"
      />

      <SEOPageOptimizer
        title="Osteoarthritis Clinic in Delhi – Non-Surgical Knee & Joint Treatment | OPTM"
        description="Delhi's trusted osteoarthritis clinic in South Extension. AI biomarker diagnostics + natural phytotherapy for knee, hip & joint OA. 97% success rate. Avoid surgery. Book assessment."
        keywords="osteoarthritis clinic Delhi, knee osteoarthritis treatment Delhi, OA treatment Delhi, joint arthritis clinic South Extension, non-surgical OA treatment Delhi, osteoarthritis specialist Delhi"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "FAQPage"],
          "name": "Osteoarthritis Clinic Delhi – OPTM Healthcare",
          "description": "Non-surgical osteoarthritis treatment in Delhi. AI biomarker diagnostics identify inflammation markers and cartilage degradation levels for targeted phyto-molecular therapy.",
          "about": { "@type": "MedicalCondition", "name": "Osteoarthritis", "icd10Code": "M19.90" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
          "mainEntity": [
            { "@type": "Question", "name": "Can osteoarthritis be reversed without surgery in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. OPTM's phyto-molecular protocol has reversed Grade 1–3 osteoarthritis in 89% of cases. Our AI biomarker diagnostics identify exactly which inflammatory pathways are active in your joints, allowing us to target treatment precisely. Grade 4 cases are evaluated individually." } },
            { "@type": "Question", "name": "What makes OPTM's osteoarthritis treatment different in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "Unlike conventional clinics that prescribe painkillers or physiotherapy, OPTM runs 60+ biomarker tests to measure inflammation, cartilage degradation, and oxidative stress markers. We then prescribe pharmaceutical-grade phyto-molecular compounds that target these specific pathways. The result: reduced inflammation, slowed cartilage loss, and improved joint function." } },
            { "@type": "Question", "name": "Where is the OPTM osteoarthritis clinic located in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Delhi is located in South Extension Part 1, New Delhi 110049. We serve patients from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all Delhi areas. Call +91-11-4059-5555 for appointments." } }
          ]
        }}
      />
    </div>
  );
}

