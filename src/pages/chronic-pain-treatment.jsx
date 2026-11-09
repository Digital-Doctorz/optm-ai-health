import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, XCircle, Shield, Brain, Activity, Heart, ChevronDown } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';
import ServiceSchema from '../components/ServiceSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';
export default function ChronicPainTreatmentPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    { q: "How long does chronic pain treatment take?", a: "Most patients see 40-60% improvement within 2-3 weeks of starting treatment. Full results typically develop over 12-16 weeks as the phyto-molecular compounds work at the cellular level to repair tissue damage." },
    { q: "Is chronic pain treatment covered by insurance?", a: "Many insurance providers cover chronic pain consultations and diagnostics in India. OPTM provides detailed invoices and medical reports to support insurance claims. Check with your provider for specific coverage." },
    { q: "Can chronic pain return after treatment?", a: "OPTM's treatment addresses the molecular root cause, not just symptoms, so results are long-lasting. We provide maintenance protocols and lifestyle guidance to prevent recurrence. Our 96% patient satisfaction rate reflects sustained outcomes." },
    { q: "What is the cost of chronic pain treatment at OPTM?", a: "OPTM offers transparent pricing. Start with a biomarker assessment that includes consultation and diagnostic tests. Treatment costs vary by condition and protocol. Contact us for a personalized quote." },
    { q: "What types of chronic pain does OPTM treat?", a: "OPTM treats 30+ chronic pain conditions including knee osteoarthritis, chronic back pain, slipped disc, frozen shoulder, sciatica, fibromyalgia, neuropathy, tendonitis, and plantar fasciitis. Each patient receives a personalised protocol based on their biomarker profile." },
    { q: "How is OPTM's chronic pain treatment different from painkillers?", a: "Painkillers only mask symptoms temporarily and can cause side effects like GI bleeding, liver damage, and addiction. OPTM's phyto-molecular therapy targets the root molecular cause of pain—inflammation, nerve damage, or tissue degeneration—for lasting relief without side effects or dependency." },
    { q: "Does OPTM treat chronic pain at all clinic locations?", a: "Yes, OPTM provides chronic pain treatment at all clinics — Delhi, Kolkata, and Panchkula. All locations use the same advanced AI diagnostics and phyto-molecular protocol." },

    // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
    ...getFaqsForPath('/chronic-pain-treatment').map((f) => ({ q: f.question, a: f.answer })),
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <SEOPageOptimizer
        title="Chronic Pain Treatment India – Non-Surgical, Drug-Free | OPTM Healthcare"
        description="India's most trusted chronic pain treatment. AI biomarker diagnostics + phyto-molecular therapy for lasting relief. 89% reduce surgery need. 100,000+ patients. 3 clinics. Book assessment."
        keywords="chronic pain treatment India, chronic pain specialist, pain management clinic India, chronic pain relief without surgery, fibromyalgia treatment, neuropathy treatment, chronic pain clinic Delhi Kolkata Panchkula"
        schemaData={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          "name": "Chronic Pain Treatment India – OPTM Healthcare",
          "description": "India's leading chronic pain treatment with AI biomarker diagnostics and phyto-molecular therapy. 100,000+ patients treated across Delhi, Kolkata, and Panchkula.",
          "about": { "@type": "MedicalCondition", "name": "Chronic Pain", "icd10Code": "G89.4" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" }
        }}
      />

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Chronic Pain Treatment</h2>
            <VoiceSearchQA
              questions={[
                { question: "What is the best treatment for chronic pain?", answer: "The most effective approach combines AI biomarker diagnostics to identify the root cause, phyto-molecular therapy to eliminate inflammation and repair tissue, and movement rehabilitation to restore function." },
                { question: "How does OPTM treat chronic pain differently?", answer: "We run 60+ biomarker tests through our AI model to find why you hurt, not just where. This achieves 97% diagnostic accuracy. Then we use phyto-molecular therapy and movement RX tailored to your biology." },
                { question: "How long does chronic pain treatment take?", answer: "Most patients feel 40–60% pain relief within 2–3 weeks. Full recovery typically takes 12–16 weeks of consistent therapy." },
                { question: "Can chronic pain return after treatment?", answer: "OPTM's treatment addresses the molecular root cause, not just symptoms, so results are long-lasting. We provide maintenance protocols and lifestyle guidance to prevent recurrence. Our 96% patient satisfaction rate reflects sustained outcomes." }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-700 via-teal-600 to-green-600 text-white py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4">Chronic Pain Treatment Without Surgery – Root Cause Relief</h1>
            <p className="text-xl sm:text-2xl text-blue-100 max-w-4xl mx-auto">
              Pain that has lasted 12 weeks is no longer a warning. It is a system that has rewired. We find the biology driving it — inflammation, nerve, tissue, metabolism — then treat that. 89% of our patients reduced their need for surgery.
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

      {/* Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Understanding Chronic Pain & Its Root Causes</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              If it has lasted 12 weeks, it is chronic. The original sprain may be gone. The nervous system has not forgotten. Sleep is wrecked. Mood follows. About 20% of Indians live with this. Most are handed another NSAID.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              We have treated over 100,000 chronic pain patients across three clinics. Painkillers, steroid shots, and nerve blocks buy hours or weeks. They also cost the gut, the liver, hormones, and, for some drugs, dependence.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Blood work first: inflammation, nerve, tissue breakdown, metabolic imbalance. Then plant compounds at medical doses and a rehab plan built off that profile. Not another "pain management" script.
            </p>
          </div>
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
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">They treat the signal. The biology sending it keeps running.</p>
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

      {/* Conditions We Treat */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">30+ Chronic Pain Conditions Treated</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Our AI biomarker diagnostics can identify the root cause of virtually any chronic pain condition</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "Knee Osteoarthritis", "Chronic Back Pain", "Slipped Disc", "Frozen Shoulder",
              "Sciatica", "Cervical Spondylosis", "Ankylosing Spondylitis", "Fibromyalgia",
              "Neuropathy", "Tendonitis", "Plantar Fasciitis",
              "TMJ Pain", "Bursitis", "Chronic Neck Pain", "Post-Surgical Pain"
            ].map(condition => (
              <div key={condition} className="bg-gray-50 rounded-lg p-4 border border-gray-200 text-center">
                <span className="text-gray-800 font-medium text-sm">{condition}</span>
              </div>
            ))}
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
                { icon: Brain, title: "AI Diagnosis", desc: "Blood markers. What is actually inflamed, degenerating, or metabolically off." },
                { icon: Heart, title: "A Plan From That Data", desc: "Not a template. The protocol follows the panel." },
                { icon: Activity, title: "Natural Therapy", desc: "Medical-dose plant compounds plus Movement RX. No OT." },
                { icon: Shield, title: "Keep It From Coming Back", desc: "Repeat markers. Adjust. Do not disappear after week four." },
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

      {/* Treatment Protocol */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">Treatment Protocol & Recovery Timeline</h2>
            <p className="text-lg text-gray-600 mb-8 text-center">Every patient receives a personalised protocol, but here's a general timeline of what to expect</p>
            <div className="space-y-4">
              {[
                { phase: "Week 1–2", title: "Diagnosis & Protocol Design", detail: "60+ blood markers, exam, function tests. Then a phyto-molecular protocol written from that profile, not from a template." },
                { phase: "Week 2–6", title: "Active Treatment — Inflammation Control", detail: "Pharmaceutical-grade plant compounds administered at therapeutic doses. Most patients experience 40–60% pain reduction. Sleep quality improves. Dependence on painkillers begins to reduce." },
                { phase: "Week 6–12", title: "Tissue Repair & Rehabilitation", detail: "Movement RX begins — targeted exercises to restore function and strength. Biomarker re-assessment to track progress. Continued phyto-molecular therapy for deep tissue healing." },
                { phase: "Week 12–16", title: "Functional Restoration", detail: "Return to normal activities. Final biomarker panel confirms reduced inflammation. Maintenance protocol designed for long-term prevention. Most patients fully functional with minimal or no pain." },
              ].map(({ phase, title, detail }) => (
                <div key={phase} className="bg-white rounded-xl p-6 shadow-md border-l-4 border-purple-500">
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">{phase}</div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                      <p className="text-gray-600 leading-relaxed">{detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cost Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">Cost of Chronic Pain Treatment at OPTM</h2>
            <p className="text-lg text-gray-600 text-center mb-8">Transparent pricing — know exactly what you're paying for</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Initial Assessment</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> Head to Toe Checkup</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> Head to Toe Diagnosis</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> Consultation</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> Registration Fees</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Treatment Packages</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Custom-priced by condition and severity</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Phyto-molecular compounds included</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> All Movement RX sessions</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Biomarker monitoring throughout</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> EMI options available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalSafetyDisclaimer
          condition="chronic pain"
          emergencySymptoms={[
            "Severe, sudden onset of pain with no apparent cause",
            "Pain accompanied by fever, chills, or unexplained weight loss",
            "Loss of bowel or bladder control",
            "Sudden weakness or numbness in limbs"
          ]}
          surgeryIndications={[
            "Structural abnormalities requiring surgical correction",
            "Progressive neurological deficits",
            "Failed conservative treatment with documented progression",
            "Spinal cord compression with motor deficits"
          ]}
          contraindications={[
            "Active pregnancy — requires medical clearance",
            "Blood thinning medications — full disclosure required",
            "Severe uncontrolled diabetes (HbA1c > 9%)",
            "Active infection or recent surgery (within 6 weeks)"
          ]}
        />
      </div>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Frequently Asked Questions About Chronic Pain Treatment</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqData.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left cursor-pointer list-none"
              >
                <span className="text-lg font-semibold text-gray-900 pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-purple-600 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-5 pb-5">
                  <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      

      <ServiceSchema
        name="Chronic Pain Treatment"
        description="India's leading chronic pain treatment using AI biomarker diagnostics and phyto-molecular therapy for lasting relief. 89% reduce surgery need. 100,000+ patients treated."
        url="/chronic-pain-treatment"
        serviceType="MedicalTherapy"
        conditions={["Chronic Pain", "Fibromyalgia", "Neuropathy", "Complex Regional Pain Syndrome"]}
        successRate={89}
        bodyLocation="Musculoskeletal system"
        howPerformed="AI biomarker diagnostics + phyto-molecular therapy targeting root molecular causes + Movement RX rehabilitation"
        followup="Continuous monitoring with biomarker re-evaluation every 4 weeks over 12-16 week protocol"
        status="ActiveActionStatus"
        medicalSpecialty="Pain Management"
      />

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

