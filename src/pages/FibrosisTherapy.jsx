import React from 'react';
import { useLanguage } from '../components/hooks/useLanguage';
import { Phone, CheckCircle, Activity, ShieldCheck } from 'lucide-react';
import ImageOptimizer from '../components/ImageOptimizer';
import SEOOptimizer from '../components/SEOOptimizer';
import MedicallyReviewedBy from '../components/MedicallyReviewedBy';
import DataVisualization from '../components/DataVisualization';
import { Link } from 'react-router-dom';

export default function FibrosisTherapy() {
  const { t } = useLanguage();

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Fibrosis & Scar Tissue Therapy",
    "description": "Non-surgical treatment for muscle fibrosis, scar tissue, and chronic inflammation.",
    "medicalAudience": {
      "@type": "MedicalAudience",
      "audienceType": "Patient"
    }
  };

  const faqData = [
    {
      question: "What is muscle fibrosis?",
      answer: "Muscle fibrosis is the formation of excess fibrous connective tissue (scar tissue) in muscle, leading to stiffness, pain, and reduced range of motion."
    },
    {
      question: "Can fibrosis be reversed naturally?",
      answer: "Yes, specialized phytotherapy and myofascial release techniques can break down scar tissue and restore muscle elasticity without surgery."
    },
    {
      question: "How is OPTM's treatment different from deep tissue massage?",
      answer: "Deep tissue massage applies pressure, but OPTM uses phyto-molecular agents that chemically soften the scar tissue, making physical release much more effective and less painful."
    }
  ];

  return (
    <>
      <SEOOptimizer 
        page={{ name: "Fibrosis Therapy", url: "/FibrosisTherapy" }}
        customSchema={pageSchema}
        faqData={faqData}
      />
      
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 bg-gradient-to-br from-green-50 to-blue-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block bg-green-100 text-green-800 px-4 py-1 rounded-full text-sm font-semibold mb-6">
                  Advanced Soft Tissue Healing
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                  What Is the Best Treatment for <span className="text-green-600">Muscle Fibrosis</span>?
                </h1>
                <p className="text-xl text-gray-600 mb-8 font-medium">
                  The most effective treatment for muscle fibrosis combines phyto-molecular therapy to chemically soften scar tissue with targeted myofascial release. At OPTM Healthcare, our protocol restores elasticity and eliminates chronic stiffness without the need for painful injections or surgery.
                </p>
                
                <MedicallyReviewedBy />
                
                <div className="flex flex-wrap gap-4 mt-6">
                  <a href="tel:+919555955595" className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    Book Assessment
                  </a>
                </div>
              </div>
              <div className="relative">
                <ImageOptimizer
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80"
                  alt="Fibrosis Therapy Treatment"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* What is Fibrosis */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Understanding Muscle Fibrosis</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-12">
                Fibrosis occurs when healthy muscle tissue is replaced by fibrous connective tissue (scar tissue) due to chronic inflammation, injury, or overuse. This hardens the muscles, restricts movement, and causes persistent pain that standard massage cannot fix.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
               <div className="bg-white p-6 rounded-xl shadow-md">
                 <h3 className="text-xl font-bold mb-4">Fibrosis Recovery Rate</h3>
                 <p className="text-gray-600 mb-4 text-sm">Comparison of mobility restoration after 12 weeks.</p>
                 <DataVisualization 
                   title="" 
                   subtitle=""
                   data={[
                     { name: 'Standard PT', value: 45, color: '#94a3b8' },
                     { name: 'OPTM Protocol', value: 88, color: '#22c55e' }
                   ]}
                 />
               </div>
               
               <div className="space-y-6">
                 {[
                  { title: "Restricted Mobility", desc: "Stiffness that doesn't go away with stretching." },
                  { title: "Chronic Inflammation", desc: "Persistent swelling and deep tissue pain." },
                  { title: "Muscle Weakness", desc: "Reduced power due to loss of healthy tissue." }
                ].map((item, i) => (
                  <div key={i} className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex items-start">
                    <Activity className="w-8 h-8 text-green-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
               </div>
            </div>
          </div>
        </section>

        {/* Treatment Approach */}
        <section className="py-16 bg-green-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">Our Specialized Approach</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-sm">
                  <h3 className="text-2xl font-bold mb-4 flex items-center">
                    <ShieldCheck className="w-6 h-6 text-green-600 mr-2" />
                    Phytotherapy Applications
                  </h3>
                  <p className="text-gray-600 mb-4">
                    We use specialized herbal pastes and oils that penetrate deep into the muscle layers to soften hardened tissue and reduce inflammation naturally.
                  </p>
                  <ul className="space-y-2">
                    {["Deep tissue penetration", "Anti-inflammatory action", "Restores tissue elasticity"].map((pt, i) => (
                      <li key={i} className="flex items-center text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" /> {pt}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-white p-8 rounded-xl shadow-sm">
                  <h3 className="text-2xl font-bold mb-4 flex items-center">
                    <ShieldCheck className="w-6 h-6 text-green-600 mr-2" />
                    Myofascial Release
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Targeted manual therapy techniques designed to break down scar tissue adhesions and realign muscle fibers for improved function.
                  </p>
                  <ul className="space-y-2 mb-6">
                    {["Breaks down adhesions", "Improves blood flow", "Enhances range of motion"].map((pt, i) => (
                      <li key={i} className="flex items-center text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" /> {pt}
                      </li>
                    ))}
                  </ul>
                  
                  <Link 
                    to="/fibrosis-massage-safety" 
                    className="inline-flex items-center text-green-700 font-semibold hover:text-green-800 border border-green-200 px-4 py-2 rounded-lg bg-green-50 hover:bg-green-100 transition-colors text-sm"
                  >
                    Is Massage Safe After Surgery? Read the Guide
                    <Activity className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}