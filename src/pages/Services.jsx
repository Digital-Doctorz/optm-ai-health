import React, { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, Brain, Activity, Snowflake, CheckCircle, ArrowRight } from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';
import { Link } from "react-router-dom";
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import MedicalAuthorByline from '../components/MedicalAuthorByline';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';
import { SEOPageOptimizer } from '../components/SEOHelpers';


export default function ServicesPage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

  const pageTitle = "Comprehensive Pain Management Services | OPTM Healthcare";
  const metaDescription = "Explore OPTM Healthcare's comprehensive services: AI-powered pain diagnosis, natural phytotherapy, personalized movement therapy, and targeted cryotherapy for lasting pain relief.";
  const keywords = "pain management services, AI pain diagnosis, phytotherapy treatment, movement therapy, cryotherapy pain relief";

  const faqData = [
    { question: "What is AI-powered pain diagnosis?", answer: "Our AI-powered pain diagnosis analyzes 40+ biomarkers from a simple blood test to identify the root cause of your pain, providing data-driven treatment recommendations with 97% accuracy." },
    { question: "How does phytotherapy help with pain?", answer: "Phytotherapy uses concentrated plant-based compounds to reduce inflammation, promote tissue regeneration, and support the body's natural healing process — with zero side effects." },
    { question: "What is Movement RX and who is it for?", answer: "Movement RX is a personalized physical therapy protocol designed to strengthen supporting muscles, restore proper biomechanics, and prevent future injuries. It's suitable for all ages." },
    { question: "How does cryotherapy work for pain relief?", answer: "Cryotherapy applies targeted cold therapy to reduce inflammation and numb pain instantly. Each session takes less than 5 minutes and accelerates your recovery process." },
    { question: "Which OPTM service is right for my condition?", answer: "The right service depends on your specific condition and its root cause. We recommend starting with our AI-powered pain diagnosis which identifies the underlying issue with 97% accuracy. Based on the results, we'll recommend the most effective combination of phytotherapy, Movement RX, or cryotherapy for your specific needs." },
    { question: "Can I combine multiple OPTM services?", answer: "Yes. In fact, most patients achieve the best results through a combination of services. For example, AI diagnosis identifies the root cause, phytotherapy reduces inflammation at the cellular level, and Movement RX restores proper function and prevents recurrence. Our clinicians design a personalised protocol using the right mix." },
  ];

  const servicePageMap = {
    'ai-assessment': '/ai-pain-diagnosis-test',
    'phytotherapy': '/AdvancedPhytotherapy',
    'movement-rx': '/treatments',
    'cryotherapy': '/treatments',
  };

  const services = [
    {
      id: 'ai-assessment',
      name: t('services.aiAssessment.name'),
      description: t('services.aiAssessment.description'),
      icon: Brain,
      color: 'from-blue-600 to-sky-600',
      bgColor: 'from-blue-50 to-sky-50',
      stats: [
        { value: '97%', label: 'Diagnostic Accuracy' },
        { value: '40+', label: 'Biomarkers Analyzed' },
      ],
      benefits: [
        "Identifies the true source of pain",
        "Data-driven, personalized treatment",
        "Avoids unnecessary procedures"
      ]
    },
    {
      id: 'phytotherapy',
      name: t('services.phytotherapy.name'),
      description: t('services.phytotherapy.description'),
      icon: Leaf,
      color: 'from-green-600 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50',
      stats: [
        { value: '100%', label: 'Natural Compounds' },
        { value: 'Zero', label: 'Side Effects*' },
      ],
      benefits: [
        "Reduces inflammation naturally",
        "Promotes tissue regeneration",
        "Safe for long-term use"
      ]
    },
    {
      id: 'movement-rx',
      name: t('services.movementRx.name'),
      description: t('services.movementRx.description'),
      icon: Activity,
      color: 'from-purple-600 to-violet-600',
      bgColor: 'from-purple-50 to-violet-50',
      stats: [
        { value: '1-on-1', label: 'Guidance' },
        { value: 'Custom', label: 'Exercise Protocol' },
      ],
      benefits: [
        "Restores functional movement",
        "Strengthens supporting muscles",
        "Prevents future injuries"
      ]
    },
    {
      id: 'cryotherapy',
      name: t('services.cryotherapy.name'),
      description: t('services.cryotherapy.description'),
      icon: Snowflake,
      color: 'from-cyan-600 to-teal-600',
      bgColor: 'from-cyan-50 to-teal-50',
      stats: [
        { value: '<5 Min', label: 'Treatment Time' },
        { value: 'Targeted', label: 'Pain Relief' },
      ],
      benefits: [
        "Immediate pain reduction",
        "Decreases inflammation fast",
        "Accelerates recovery process"
      ]
    }
  ];

  return (
    <>
      <SEOPageOptimizer title={pageTitle} description={metaDescription} keywords={keywords} />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Services", url: "/Services" }
      ]} />
      <section className="bg-gray-50/70 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-base font-semibold text-green-600 tracking-wider uppercase">{t('services.subheading')}</h2>
          <h1 className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl lg:text-5xl">Our Non-Surgical Pain Management Services</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-gray-500">{t('services.description')}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-12 sm:mb-16">
          {services.map((service, index) => (
            <Link to={servicePageMap[service.id] || '/Services'} key={index} className="group h-full block">
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
                className="h-full"
              >
                <div className={`bg-gradient-to-br ${service.bgColor} rounded-2xl sm:rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-green-200/50 transform hover:-translate-y-2 h-full relative overflow-hidden`}>
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 rounded-full transform translate-x-8 -translate-y-8`}></div>
                  
                  <div className="relative z-10 h-full flex flex-col">
                    <div className="flex items-start space-x-6 mb-6">
                      <div className="flex-shrink-0">
                        <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${service.color} rounded-2xl sm:rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                          <service.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors leading-tight">
                          {service.name}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-base">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 my-6 text-center">
                      {service.stats.map((stat, i) => (
                        <div key={i} className={`p-3 bg-white/50 rounded-lg`}>
                          <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                          <p className="text-sm text-gray-500">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-2 my-6 text-gray-700 flex-grow">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={`mt-auto w-full bg-gradient-to-r ${service.color} text-white px-6 py-4 rounded-xl font-bold text-base hover:shadow-lg transition-all duration-300 transform group-hover:scale-105 flex items-center justify-center group-hover:shadow-xl`}>
                      <span>{t('services.learnMoreButton')}</span>
                      <ArrowRight className="ml-2 w-5 h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>

      {/* How OPTM Services Work Together */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-6">How Our Services Work Together</h2>
            <p className="text-lg text-gray-600 text-center mb-8 max-w-3xl mx-auto">Each service is powerful alone, but together they create a comprehensive healing system</p>
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">1. AI-Powered Diagnosis — The Foundation</h3>
                <p className="text-gray-700 leading-relaxed">Every journey begins with our AI biomarker analysis. A simple blood test measures 40+ biomarkers including inflammatory markers, muscle age, metabolic health, and tissue repair capacity. This gives us an unprecedented window into the root cause of your pain, allowing us to design a truly personalised treatment protocol.</p>
              </div>
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">2. Phytotherapy — Cellular Healing</h3>
                <p className="text-gray-700 leading-relaxed">Based on your biomarker profile, we select pharmaceutical-grade plant compounds precisely matched to your needs. These natural molecules reduce inflammation at the cellular level, promote tissue regeneration, and support your body's innate healing mechanisms — without the side effects of pharmaceutical drugs.</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">3. Movement RX — Functional Restoration</h3>
                <p className="text-gray-700 leading-relaxed">Once pain and inflammation are under control, our personalised Movement RX protocol retrains your muscles and joints to function correctly. This isn't generic physiotherapy — it's a data-driven exercise programme designed to correct the specific biomechanical dysfunctions identified in your diagnosis.</p>
              </div>
              <div className="bg-cyan-50 rounded-xl p-6 border border-cyan-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">4. Cryotherapy — Accelerated Recovery</h3>
                <p className="text-gray-700 leading-relaxed">Targeted cryotherapy sessions provide immediate pain relief and inflammation reduction, particularly useful during the early stages of treatment or after Movement RX sessions. Each session takes less than 5 minutes and can significantly accelerate your recovery.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-6">Typical Treatment Timeline</h2>
            <div className="space-y-4">
              {[
                { phase: "Day 1", title: "AI Assessment & Diagnosis", detail: "Book your ₹990 assessment. Comprehensive blood test and physical examination. Personalised protocol designed within 24 hours." },
                { phase: "Week 1–4", title: "Active Treatment Phase", detail: "Phytotherapy begins. Most patients experience 30-50% pain reduction in the first 2 weeks. Cryotherapy sessions for acute pain if needed." },
                { phase: "Week 4–12", title: "Rehabilitation & Strengthening", detail: "Movement RX sessions begin. Continued phytotherapy for deep healing. Function and mobility progressively improve." },
                { phase: "Week 12+", title: "Maintenance & Prevention", detail: "Transition to maintenance protocol. Lifestyle and ergonomic guidance. Periodic monitoring to prevent recurrence." },
              ].map(({ phase, title, detail }) => (
                <div key={phase} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 flex items-start gap-4">
                  <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">{phase}</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                    <p className="text-gray-600 text-sm">{detail}</p>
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
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-6">Service Costs & Packages</h2>
            <p className="text-lg text-gray-600 text-center mb-8">Transparent pricing — no hidden fees, no upselling</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">AI Diagnosis — ₹990</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> 40+ biomarker panel</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Physical examination</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Personalised treatment plan</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> No obligation — honest prognosis</li>
                </ul>
              </div>
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Treatment Packages</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> Custom-priced by condition</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> All therapies included</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> Follow-up monitoring</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">✓</span> EMI options available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalSafetyDisclaimer
          condition="musculoskeletal pain"
          emergencySymptoms={[
            "Severe, sudden pain with trauma or injury",
            "Pain with fever, chills, or unexplained weight loss",
            "Sudden loss of function or inability to move",
            "Signs of infection (redness, swelling, warmth)"
          ]}
          surgeryIndications={[
            "Structural damage requiring surgical intervention",
            "Progressive neurological deficits",
            "Failed conservative treatment after adequate trial"
          ]}
          contraindications={[
            "Active pregnancy — requires medical clearance",
            "Blood thinning medications — full disclosure required",
            "Active cancer or recent radiotherapy",
            "Severe uncontrolled systemic disease"
          ]}
        />
      </div>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.question}
                  <span className="text-green-600 text-xl ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Explore our treatments</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/non-surgical-pain-management", "Non-Surgical Pain Management"], ["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/SpinePainTreatment", "Spine Pain Treatment"], ["/CervicalSpondylosis", "Cervical Spondylosis"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium hover:bg-green-100 border border-green-200 transition-colors">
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
          readTime="4 min"
        />
      </div>
    </>
  );
}