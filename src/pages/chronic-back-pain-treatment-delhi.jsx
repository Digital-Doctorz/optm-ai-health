import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { Link } from 'react-router-dom';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, ArrowRight
} from 'lucide-react';
import MedicalAuthorByline from '@/components/MedicalAuthorByline';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { SEOPageOptimizer } from '@/components/SEOHelpers';

export default function ChronicBackPainTreatmentDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Dull, aching pain that persists for 3 months or longer",
    "Sharp, shooting pain that can radiate down the leg",
    "Stiffness and difficulty moving or standing up straight",
    "Pain that worsens with prolonged sitting or standing",
    "Limited flexibility or range of motion of the back",
    "Muscle aches and spasms"
  ];

  const causes = [
    "Muscle or ligament strain from improper lifting or sudden movements",
    "Degenerative disc disease as discs lose cushioning",
    "Herniated or bulging discs pressing on nerves",
    "Spinal stenosis (narrowing of the spinal canal)",
    "Skeletal irregularities like scoliosis",
    "Osteoarthritis affecting the spine"
  ];

  const optmApproach = [
    "AI-powered muscle age assessment to identify weak support muscles",
    "Natural anti-inflammatory phytotherapy to calm nerve irritation",
    "Personalized Movement RX to strengthen core and back muscles",
    "Advanced manual therapy to restore spinal alignment",
    "Non-invasive techniques to decompress the spine",
    "Ergonomic and lifestyle coaching to prevent re-injury"
  ];

  const whyChooseUs = [
    "96% success in providing long-term relief from chronic back pain",
    "Focus on treating the root cause, not just masking symptoms with painkillers",
    "Helps patients avoid invasive spinal surgery",
    "Comprehensive diagnostics for a precise and effective plan",
    "Over 20,000 back pain cases successfully treated",
    "Empowers patients with tools for lifelong back health"
  ];

  const preventionTips = [
    "Engage in regular low-impact aerobic activities",
    "Build muscle strength and flexibility in your core and back",
    "Maintain a healthy weight",
    "Use proper body mechanics when lifting",
    "Ensure your workstation is ergonomically set up",
    "Quit smoking to improve blood flow to the spine"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-red-700 to-orange-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full text-sm font-semibold mb-4 border border-white/20">
                🏆 Delhi's Most Trusted Non-Surgical Back Pain Clinic
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                You've Tried Everything for Your Back Pain. Now Try the One Thing That Actually Looks for the Cause.
              </h1>
              <p className="text-xl text-red-100 mb-4 leading-relaxed">
                20,000+ Delhi patients came to us after years of painkillers, physio, injections, and specialists who said "live with it." Our AI found the real problem — weak, degenerated spinal muscles — in one blood test. Then we fixed it. Naturally. Permanently.
              </p>
              <p className="text-red-200 mb-6 text-base">
                96% success rate. Zero surgery. For ₹990.
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-red-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book My ₹990 Assessment Now
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "20,000+", label: "Delhi Backs Healed" },
                { value: "96%", label: "Success Rate" },
                { value: "₹990", label: "Full AI Assessment" },
                { value: "0", label: "Surgeries Needed (89%)" }
              ].map((stat, i) => (
                <div key={i} className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm text-center border border-white/20">
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-red-200 text-sm">{stat.label}</div>
                </div>
              ))}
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Here's Why Your Back Pain Has Lasted This Long — and Why It Doesn't Have To.</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Chronic back pain affects over 540 million people globally. In India, it's the #1 reason for lost work days. And the standard medical response — painkillers, physiotherapy, maybe a steroid injection — works for about 40% of people. The other 60%? They keep hurting, keep spending, and start believing this is just who they are now.
              </p>
              <p className="text-gray-700 leading-relaxed">
                It doesn't have to be that way. The reason most treatments fail is that they treat the symptom — pain — without ever asking <em>why</em> the pain exists. At OPTM Healthcare Delhi, we ask why. Our AI analyses 40+ blood biomarkers to measure your spinal support muscle health, inflammation cascades, and tissue degeneration — the real drivers of chronic back pain. Once we know what's broken, we fix it. Not manage it. Fix it.
              </p>
            </motion.section>

            {/* What is Chronic Back Pain */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">The Real Reason Your Back Hurts — And Why Your Doctors Keep Missing It</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Here's the brutal truth: your MRI shows the disc. Your X-ray shows the vertebrae. Neither shows your paraspinal muscles — the deep stabilising muscles that literally hold your spine together. When those muscles degenerate (which happens silently, due to aging, metabolic dysfunction, or inflammation), your spine becomes unstable. The discs take the load they were never designed to take. The nerves get compressed. You hurt.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  This is what Dr. Apurba Ganguly's 35 years of biochemistry research discovered — and what our AI biomarker system measures. We look at muscle enzyme panels, oxidative stress markers, inflammatory cytokines, and mitochondrial function. That's where the real answer is.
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
                  Early Treatment Benefits: Don't let back pain become your new normal. Addressing the root cause early can prevent years of discomfort and disability, and help you avoid the need for surgery down the line.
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
                <h2 className="text-2xl font-bold text-gray-900">What We Actually Do — Step by Step</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Look, we're not going to throw generic treatments at you and see what sticks. Every step of your care at OPTM Delhi is driven by your specific biomarker data — because your back pain isn't the same as anyone else's back pain, even if the symptoms look identical on an MRI.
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
                      <span className="text-sm"><strong>Month 1:</strong> Significant reduction in daily pain levels</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Improved core strength and spinal stability</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Ability to return to normal activities with confidence</span>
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
                A healthy back requires daily care. We equip our patients with the knowledge to protect their spine for life.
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
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              
              {/* CTA Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-red-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">Your Back Pain Has a Cause. Let's Find It.</h3>
                <p className="text-gray-600 text-sm text-center mb-4">One session. 40+ biomarkers. A real answer — not more guesswork.</p>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-red-700 mb-1">₹990/-</div>
                  <div className="text-gray-600 text-sm">AI Biomarker Assessment + Expert Consultation + Treatment Plan</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-red-700 to-orange-800 text-white font-bold py-4 px-6 rounded-full hover:from-red-800 hover:to-orange-900 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-red-500" />
                    <span className="font-semibold">+91-11-4059-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>India's Leading Non-Surgical Back Pain Experts</span>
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
                  <h3 className="text-xl font-bold text-gray-900">Why OPTM Delhi — Not Another Clinic</h3>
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

      {/* Related Treatment Pages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Explore More Back Pain Treatments at OPTM Delhi</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link to="/pain-management-delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Delhi Pain Management Clinic</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
          <Link to="/best-slipped-disc-treatment-delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Slipped Disc Treatment Delhi</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
          <Link to="/delhi-osteoarthritis-clinic" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Osteoarthritis Clinic Delhi</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
          <Link to="/knee-joint-degeneration-therapy-delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Knee Degeneration Therapy</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
          <Link to="/sciatica-treatment-delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Sciatica Treatment Delhi</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
        </div>
      </section>

      {/* Breadcrumb */}<BreadcrumbSchema breadcrumbs={[
  { name: "Chronic Pain", url: "/chronic-pain-treatment" },
  { name: "Back Pain Treatment Delhi", url: "/chronic-back-pain-treatment-delhi" }
]} />

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalAuthorByline
          lastUpdated="2026-05-01"
          nextReviewDue="2026-08-01"
          readTime="4 min"
        />
      </div>

      <SEOPageOptimizer
  title="Chronic Back Pain Treatment in Delhi – Non-Surgical | Dr. Apurba Ganguly | OPTM"
  description="End chronic back pain in Delhi without surgery. OPTM's AI biomarker diagnostics identify the root cause. 100,000+ patients treated. South Extension clinic. Book ₹990 assessment."
  keywords="chronic back pain treatment Delhi, back pain specialist Delhi, lower back pain treatment, non-surgical back treatment Delhi, sciatica pain relief Delhi, slipped disc treatment Delhi, back pain clinic South Extension"
  schemaData={{
    "@context": "https://schema.org",
    "@type": ["MedicalWebPage", "FAQPage"],
    "name": "Chronic Back Pain Treatment Delhi – OPTM Healthcare",
    "description": "Evidence-based, non-surgical chronic back pain treatment in Delhi. AI biomarker diagnostics + phyto-molecular therapy. Serving South Extension, Safdarjung, Lajpat Nagar.",
    "about": { "@type": "MedicalCondition", "name": "Chronic Back Pain", "icd10Code": "M54.5" },
    "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
    "mainEntity": [
      { "@type": "Question", "name": "Can chronic back pain be cured without surgery in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. OPTM's AI biomarker diagnostics identify the root cause of your back pain — whether it's disc degeneration, muscle fibrosis, or nerve compression. Our phyto-molecular therapy addresses the cause directly, not just the symptoms. 96% of our Delhi patients experience significant relief without surgery." } },
      { "@type": "Question", "name": "Where is OPTM's back pain clinic located in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Delhi is located in South Extension Part 1, New Delhi 110049. We're easily accessible from Safdarjung, Lajpat Nagar, Greater Kailash, and all parts of Delhi. Same-week appointments available. Call +91-11-4059-5555." } },
      { "@type": "Question", "name": "How is OPTM different from a physiotherapy clinic for back pain?", "acceptedAnswer": { "@type": "Answer", "text": "Physiotherapy manages symptoms through exercise and massage. OPTM runs 40+ biomarker diagnostics to identify the molecular root cause of your back pain, then uses pharmaceutical-grade phyto-molecular compounds to reverse tissue damage at the cellular level. We treat the cause, not just the symptoms." } }
    ]
  }}
/>

      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Delhi"
      />
    </div>
  );
}