import React, { useState } from 'react';
import { useLanguage } from '../components/hooks/useLanguage';
import { Phone, CheckCircle } from 'lucide-react';
import ImageOptimizer from '../components/ImageOptimizer';
import SEOOptimizer from '../components/SEOOptimizer';
import DataVisualization from '../components/DataVisualization';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { Link } from 'react-router-dom';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';
export default function SpinePainTreatment() {
  const { t: _t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Non-Surgical Spine Pain Treatment",
    "description": "Expert non-surgical care for back pain, slip disc, and cervical issues using AI diagnostics.",
    "medicalAudience": {
      "@type": "MedicalAudience",
      "audienceType": "Patient"
    }
  };

  const faqData = [
    {
      question: "Can slipped disc be cured without surgery?",
      answer: "In 92% of our cases, yes. Strengthen the muscle holding the segment, drop the inflammation around the bulge. Progressive weakness, or bowel/bladder change, still belongs with a surgeon."
    },
    {
      question: "How does AI help in spine treatment?",
      answer: "AI analyzes muscle symmetry and load distribution along the spine, identifying the exact root cause of pain that MRIs often miss."
    },
    {
      question: "What is the recovery time for sciatica?",
      answer: "Most patients experience significant relief from sciatica symptoms within 3-4 weeks of starting the OPTM protocol."
    },
    {
      question: "Is spine pain treatment at OPTM covered by insurance?",
      answer: "Many Indian health insurance plans cover non-surgical pain management treatments. We recommend checking with your provider. Our team can provide the necessary documentation for insurance claims."
    },
    {
      question: "How is non-surgical spine treatment different from chiropractic care?",
      answer: "Chiropractic care focuses on spinal adjustments and joint manipulation. OPTM's approach combines AI biomarker diagnostics, phyto-molecular therapy to reduce inflammation, and targeted muscle strengthening to correct the root cause of spinal dysfunction — providing longer-lasting results."
    },
    {
      question: "Can spinal stenosis be treated without surgery?",
      answer: "Yes. While severe stenosis with neurological deficits may require surgery, mild to moderate cases respond well to non-surgical treatment. Our protocol reduces inflammation around the narrowed canal and strengthens the supporting musculature to improve function and reduce pain."
    },

    // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
    ...getFaqsForPath('/spine-pain-treatment').map((f) => ({ question: f.question, answer: f.answer })),
  ];

  return (
    <>
      <SEOOptimizer 
        page={{ name: "Spine Pain Treatment", url: "/spine-pain-treatment" }}
        customSchema={pageSchema}
        faqData={faqData}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Spine Pain", url: "/treatments" },
        { name: "Spine Pain Treatment", url: "/spine-pain-treatment" }
      ]} />
      <SpeakableSchema />

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-semibold mb-6">
                  Complete Spine Care
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                  Non-Surgical Spine Pain Treatment: <span className="text-blue-600">Without Surgery or Injections</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8 font-medium">
                  Slipped disc, sciatica, spondylosis. We find which muscles are failing to hold the spine, calm the inflammation around the disc or nerve, then rebuild that support. 92% of our spine patients skipped surgery. Bowel or bladder loss is an emergency — not this page.
                </p>
                
                <div className="flex flex-wrap gap-4 mt-6">
                  <a href="tel:+919555955595" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    Book Consultation
                  </a>
                </div>
              </div>
              <div className="relative">
                <ImageOptimizer
                  src="https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80"
                  alt="Spine Pain Treatment"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Conditions Treated */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">Spine Conditions We Treat – Back Pain, Sciatica & Neck Pain</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: "Slipped Disc / Herniation", desc: "A bulge that is pinching a nerve. Most do not need a discectomy if we unload the segment and settle the inflammation." },
                  { title: "Sciatica", desc: "Pain, tingling, or a dead feeling down one leg. The nerve is being sat on. We find by what." },
                  { title: "Cervical Spondylosis", desc: "A stiff, grinding neck, sometimes with arm tingling. Desk necks, mostly." },
                  { title: "Lumbar Spondylosis", desc: "Lower back that hates sitting and bending. Muscle first, then the joints." },
                  { title: "Spinal Stenosis", desc: "A narrowed canal. Mild to moderate cases often settle when swelling around the canal drops and the support muscle works." },
                  { title: "Postural Back Pain", desc: "The scan is 'fine.' The muscle pattern is not. That is still a real problem." },
                ].map((item, i) => (
                  <div key={i} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                    <CheckCircle className="w-8 h-8 text-blue-500 mb-4" />
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us - Enhanced with Data Viz */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Non-Surgical Spine Care?</h2>
              
              <div className="mb-12">
                 <DataVisualization 
                   title="Treatment Efficacy Comparison" 
                   subtitle="Success rates of OPTM Non-Surgical Protocol vs. Traditional Spinal Surgery"
                   data={[
                     { name: 'Spinal Surgery Success', value: 65, color: '#ef4444' },
                     { name: 'OPTM Non-Surgical', value: 92, color: '#22c55e' }
                   ]}
                 />
              </div>

              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h4 className="text-lg font-bold mb-2 text-red-600">Risks of Spine Surgery</h4>
                  <ul className="list-disc pl-5 text-gray-600 space-y-2">
                    <li>Long recovery time (6-12 months)</li>
                    <li>Risk of infection or complications</li>
                    <li>Potential for failed back surgery syndrome</li>
                    <li>Permanent loss of spinal mobility</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg border-2 border-green-100 shadow-sm">
                  <h4 className="text-lg font-bold mb-2 text-green-600">Benefits of OPTM Protocol</h4>
                  <ul className="list-disc pl-5 text-gray-600 space-y-2">
                    <li>No surgery, no injections, no side effects</li>
                    <li>Treats the root cause (muscle weakness)</li>
                    <li>Restores natural spine curvature</li>
                    <li>Improves long-term mobility within weeks</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Treatment Approach */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Our Non-Surgical Spine Treatment Protocol</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                { step: "01", title: "AI-Powered Diagnosis", desc: "Blood markers plus muscle-symmetry mapping. Which spinal muscles are weak, tight, or missing? MRI cannot answer that." },
                { step: "02", title: "Phyto-Molecular Therapy", desc: "Plant compounds that drop inflammation around the disc and nerve. No epidural. No opioid script." },
                { step: "03", title: "Targeted Muscle Rehabilitation", desc: "Strengthen the exact muscles that should be holding that segment. Generic 'core work' is not this." },
              ].map((item, i) => (
                <div key={i} className="bg-blue-50 p-8 rounded-xl border border-blue-100 text-center">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">{item.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* When to Choose Non-Surgical */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">When to Choose Non-Surgical Spine Care</h2>
            <p className="text-lg text-gray-600 text-center mb-10 max-w-3xl mx-auto">
              Not every spine condition requires surgery. Here is how to know if non-surgical treatment is right for you.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h3 className="text-xl font-bold text-green-800 mb-4">Good Candidates for Non-Surgical Treatment</h3>
                <ul className="space-y-3">
                  {[
                    "Mild to moderate disc bulges without progressive neurological weakness",
                    "Sciatica that improves with position changes and rest",
                    "Chronic back pain without structural instability requiring fusion",
                    "Neck pain and stiffness from cervical spondylosis",
                    "Postural back pain aggravated by prolonged sitting or standing"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-1 flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                <h3 className="text-xl font-bold text-yellow-800 mb-4">Signs You May Need Surgical Consultation</h3>
                <ul className="space-y-3">
                  {[
                    "Progressive muscle weakness or wasting in arms or legs",
                    "Loss of bladder or bowel control (cauda equina syndrome — emergency)",
                    "Severe spinal instability visible on flexion/extension X-rays",
                    "Symptoms that do not improve after 8-12 weeks of non-surgical care",
                    "Large disc sequestrations causing significant nerve compression"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-700">
                      <CheckCircle className="w-4 h-4 text-yellow-500 mr-2 mt-1 flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <VoiceSearchQA
        questions={[
          { question: "How does AI help in spine treatment?", answer: "AI analyzes muscle symmetry and load distribution along the spine, identifying the exact root cause of pain that MRIs often miss." },
          { question: "What is the recovery time for sciatica?", answer: "Most patients experience significant relief from sciatica symptoms within 3-4 weeks of starting the OPTM protocol." },
          { question: "Is spine pain treatment at OPTM covered by insurance?", answer: "Many Indian health insurance plans cover non-surgical pain management treatments. We recommend checking with your provider. Our team can provide the necessary documentation for insurance claims." },
          { question: "How is non-surgical spine treatment different from chiropractic care?", answer: "Chiropractic care focuses on spinal adjustments and joint manipulation. OPTM's approach combines AI biomarker diagnostics, phyto-molecular therapy to reduce inflammation, and targeted muscle strengthening to correct the root cause of spinal dysfunction — providing longer-lasting results." },
        ]}
      />

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-center">
                  {faq.question}
                  <span className="text-blue-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
                </button>
                <div hidden={openFaq !== i} className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.answer}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Related spine conditions</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/cervical-spondylosis", "Cervical Spondylosis"], ["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/non-surgical-pain-management", "Non-Surgical Pain Management"], ["/fibrosis-therapy", "Fibrosis Therapy"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 border border-blue-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Author Byline */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        
      </div>
    </>
  );
}

