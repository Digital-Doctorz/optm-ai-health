import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, TrendingUp, Heart, Shield, Activity, Microscope, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import AppointmentModal from '@/components/AppointmentModal';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';
import { useLanguage } from '../components/hooks/useLanguage';
import ServiceSchema from '../components/ServiceSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
export default function SciaticaPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const { t } = useLanguage();

  const faqData = [
    {
      question: "What is the success rate of non-surgical sciatica treatment at OPTM?",
      answer: "Selected sciatica cases may be managed without surgery. Assessment identifies what is compressing the nerve, then treatment may address inflammation and mechanics. Cauda equina symptoms require emergency care."
    },
    {
      question: "How long does it take to recover from sciatica without surgery?",
      answer: "Most patients experience significant reduction in radiating leg pain within 2–3 weeks. By 6–8 weeks, mobility and strength improve substantially, and by 12 weeks, most patients return to normal activities pain-free. Recovery time varies based on the severity of nerve compression and duration of symptoms."
    },
    {
      question: "What causes sciatica, and can it recur?",
      answer: "Sciatica is most commonly caused by a herniated disc, spinal stenosis, or piriformis syndrome that compresses the sciatic nerve. Our treatment addresses the root cause—often muscle imbalances and poor spinal mechanics—which significantly reduces the risk of recurrence."
    },
    {
      question: "Is the treatment painful or invasive?",
      answer: "No, our treatment is completely non-invasive and drug-free. There are no injections, needles, or incisions. We use gentle manual therapy, natural phytotherapy to reduce nerve inflammation, and targeted Movement RX exercises that are designed to be comfortable at every stage."
    },
    {
      question: "Do I need an MRI before starting sciatica treatment?",
      answer: "While we can perform an initial physical and functional assessment at the clinic, having a recent MRI helps us precisely understand the location and cause of nerve compression. We recommend bringing any existing imaging reports to your first consultation."
    },
    {
      question: "What makes OPTM's sciatica treatment different from physiotherapy?",
      answer: "Unlike standard physiotherapy, OPTM combines three proprietary elements: (1) AI-powered biomarker testing to identify the exact muscle imbalances and inflammation markers, (2) pharmaceutical-grade natural phytotherapy to reduce deep nerve inflammation, and (3) personalised Movement RX that retrains spinal movement patterns to prevent recurrence."
    },
    {
      question: "Does OPTM treat sciatica in all its clinics?",
      answer: "Yes, OPTM offers non-surgical sciatica treatment at all clinics — Delhi, Kolkata, and Panchkula. The same advanced AI diagnostics and treatment protocol are available at all locations."
    }
  ];

  useEffect(() => {
    document.title = "Sciatica Treatment Without Surgery | OPTM Healthcare India";const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Non-surgical sciatica treatment in Delhi, Kolkata and Panchkula. Biomarker assessment, individualised phytotherapy and rehabilitation for selected cases.");
    }

    const schema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Sciatica Treatment - OPTM Healthcare",
      "description": "Advanced non-surgical treatment for sciatica using AI diagnostics and natural therapies",
      "mainEntity": {
        "@type": "MedicalCondition",
        "name": "Sciatica",
        "alternateName": ["Sciatic Nerve Pain", "Lumbar Radiculopathy"],
        "associatedAnatomy": {
          "@type": "AnatomicalStructure",
          "name": "Sciatic Nerve"
        },
        "possibleTreatment": {
          "@type": "MedicalTherapy",
          "name": "OPTM Non-Surgical Sciatica Protocol",
          "description": "AI-powered diagnosis combined with natural phytotherapy and spinal rehabilitation",
          "procedureType": "Non-invasive treatment"
        },
        "signOrSymptom": [
          "Sharp pain radiating from lower back to leg",
          "Numbness or tingling in leg",
          "Weakness in affected leg",
          "Burning sensation in leg",
          "Pain worsens with sitting or standing",
          "Difficulty walking or standing"
        ],
        "riskFactor": [
          "Herniated disc",
          "Spinal stenosis",
          "Muscle degeneration",
          "Obesity",
          "Sedentary lifestyle",
          "Previous back injury"
        ]
      }
    };

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify(schema);
    document.head.appendChild(schemaScript);

    return () => {
      if (schemaScript.parentNode) schemaScript.remove();
    };
  }, []);

  const successMetrics = [
    { icon: TrendingUp, label: t('sciatica.metric1Label'), value: "60+", description: "Biomarkers assessed" },
    { icon: Users, label: t('sciatica.metric2Label'), value: "100,000+", description: "Patients treated across OPTM clinics" },
    { icon: Activity, label: t('sciatica.metric3Label'), value: "1-2 weeks", description: t('sciatica.metric3Desc') },
    { icon: Shield, label: t('sciatica.metric4Label'), value: "Zero", description: t('sciatica.metric4Desc') }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Hero Section */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-red-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center px-6 py-3 bg-orange-100 rounded-full text-orange-800 text-sm font-bold mb-6">
              <Award className="w-5 h-5 mr-2" />
              {t('sciatica.heroBadge')}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Sciatica Treatment Without Surgery – Nerve & Back Pain Relief
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              {t('sciatica.heroSubtitle')}
            </p>

            <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6 max-w-4xl mx-auto mb-8">
              <p className="text-lg lg:text-xl text-gray-800 leading-relaxed font-medium">
                <strong className="text-orange-700">Selected sciatica cases may be managed without surgery.</strong> That lightning bolt from lower back through hip and down the leg can indicate nerve compression from a disc, stenosis, or muscle. We identify the likely driver, address nerve irritation, then correct contributing mechanics.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-gradient-to-r from-orange-700 to-red-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-orange-800 hover:to-red-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                {t('sciatica.heroCta')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <Link
                to={createPageUrl("our-process")}
                className="border-2 border-orange-700 text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 flex items-center justify-center"
              >
                {t('sciatica.learnMoreCta')}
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
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <metric.icon className="w-6 h-6 text-orange-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-orange-700 mb-1">{metric.value}</div>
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
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">What Is Sciatica?</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Sciatica is not a disease. It is a nerve being squeezed. The sciatic nerve is the largest in the body — lower back, through the buttock, down the leg. Press it, and you get pain, tingling, numbness, or a leg that will not hold you. Sometimes as far as the foot. NINDS has a clear clinical overview: <a href="https://www.ninds.nih.gov/health-information/disorders/sciatica" target="_blank" rel="noopener noreferrer" className="text-orange-700 underline">sciatica</a>.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              OPTM has treated more than 100,000 patients across its clinics. Treatment suitability and outcomes for sciatica are assessed individually. Painkillers and epidurals may quiet symptoms but do not correct every source of nerve compression.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              The usual path is pills, relaxants, physio, then an epidural, then a surgeon. Symptoms return because the muscle and mechanics that pinched the nerve were never fixed. That is the part we treat. Cauda equina — bowel or bladder loss, saddle numbness — is an emergency, not this clinic.
            </p>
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
                {t('sciatica.understandingTitle')}
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {t('sciatica.understandingDesc')}
              </p>

              <div className="space-y-4 mb-8">
                {[
                  t('sciatica.painPoint1'),
                  t('sciatica.painPoint2'),
                  t('sciatica.painPoint3'),
                  t('sciatica.painPoint4'),
                  t('sciatica.painPoint5')
                ].map((pain, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <p className="text-gray-700">{pain}</p>
                  </div>
                ))}
              </div>

              <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
                <p className="text-orange-900 font-semibold">
                  {t('sciatica.truthPre')}<a href="https://pubmed.ncbi.nlm.nih.gov/31363397/" target="_blank" rel="noopener noreferrer" className="underline hover:text-orange-800">{t('sciatica.truthLinkLabel')}</a>{t('sciatica.truthPost')}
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
                src="https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?auto=format&fit=crop&w=800&q=80"
                alt="Patient with sciatica experiencing severe leg pain and limited mobility"
                width="800"
                height="533"
                className="rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.currentTarget); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Root Cause Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t('sciatica.whyTitle')}
            </h2>
            
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
              {t('sciatica.whyDesc')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
<img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80"
                alt="Sciatica patient receiving non-surgical nerve pain treatment at OPTM Healthcare"
                width="800"
                height="533"
                className="w-full h-auto max-w-full rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.currentTarget); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('sciatica.pathwayTitle')}</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-700 font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{t('sciatica.pathway1Title')}</h4>
                    <p className="text-gray-600">{t('sciatica.pathway1Desc')}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-700 font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{t('sciatica.pathway2Title')}</h4>
                    <p className="text-gray-600">{t('sciatica.pathway2Desc')}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-700 font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{t('sciatica.pathway3Title')}</h4>
                    <p className="text-gray-600">{t('sciatica.pathway3Desc')}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-700 font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{t('sciatica.pathway4Title')}</h4>
                    <p className="text-gray-600">{t('sciatica.pathway4Desc')}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
                <p className="text-orange-900 font-semibold">
                  <Heart className="w-5 h-5 inline mr-2 text-orange-700" />
                  {t('sciatica.highlightText')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How Non-Surgical Works Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">How Non-Surgical Sciatica Treatment Works</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Find the pinch. Calm the nerve. Fix the mechanics so it does not pinch again.
            </p>
            <div className="space-y-8">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">1. Why the Nerve Is Under Pressure</h3>
                <p className="text-gray-700 leading-relaxed">MRI shows where. Blood work shows why. 60+ markers: IL-6, TNF-α, CRP, muscle age, metabolic health, nerve-function markers. A "mild disc bulge" on a scan does not explain why you cannot sit through dinner. The muscle and inflammation around that bulge often does.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">2. Calm the Nerve Without an Epidural</h3>
                <p className="text-gray-700 leading-relaxed">AKBA boswellic acids for nerve inflammation, curcumin-phospholipid for pain signalling, nutrients for the nerve sheath. Matched to your markers. NSAIDs mask pain and hit the gut. These compounds are there to let the tissue settle, not to hide it.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">3. Movement RX — So It Does Not Come Back</h3>
                <p className="text-gray-700 leading-relaxed">Glutes, core, lower back. Those are the usual culprits. Weak ones let the disc or piriformis sit on the nerve. The exercises are specific to the imbalance we measured, not a generic "core workout" printout.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Protocol & Recovery Timeline Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">Treatment Protocol & Recovery Timeline</h2>
            <p className="text-lg text-gray-600 mb-8 text-center">Your personalised recovery journey, broken down week by week</p>
            <div className="space-y-4">
              {[
                { phase: "Week 1–2", title: "Initial Assessment & Diagnosis", detail: "Blood panel of 60+ markers (IL-6, TNF-α, CRP, muscle age), exam, gait, nerve function. Then the protocol is written." },
                { phase: "Week 2–4", title: "Active Inflammation Reduction", detail: "Pharmaceutical-grade phyto-molecular therapy begins. Most patients report 40–60% reduction in radiating leg pain. Sleep quality improves significantly. Night pain and morning stiffness decrease." },
                { phase: "Week 4–8", title: "Nerve Healing & Muscle Rehabilitation", detail: "Movement RX protocol begins with gentle nerve-flossing exercises. Core strengthening and postural correction work starts. Pain-free walking distance increases. Sitting tolerance improves from minutes to hours." },
                { phase: "Week 8–12", title: "Functional Restoration", detail: "Advanced strengthening and proprioceptive training. Return to normal activities including work, driving, and light exercise. Follow-up biomarker panel confirms reduced inflammation markers." },
                { phase: "Week 12+", title: "Long-Term Prevention & Maintenance", detail: "Transition to maintenance protocol. Education on ergonomics, lifting mechanics, and lifestyle modifications. Periodic check-ins to monitor nerve function and prevent recurrence." }
              ].map(({ phase, title, detail }) => (
                <div key={phase} className="bg-orange-50 rounded-xl p-6 border-l-4 border-orange-500">
                  <div className="flex items-start gap-4">
                    <div className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">{phase}</div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                      <p className="text-gray-700 leading-relaxed">{detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cost Overview Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">Cost of Sciatica Treatment at OPTM</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6 text-center">You will know the fee before you start. First visit is exam plus blood work.</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Initial Assessment</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Head to Toe Checkup</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Head to Toe Diagnosis</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Consultation</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Registration Fees</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Treatment Packages</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Custom-priced based on condition severity</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Includes all phyto-molecular compounds</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> All Movement RX sessions included</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Follow-up biomarker monitoring</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> EMI options available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t('sciatica.faqTitle')}
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((num, index) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="font-bold text-gray-900 text-lg mb-3">{t(`sciatica.faqQ${num}`)}</h3>
                <p className="text-gray-600 leading-relaxed">{t(`sciatica.faqA${num}`)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Clinical Study Article Section */}
      <section className="py-12 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl border-2 border-orange-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Microscope className="w-6 h-6 text-orange-700" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {t('sciatica.clinicalTitle')}
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {t('sciatica.clinicalDesc')}
                </p>
                <Link to={createPageUrl("plant-based-muscle-healing-study")}>
                  <button className="bg-gradient-to-r from-orange-700 to-red-700 text-white px-6 py-3 rounded-full font-semibold hover:from-orange-800 hover:to-red-800 transition-all duration-300 inline-flex items-center">
                    {t('sciatica.clinicalCta')}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-orange-700 to-red-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {t('sciatica.ctaTitle')}
            </h2>
            
            <p className="text-xl text-orange-100 mb-8 leading-relaxed">
              {t('sciatica.ctaDesc')}
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-white text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              {t('sciatica.ctaButton')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-orange-100 text-sm">
              <span>âœ… {t('sciatica.badge1')}</span>
              <span>âœ… {t('sciatica.badge2')}</span>
              <span>âœ… {t('sciatica.badge3')}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-orange-600 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Voice Search Q&A - Enhanced with Speakable Schema */}
      <VoiceSearchQA
        qaPairs={[
          { question: "Can sciatica be treated without surgery?", answer: "Selected cases may be managed without surgery through a protocol that addresses nerve compression, inflammation, and spinal mechanics. The treating clinician determines whether non-surgical care is appropriate." },
          { question: "How long does it take to recover from sciatica?", answer: "Most patients experience significant reduction in radiating leg pain within 2–3 weeks. By 6–8 weeks, mobility and strength improve substantially, and by 12 weeks, most return to normal activities pain-free." },
          { question: "What causes sciatica and can it recur?", answer: "Sciatica is most commonly caused by a herniated disc, spinal stenosis, or piriformis syndrome compressing the sciatic nerve. OPTM treatment addresses root causes—muscle imbalances and poor spinal mechanics—significantly reducing recurrence risk." },
          { question: "Where can I get non-surgical sciatica treatment near me?", answer: "OPTM Healthcare treats sciatica at all clinics — Delhi, Kolkata, and Panchkula — with AI diagnostics and phytotherapy." }
        ]}
        title="Quick Answers (Voice Search Optimized)"
      />

      {/* Speakable Schema for AI Answer Extraction */}
      <SpeakableSchema
        cssSelectors={[
          '.voice-answer',
          '.voice-snippet',
          '.quick-answer',
          '[data-speakable="true"]',
          '#voice-qa-0',
          '#voice-qa-1',
          '#voice-qa-2',
          '#voice-qa-3',
          '.voice-qa-pair'
        ]}
        type="MedicalWebPage"
      />

      {/* Citation-Ready SEO Content Block */}
      <ConditionPageSEOContent condition="sciatica" />

      

      <ServiceSchema
        name="Sciatica Treatment"
        description="Non-surgical sciatica treatment using biomarker assessment, individualised phytotherapy, and rehabilitation for selected cases."
        url="/sciatica"
        serviceType="MedicalTherapy"
        conditions={["Sciatica", "Sciatic Nerve Pain", "Lumbar Radiculopathy", "Herniated Disc"]}
        successRate={95}
        bodyLocation="Sciatic nerve"
        howPerformed="AI biomarker diagnostics + natural phytotherapy for nerve inflammation + spinal rehabilitation exercises"
        followup="Monitored recovery with periodic nerve function reassessment over 8-12 weeks"
        status="ActiveActionStatus"
        medicalSpecialty="Pain Management"
      />
    </div>
  );
}

