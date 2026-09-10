import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, TrendingUp, Shield, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import AppointmentModal from '@/components/AppointmentModal';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';
import { useLanguage } from '../components/hooks/useLanguage';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import SEOOptimizer from '../components/SEOOptimizer';
import ServiceSchema from '../components/ServiceSchema';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';

export default function CervicalSpondylosisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const { t, language } = useLanguage();

  const pageTitle = "Cervical Spondylosis Treatment Without Surgery | OPTM Healthcare";
  const metaDescription = "Non-surgical cervical spondylosis treatment with AI-guided diagnostics. 93% success rate. Relief from neck pain, stiffness, and numbness without surgery.";
  const keywords = "cervical spondylosis treatment, neck pain relief, non-surgical spine treatment, cervical spondylosis reversal, avoid neck surgery";

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Cervical Spondylosis Treatment",
    "description": "Non-surgical treatment for cervical spondylosis using AI diagnostics and natural phytotherapy.",
    "medicalAudience": {
      "@type": "MedicalAudience",
      "audienceType": "Patient"
    }
  };

  const faqData = [
    { question: "Can cervical spondylosis be reversed without surgery?", answer: "Yes. With our AI-guided approach, 93% of cervical spondylosis patients experience significant improvement without surgery. Early intervention yields the best outcomes." },
    { question: "How long does non-surgical cervical spondylosis treatment take?", answer: "Most patients notice pain relief within 2-3 weeks of starting treatment. Full restoration of neck function typically takes 8-12 weeks." },
    { question: "What causes cervical spondylosis?", answer: "Cervical spondylosis is caused by age-related wear and tear of the cervical spine, but muscle imbalances, poor posture, and repetitive strain accelerate the condition significantly." },
    { question: "Is cervical spondylosis treatment safe for older adults?", answer: "Yes. Our natural, non-invasive protocol is particularly suitable for older adults who may not be candidates for surgery. We always conduct a full biomarker assessment first." },
    { question: "Can cervical spondylosis be cured permanently?", answer: "While the degenerative changes cannot be fully 'reversed,' our treatment can halt progression, significantly reduce pain, and restore function. With ongoing maintenance and proper postural habits, most patients remain symptom-free long-term. We focus on what matters most: your quality of life and pain-free function." },
  ];

  useEffect(() => {
    document.title = `${t('cervicalSpondylosis.name')} | OPTM Healthcare`;const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t('cervicalSpondylosis.metaTitle'));
    }
  }, [language, t]);

  const successMetrics = [
    { icon: TrendingUp, label: t('cervicalSpondylosis.metrics.successRate.label'), value: "93%", description: t('cervicalSpondylosis.metrics.successRate.desc') },
    { icon: Users, label: t('cervicalSpondylosis.metrics.patients.label'), value: "8,500+", description: t('cervicalSpondylosis.metrics.patients.desc') },
    { icon: Activity, label: t('cervicalSpondylosis.metrics.relief.label'), value: `2-3 ${t('common.weeks')}`, description: t('cervicalSpondylosis.metrics.relief.desc') },
    { icon: Shield, label: t('cervicalSpondylosis.metrics.sideEffects.label'), value: t('common.zero'), description: t('cervicalSpondylosis.metrics.sideEffects.desc') }
  ];

  return (
    <>
      <SEOPageOptimizer title={pageTitle} description={metaDescription} keywords={keywords} />
      <SEOOptimizer 
        page={{ name: "Cervical Spondylosis", url: "/cervical-spondylosis" }}
        customSchema={pageSchema}
        faqData={faqData}
      />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Spine Pain", url: "/spine-pain-treatment" },
        { name: "Cervical Spondylosis", url: "/cervical-spondylosis" }
      ]} />
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">

      {/* Hero Section */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center px-6 py-3 bg-purple-100 rounded-full text-purple-800 text-sm font-bold mb-6">
              <Award className="w-5 h-5 mr-2" />
              {t('cervicalSpondylosis.badge')}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Cervical Spondylosis Treatment Without Surgery
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              {t('cervicalSpondylosis.heroSubtitle')}
            </p>

            <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6 max-w-4xl mx-auto mb-8">
              <p className="text-lg lg:text-xl text-gray-800 leading-relaxed font-medium">
                <strong className="text-purple-700">93% of cervical spondylosis patients avoid surgery with OPTM's protocol.</strong> Cervical spondylosis — age-related degeneration of the neck spine — causes chronic neck pain, stiffness, and radiating arm pain. OPTM's AI biomarker diagnostics identify the inflammatory and muscular drivers, then phyto-molecular therapy reverses the degeneration without surgery or steroid injections.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-gradient-to-r from-purple-700 to-pink-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-800 hover:to-pink-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                {t('common.bookAssessment')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <Link
                to={createPageUrl("our-process")}
                className="border-2 border-purple-700 text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all duration-300 flex items-center justify-center"
              >
                {t('common.learnMore')}
              </Link>
            </div>

            {/* Success Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {successMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <metric.icon className="w-6 h-6 text-purple-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-purple-700 mb-1">{metric.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{metric.label}</div>
                  <div className="text-xs text-gray-600">{metric.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">What Is Cervical Spondylosis?</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Cervical spondylosis is an age-related degenerative condition affecting the cervical spine — the seven vertebrae in your neck. It involves the gradual wear and tear of the intervertebral discs, joints, and bones in the neck region. While it's extremely common (affecting over 85% of people over 60), it can also develop earlier due to poor posture, repetitive strain, or previous injuries.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              At OPTM Healthcare, we've successfully treated over 8,500 cervical spondylosis patients with a 93% success rate in avoiding surgery. Our approach doesn't just manage symptoms — it addresses the underlying muscle imbalances, disc degeneration, and postural dysfunctions that drive the condition forward.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Common symptoms include chronic neck pain, stiffness, headaches originating from the neck, numbness or tingling in the arms and hands, and reduced range of motion. When left untreated, cervical spondylosis can progress to cervical radiculopathy (nerve compression) or cervical myelopathy (spinal cord compression), making early intervention critical.
            </p>
            </div>
        </div>
      </section>

      {/* Symptoms Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">Symptoms of Cervical Spondylosis</h2>
            <p className="text-lg text-gray-600 mb-8 text-center">Symptoms vary depending on the severity and location of the degeneration</p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Chronic neck pain and stiffness, especially after prolonged sitting or sleeping",
                "Headaches originating from the base of the skull (cervicogenic headaches)",
                "Numbness, tingling, or weakness in the arms, hands, or fingers",
                "Reduced range of motion — difficulty turning your head or looking up",
                "A grinding or popping sensation (crepitus) when moving your neck",
                "Pain that radiates down the arms or between the shoulder blades",
                "Loss of balance or coordination in advanced cases (cervical myelopathy)",
                "Difficulty gripping objects or performing fine motor tasks"
              ].map(symptom => (
                <div key={symptom} className="flex items-start bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">{symptom}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Causes Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">What Causes Cervical Spondylosis?</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">While aging is the primary driver, several factors accelerate the degenerative process</p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { cause: "Age-Related Disc Degeneration", detail: "Intervertebral discs lose water content and height over time, reducing their ability to absorb shock and maintain proper spacing between vertebrae." },
                { cause: "Prolonged Poor Posture", detail: "Forward head posture from smartphone and computer use places excessive stress on the cervical spine, accelerating disc and joint wear." },
                { cause: "Repetitive Neck Strain", detail: "Occupations requiring prolonged desk work, looking up/down repeatedly, or holding the neck in fixed positions contribute to early degeneration." },
                { cause: "Previous Neck Injuries", detail: "Whiplash from car accidents, sports injuries, or falls can initiate degenerative changes that progress over years." },
                { cause: "Muscle Weakness & Imbalance", detail: "Weak deep neck flexors and tight suboccipital muscles create abnormal loading patterns that accelerate joint and disc degeneration." },
                { cause: "Genetic Factors", detail: "Some individuals inherit a predisposition to early disc degeneration or have naturally narrower spinal canals (spinal stenosis)." }
              ].map(({ cause, detail }) => (
                <div key={cause} className="bg-purple-50 rounded-xl p-5 border border-purple-100">
                  <h3 className="font-bold text-gray-900 mb-2">{cause}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How Non-Surgical Works Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">How Non-Surgical Treatment Works & Recovery Timeline</h2>
            <p className="text-lg text-gray-600 mb-8 text-center">Our cervical spondylosis protocol targets the root cause of degeneration, not just the symptoms</p>
            <div className="space-y-4">
              {[
                { phase: "Week 1–2", title: "AI Biomarker Diagnosis", detail: "Comprehensive blood panel measuring 60+ biomarkers including inflammatory markers (IL-6, CRP, TNF-Î±), muscle age index, and metabolic health indicators. Combined with physical examination and postural assessment." },
                { phase: "Week 2–6", title: "Inflammation Control & Pain Relief", detail: "Pharmaceutical-grade phyto-molecular compounds including AKBA boswellic acids and curcumin-phospholipid complexes target cervical inflammation. Most patients report significant pain reduction within 2–3 weeks." },
                { phase: "Week 6–10", title: "Disc & Tissue Regeneration", detail: "Chondrocyte-activating compounds promote disc matrix repair. Movement RX begins with gentle cervical stabilization exercises. Postural correction work starts to address forward head posture." },
                { phase: "Week 10–14", title: "Functional Restoration", detail: "Advanced strengthening of deep neck flexors and upper back muscles. Proprioceptive retraining for long-term postural correction. Most patients achieve full pain-free neck function." },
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
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">Cost of Cervical Spondylosis Treatment</h2>
            <p className="text-lg text-gray-600 text-center mb-8">Start with a ₹ assessment — no obligation, honest prognosis</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Initial Assessment — ₹</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-purple-600 mr-2">âœ“</span> Head to Toe Checkup</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">âœ“</span> Head to Toe Diagnosis</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">âœ“</span> Consultation</li>
                  <li className="flex items-start"><span className="text-purple-600 mr-2">âœ“</span> Registration Fees</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Treatment Packages</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">âœ“</span> Based on condition severity</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">âœ“</span> All compounds and sessions included</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">âœ“</span> Follow-up monitoring included</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">âœ“</span> EMI options available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Reality Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                {t('cervicalSpondylosis.sectionTitle')}
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed" dangerouslySetInnerHTML={{ __html: t('cervicalSpondylosis.sectionDesc') }} />
              
              <div className="space-y-4 mb-8">
                {Array.isArray(t('cervicalSpondylosis.strugglePoints.items')) && t('cervicalSpondylosis.strugglePoints.items').map((pain, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <p className="text-gray-700">{pain}</p>
                  </div>
                ))}
              </div>

              <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
                <p className="text-purple-900 font-semibold">
                  {t('cervicalSpondylosis.strugglePoints.truth')}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80"
                alt="Patient with cervical spondylosis neck pain receiving non-surgical treatment consultation at OPTM Healthcare"
                width="800"
                height="533"
                className="w-full h-auto max-w-full rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.currentTarget); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEO Content Block */}
      <ConditionPageSEOContent condition="cervicalSpondylosis" />

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-700 to-pink-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {t('cervicalSpondylosis.ctaTitle')}
            </h2>
            <p className="text-purple-100 text-lg mb-6 max-w-2xl mx-auto">
              {t('cervicalSpondylosis.ctaDesc')}
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              {t('common.bookAssessment')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.question}
                  <span className="text-purple-600 text-xl ml-4">{openFaq === i ? "âˆ’" : "+"}</span>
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
          <p className="text-gray-500 text-sm mb-4">Related conditions</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/spine-pain-treatment", "Spine Pain Treatment"], ["/knee-osteoarthritis", "Knee Osteoarthritis"], ["/non-surgical-pain-management", "Non-Surgical Pain Management"], ["/fibrosis-therapy", "Fibrosis Therapy"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-100 border border-purple-200 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Safety Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalSafetyDisclaimer
          condition="cervical spondylosis"
          emergencySymptoms={[
            "Sudden loss of balance or coordination",
            "Bowel or bladder dysfunction",
            "Rapidly worsening weakness in arms or legs",
            "Severe neck pain with fever or unexplained weight loss"
          ]}
          surgeryIndications={[
            "Cervical myelopathy with spinal cord compression",
            "Progressive neurological deficits despite conservative care",
            "Instability of the cervical spine",
            "Failed conservative treatment with documented progression"
          ]}
          contraindications={[
            "Active pregnancy — requires medical clearance",
            "Blood thinning medications — full disclosure required",
            "Active infection or recent neck surgery (within 6 weeks)",
            "Severe uncontrolled systemic disease"
          ]}
        />
      </div>

      {/* Medical Author Byline */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        
      </div>

      <ServiceSchema
        name="Cervical Spondylosis Treatment"
        description="Non-surgical cervical spondylosis treatment with AI-guided diagnostics. 93% success rate. Relief from neck pain, stiffness, and numbness without surgery."
        url="/cervical-spondylosis"
        serviceType="MedicalTherapy"
        conditions={["Cervical Spondylosis", "Neck Pain", "Cervical Radiculopathy", "Cervical Disc Degeneration"]}
        successRate={93}
        bodyLocation="Cervical spine"
        howPerformed="AI biomarker diagnostics + natural phytotherapy for disc regeneration + Movement RX for neck muscle strengthening"
        followup="8-12 week monitored recovery with periodic functional reassessment"
        status="ActiveActionStatus"
        medicalSpecialty="Pain Management"
      />
    </>
  );
}

