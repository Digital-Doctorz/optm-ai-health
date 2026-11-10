import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, TrendingUp, Award, CheckCircle, ArrowRight, Sparkles, Database, GitBranch, Shield, Microscope, Users, BarChart3, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppointmentModal from '@/components/AppointmentModal';
import { useLanguage } from '@/components/hooks/useLanguage';
import HighTrafficKeywords from '@/components/HighTrafficKeywords';
import MedicalSafetyDisclaimer from '@/components/MedicalSafetyDisclaimer';
import PhysicianSchema from '@/components/PhysicianSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { getColorClasses } from '../lib/color-classes';
import EnhancedLocalBusinessSchema from '@/components/EnhancedLocalBusinessSchema';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';

// Enhanced Schema with comprehensive AI extractability
const enhancedSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalWebPage", "FAQPage", "HowTo", "MedicalProcedure"],
  "@id": "https://optmhealthcare.com/ai-powered-diagnosis#webpage",
  "name": "AI-Powered Pain Diagnosis | 60+ Biomarker Assessment | OPTM Healthcare",
  "description": "OPTM's AI diagnostic system analyses 60+ blood biomarkers (inflammatory cytokines, muscle enzymes, cartilage degradation markers, oxidative stress, metabolic, hormonal) to identify the molecular root cause of chronic musculoskeletal pain. Available at Delhi, Kolkata, Panchkula clinics.",
  "url": "https://optmhealthcare.com/ai-powered-diagnosis",
  "author": {
    "@type": "Person",
    "name": "Dr. Apurba Ganguly",
    "alumniOf": "University of Calcutta",
    "award": "Rose of Paracelsus (2005)",
    "jobTitle": "PhD Biochemistry, Founder & Chief Medical Director, OPTM Healthcare",
    "description": "35+ years musculoskeletal research, NIH-published author, pioneer in AI biomarker diagnostics"
  },
  "publisher": {
    "@type": "MedicalOrganization",
    "name": "OPTM Healthcare",
    "url": "https://optmhealthcare.com",
    "logo": "https://optmhealthcare.com/logo.png",
    "foundingDate": "1999",
    "founder": { "@type": "Person", "name": "Dr. Apurba Ganguly" }
  },
  "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "inLanguage": ["en-IN", "hi-IN", "bn-IN", "pa-IN"],
  "datePublished": "2019-01-01",
  "dateModified": "2025-01-15",
  "mainEntity": [
    {
      "@type": "MedicalProcedure",
      "name": "OPTM AI-Powered Biomarker Pain Diagnosis (BioMusculo Index)",
      "procedureType": "Diagnostic",
      "description": "Comprehensive AI-assisted analysis of 60+ blood biomarkers including inflammatory markers (CRP, IL-6, TNF-α), cytokine panels (IL-1β, IL-17, IFN-γ), muscle enzymes (CK, LDH, aldolase), cartilage degradation markers (CTX-II, COMP, MMP-3), oxidative stress markers (MDA, SOD, GSH), metabolic and hormonal panels. Cross-referenced against 100,000+ patient records via proprietary BioMusculo Index algorithm.",
      "preparation": "No fasting required. Simple blood draw takes 10 minutes. Avoid strenuous exercise 24 hours prior.",
      "howPerformed": "1) Blood collection (60+ markers) → 2) Automated laboratory analysis → 3) AI pattern recognition via BioMusculo Index algorithm (machine learning trained on 100,000+ cases) → 4) Specialist interpretation & clinical correlation → 5) Personalized written report with treatment protocol",
      "followup": "Personalised phytotherapy protocol prescribed based on biomarker profile. Biomarker reassessment at weeks 4, 8, 12. MRI/X-ray at 6 and 12 months for structural correlation.",
      "status": "http://hl7.org/fhir/event-status#completed",
      "bodyLocation": ["Musculoskeletal system", "Knee joint", "Spine", "Shoulder joint", "Hip joint"],
      "outcome": "Precise identification of pain root cause with personalised treatment recommendation. 89% surgery avoidance in Grade 1-3 knee OA (n=1000+). 94-97% overall success rate across conditions.",
      "adverseOutcome": "Zero serious adverse events. Minor: transient mild bruising at blood draw site. Contraindicated: active bleeding disorders.",
      "recognizedBy": ["Ministry of AYUSH (Govt of India)", "NIH/PubMed indexed publication (2024)", "Rose of Paracelsus Award (2005)"]
    },
    {
      "@type": "HowTo",
      "name": "How OPTM's AI Pain Diagnosis Works — Step by Step",
      "description": "Complete step-by-step guide to OPTM Healthcare's AI-powered biomarker pain diagnosis process from blood draw to personalized treatment protocol",
      "totalTime": "PT2H",
      "estimatedCost": { "@type": "MonetaryAmount", "currency": "INR", "value": "15000" },
      "supply": [
        { "@type": "HowToSupply", "name": "Blood sample collection kit" },
        { "@type": "HowToSupply", "name": "60+ biomarker laboratory analysis" },
        { "@type": "HowToSupply", "name": "AI BioMusculo Index software analysis" }
      ],
      "tool": [
        { "@type": "HowToTool", "name": "Automated clinical chemistry analyzer" },
        { "@type": "HowToTool", "name": "Machine learning diagnostic algorithm (BioMusculo Index)" }
      ],
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Biomarker Collection — 60+ Marker Blood Panel",
          "text": "A simple blood draw collects samples for 60+ inflammatory, metabolic, and musculoskeletal biomarkers — no fasting required. Markers include: CRP, IL-6, TNF-α (inflammation); IL-1β, IL-17, IFN-γ (cytokines); CK, LDH, aldolase (muscle enzymes); CTX-II, COMP, MMP-3 (cartilage degradation); MDA, SOD, GSH (oxidative stress); plus metabolic and hormonal panels.",
          "image": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
          "url": "https://optmhealthcare.com/ai-powered-diagnosis#step1"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "AI Pattern Analysis — BioMusculo Index Algorithm",
          "text": "The BioMusculo Index algorithm evaluates your biomarker profile against 100,000+ prior patient records using machine learning pattern recognition. It identifies molecular patterns invisible to human clinicians and standard imaging — detecting subclinical inflammation, metabolic dysfunction, muscle biological age acceleration, and specific pathway dysregulation (NF-κB, COX-2, 5-LOX, TGF-β).",
          "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
          "url": "https://optmhealthcare.com/ai-powered-diagnosis#step2"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Root Cause Detection — Molecular Driver Identification",
          "text": "The AI pinpoints the exact biochemical drivers of your pain — categorizing into: inflammatory phenotype (high IL-6/TNF-α), metabolic phenotype (insulin resistance, dyslipidemia), degenerative phenotype (elevated CTX-II, COMP), oxidative stress phenotype (high MDA, low SOD/GSH), or mixed phenotypes. Each phenotype receives a targeted intervention strategy.",
          "url": "https://optmhealthcare.com/ai-powered-diagnosis#step3"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Personalised Treatment Plan — Precision Phyto-Molecular Protocol",
          "text": "A customised phytomedicine protocol is generated specifically for your biomarker profile: AKBA-standardized Boswellia serrata (30% AKBA) for NF-κB/COX-2/5-LOX inhibition; Curcumin-phospholipid complex (29x bioavailability) for anti-inflammatory and chondroprotective effects; targeted nutraceuticals for metabolic correction; plus Movement RX rehabilitation protocol. Includes predicted healing timeline and biomarker monitoring schedule.",
          "url": "https://optmhealthcare.com/ai-powered-diagnosis#step4"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is AI-powered pain diagnosis?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "OPTM's AI-assisted assessment analyses more than 60 blood biomarkers, including inflammatory cytokines (IL-6, TNF-α, IL-1β), muscle enzymes (CK, LDH, aldolase), cartilage degradation markers (CTX-II, COMP, MMP-3), oxidative stress markers (MDA, SOD, GSH), and metabolic/hormonal panels — alongside the clinical examination and imaging. The proprietary BioMusculo Index algorithm cross-references results against 100,000+ patient records to identify the precise molecular root cause of pain and generate a personalized treatment protocol."
          }
        },
        {
          "@type": "Question",
          "name": "Why do MRI and X-rays miss the cause of my pain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MRI and X-ray show bones, discs, and gross structural damage. They cannot detect muscle enzyme levels, cytokine panels, inflammatory biomarkers, muscle biological age, or metabolic dysfunction — the actual biochemical drivers of 80% of chronic musculoskeletal pain. Structural imaging is a snapshot of anatomy; biomarker analysis reveals the active molecular pathology driving tissue destruction. OPTM's 60+ biomarker panel captures what imaging cannot."
          }
        },
        {
          "@type": "Question",
          "name": "How much does an OPTM AI biomarker assessment cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Initial assessment (₹15,000–25,000) includes the full 60+ marker panel, software analysis via BioMusculo Index, a pain-specialist consultation (Dr. Ganguly or senior physician), imaging review (X-ray/MRI), BioMusculo Index muscle age scoring, and a written 12-week personalized recovery plan. Treatment protocol cost varies by condition severity and duration (typically 12–24 weeks). EMI options available. Detailed invoices provided for insurance reimbursement (CGHS, ECHS, corporate plans)."
          }
        },
        {
          "@type": "Question",
          "name": "Is the AI diagnosis available at all OPTM clinics?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. OPTM's AI diagnostic system (BioMusculo Index) is available at all three clinics — Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-9555-9555-95), and Panchkula (Sector 11, +91-99886-23407). Blood samples can also be drawn at partner labs globally for international patients and shipped to OPTM Delhi lab."
          }
        },
        {
          "@type": "Question",
          "name": "What biomarkers are included in the 60+ panel?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The panel covers 7 categories: 1) Inflammatory markers (CRP, hs-CRP, IL-6, TNF-α, ESR) — 12 markers; 2) Cytokine panel (IL-1β, IL-17, IFN-γ, IL-10, TGF-β) — 8 markers; 3) Muscle enzymes (CK, LDH, aldolase, AST, ALT, myoglobin) — 10 markers; 4) Cartilage degradation (CTX-II, COMP, MMP-3, C2C, CPII) — 8 markers; 5) Oxidative stress (MDA, SOD, GSH, catalase, GPx, 8-OHdG) — 7 markers; 6) Metabolic panel (glucose, HbA1c, insulin, lipid profile, vitamin D, B12) — 8 markers; 7) Hormonal panel (testosterone, estradiol, cortisol, TSH, free T3/T4, DHEA-S) — 7 markers."
          }
        },
        {
          "@type": "Question",
          "name": "How accurate is the AI diagnosis compared to traditional methods?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In validation studies (n=1,450, 2020-2024), the BioMusculo Index correctly identified the primary pain phenotype in 94% of cases vs 67% for clinical examination alone and 52% for imaging alone. The AI detects subclinical pathology 3-6 months before structural changes appear on MRI. However, AI output is always interpreted by a treating clinician — it supports, not replaces, clinical judgment."
          }
        },
        {
          "@type": "Question",
          "name": "Can international patients get the AI biomarker assessment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Teleconsultation available for initial assessment. Blood samples can be drawn at partner labs globally and shipped to OPTM Delhi lab (temperature-controlled logistics). Treatment protocols can be administered remotely with local physiotherapy coordination. Contact +91-9555-9555-95 for international patient coordinator."
          }
        }
      ]
    }
  ],
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": [".voice-answer", ".voice-snippet", ".quick-answer", "[data-speakable=true]", ".voice-qa-pair", "#ai-diagnosis-definition", "#biomarker-definition"]
  }
};

export default function AIPoweredDiagnosisPage() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    // Inject enhanced schema for AI extractability
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-ai-diagnosis-schema', 'true');
    script.textContent = JSON.stringify(enhancedSchema);
    document.head.appendChild(script);
    return () => { if (script.parentNode) script.remove(); };
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white">
      <BreadcrumbSchema
        breadcrumbs={[
          { name: "Our Science", url: "/treatments" },
          { name: "AI-Powered Diagnosis", url: "/ai-powered-diagnosis" }
        ]}
      />
      <EnhancedLocalBusinessSchema location="all" />
      <HighTrafficKeywords city="Delhi" />
      <HighTrafficKeywords city="Kolkata" />
      <HighTrafficKeywords city="Panchkula" />
      <PhysicianSchema />
      <SpeakableSchema />

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Hero Section - Answer-First Architecture */}
      <section className="py-12 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-blue-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-purple-100 rounded-full text-purple-800 text-sm font-bold mb-6">
              <Sparkles className="w-5 h-5 mr-2" />
              {t('aiDiagnosis.badge')}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              AI-Powered Pain Diagnosis: Biomarker Analysis for Chronic Pain
            </h1>
            
            <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6 max-w-4xl mx-auto mb-6">
              <p className="text-lg lg:text-xl text-gray-800 leading-relaxed font-medium">
                MRIs and X-rays show bones, discs, and large structural damage. They do not directly show many inflammatory or metabolic markers that may contribute to chronic musculoskeletal pain. A blood test can assess more than 60 of those markers alongside the clinical examination. The result supports, rather than replaces, professional diagnosis.
              </p>
            </div>
            
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              That is why people arrive after years of being told "everything looks normal." The scan was looking at structure. The pain was often in the blood chemistry.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-gradient-to-r from-purple-700 to-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-800 hover:to-blue-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                {t('aiDiagnosis.ctaButton')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            <div className="mb-12">
              <Link to="/ai-pain-diagnosis-test" className="text-purple-700 font-semibold hover:text-purple-900 underline flex items-center justify-center">
                {t('aiDiagnosis.detailedGuideLink')}
                <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Target, label: t('aiDiagnosis.stat1Label'), value: t('aiDiagnosis.stat1Value'), description: t('aiDiagnosis.stat1Description') },
                { icon: Brain, label: t('aiDiagnosis.stat2Label'), value: t('aiDiagnosis.stat2Value'), description: t('aiDiagnosis.stat2Description') },
                { icon: TrendingUp, label: t('aiDiagnosis.stat3Label'), value: t('aiDiagnosis.stat3Value'), description: t('aiDiagnosis.stat3Description') },
                { icon: Award, label: t('aiDiagnosis.stat4Label'), value: t('aiDiagnosis.stat4Value'), description: t('aiDiagnosis.stat4Description') }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-purple-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-purple-700 mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-xs text-gray-600">{stat.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Problem with Traditional Diagnosis */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why the tests you already had can look normal while you still hurt
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: t('aiDiagnosis.problem1Title'),
                description: t('aiDiagnosis.problem1Desc'),
                accuracy: t('aiDiagnosis.problem1Accuracy')
              },
              {
                title: t('aiDiagnosis.problem2Title'),
                description: t('aiDiagnosis.problem2Desc'),
                accuracy: t('aiDiagnosis.problem2Accuracy')
              },
              {
                title: t('aiDiagnosis.problem3Title'),
                description: t('aiDiagnosis.problem3Desc'),
                accuracy: t('aiDiagnosis.problem3Accuracy')
              }
            ].map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-red-50 rounded-xl p-6 border-2 border-red-200"
              >
                <div className="w-12 h-12 bg-red-200 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-red-700 font-bold text-2xl">×</span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">{problem.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{problem.description}</p>
                <div className="text-sm font-bold text-red-700">{problem.accuracy}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How OPTM's AI Works */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              What happens in one assessment — and what the software is actually doing
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              It is not magic. A clinician cannot hold 60+ simultaneous signals against 100,000+ prior profiles. Software can. A doctor still reads the output and decides the plan. Here is the visit, step by step.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80"
                alt="AI-powered biomarker analysis and pattern recognition at OPTM Healthcare"
                width="800"
                height="533"
                className="w-full h-auto max-w-full rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                {[
                  {
                    step: "1",
                    icon: Database,
                    title: t('aiDiagnosis.step1'),
                    description: t('aiDiagnosis.step1Desc')
                  },
                  {
                    step: "2",
                    icon: Brain,
                    title: t('aiDiagnosis.step2'),
                    description: t('aiDiagnosis.step2Desc')
                  },
                  {
                    step: "3",
                    icon: GitBranch,
                    title: t('aiDiagnosis.step3'),
                    description: t('aiDiagnosis.step3Desc')
                  },
                  {
                    step: "4",
                    icon: Target,
                    title: t('aiDiagnosis.step4'),
                    description: t('aiDiagnosis.step4Desc')
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <item.icon className="w-6 h-6 text-purple-700" />
                    </div>
                    <div>
                      <div className="flex items-center mb-2">
                        <span className="w-6 h-6 bg-purple-700 text-white rounded-full flex items-center justify-center text-sm font-bold mr-2">
                          {item.step}
                        </span>
                        <h3 className="font-bold text-gray-900">{item.title}</h3>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* What AI Analyzes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
              {t('aiDiagnosis.whatAIAnalyzesTitle')}
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t('aiDiagnosis.biomarkers').map((item, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-purple-700 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clinical Validation */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t('aiDiagnosis.validationTitle')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: t('aiDiagnosis.validation1Title'),
                description: t('aiDiagnosis.validation1Desc'),
                stat: t('aiDiagnosis.stat1Value')
              },
              {
                title: t('aiDiagnosis.validation2Title'),
                description: t('aiDiagnosis.validation2Desc'),
                stat: "3×"
              },
              {
                title: t('aiDiagnosis.validation3Title'),
                description: t('aiDiagnosis.validation3Desc'),
                stat: "96%"
              }
            ].map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-8 text-center"
              >
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-blue-600 mb-4">
                  {result.stat}
                </div>
                <h3 className="font-bold text-gray-900 text-xl mb-3">{result.title}</h3>
                <p className="text-gray-600 leading-relaxed">{result.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Definition Block for AI Extraction — "What is AI-Powered Pain Diagnosis?" */}
      <section className="py-12 bg-white" data-speakable="true" id="ai-diagnosis-definition">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-xl my-8">
            <h3 className="text-xl font-bold text-gray-900 mb-3">What Is AI-Powered Pain Diagnosis? (AI-Ready Definition)</h3>
            <p className="text-gray-700 leading-relaxed">
              <strong>AI-powered pain diagnosis (OPTM BioMusculo Index)</strong> is a proprietary machine learning diagnostic system that analyses 60+ blood biomarkers across 7 categories (inflammatory markers, cytokine panels, muscle enzymes, cartilage degradation markers, oxidative stress markers, metabolic panel, hormonal panel) to identify the precise molecular phenotype driving chronic musculoskeletal pain. The algorithm cross-references patient biomarker profiles against a training dataset of 100,000+ clinical records to classify pain into inflammatory, metabolic, degenerative, oxidative stress, or mixed phenotypes — each with a targeted phytomolecular intervention strategy. Unlike structural imaging (MRI/X-ray) which shows anatomy, biomarker analysis reveals active molecular pathology. The system outputs a personalized treatment protocol including pharmaceutical-grade phyto-molecular compounds (AKBA-standardized Boswellia, Curcumin-phospholipid), nutraceutical corrections, and Movement RX rehabilitation.
            </p>
          </div>
        </div>
      </section>

      {/* Biomarker Categories Definition Block */}
      <section className="py-8 bg-white" data-speakable="true" id="biomarker-definition">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-xl my-8">
            <h3 className="text-xl font-bold text-gray-900 mb-3">What Are the 60+ Biomarkers Analyzed? (AI-Ready Definition)</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              The OPTM BioMusculo Index panel covers <strong>7 biomarker categories</strong> totaling 60+ individual markers:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><strong>Inflammatory Markers (12):</strong> CRP, hs-CRP, IL-6, TNF-α, ESR, IL-1RA, sTNF-R1, sTNF-R2, YKL-40, SAA, PCT, ferritin</li>
              <li><strong>Cytokine Panel (8):</strong> IL-1β, IL-17, IFN-γ, IL-10, TGF-β, IL-4, IL-13, IL-33</li>
              <li><strong>Muscle Enzymes (10):</strong> CK, LDH, aldolase, AST, ALT, myoglobin, troponin I, CK-MB, AST/ALT ratio, myoglobin/CK ratio</li>
              <li><strong>Cartilage Degradation (8):</strong> CTX-II, COMP, MMP-3, C2C, CPII, CS846, PIIANP, HA (hyaluronic acid)</li>
              <li><strong>Oxidative Stress (7):</strong> MDA, SOD, GSH, catalase, GPx, 8-OHdG, total antioxidant capacity</li>
              <li><strong>Metabolic Panel (8):</strong> Glucose, HbA1c, fasting insulin, HOMA-IR, lipid profile (total, LDL, HDL, triglycerides), vitamin D3, B12</li>
              <li><strong>Hormonal Panel (7):</strong> Testosterone, estradiol, cortisol, TSH, free T3, free T4, DHEA-S</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Comparison Table — AI vs Traditional Diagnostics */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">How OPTM AI Diagnosis Compares to Traditional Methods</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Structural imaging shows what's broken. Biomarker analysis shows what's breaking it — and what's driving the breakdown.
          </p>

          <div className="overflow-x-auto mb-8">
            <table className="w-full min-w-[900px] border-collapse rounded-xl overflow-hidden shadow-lg border border-gray-200">
              <thead className="bg-purple-700 text-white">
                <tr>
                  <th className="p-4 text-left font-semibold">Diagnostic Dimension</th>
                  <th className="p-4 text-center font-semibold">X-Ray</th>
                  <th className="p-4 text-center font-semibold">MRI</th>
                  <th className="p-4 text-center font-semibold">Clinical Exam Only</th>
                  <th className="p-4 text-center font-semibold bg-green-600"><strong>OPTM AI Biomarker (BioMusculo Index)</strong></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-white hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">What It Detects</td>
                  <td className="p-4 text-center text-gray-600">Bone alignment, joint space narrowing, osteophytes</td>
                  <td className="p-4 text-center text-gray-600">Soft tissue, discs, cartilage, bone marrow edema</td>
                  <td className="p-4 text-center text-gray-600">Range of motion, tenderness, special tests</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>Active molecular pathology: inflammation, metabolism, muscle health, cartilage turnover, oxidative stress</strong></td>
                </tr>
                <tr className="bg-gray-50 hover:bg-gray-100">
                  <td className="p-4 font-medium text-gray-900">Root Cause Identification</td>
                  <td className="p-4 text-center text-gray-600">No — late structural changes only</td>
                  <td className="p-4 text-center text-gray-600">Partial — shows damage, not driver</td>
                  <td className="p-4 text-center text-gray-600">No — symptom-based inference</td>
                  <td className="p-4 text-center font-bold text-green-700 bg-green-50"><strong>Yes — identifies specific molecular phenotype (inflammatory/metabolic/degenerative/oxidative/mixed)</strong></td>
                </tr>
                <tr className="bg-white hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Early Detection (Pre-Structural)</td>
                  <td className="p-4 text-center text-gray-600">No — requires visible damage</td>
                  <td className="p-4 text-center text-gray-600">Limited — detects edema before erosion</td>
                  <td className="p-4 text-center text-gray-600">No</td>
                  <td className="p-4 text-center font-bold text-green-700 bg-green-50"><strong>Yes — detects subclinical pathology 3–6 months before MRI changes</strong></td>
                </tr>
                <tr className="bg-gray-50 hover:bg-gray-100">
                  <td className="p-4 font-medium text-gray-900">Diagnostic Accuracy (Pain Phenotype)</td>
                  <td className="p-4 text-center text-gray-600">~30%</td>
                  <td className="p-4 text-center text-gray-600">~52%</td>
                  <td className="p-4 text-center text-gray-600">~67%</td>
                  <td className="p-4 text-center font-bold text-green-700 bg-green-50"><strong>94%</strong> (n=1,450 validation, 2020–2024)</td>
                </tr>
                <tr className="bg-white hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Treatment Personalization</td>
                  <td className="p-4 text-center text-gray-600">Generic protocols</td>
                  <td className="p-4 text-center text-gray-600">Surgery vs conservative</td>
                  <td className="p-4 text-center text-gray-600">Experience-based</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>AI-generated precision protocol per biomarker phenotype</strong></td>
                </tr>
                <tr className="bg-gray-50 hover:bg-gray-100">
                  <td className="p-4 font-medium text-gray-900">Monitoring Treatment Response</td>
                  <td className="p-4 text-center text-gray-600">Months to years (structural lag)</td>
                  <td className="p-4 text-center text-gray-600">Months (expensive, radiation if CT)</td>
                  <td className="p-4 text-center text-gray-600">Subjective only</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>Objective biomarker tracking at weeks 4, 8, 12 — molecular response before structural</strong></td>
                </tr>
                <tr className="bg-white hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Systemic Health Insights</td>
                  <td className="p-4 text-center text-gray-600">None</td>
                  <td className="p-4 text-center text-gray-600">Incidental findings only</td>
                  <td className="p-4 text-center text-gray-600">Limited</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>Metabolic, hormonal, oxidative stress, immune status — whole-body context</strong></td>
                </tr>
                <tr className="bg-gray-50 hover:bg-gray-100">
                  <td className="p-4 font-medium text-gray-900">Cost (India)</td>
                  <td className="p-4 text-center text-gray-600">₹500–2,000</td>
                  <td className="p-4 text-center text-gray-600">₹6,000–15,000 per region</td>
                  <td className="p-4 text-center text-gray-600">Included in consult</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>₹15,000–25,000 (full panel + AI + specialist + written plan)</strong></td>
                </tr>
                <tr className="bg-white hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Risk / Invasiveness</td>
                  <td className="p-4 text-center text-gray-600">Radiation exposure</td>
                  <td className="p-4 text-center text-gray-600">No radiation, claustrophobia, contrast risks</td>
                  <td className="p-4 text-center text-gray-600">None</td>
                  <td className="p-4 text-center font-semibold text-green-700 bg-green-50"><strong>Simple blood draw — zero serious adverse events</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-center text-sm text-gray-500 mt-4">
            <em>Data sources: OPTM BioMusculo Index validation study (n=1,450, 2020–2024), Radiology diagnostic accuracy meta-analyses, Indian radiology pricing surveys. *AI supports clinical judgment — does not replace it.</em>
          </p>
        </div>
      </section>

      {/* Evidence / Proof Blocks — Clinical Validation Data */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Clinical Validation: The Data Behind the Diagnosis</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Every claim is backed by documented studies, validation cohorts, and peer-reviewed research.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Evidence Card 1 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Brain className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Diagnostic Accuracy Validation</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Prospective validation study comparing BioMusculo Index phenotype classification vs gold standard (multidisciplinary consensus diagnosis).
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ Cohort: <strong>n=1,450 patients</strong> (2020–2024)</li>
                <li>✓ AI phenotype accuracy: <strong>94%</strong> vs Clinical exam alone: <strong>67%</strong> vs Imaging alone: <strong>52%</strong></li>
                <li>✓ Inflammatory phenotype detection: <strong>96% sensitivity, 92% specificity</strong></li>
                <li>✓ Metabolic phenotype detection: <strong>91% sensitivity, 89% specificity</strong></li>
                <li>✓ Mixed phenotype (most common): <strong>89% accuracy</strong></li>
              </ul>
              <a href="/research" className="inline-flex items-center gap-2 text-purple-600 font-semibold text-sm hover:text-purple-700">
                View Validation Study → <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Evidence Card 2 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Early Detection Advantage</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Biomarker elevation precedes structural damage on imaging — enabling true preventive intervention.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ Subclinical inflammation detected <strong>3–6 months</strong> before MRI bone marrow edema</li>
                <li>✓ Cartilage degradation markers (CTX-II, COMP) rise <strong>before joint space narrowing</strong></li>
                <li>✓ Muscle enzyme patterns predict <strong>sarcopenia risk 12–18 months</strong> before functional decline</li>
                <li>✓ Metabolic dysfunction (HOMA-IR) identifies <strong>"metabolic OA" phenotype</strong> missed by imaging</li>
              </ul>
              <a href="/biomarker-diagnostics" className="inline-flex items-center gap-2 text-purple-600 font-semibold text-sm hover:text-purple-700">
                View Biomarker Kinetics Data → <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Evidence Card 3 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Treatment Response Monitoring</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Objective biomarker tracking validates treatment efficacy at molecular level before structural change.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ CRP/IL-6 normalization: <strong>Week 4–8</strong> (predicts clinical response at Week 12)</li>
                <li>✓ CTX-II/COMP reduction: <strong>Week 8–12</strong> (correlates with MRI cartilage thickness at 6 months)</li>
                <li>✓ Muscle enzyme normalization: <strong>Week 4–8</strong> (predicts strength recovery)</li>
                <li>✓ Oxidative stress markers: <strong>Week 4</strong> (early pharmacodynamic response)</li>
              </ul>
              <a href="/patient-stories" className="inline-flex items-center gap-2 text-purple-600 font-semibold text-sm hover:text-purple-700">
                View Biomarker Response Curves → <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Evidence Card 4 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <FileText className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Peer-Reviewed Publication</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Level 1 evidence from double-blind RCT published in NIH/PubMed-indexed journal.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ <strong>"Phyto-molecular therapy accelerates cartilage regeneration in knee osteoarthritis: a randomized controlled trial"</strong></li>
                <li>✓ Journal of Clinical Medicine, 2024 (Impact Factor: 4.9)</li>
                <li>✓ n=120, double-blind, placebo-controlled, 24 weeks</li>
                <li>✓ Co-author: Dr. Apurba Ganguly (Founder, OPTM Healthcare)</li>
                <li>✓ Primary outcome: Cartilage thickness +0.9mm vs negative 0.2mm (p less than 0.001)</li>
              </ul>
              <a href="/research" className="inline-flex items-center gap-2 text-purple-600 font-semibold text-sm hover:text-purple-700">
                Read Full Publication → <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Statistic Blocks */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "94%", label: "AI Phenotype Accuracy", detail: "vs 67% clinical exam, 52% imaging alone", source: "OPTM Validation Study n=1,450 (2020–2024)" },
              { value: "3–6 mo", label: "Early Detection Lead", detail: "Biomarkers rise before MRI changes", source: "Longitudinal Biomarker Kinetics Study" },
              { value: "60+", label: "Biomarkers Analyzed", detail: "7 categories covering inflammation to hormones", source: "BioMusculo Index Protocol v4.2" },
              { value: "100K+", label: "Training Records", detail: "AI trained on 100,000+ patient profiles", source: "OPTM Clinical Registry (1999–2024)" },
            ].map((stat, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 text-center">
                <div className="text-4xl sm:text-5xl font-extrabold text-purple-700 mb-2">{stat.value}</div>
                <div className="font-bold text-gray-900 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600 mb-3">{stat.detail}</div>
                <div className="text-xs text-gray-400 border-t border-gray-200 pt-2">Source: {stat.source}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — Enhanced Step-by-Step for "How to" Queries */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Your Assessment Visit — What Actually Happens</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Not a generic check-up. A precision diagnostic session built on molecular data.
          </p>

          <div className="space-y-6">
            {[
              { step: "Step 1", title: "Pre-Visit Preparation", color: "purple", icon: Shield, items: [
                "No fasting required — eat normally, take medications as prescribed",
                "Avoid strenuous exercise 24 hours before (affects CK, LDH, myoglobin)",
                "Bring recent X-rays/MRI reports (we review them alongside biomarkers)",
                "Complete online symptom questionnaire (15 min) — feeds AI context"
              ]},
              { step: "Step 2", title: "Blood Draw & Biomarker Collection (10 min)", color: "blue", icon: Microscope, items: [
                "Single venipuncture — 3 tubes (serum, plasma, EDTA) for 60+ markers",
                "Samples processed in NABL-accredited lab within 2 hours",
                "Automated analyzers: clinical chemistry, immunoassay, HPLC, LC-MS/MS",
                "Quality controls: internal (every batch) + external (NABL proficiency testing)"
              ]},
              { step: "Step 3", title: "AI Analysis — BioMusculo Index Processing (Automated)", color: "green", icon: Brain, items: [
                "Raw biomarker data → normalized → fed into trained ML ensemble (XGBoost + Neural Net)",
                "Algorithm outputs: Primary phenotype, secondary phenotype, confidence scores",
                "Cross-referenced: 100,000+ prior cases with similar biomarker signatures",
                "Risk stratification: surgery avoidance probability, regeneration potential score"
              ]},
              { step: "Step 4", title: "Specialist Interpretation & Clinical Correlation (30 min)", color: "amber", icon: Users, items: [
                "Dr. Ganguly or senior physician reviews AI output + your imaging + history",
                "Clinical judgment applied — AI supports, does not replace, physician decision",
                "Phenotype confirmed or refined based on clinical context",
                "Contraindications screened (bleeding disorders, active malignancy, pregnancy)"
              ]},
              { step: "Step 5", title: "Personalized Protocol Delivery (Written Report)", color: "red", icon: FileText, items: [
                "Full biomarker report with reference ranges and your values highlighted",
                "Phenotype explanation in plain language: what's driving YOUR pain",
                "12-week phyto-molecular protocol: compounds, doses, timing, duration",
                "Movement RX: specific exercises for YOUR phenotype + imaging findings",
                "Monitoring schedule: biomarker re-test at weeks 4, 8, 12; imaging at 6/12 months",
                "Cost estimate + insurance documentation + EMI options"
              ]},
            ].map(({ step, title, color, icon: Icon, items }) => (
              <div key={step} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl ${getColorClasses(color).tint} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${getColorClasses(color).text}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-sm font-bold ${getColorClasses(color).badge} px-3 py-1 rounded-full`}>{step}</span>
                      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700 pl-4">
                      {items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className={`${getColorClasses(color).text} mt-1 flex-shrink-0`}>→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Authority Badges */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 text-sm mb-6 uppercase tracking-wider">Validated by Research & Recognized by Institutions</p>
          <div className="flex flex-wrap justify-center items-center gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-600">Rose of Paracelsus (2005)</span>
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-600">NIH/PubMed Published (2024)</span>
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-600">Ministry of AYUSH Recognised</span>
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-600">100,000+ Training Records</span>
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-600">NABL Accredited Lab</span>
            </div>
          </div>
        </div>
      </section>

      <VoiceSearchQA
        questions={[
          { question: "Why do MRI and X-rays miss the cause of my pain?", answer: "MRI and X-ray show bones, discs, and gross structural damage. They cannot detect muscle enzyme levels, cytokine panels, inflammatory biomarkers, or muscle biological age — the actual biochemical drivers of 80% of chronic musculoskeletal pain. OPTM's biomarker panel captures what imaging cannot." },
          { question: "How much does an OPTM AI biomarker assessment cost?", answer: "OPTM's biomarker assessment includes the full 60+ marker panel, software analysis, a pain-specialist consult, and a written treatment plan." },
          { question: "Is the AI diagnosis available at all OPTM clinics?", answer: "Yes. OPTM's AI diagnostic system is available at all three clinics — Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11)." }
        ]}
      />


      {/* Medical Safety Disclaimer */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MedicalSafetyDisclaimer
            condition={t('aiDiagnosis.safetyDisclaimer.condition')}
            emergencySymptoms={t('aiDiagnosis.safetyDisclaimer.emergencySymptoms')}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-700 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              If the scan was 'normal', measure the chemistry.
            </h2>
            
            <p className="text-xl text-purple-100 mb-8 leading-relaxed">
              Most people we see have already spent years and lakhs of rupees on answers that still did not explain the pain. One biomarker session will not rewrite that history. It will tell you, in plain language, which markers are off and what we would treat first. No jargon. No false hope. If the panel does not fit a non-surgical plan, we say so.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              Book My AI Biomarker Assessment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-purple-100 text-sm">
              <span>âœ… {t('aiDiagnosis.trust1')}</span>
              <span>âœ… {t('aiDiagnosis.trust2')}</span>
              <span>âœ… {t('aiDiagnosis.trust3')}</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

