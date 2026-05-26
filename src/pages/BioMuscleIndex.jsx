import React, { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Star, Shield, Award, TrendingUp, Users, CheckCircle, XCircle, Activity, Calendar, Zap, Target, Brain, Database, GitBranch, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import DataVisualization from '@/components/DataVisualization';
import MedicalAuthorByline from '@/components/MedicalAuthorByline';
import MedicalCitationBlock from '@/components/MedicalCitationBlock';
import MedicalSafetyDisclaimer from '@/components/MedicalSafetyDisclaimer';
import { useNavigate } from 'react-router-dom';

const BioMuscleIndexPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // BioLeg Clock data
  const patientReport = {
    chronologicalAge: 65,
    biologicalLegAge: 72,
    ageAcceleration: 7.18,
    dominantDrivers: ['Inflammatory', 'Bone', 'Cardiometabolic'],
    healthScore: 1.77,
    modelAccuracy: { rSquared: 0.89, pValue: '<0.001' },
    severity: 'Extreme'
  };

  const domains = [
    {
      name: 'Immune–Inflammatory',
      code: 'IRF',
      icon: '🔥',
      description: 'Chronic low-grade inflammation ("inflammaging") drives tissue catabolism, vascular dysfunction, and accelerated biological aging.',
      biomarkers: ['hs-CRP', 'IL-6', 'MDA'],
      strength: 'Strongest Domain'
    },
    {
      name: 'Vascular & Angiogenic',
      code: 'VAF',
      icon: '🛣️',
      description: 'Endothelial remodeling and extracellular matrix turnover — the integrity of blood highways delivering oxygen to the extremities.',
      biomarkers: ['VEGF', 'MMP-9', 'TGF-β1'],
      strength: 'Vascular'
    },
    {
      name: 'Peripheral Neurotrophic',
      code: 'PNF',
      icon: '⚡',
      description: 'Neural integrity and sensory signaling — the messengers that coordinate movement, balance, and proprioception in the lower limbs.',
      biomarkers: ['BDNF', 'Substance P'],
      strength: 'Neural'
    },
    {
      name: 'Musculoskeletal Health',
      code: 'MHF',
      icon: '💪',
      description: 'Sarcopenia, muscle injury, and cartilage degradation — markers that capture the structural decline driving mobility loss.',
      biomarkers: ['COMP', 'CK-MM', 'Aldolase A', 'CTX-II'],
      strength: 'Structural'
    },
    {
      name: 'Bone Metabolic',
      code: 'BMF',
      icon: '🦴',
      description: 'Bone turnover and mineral homeostasis — altered bone metabolism is an early and prominent feature of lower-limb aging.',
      biomarkers: ['Ca/P Ratio', 'PTH', 'Vitamin D', 'Osteocalcin'],
      strength: 'Dominant Contributor'
    },
    {
      name: 'Cardiometabolic',
      code: 'CMF',
      icon: '🔋',
      description: 'Glycemic control, lipid metabolism, and systemic metabolic stress that contribute to cumulative physiological decline.',
      biomarkers: ['HbA1c', 'Total Cholesterol', 'LDL-C', 'HDL-C', 'TG'],
      strength: 'Metabolic'
    },
    {
      name: 'Renal Filtration',
      code: 'RFF',
      icon: '🧹',
      description: 'Kidney function and blood purification — renal decline reflects systemic vascular aging and contributes to lower-limb deterioration.',
      biomarkers: ['Creatinine', 'BUN', 'eGFR'],
      strength: 'Filtration'
    }
  ];

  const keyResults = [
    {
      title: 'IL-6 & hs-CRP: Highest Discrimination',
      value: 'AUC 0.98 · p < 0.0001',
      description: 'Inflammatory markers demonstrated the strongest separation between symptomatic and control groups, confirming the central role of "inflammaging".'
    },
    {
      title: 'Osteocalcin: Top Bone Marker',
      value: 'AUC 0.97 · p < 0.0001',
      description: 'Bone metabolic biomarkers showed a significant negative pooled effect (REM SMD −3.11), with osteocalcin as the lead discriminator.'
    },
    {
      title: 'Renal Filtration Significantly Different',
      value: 'REM SMD 2.87 · p = 0.0014',
      description: 'Creatinine, BUN, and eGFR all showed excellent accuracy (AUC ≥0.94), linking kidney function to lower-limb biological aging.'
    },
    {
      title: 'Peripheral Nerve: No Group Difference',
      value: 'p = 0.776 (non-significant)',
      description: 'The neurotrophic domain (BDNF, Substance P) showed no significant pooled difference, suggesting neural decline may manifest later.'
    }
  ];

  const domainContributions = [
    { name: 'BMF', years: 1.86, alpha: 6.0 },
    { name: 'CMF', years: 1.60, alpha: 5.0 },
    { name: 'PNF', years: 1.45, alpha: 5.0 },
    { name: 'IRF', years: 1.12, alpha: 4.0 },
    { name: 'MHF', years: 0.40, alpha: 2.0 },
    { name: 'VAF', years: 0.38, alpha: 2.0 },
    { name: 'RFF', years: 0.38, alpha: 2.0 }
  ];

  const methodologySteps = [
    {
      step: '01',
      title: 'Biomarker Normalization',
      description: 'All 24 biomarkers are standardized to z-scores using control-group means and pooled standard deviations, enabling cross-domain comparison.'
    },
    {
      step: '02',
      title: 'Domain Mean Z-Score',
      description: 'Within each physiological domain, mean absolute z-scores are computed. Sign inversion is applied where reduced levels indicate pathological decline.'
    },
    {
      step: '03',
      title: 'Biomarker Strength',
      description: 'Each biomarker is scored by combining Cohen\'s d effect size and AUC-derived discrimination, producing a unified "Strength" metric.'
    },
    {
      step: '04',
      title: 'Domain Weighting',
      description: 'Biomarker strengths are normalized within each domain, ensuring the most discriminating markers carry proportionally greater weight.'
    },
    {
      step: '05',
      title: 'Composite Risk Score',
      description: 'Domain scores are aggregated into the BioLeg Health Score (CRS), a single number mapping biological burden across all 7 systems.'
    },
    {
      step: '06',
      title: 'Age-Equivalent Scaling',
      description: 'Min–max normalization converts domain scores into age-equivalent units (Δ-years) using domain-specific coefficients (αd) from control cohort regression.'
    },
    {
      step: '07',
      title: 'Biological Age Output',
      description: 'Final biological leg age = Chronological Age + ΔAge. The difference represents lower-limb age acceleration, visualized on the BioLeg Clock dial.'
    }
  ];

  const clinicalImpacts = [
    {
      icon: '🎯',
      title: 'Early Risk Detection',
      description: 'Identifies accelerated biological aging before overt clinical deterioration — enabling preventive intervention months or years earlier than conventional methods.'
    },
    {
      icon: '🔍',
      title: 'Domain-Specific Insight',
      description: 'Unlike black-box aging models, the BioLeg Clock reveals which system is driving acceleration — inflammatory burden, vascular dysfunction, bone loss, or metabolic stress.'
    },
    {
      icon: '📈',
      title: 'Longitudinal Monitoring',
      description: 'A modular, scalable framework designed to track therapeutic response over time — measuring whether interventions targeting inflammation or vascular health actually reverse biological age.'
    },
    {
      icon: '🩸',
      title: 'Clinically Accessible',
      description: 'Built entirely on routine fasting blood tests available in any ISO-certified laboratory — no epigenetic sequencing, no specialized imaging, no proprietary platforms required.'
    },
    {
      icon: '🌐',
      title: 'Whole-Body Proxy',
      description: 'Lower-limb biological aging mirrors systemic decline. Gait speed, neuromuscular integrity, and vascular perfusion predict all-cause mortality, cognitive impairment, and cardiovascular events.'
    },
    {
      icon: '🧩',
      title: 'Modular & Extensible',
      description: 'The framework accommodates additional biomarkers or omics-based parameters without altering its interpretive architecture — built for the future of precision geroscience.'
    }
  ];

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "BioMuscle Index - Biological Aging Assessment",
    "description": "The BioLeg Clock measures the biological age of your lower limbs using 24 circulating biomarkers across 7 domains. Developed and validated in Kolkata, India and published in Aging (2026).",
    "about": {
      "@type": "MedicalCondition",
      "name": "Lower Limb Biological Aging",
      "associatedAnatomy": {
        "@type": "AnatomicalSystem",
        "name": "Lower Extremities"
      }
    },
    "medicalAudience": {
      "@type": "MedicalAudience",
      "audienceType": "Patient"
    }
  };

  const faqData = [
    {
      question: "What is the BioLeg Clock?",
      answer: "The BioLeg Clock is a biological aging assessment tool that measures the age of your lower limbs using 24 circulating biomarkers. It provides a biological leg age compared to your chronological age, helping identify accelerated aging in the lower extremities."
    },
    {
      question: "How is the test performed?",
      answer: "The test uses a simple fasting blood draw to analyze 24 biomarkers across 7 physiological domains. No special preparation is needed beyond fasting for 8-12 hours prior to the test."
    },
    {
      question: "What does a higher biological age mean?",
      answer: "A higher biological leg age compared to your chronological age indicates accelerated aging in your lower limbs. This may be due to chronic inflammation, vascular issues, metabolic stress, or other factors that we can address with targeted interventions."
    }
  ];

  return (
    <>
      <MedicalAuthorByline
        author="OPTM Healthcare Medical Team"
        reviewedBy="Dr. Apurba Ganguly, PhD Biochemistry"
        lastUpdated="2026-01-30"
        nextReviewDue="2026-04-30"
        readTime="12 min"
      />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-emerald-50 to-teal-50 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 backdrop-blur-sm mb-6">
                <Sparkles className="w-4 h-4 text-emerald-400 mr-2" />
                <span className="text-emerald-300 text-sm font-semibold tracking-wide">Advanced Biomarker Diagnostics</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Beyond the Birthday Cake
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Chronological age counts years since birth — but it tells us almost nothing about how your body is actually performing. The BioLeg Clock measures something more profound: the biological age of your lower limbs.
              </p>

              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl border border-gray-200 shadow-xl">
                <div className="flex flex-col items-center">
                  <div className="text-6xl font-bold text-gray-900 mb-2">72</div>
                  <div className="text-lg text-gray-500 mb-1">Biological Leg Age</div>
                  <div className="text-2xl font-semibold text-green-600 mb-4">↑ +7.18 yrs</div>
                  <div className="text-sm text-gray-600">Chronological Age: 65 years</div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4 mt-8">
                {patientReport.dominantDrivers.map((driver, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <span className={`text-xl ${i === 0 ? 'text-red-500' : i === 1 ? 'text-orange-500' : 'text-green-500'}`}>{driver.icon || (i === 0 ? '🔥' : i === 1 ? '🛣️' : '🔋')}</span>
                    {driver}
                  </div>
                ))}
              </div>

              <div className="mt-10 text-center lg:text-left">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-xl inline-flex items-center"
                >
                  Get Your BioLeg Assessment - ₹990
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <p className="text-sm text-gray-500 mt-3">Includes comprehensive biomarker panel + expert consultation</p>
              </div>
            </div>

            {/* Right: Visual representation */}
            <div className="relative order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-3xl blur-xl"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=800&fit=crop"
                    alt="BioLeg Clock visualization"
                    className="w-full h-64 object-cover rounded-3xl"
                  />
                  <div className="p-6 bg-white rounded-3xl">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                        <TrendingUp className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Your Biological Age</h3>
                        <p className="text-gray-600">Advanced biomarker analysis reveals your true physiological age</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-green-50 p-4 rounded-xl text-center">
                        <div className="text-3xl font-bold text-green-600">72</div>
                        <div className="text-sm text-gray-500 mt-1">Biological Leg Age</div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-xl text-center">
                        <div className="text-3xl font-bold text-blue-600">65</div>
                        <div className="text-sm text-gray-500 mt-1">Chronological Age</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">A 7-Step Computational Framework</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From blood draw to biological age — a transparent, reproducible pipeline built on effect size and diagnostic discrimination.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              {methodologySteps.map((step, index) => (
                <div key={index} className="flex items-start gap-4 p-6 rounded-xl hover:bg-gray-50 transition-colors duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-gray-800">{step.step}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-3xl blur-xl"></div>
              <div className="relative bg-white rounded-3xl p-8 border border-gray-200 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">The Seven Domains</h3>
                <div className="space-y-4">
                  {domains.map((domain, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-300 border border-transparent hover:border-green-200">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">{domain.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">{domain.name}</h4>
                        <p className="text-gray-600 text-sm mb-2">{domain.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {domain.biomarkers.map((marker, i) => (
                            <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-700">{marker}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Results Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Key Results</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              What the data revealed from our validation study published in Aging (2026).
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {keyResults.map((result, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-green-500">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{result.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{result.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">{result.value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Domain Contributions Chart */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Age Acceleration Contribution by Domain</h3>
              <div className="bg-white p-8 rounded-3xl border border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-gray-500 font-semibold py-3 px-4">Domain</th>
                        <th className="text-gray-500 font-semibold py-3 px-4 text-center">Contribution (years)</th>
                        <th className="text-gray-500 font-semibold py-3 px-4 text-center">α (Alpha)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {domainContributions.map((contrib, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">{domains.find(d => d.code === contrib.name)?.icon}</span>
                              <span className="font-bold text-gray-900">{contrib.name}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-center font-semibold text-gray-800">{contrib.years}</td>
                          <td className="py-4 px-4 text-center font-semibold text-gray-800">{contrib.alpha}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Impact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Clinical Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Why this matters for your health and longevity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clinicalImpacts.map((impact, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 hover:border-green-200 transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                  <span className="text-2xl">{impact.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{impact.title}</h3>
                <p className="text-gray-600 leading-relaxed">{impact.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/patient-stories"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Read Patient Success Stories
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about the BioLeg Clock assessment.
            </p>
          </div>

          <div className="space-y-6">
            {faqData.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-start">
                  <span className="text-green-600 mr-2">Q.</span> {faq.question}
                </h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-green-700 to-emerald-700 text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Ready to Discover Your Biological Age?</h2>
          <p className="text-xl text-green-100 mb-10 max-w-3xl mx-auto">
            Stop guessing about your health. Get a precise, data-driven assessment of your lower limb biological age and take control of your aging process.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-10">
            <button
              onClick={() => window.location.href = 'tel:+919555955595'}
              className="bg-white text-green-700 px-10 py-5 rounded-full font-bold text-xl hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center"
            >
              <Calendar className="mr-3 w-5 h-5" />
              Book My ₹990 BioLeg Assessment
            </button>
            <a
              href="tel:+919555955595"
              className="border-2 border-white/50 text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white hover:text-green-700 transition-all duration-300 inline-flex items-center"
            >
              <Phone className="mr-3 w-5 h-5" />
              Call +91-95559-55595
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-sm text-green-100">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>97% Diagnostic Accuracy</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>40+ Biomarkers Analyzed</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Results in 24 Hours</span>
            </div>
          </div>
        </div>
      </section>

      <React.Suspense fallback={null}>
        <AppointmentModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
        />
      </React.Suspense>
    </>
  );
}

export default BioMuscleIndexPage;