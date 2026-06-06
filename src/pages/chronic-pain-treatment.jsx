import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, XCircle, Shield, Brain, Activity, Heart, Plus } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '../components/MedicalAuthorByline';

export default function ChronicPainTreatmentPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen">
      <SEOPageOptimizer
        title="Chronic Pain Treatment India – Non-Surgical, Drug-Free | OPTM Healthcare"
        description="India's most trusted chronic pain treatment. AI biomarker diagnostics + phyto-molecular therapy for lasting relief. 89% reduce surgery need. 20,000+ patients. 3 clinics. Book ₹990 assessment."
        keywords="chronic pain treatment India, chronic pain specialist, pain management clinic India, chronic pain relief without surgery, fibromyalgia treatment, neuropathy treatment, chronic pain clinic Delhi Kolkata Panchkula"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "FAQPage"],
          "name": "Chronic Pain Treatment India – OPTM Healthcare",
          "description": "India's leading chronic pain treatment with AI biomarker diagnostics and phyto-molecular therapy. 20,000+ patients treated across Delhi, Kolkata, and Panchkula.",
          "about": { "@type": "MedicalCondition", "name": "Chronic Pain", "icd10Code": "G89.4" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
          "mainEntity": [
            { "@type": "Question", "name": "What is chronic pain and how is it treated?", "acceptedAnswer": { "@type": "Answer", "text": "Chronic pain is pain lasting 12+ weeks, often without a clear cause. OPTM's AI biomarker diagnostics identify the molecular root cause — whether inflammation, nerve damage, or tissue degeneration — and targets it with pharmaceutical-grade phyto-molecular compounds for lasting relief without drugs or surgery." } },
            { "@type": "Question", "name": "How is OPTM different from other chronic pain clinics?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM is India's only clinic combining AI-driven 40+ biomarker diagnostics with phyto-molecular therapy. Our 89% surgery avoidance rate and 20,000+ successfully treated patients make us a leader in evidence-based, non-surgical chronic pain management. We have clinics in Delhi, Kolkata, and Panchkula." } },
            { "@type": "Question", "name": "Which chronic pain conditions does OPTM treat?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM treats 30+ conditions including knee osteoarthritis, chronic back pain, slipped disc, frozen shoulder, sciatica, rheumatoid arthritis, fibromyalgia, neuropathy, migraines, tendonitis, plantar fasciitis, and more. Each patient receives a personalized treatment protocol based on their biomarker profile." } }
          ]
        }}
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-700 via-teal-600 to-green-600 text-white py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4">Advanced Chronic Pain Treatment</h1>
            <p className="text-xl sm:text-2xl text-blue-100 max-w-4xl mx-auto">
              Break free from the cycle of chronic pain with our scientifically-proven, natural, and non-surgical solutions.
            </p>
            <button 
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="mt-8 bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg transform hover:scale-105"
            >
              Get Your Pain-Free Life Back
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      <BreadcrumbSchema breadcrumbs={[
        { name: "Home", url: "/" },
        { name: "Chronic Pain Treatment", url: "/chronic-pain-treatment" }
      ]} />

      {/* Why Conventional Treatments Fail */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why Most Pain Treatments Fail</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">The conventional approach often masks symptoms instead of addressing the true biological root cause.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
              <div className="flex items-center mb-3">
                <XCircle className="w-8 h-8 text-red-500 mr-3" />
                <h3 className="text-2xl font-bold text-red-800">The Conventional Approach</h3>
              </div>
              <ul className="space-y-2 text-red-700">
                <li><strong className="font-semibold">Symptom Masking:</strong> Uses painkillers and anti-inflammatories that hide pain without healing.</li>
                <li><strong className="font-semibold">Inaccurate Diagnosis:</strong> Relies on MRIs that often miss the cellular-level cause of pain.</li>
                <li><strong className="font-semibold">Risky Interventions:</strong> Pushes for invasive surgeries and steroid injections with major side effects.</li>
                <li><strong className="font-semibold">One-Size-Fits-All:</strong> Ignores your unique body chemistry and biomarker data.</li>
              </ul>
            </div>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
              <div className="flex items-center mb-3">
                <CheckCircle className="w-8 h-8 text-green-600 mr-3" />
                <h3 className="text-2xl font-bold text-green-800">The OPTM Healthcare Solution</h3>
              </div>
              <ul className="space-y-2 text-green-700">
                <li><strong className="font-semibold">Root Cause Healing:</strong> Targets the biological source of pain for lasting relief.</li>
                <li><strong className="font-semibold">AI-Powered Precision:</strong> Our biomarker analysis is 97% accurate in diagnosing the root cause.</li>
                <li><strong className="font-semibold">Safe & Natural:</strong> Uses non-surgical, natural therapies with zero side effects.</li>
                <li><strong className="font-semibold">Personalized For You:</strong> Creates a unique treatment plan based on your personal biomarker profile.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-16 sm:py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our 4-Step Path to a Pain-Free Life</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Brain, title: "AI Diagnosis", desc: "Pinpoint the true source of pain with our advanced biomarker testing." },
                { icon: Heart, title: "Personalized Plan", desc: "Receive a custom treatment protocol based on your unique biological data." },
                { icon: Activity, title: "Natural Therapy", desc: "Heal with non-surgical phyto-therapy and guided Movement RX." },
                { icon: Shield, title: "Lasting Wellness", desc: "Achieve sustainable health with continuous monitoring and optimization." }
              ].map((step, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.5 }} className="text-center p-6 bg-white rounded-xl shadow-lg">
                    <div className="flex justify-center items-center mb-4 bg-blue-100 rounded-full w-16 h-16 mx-auto">
                        <step.icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{step.title}</h3>
                    <p className="text-gray-600">{step.desc}</p>
                </motion.div>
              ))}
            </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Explore Our Clinic Locations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link to="/delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Delhi Clinic</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
          <Link to="/kolkata" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Kolkata Clinic</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
          <Link to="/panchkula" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Panchkula Clinic</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Frequently Asked Questions About Chronic Pain Treatment</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { q: "How long does chronic pain treatment take?", a: "Most patients see 40-60% improvement within 2-3 weeks of starting treatment. Full results typically develop over 12-16 weeks as the phyto-molecular compounds work at the cellular level to repair tissue damage." },
            { q: "Is chronic pain treatment covered by insurance?", a: "Many insurance providers cover chronic pain consultations and diagnostics in India. OPTM provides detailed invoices and medical reports to support insurance claims. Check with your provider for specific coverage." },
            { q: "Can chronic pain return after treatment?", a: "OPTM's treatment addresses the molecular root cause, not just symptoms, so results are long-lasting. We provide maintenance protocols and lifestyle guidance to prevent recurrence. Our 96% patient satisfaction rate reflects sustained outcomes." },
            { q: "What is the cost of chronic pain treatment at OPTM?", a: "OPTM offers transparent pricing. Start with a ₹990 biomarker assessment that includes consultation and diagnostic tests. Treatment costs vary by condition and protocol. Contact us for a personalized quote." }
          ].map((faq, i) => (
            <details key={i} className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                <span className="text-lg font-semibold text-gray-900 pr-4">{faq.q}</span>
                <Plus className="w-5 h-5 text-purple-600 flex-shrink-0 group-open:rotate-45 transition-transform" />
              </summary>
              <div className="px-5 pb-5">
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalAuthorByline
          lastUpdated="2026-05-01"
          nextReviewDue="2026-08-01"
          readTime="4 min"
        />
      </div>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}