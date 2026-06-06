import React, { useState } from 'react';
import { useLanguage } from '../components/hooks/useLanguage';
import { Phone, CheckCircle } from 'lucide-react';
import ImageOptimizer from '../components/ImageOptimizer';
import SEOOptimizer from '../components/SEOOptimizer';
import MedicallyReviewedBy from '../components/MedicallyReviewedBy';
import DataVisualization from '../components/DataVisualization';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '../components/MedicalAuthorByline';
import { Link } from 'react-router-dom';

export default function SpinePainTreatment() {
  const { t } = useLanguage();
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
      answer: "Yes. In 92% of cases, slipped discs can be treated non-surgically by strengthening the supporting spinal muscles and reducing inflammation through phytotherapy."
    },
    {
      question: "How does AI help in spine treatment?",
      answer: "AI analyzes muscle symmetry and load distribution along the spine, identifying the exact root cause of pain that MRIs often miss."
    },
    {
      question: "What is the recovery time for sciatica?",
      answer: "Most patients experience significant relief from sciatica symptoms within 3-4 weeks of starting the OPTM protocol."
    }
  ];

  return (
    <>
      <SEOOptimizer 
        page={{ name: "Spine Pain Treatment", url: "/SpinePainTreatment" }}
        customSchema={pageSchema}
        faqData={faqData}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Spine Pain", url: "/treatments" },
        { name: "Spine Pain Treatment", url: "/SpinePainTreatment" }
      ]} />
      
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
                  Can You Treat Spine Pain Without Surgery? <span className="text-blue-600">Yes, Here's How.</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8 font-medium">
                  At OPTM Healthcare, we specialize in non-surgical recovery for Slipped Disc, Sciatica, and Spondylosis. Our AI-driven protocol identifies the precise muscle imbalances causing your spine issues and corrects them using advanced phytotherapy—helping 92% of patients avoid surgery.
                </p>
                
                <MedicallyReviewedBy />
                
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
              <h2 className="text-3xl font-bold text-center mb-12">Conditions We Treat</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: "Slipped Disc / Herniation", desc: "Natural healing of disc bulges without surgery." },
                  { title: "Sciatica", desc: "Relief from radiating leg pain and numbness." },
                  { title: "Cervical Spondylosis", desc: "Treatment for neck pain and stiffness." },
                  { title: "Lumbar Spondylosis", desc: "Lower back pain management and strengthening." },
                  { title: "Spinal Stenosis", desc: "Non-invasive relief for narrowed spinal canals." },
                  { title: "Postural Back Pain", desc: "Correction of muscle imbalances causing pain." }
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

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-center">
                  {faq.question}
                  <span className="text-blue-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">{faq.answer}</div>}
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
            {[["/CervicalSpondylosis", "Cervical Spondylosis"], ["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/non-surgical-pain-management", "Non-Surgical Pain Management"], ["/FibrosisTherapy", "Fibrosis Therapy"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 border border-blue-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Author Byline */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalAuthorByline
          lastUpdated="2026-05-01"
          nextReviewDue="2026-08-01"
          readTime="5 min"
        />
      </div>
    </>
  );
}