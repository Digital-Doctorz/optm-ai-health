
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Heart, Activity, XCircle, Brain } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import SEOOptimizer from '../components/SEOOptimizer';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import { Link } from 'react-router-dom';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';
export default function NonSurgicalPainManagementPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const pageTitle = "Non-Surgical Pain Management | Avoid Surgery in India";
  const metaDescription = "Explore safe and effective non-surgical pain management at OPTM Healthcare. Our natural therapies for back, knee, and joint pain offer a powerful alternative to surgery.";
  const keywords = "non-surgical pain management, avoid surgery, surgery alternative, natural pain treatment, pain management without surgery";
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Non-Surgical Pain Management",
    "description": "A collection of natural, non-invasive therapies designed to treat chronic pain and avoid the need for surgery.",
    "medicalSpecialty": "PainMedicine",
    "provider": {
      "@type": "MedicalBusiness",
      "name": "OPTM Healthcare"
    },
    "medicalAudience": {
      "@type": "MedicalAudience",
      "audienceType": "Patient"
    }
  };

  const faqData = [
    { question: "Can chronic pain really be managed without surgery?", answer: "Yes. Over 98% of our patients successfully manage their chronic pain without surgery using a combination of AI-guided diagnostics, phyto-molecular therapy, and personalized movement protocols." },
    { question: "How long does non-surgical pain management take to work?", answer: "Most patients experience significant pain reduction within 2-4 weeks of starting treatment. Full recovery typically takes 8-12 weeks depending on the condition and severity." },
    { question: "What conditions can be treated without surgery?", answer: "We treat a wide range of conditions including knee osteoarthritis, back pain, slipped disc, sciatica, cervical spondylosis, muscle fibrosis, and other chronic pain conditions." },
    { question: "Is non-surgical pain treatment safe for everyone?", answer: "No. We run blood work first. Active infection, uncontrolled diabetes, and some blood thinners change the plan. Surgical emergencies are not treated here." },
    { question: "How does non-surgical treatment differ from pain medication?", answer: "Pain medications mask symptoms temporarily without addressing the underlying cause. Non-surgical treatment at OPTM targets the root biological drivers — inflammation, muscle degeneration, and metabolic dysfunction — leading to lasting relief rather than temporary suppression." },
    { question: "Will I need to take time off work for treatment?", answer: "Most treatments require minimal downtime. Phyto-molecular therapy sessions are typically 45-60 minutes and can be scheduled around your work day. Some patients benefit from 1-2 days of light activity after intensive sessions, but most resume normal activities immediately." },
    { question: "What if non-surgical treatment doesn't work for me?", answer: "Our AI diagnostic system achieves 97% accuracy in identifying the root cause, so treatment failure is rare. If you do not respond to the initial protocol, we reassess your biomarkers and adjust the approach. Surgery remains an option, but we exhaust all non-surgical avenues first." },
    { question: "Are the results of non-surgical treatment permanent?", answer: "For most patients, yes. Because we treat the underlying biological cause — not just symptoms — the results are lasting. We provide maintenance protocols and periodic monitoring to prevent recurrence and keep your biomarkers in the healthy range." },

    // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
    ...getFaqsForPath('/non-surgical-pain-management').map((f) => ({ question: f.question, answer: f.answer })),
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <SEOPageOptimizer title={pageTitle} description={metaDescription} keywords={keywords} />
      <SEOOptimizer 
        page={{ name: "Non-Surgical Pain Management", url: "/non-surgical-pain-management" }}
        customSchema={schema}
        faqData={faqData}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Pain Management", url: "/treatments" },
        { name: "Non-Surgical Pain Management", url: "/non-surgical-pain-management" }
      ]} />

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-white" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Non-Surgical Pain Management</h2>
            <VoiceSearchQA
              questions={[
                { question: "How does non-surgical treatment differ from pain medication?", answer: "Pain medications mask symptoms temporarily without addressing the underlying cause. Non-surgical treatment at OPTM targets the root biological drivers — inflammation, muscle degeneration, and metabolic dysfunction — leading to lasting relief rather than temporary suppression." },
                { question: "How long does non-surgical pain management take to work?", answer: "Most patients experience significant pain reduction within 2–4 weeks of starting treatment. Full recovery typically takes 8–12 weeks depending on the condition and severity." },
                { question: "What conditions can be treated without surgery?", answer: "We treat knee osteoarthritis, back pain, slipped disc, sciatica, cervical spondylosis, muscle fibrosis, and 30+ other chronic pain conditions with 98% surgery avoidance." },
                { question: "Is non-surgical pain treatment safe for everyone?", answer: "We run blood work first. Active infection, uncontrolled diabetes, and some blood thinners change the plan. Surgical emergencies are not treated here. We are honest about who needs surgery." }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 to-emerald-700 text-white py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Shield className="w-16 h-16 mx-auto mb-4 text-green-200" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4">Non-Surgical Pain Management – Pain Therapy & Rehabilitation</h1>
            <p className="text-xl sm:text-2xl text-green-100 max-w-4xl mx-auto">
              Back, knee, sciatica, joints. 98% of our patients did not need an operation. Surgery is still the right call for some — we will say if that is you.
            </p>
            <button 
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="mt-8 bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-lg transform hover:scale-105"
            >
              Explore Surgery Alternatives
            </button>
          </motion.div>
        </div>
      </section>

      {/* Why Avoid Surgery Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">The Hidden Risks of "Quick-Fix" Surgery – Why Choose Pain Therapy & Rehabilitation</h2>
            <p className="mt-4 text-lg text-gray-600">Surgery should be a last resort, not the first option. It often comes with risks that are overlooked. OPTM's non-surgical alternatives treat the root cause safely.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Long Recovery Time", desc: "Weeks or months of downtime, affecting your work and quality of life." },
              { title: "Risk of Complications", desc: "Including infections, blood clots, and nerve damage." },
              { title: "Doesn't Treat Root Cause", desc: "Surgery often fixes a structural issue but not the underlying biological problem." },
              { title: "Potential for Failed Surgery", desc: "A significant percentage of surgeries fail to provide long-term pain relief." }
            ].map((risk, index) => (
              <motion.div key={index} className="bg-white p-6 rounded-xl shadow-lg border">
                <XCircle className="w-8 h-8 text-red-500 mb-3" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">{risk.title}</h3>
                <p className="text-gray-600">{risk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Our Natural, Non-Surgical Approach */}
      <section className="py-16 sm:py-24 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Safe & Effective Alternatives</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Phyto-Molecular Therapy", desc: "Concentrated plant compounds that drop inflammation and give damaged tissue a chance to repair. Not a cortisone shot." },
              { icon: Activity, title: "Personalized Movement RX", desc: "Strengthen the muscles that should have been protecting the joint or disc. Built off your markers, not a printout." },
              { icon: Brain, title: "AI-Powered Guidance", desc: "The blood panel decides the plan. We do not guess from the MRI caption." },
            ].map((approach, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg text-center">
                <div className="flex justify-center items-center mb-4 bg-green-100 rounded-full w-20 h-20 mx-auto">
                  <approach.icon className="w-10 h-10 text-green-700" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{approach.title}</h3>
                <p className="text-gray-600">{approach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions We Treat */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Conditions We Treat Without Surgery</h2>
            <p className="mt-4 text-lg text-gray-600">Our non-surgical protocols are effective for a broad spectrum of chronic pain conditions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Knee Osteoarthritis", desc: "Regenerate cartilage and reduce inflammation without knee replacement surgery using phyto-molecular therapy and movement correction." },
              { title: "Slipped Disc & Sciatica", desc: "Resolve disc bulges and nerve root compression through targeted muscle strengthening and anti-inflammatory phytotherapy." },
              { title: "Cervical Spondylosis", desc: "Treat neck pain, stiffness, and nerve compression without steroid injections or fusion surgery." },
              { title: "Frozen Shoulder", desc: "Break down capsular adhesions and restore full range of motion without manipulation under anesthesia." },
              { title: "Muscle Fibrosis", desc: "Remodel scar tissue and restore muscle elasticity using plant-based compounds and myofascial release." },
              { title: "Chronic Back Pain", desc: "Address the muscular and metabolic root causes of persistent back pain without opioids or invasive procedures." }
            ].map((condition, index) => (
              <div key={index} className="bg-green-50 p-6 rounded-xl border border-green-100 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{condition.title}</h3>
                <p className="text-gray-600 text-sm">{condition.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Journey */}
      <section className="py-16 sm:py-24 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Your Non-Surgical Treatment Journey</h2>
            <p className="mt-4 text-lg text-gray-600">From first assessment to lasting relief — here is what to expect.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">AI Biomarker Assessment</h3>
              <p className="text-gray-600 text-sm">A simple blood test analyzes 60+ biomarkers to identify the root cause of your pain with 97% accuracy.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Personalized Protocol</h3>
              <p className="text-gray-600 text-sm">Your treatment plan combines phyto-molecular therapy, movement correction, and nutritional support tailored to your biomarker profile.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Active Treatment Phase</h3>
              <p className="text-gray-600 text-sm">Weekly sessions and home protocols over 8-12 weeks. Most patients experience significant relief within 2-4 weeks.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Maintenance & Monitoring</h3>
              <p className="text-gray-600 text-sm">Periodic biomarker tracking and tune-up sessions ensure lasting results and prevent recurrence of pain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.question}
                  <span className="text-green-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                <div hidden={openFaq !== i} className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.answer}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Related conditions we treat</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/spine-pain-treatment", "Spine Pain"], ["/cervical-spondylosis", "Cervical Spondylosis"], ["/fibrosis-therapy", "Fibrosis Therapy"], ["/qi-spine-vs-optm", "QI Spine vs OPTM"], ["/dpmc-vs-optm", "DPMC vs OPTM"], ["/jiva-ayurveda-vs-optm", "Jiva vs OPTM"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium hover:bg-green-100 border border-green-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Author Byline */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        
      </div>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

