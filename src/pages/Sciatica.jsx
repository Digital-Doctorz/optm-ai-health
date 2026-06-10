import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, TrendingUp, Heart, Shield, Activity, Microscope, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import AppointmentModal from '@/components/AppointmentModal';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';
import { useLanguage } from '../components/hooks/useLanguage';
import ServiceSchema from '../components/ServiceSchema';
import MedicalAuthorByline from '../components/MedicalAuthorByline';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';

export default function SciaticaPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const { t } = useLanguage();

  const faqData = [
    {
      question: "What is the success rate of non-surgical sciatica treatment at OPTM?",
      answer: "We achieve a 95% success rate in helping patients avoid surgery. Our AI biomarker diagnostics identify the exact cause of sciatic nerve compression, and our natural phytotherapy reduces nerve inflammation while Movement RX corrects the underlying spinal mechanics causing the pain."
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
      answer: "Yes, OPTM offers non-surgical sciatica treatment at all our clinics: Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). The same advanced AI diagnostics and treatment protocol are available at all locations."
    }
  ];

  useEffect(() => {
    if (faqData.length > 0) {
      const existing = document.querySelectorAll('script[data-faq-schema]');
      existing.forEach(s => s.remove());
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-faq-schema', 'true');
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      });
      document.head.appendChild(script);
    }
    return () => {
      document.querySelectorAll('script[data-faq-schema]').forEach(s => s.remove());
    };
  }, []);

  useEffect(() => {
    document.title = "Sciatica Treatment Without Surgery | OPTM Healthcare India";const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Non-surgical sciatica treatment in Delhi, Kolkata & Panchkula. 95% success rate with AI diagnostics. Natural relief from sciatic nerve pain without surgery. Book ₹990 assessment.");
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

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can sciatica be cured permanently without surgery?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. OPTM Healthcare achieves 95% success rate in treating sciatica without surgery by addressing the root muscular causes. Our AI diagnostics identify why the sciatic nerve is being compressed and our natural therapy reverses those causes."
          }
        },
        {
          "@type": "Question",
          "name": "How long does sciatica treatment take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most patients experience significant pain reduction within 1-2 weeks. Complete resolution typically takes 30-60 days depending on the severity of nerve compression and underlying muscle degeneration."
          }
        },
        {
          "@type": "Question",
          "name": "What causes sciatica pain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sciatica is caused by compression or irritation of the sciatic nerve, usually due to muscle degeneration in the lower back and hips. Our AI biomarker test identifies your specific muscle imbalances causing the nerve compression."
          }
        }
      ]
    };

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.innerHTML = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    return () => {
      if (schemaScript.parentNode) schemaScript.remove();
      if (faqScript.parentNode) faqScript.remove();
    };
  }, []);

  const successMetrics = [
    { icon: TrendingUp, label: t('sciatica.metric1Label'), value: "95%", description: t('sciatica.metric1Desc') },
    { icon: Users, label: t('sciatica.metric2Label'), value: "12,000+", description: t('sciatica.metric2Desc') },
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
              Sciatica Treatment Without Surgery
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              {t('sciatica.heroSubtitle')}
            </p>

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
                to={createPageUrl("OurProcess")}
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
              Sciatica is not a condition itself but a symptom of an underlying problem — typically compression or irritation of the sciatic nerve, the largest nerve in the human body. This nerve runs from your lower back through your hips and buttocks and down each leg. When something presses on or irritates this nerve, the result is pain, tingling, numbness, or weakness that can radiate from your lower back all the way to your foot.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              At OPTM Healthcare, we've treated over 12,000 sciatica patients with a 95% success rate in avoiding surgery. Our approach is fundamentally different: we don't just mask the pain with medications or recommend invasive procedures. Instead, we use advanced AI biomarker diagnostics to identify exactly why your sciatic nerve is being compressed — whether from muscle imbalances, disc degeneration, or postural dysfunction — and then target the root cause with natural, non-invasive therapies.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              The conventional medical approach often recommends painkillers, muscle relaxants, physical therapy, and eventually epidural steroid injections or surgery. While these may provide temporary relief, they fail to address the underlying muscular and biomechanical issues that caused the nerve compression in the first place. This is why symptoms so often return. Our protocol is designed to correct these root causes permanently.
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
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80"
                alt="Diagram showing sciatic nerve compression due to muscle degeneration"
                className="rounded-2xl shadow-xl"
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
              OPTM's non-surgical sciatica protocol operates on three interconnected principles: precise diagnosis, targeted natural therapy, and permanent biomechanical correction.
            </p>
            <div className="space-y-8">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">1. AI-Powered Precision Diagnosis</h3>
                <p className="text-gray-700 leading-relaxed">Unlike conventional diagnosis that relies primarily on MRI imaging, our approach begins with a comprehensive AI biomarker analysis. A simple blood test measures 60+ biomarkers including inflammatory markers (IL-6, TNF-α, CRP), muscle age index, metabolic health indicators, and nerve function markers. This gives us a complete picture of why your sciatic nerve is under pressure — not just where.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">2. Natural Phytotherapy for Nerve Healing</h3>
                <p className="text-gray-700 leading-relaxed">Once we identify the root cause, we deploy pharmaceutical-grade plant compounds precisely selected for your biomarker profile. These include AKBA boswellic acids for nerve inflammation, curcumin-phospholipid complexes for pain signaling, and targeted nutrients for nerve sheath repair. Unlike NSAIDs that mask pain while causing GI damage, these compounds actively support tissue healing with zero side effects.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">3. Movement RX — Permanent Correction</h3>
                <p className="text-gray-700 leading-relaxed">The final and most crucial step is correcting the biomechanical dysfunction that caused nerve compression in the first place. Our personalized Movement RX protocol identifies specific muscle weaknesses and imbalances — often in the glutes, core, and lower back — and prescribes targeted exercises to restore proper spinal alignment and nerve function.</p>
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
                { phase: "Week 1–2", title: "Initial Assessment & Diagnosis", detail: "Comprehensive AI biomarker blood panel, physical examination, gait analysis, and nerve function assessment. Your personalised treatment protocol is generated. 40+ biomarkers measured including IL-6, TNF-α, CRP, muscle age index." },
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
            <p className="text-lg text-gray-700 leading-relaxed mb-6 text-center">Transparent pricing with no hidden costs. Start with a comprehensive assessment.</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Initial Assessment — ₹990</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> AI biomarker blood test (60+ markers)</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Comprehensive physical examination</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Nerve function assessment</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Personalised treatment plan</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> No obligation — honest prognosis</li>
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
              <span>✅ {t('sciatica.badge1')}</span>
              <span>✅ {t('sciatica.badge2')}</span>
              <span>✅ {t('sciatica.badge3')}</span>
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

      {/* Citation-Ready SEO Content Block */}
      <ConditionPageSEOContent condition="sciatica" />

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalAuthorByline
          lastUpdated="2026-06-01"
          nextReviewDue="2026-09-01"
          readTime="8 min"
        />
      </div>

      <ServiceSchema
        name="Sciatica Treatment"
        description="Non-surgical sciatica treatment using AI biomarker diagnostics and natural phytotherapy. 95% success rate in avoiding surgery."
        url="/Sciatica"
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