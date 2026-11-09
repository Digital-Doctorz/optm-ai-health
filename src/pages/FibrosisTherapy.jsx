import React, { useState } from 'react';
import { useLanguage } from '../components/hooks/useLanguage';
import { Phone, CheckCircle, Activity, ShieldCheck} from 'lucide-react';
import ImageOptimizer from '../components/ImageOptimizer';
import SEOOptimizer from '../components/SEOOptimizer';
import DataVisualization from '../components/DataVisualization';
import { Link } from 'react-router-dom';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
export default function FibrosisTherapy() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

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
      answer: "Extra scar laid down inside muscle. The muscle gets stiff, hurts, and will not lengthen. Stretching a rope of scar does not make it muscle again."
    },
    {
      question: "Can fibrosis be reversed naturally?",
      answer: "Yes, specialized phytotherapy and myofascial release techniques can break down scar tissue and restore muscle elasticity without surgery."
    },
    {
      question: "How is OPTM's treatment different from deep tissue massage?",
      answer: "Deep tissue massage applies pressure, but OPTM uses phyto-molecular agents that chemically soften the scar tissue, making physical release much more effective and less painful."
    },
    {
      question: "What conditions are associated with muscle fibrosis?",
      answer: "Muscle fibrosis is commonly seen in frozen shoulder (adhesive capsulitis), post-surgical scar tissue, chronic back pain from muscle degeneration, sports injuries, and fibrotic changes in conditions like Dupuytren's contracture and plantar fasciitis."
    },
    {
      question: "How many sessions of fibrosis therapy are typically needed?",
      answer: "Most patients require 8-12 sessions over 8-12 weeks for significant scar tissue remodeling. Some improvement is usually felt after 3-4 sessions, but full collagen remodeling takes time as the body gradually replaces fibrotic tissue with healthy muscle fibers."
    },
    {
      question: "Can fibrosis therapy help with old scars from years ago?",
      answer: "Yes. Even old, mature scar tissue can be remodeled. While fresh scars (under 6 months) respond fastest, phyto-molecular therapy has been shown to soften and remodel scar tissue that is years or even decades old by reactivating the body's natural collagen turnover process."
    }
  ];

  return (
    <>
      <SEOOptimizer 
        page={{ name: "Fibrosis Therapy", url: "/fibrosis-therapy" }}
        customSchema={pageSchema}
        faqData={faqData}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Treatments", url: "/treatments" },
        { name: "Fibrosis Therapy", url: "/fibrosis-therapy" }
      ]} />
      <SpeakableSchema />

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 bg-gradient-to-br from-green-50 to-blue-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block bg-green-100 text-green-800 px-4 py-1 rounded-full text-sm font-semibold mb-6">
                  {t('muscleFibrosis.heroBadge')}
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                  {t('muscleFibrosis.heroTitle')}<span className="text-green-600">{t('muscleFibrosis.heroTitleHighlight')}</span>{t('muscleFibrosis.heroTitlePost')}
                </h1>
                <p className="text-xl text-gray-600 mb-8 font-medium">
                  {t('muscleFibrosis.heroSubtitle')}
                </p>
                
                <div className="flex flex-wrap gap-4 mt-6">
                  <a href="tel:+919555955595" className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    {t('muscleFibrosis.heroCta')}
                  </a>
                </div>
              </div>
              <div className="relative">
                <ImageOptimizer
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80"
                  alt={t('muscleFibrosis.heroImageAlt')}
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
              <h2 className="text-3xl font-bold mb-6">{t('muscleFibrosis.understandingTitle')}</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-12">
                {t('muscleFibrosis.understandingDesc')}
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-xl font-bold mb-4">{t('muscleFibrosis.recoveryTitle')}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{t('muscleFibrosis.recoveryDesc')}</p>
                  <DataVisualization 
                    title="" 
                    subtitle=""
                    data={[
                      { name: t('muscleFibrosis.chartStandardPT'), value: 45, color: '#94a3b8' },
                      { name: t('muscleFibrosis.chartOptmProtocol'), value: 88, color: '#22c55e' }
                    ]}
                  />
                </div>
               
               <div className="space-y-6">
                  {[
                   { title: t('muscleFibrosis.item1Title'), desc: t('muscleFibrosis.item1Desc') },
                   { title: t('muscleFibrosis.item2Title'), desc: t('muscleFibrosis.item2Desc') },
                   { title: t('muscleFibrosis.item3Title'), desc: t('muscleFibrosis.item3Desc') }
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
              <h2 className="text-3xl font-bold text-center mb-12">{t('muscleFibrosis.approachTitle')}</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-sm">
                  <h3 className="text-2xl font-bold mb-4 flex items-center">
                    <ShieldCheck className="w-6 h-6 text-green-600 mr-2" />
                    {t('muscleFibrosis.phytotherapyTitle')}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {t('muscleFibrosis.phytotherapyDesc')}
                  </p>
                  <ul className="space-y-2">
                    {[t('muscleFibrosis.phytotherapy1'), t('muscleFibrosis.phytotherapy2'), t('muscleFibrosis.phytotherapy3')].map((pt, i) => (
                      <li key={i} className="flex items-center text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" /> {pt}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-white p-8 rounded-xl shadow-sm">
                  <h3 className="text-2xl font-bold mb-4 flex items-center">
                    <ShieldCheck className="w-6 h-6 text-green-600 mr-2" />
                    {t('muscleFibrosis.myofascialTitle')}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {t('muscleFibrosis.myofascialDesc')}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {[t('muscleFibrosis.myofascial1'), t('muscleFibrosis.myofascial2'), t('muscleFibrosis.myofascial3')].map((pt, i) => (
                      <li key={i} className="flex items-center text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" /> {pt}
                      </li>
                    ))}
                  </ul>
                  
                  <Link 
                    to="/fibrosis-massage-safety" 
                    className="inline-flex items-center text-green-700 font-semibold hover:text-green-800 border border-green-200 px-4 py-2 rounded-lg bg-green-50 hover:bg-green-100 transition-colors text-sm"
                  >
                    {t('muscleFibrosis.guideLink')}
                    <Activity className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Conditions Treated */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Conditions Treated with Fibrosis Therapy</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Frozen Shoulder", desc: "The capsule around the shoulder has turned to scar. You cannot raise the arm. Sleeping on that side is over." },
              { title: "Post-Surgical Scarring", desc: "Knee replacement, ACL, C-section. The incision closed. The layers underneath glued together. That is why it still will not bend." },
              { title: "Plantar Fasciitis", desc: "The band under the foot has fibrotic spots. First step in the morning feels like a nail. Stretching it has not worked." },
              { title: "Chronic Back Pain", desc: "Paraspinal muscle that has scarred. Stiff, sore, and it does not 'release' with a spa massage." },
              { title: "Dupuytren's Contracture", desc: "Palmar fascia thickening until a finger will not straighten. Early cases respond. Late contracture may still need a hand surgeon." },
              { title: "Sports Injuries", desc: "Repeated strain laying down scar in the muscle. Power drops. The next injury is waiting." },
            ].map((condition, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{condition.title}</h3>
                <p className="text-gray-600 text-sm">{condition.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Early Treatment Matters */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Why Early Fibrosis Treatment Matters</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Scar keeps laying down if you leave it. It contracts. Neighbouring tissue gets pulled. Frozen shoulder becomes neck pain becomes a headache becomes no sleep. The original scar was never treated.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Inflammatory and connective-tissue turnover markers can flag fibrotic activity before you are locked. That is when this is easiest. Waiting until you cannot raise the arm is a harder version of the same job.
            </p>
            <div className="bg-white p-6 rounded-xl border border-green-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Key Signs You May Have Fibrosis</h3>
              <ul className="grid md:grid-cols-2 gap-3">
                {["Persistent stiffness that does not improve with stretching", "A pulling or tugging sensation during movement", "Limited range of motion compared to your other side", "Pain that worsens with activity and improves with rest", "Visible thickening or tightness of the skin over a muscle", "Numbness or tingling that comes and goes with certain positions"].map((sign, i) => (
                  <li key={i} className="flex items-start text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-1 flex-shrink-0" /> {sign}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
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
      <VoiceSearchQA
        questions={[
          { question: "What is muscle fibrosis?", answer: "Extra scar laid down inside muscle. The muscle gets stiff, hurts, and will not lengthen. Stretching a rope of scar does not make it muscle again." },
          { question: "How is OPTM's treatment different from deep tissue massage?", answer: "Deep tissue massage applies pressure, but OPTM uses phyto-molecular agents that chemically soften the scar tissue, making physical release much more effective and less painful." },
          { question: "What conditions are associated with muscle fibrosis?", answer: "Muscle fibrosis is commonly seen in frozen shoulder (adhesive capsulitis), post-surgical scar tissue, chronic back pain from muscle degeneration, sports injuries, and fibrotic changes in conditions like Dupuytren's contracture and plantar fasciitis." }
        ]}
      />

      {/* Internal Links */}
      <section className="py-12 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Related treatments</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/non-surgical-pain-management", "Non-Surgical Pain Management"], ["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/spine-pain-treatment", "Spine Pain Treatment"], ["/cervical-spondylosis", "Cervical Spondylosis"]].map(([href, label]) => (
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
    </>
  );
}

