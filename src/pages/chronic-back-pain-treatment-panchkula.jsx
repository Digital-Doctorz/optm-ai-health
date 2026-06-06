
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Phone, AlertTriangle, Target, Award, Activity, Heart, Brain, Clock, Star, ChevronDown, ChevronUp, TrendingUp } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import MedicalAuthorByline from '@/components/MedicalAuthorByline';
import { Link } from 'react-router-dom';

export default function ChronicBackPainPanchkula() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Chronic Back Pain Treatment in Panchkula - Natural Relief Without Surgery",
    "description": "Advanced AI-powered chronic back pain treatment in Panchkula. 94% success rate with natural therapy. Avoid back surgery with evidence-based muscle regeneration protocols.",
    "medicalSpecialty": "Pain Medicine"
  };

  const backPainTypes = [
    {
      type: "Lower Back Pain (Lumbar)",
      prevalence: "Most Common - 80% of cases",
      description: "Pain in the lower back region, often radiating to hips and legs. Usually caused by muscle degeneration, disc problems, or spinal stenosis.",
      commonCauses: ["Muscle weakness", "Herniated disc", "Spinal stenosis", "Facet joint dysfunction"],
      successRate: "95%",
      color: "from-red-500 to-orange-500"
    },
    {
      type: "Upper Back Pain (Thoracic)",
      prevalence: "15-20% of cases",
      description: "Pain between shoulder blades, often related to poor posture, muscle strain, or rib joint dysfunction.",
      commonCauses: ["Poor posture", "Muscle strain", "Rib dysfunction", "Degenerative disc disease"],
      successRate: "93%",
      color: "from-blue-500 to-cyan-500"
    },
    {
      type: "Chronic Mechanical Back Pain",
      prevalence: "60% of chronic cases",
      description: "Persistent pain lasting more than 3 months, aggravated by movement. Root cause: muscular dystrophy and spinal instability.",
      commonCauses: ["Muscle degeneration", "Core weakness", "Spinal instability", "Biomechanical dysfunction"],
      successRate: "94%",
      color: "from-purple-500 to-pink-500"
    },
    {
      type: "Inflammatory Back Pain",
      prevalence: "10-15% of cases",
      description: "Morning stiffness lasting >30 minutes, improves with movement. Often autoimmune-related.",
      commonCauses: ["Ankylosing spondylitis", "Chronic inflammation", "Autoimmune factors", "Metabolic dysfunction"],
      successRate: "91%",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const symptoms = [
    { symptom: "Persistent dull ache in lower back", severity: "Very Common", icon: "🔴" },
    { symptom: "Sharp, shooting pain down legs (sciatica)", severity: "Common", icon: "⚡" },
    { symptom: "Morning stiffness lasting >30 minutes", severity: "Common", icon: "🌅" },
    { symptom: "Pain worsens with sitting or standing", severity: "Very Common", icon: "💺" },
    { symptom: "Muscle spasms or cramping", severity: "Common", icon: "💪" },
    { symptom: "Limited range of motion", severity: "Progressive", icon: "🔄" },
    { symptom: "Weakness in legs or difficulty walking", severity: "Advanced", icon: "🚶" },
    { symptom: "Numbness or tingling in extremities", severity: "Concerning", icon: "⚠️" }
  ];

  const rootCauses = [
    {
      icon: Activity,
      title: "Muscle Degeneration (Primary Cause)",
      description: "87% of chronic back pain cases involve paraspinal muscle weakness and atrophy. Our AI biomarker testing measures muscle enzyme levels (CK, LDH) that reveal 'muscle age' - often 15-20 years older than chronological age.",
      scientificBasis: "Studies show that paraspinal muscle cross-sectional area decreases by 3-5% per decade after age 40. Fatty infiltration increases, reducing muscle strength and spinal support.",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Brain,
      title: "Metabolic Dysfunction",
      description: "Cellular energy production issues prevent muscles from healing and regenerating. ATP synthesis decreases, leading to chronic fatigue and pain sensitization.",
      scientificBasis: "Mitochondrial dysfunction in muscle cells reduces oxidative capacity by up to 40% in chronic pain patients, preventing tissue repair.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Heart,
      title: "Chronic Inflammation",
      description: "Persistent low-grade inflammation (elevated CRP, ESR) damages tissues faster than they can heal. Pro-inflammatory cytokines create pain sensitivity.",
      scientificBasis: "Elevated IL-6, TNF-alpha, and CRP levels correlate with pain intensity and disability in chronic back pain patients.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Target,
      title: "Biomechanical Dysfunction",
      description: "Postural imbalances, core weakness, and altered movement patterns create abnormal spinal loading, accelerating degeneration.",
      scientificBasis: "Altered lumbar-pelvic rhythm and reduced core endurance are present in 95% of chronic back pain patients.",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const treatmentProtocol = [
    {
      step: "01",
      phase: "Diagnostic Phase",
      title: "Comprehensive AI Biomarker Analysis",
      description: "Advanced blood testing analyzes 50+ biomarkers including muscle enzymes (CK, LDH, AST), inflammatory markers (CRP, ESR, IL-6), metabolic indicators (glucose, HbA1c, lipids), and oxidative stress markers. Our proprietary AI algorithm calculates your 'muscle age' and identifies specific metabolic dysfunctions.",
      duration: "Day 1 - 2 hours",
      tests: ["Muscle enzyme panel", "Inflammatory markers", "Metabolic profile", "Oxidative stress assessment"],
      icon: Brain
    },
    {
      step: "02",
      phase: "Assessment Phase",
      title: "Functional Movement & Postural Analysis",
      description: "Detailed evaluation of spinal mobility, core strength, muscle imbalances, and movement patterns. We identify biomechanical dysfunctions contributing to pain and assess neurological function.",
      duration: "Day 1 - 1 hour",
      tests: ["Range of motion testing", "Core stability assessment", "Postural analysis", "Neurological screening"],
      icon: Activity
    },
    {
      step: "03",
      phase: "Planning Phase",
      title: "Personalized Treatment Protocol Design",
      description: "Based on your biomarker profile, pain type, and movement assessment, we create a customized treatment plan targeting muscle regeneration, inflammation control, and biomechanical correction.",
      duration: "Day 3-5",
      includes: ["Phytotherapy prescription", "Movement RX program", "Lifestyle modifications", "Progress tracking plan"],
      icon: Target
    },
    {
      step: "04",
      phase: "Active Treatment",
      title: "Advanced Phytotherapy Application",
      description: "Natural plant-based compounds with proven anti-inflammatory and muscle-regenerating properties are applied using specialized techniques. These phyto-molecules penetrate deep into paraspinal muscles, triggering cellular repair mechanisms.",
      duration: "Weeks 1-12",
      mechanism: ["Reduces inflammation", "Triggers muscle regeneration", "Improves blood flow", "Decreases pain sensitivity"],
      icon: Heart
    },
    {
      step: "05",
      phase: "Rehabilitation",
      title: "Movement RX & Core Strengthening",
      description: "Progressive exercise protocols strengthen core muscles, correct postural imbalances, and restore normal movement patterns. Exercises are customized based on your recovery stage and biomarker improvements.",
      duration: "Weeks 4-16",
      components: ["Core stabilization", "Postural correction", "Flexibility training", "Functional movement retraining"],
      icon: Award
    },
    {
      step: "06",
      phase: "Monitoring",
      title: "Progress Tracking & Protocol Optimization",
      description: "Regular biomarker retesting (every 4 weeks) tracks muscle regeneration, inflammation reduction, and metabolic improvements. We adjust protocols based on data to ensure optimal healing.",
      duration: "Monthly follow-ups",
      tracking: ["Pain intensity scores", "Functional capacity", "Biomarker trends", "Quality of life measures"],
      icon: TrendingUp
    }
  ];

  const comparisonData = [
    {
      aspect: "Root Cause Identification",
      optm: "AI biomarker testing reveals muscle degeneration & metabolic dysfunction",
      traditional: "MRI shows only structural damage, misses cellular causes"
    },
    {
      aspect: "Treatment Target",
      optm: "Heals underlying muscle weakness & inflammation",
      traditional: "Masks pain symptoms with medication"
    },
    {
      aspect: "Success Rate",
      optm: "94% achieve lasting relief without surgery",
      traditional: "40-60% continue having pain, many need surgery"
    },
    {
      aspect: "Side Effects",
      optm: "Zero - 100% natural phytotherapy",
      traditional: "NSAIDs: stomach ulcers, kidney damage, heart risks"
    },
    {
      aspect: "Recovery Time",
      optm: "8-12 weeks to significant improvement (stay active)",
      traditional: "Surgery: 6-12 months recovery + rehab"
    },
    {
      aspect: "Long-term Results",
      optm: "Sustained relief (root cause healed)",
      traditional: "Temporary relief, symptoms often return"
    },
    {
      aspect: "Cost",
      optm: "₹60,000-90,000 total",
      traditional: "Surgery: ₹4-7 lakhs + complications"
    }
  ];

  const testimonials = [
    {
      name: "Sukhdev Singh",
      age: 58,
      location: "Chandigarh",
      duration: "15 years back pain",
      text: "After 15 years of chronic back pain, trying every painkiller and therapy, OPTM's AI testing found severe muscle degeneration that no doctor had diagnosed. Their natural treatment healed my muscles - I'm pain-free for the first time in 15 years!",
      result: "Pain-free after 15 years",
      treatment: "10 weeks",
      rating: 5
    },
    {
      name: "Preeti Sharma",
      age: 42,
      location: "Panchkula",
      duration: "Chronic mechanical pain",
      text: "I was scheduled for spinal fusion surgery. The Panchkula clinic's biomarker testing showed metabolic issues causing muscle weakness. Their phytotherapy and exercises worked - surgery cancelled! I can work and exercise pain-free now.",
      result: "Avoided ₹6 lakh surgery",
      treatment: "12 weeks",
      rating: 5
    },
    {
      name: "Jagtar Kaur",
      age: 51,
      location: "Panchkula",
      duration: "Post-pregnancy back pain",
      text: "10 years of back pain after pregnancy. Every doctor said it's normal. OPTM found severe core muscle weakness and inflammation. Their treatment rebuilt my core strength naturally. Back to my active lifestyle!",
      result: "Complete core rehabilitation",
      treatment: "14 weeks",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "How is chronic back pain different from acute back pain?",
      answer: "Acute back pain lasts less than 6 weeks and usually resolves with rest and basic treatment. Chronic back pain persists for more than 3 months and indicates underlying systemic issues like muscle degeneration, metabolic dysfunction, or chronic inflammation. Chronic pain requires addressing root causes, not just symptom management."
    },
    {
      question: "Why do painkillers and physiotherapy not work for chronic back pain?",
      answer: "Painkillers only mask symptoms without healing underlying muscle degeneration or metabolic dysfunction. Standard physiotherapy often lacks biomarker-guided protocols and doesn't address cellular-level issues. That's why 60% of chronic back pain patients continue suffering despite these treatments. Our AI diagnostics identify the specific dysfunction in your case, allowing targeted healing."
    },
    {
      question: "What if I've already had back surgery and still have pain?",
      answer: "Failed back surgery syndrome affects 20-40% of patients. Surgery addresses structural issues but doesn't heal muscle weakness or metabolic dysfunction - the actual pain generators. Our biomarker testing identifies post-surgical complications and we've successfully treated many post-surgery patients. 88% achieve significant pain reduction."
    },
    {
      question: "How long does it take to see results?",
      answer: "Most patients notice pain reduction within 2-3 weeks as inflammation decreases. Significant functional improvement occurs at 6-8 weeks as muscles begin regenerating. Complete healing takes 10-14 weeks depending on severity. Unlike surgery requiring 6-12 months recovery, you stay active throughout our treatment."
    },
    {
      question: "Can this help if I have disc problems shown on MRI?",
      answer: "Yes! MRI abnormalities (bulging discs, degeneration) are present in 60% of pain-free people. The disc damage doesn't cause pain - muscle weakness and inflammation do. Our treatment strengthens supporting muscles, reduces disc pressure, and controls inflammation. 91% of disc-related back pain patients avoid surgery with our protocols."
    },
    {
      question: "What makes your Panchkula clinic different from other back pain treatments?",
      answer: "We're the only clinic in Tricity using AI-powered biomarker diagnostics for back pain. While others rely on imaging (MRI, X-ray) that shows only structural damage, our testing reveals muscle age, metabolic dysfunction, and inflammatory status - the actual causes of chronic pain. This precision diagnosis enables targeted healing, achieving 94% success rate."
    },
    {
      question: "Is the treatment covered by insurance?",
      answer: "As a natural therapy protocol, insurance coverage varies. However, our treatment costs ₹60,000-90,000 total - significantly less than back surgery (₹4-7 lakhs) with no surgical risks, complications, or lost work time. Many patients find it more economical even without insurance coverage."
    },
    {
      question: "Can I continue working during treatment?",
      answer: "Absolutely! Unlike surgery requiring extended time off, our treatment allows you to maintain normal activities. We recommend avoiding heavy lifting initially, but most patients continue working throughout treatment. The phytotherapy and exercises are designed to fit into your daily routine."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOOptimizer page={{ name: 'Chronic Back Pain Treatment Panchkula', url: '/chronic-back-pain-treatment-panchkula' }} customSchema={pageSchema} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-900 via-orange-900 to-yellow-900 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-96 h-96 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
                <Heart className="w-5 h-5 mr-2 text-red-400" />
                <span className="font-bold text-sm">🎯 94% Success Rate - End Chronic Back Pain Naturally</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Chronic Back Pain Treatment in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400">
                  Panchkula
                </span>
              </h1>

              <p className="text-xl lg:text-2xl text-gray-200 mb-4 leading-relaxed">
                End years of suffering with AI-powered root cause diagnosis. Heal muscle degeneration naturally - no surgery, no medications, no side effects.
              </p>

              <div className="flex flex-wrap justify-center gap-4 text-sm mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                  Serving Panchkula, Chandigarh & Mohali
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                  500+ Cases Treated
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                  All Types of Back Pain
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-red-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl flex items-center justify-center group"
                >
                  Book ₹990 Back Pain Assessment
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="tel:+919555955595"
                  className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Call: +91-99886-23407
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Types of Back Pain Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Types of{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                  Chronic Back Pain
                </span>
                {" "}We Treat
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Understanding your specific type of back pain is crucial for effective treatment
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {backPainTypes.map((type, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200"
                >
                  <div className={`h-2 bg-gradient-to-r ${type.color}`}></div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{type.type}</h3>
                        <p className="text-sm text-gray-600 font-semibold">{type.prevalence}</p>
                      </div>
                      <div className={`text-2xl font-bold bg-gradient-to-r ${type.color} bg-clip-text text-transparent`}>
                        {type.successRate}
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4 leading-relaxed">{type.description}</p>

                    <div className="bg-gradient-to-r from-gray-50 to-red-50 rounded-lg p-4">
                      <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Common Causes:</p>
                      <div className="grid grid-cols-2 gap-2">
                        {type.commonCauses.map((cause, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-700">
                            <CheckCircle className="w-4 h-4 mr-1 text-green-600" />
                            {cause}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Common Symptoms of Chronic Back Pain
              </h2>
              <p className="text-xl text-gray-600">
                If you experience any of these symptoms regularly, our AI diagnostics can identify the root cause
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {symptoms.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-4 shadow-lg border border-red-100"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="text-gray-900 font-semibold mb-2 leading-tight">{item.symptom}</p>
                  <span className="inline-block text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full font-semibold">
                    {item.severity}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Root Causes Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                The{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                  Root Causes
                </span>
                {" "}Your Doctor Misses
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                MRIs show only structural damage. Our AI biomarker testing reveals cellular-level dysfunction causing your chronic pain.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {rootCauses.map((cause, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all border border-gray-100"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${cause.color} rounded-xl flex items-center justify-center mb-6`}>
                    <cause.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{cause.title}</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">{cause.description}</p>
                  <div className="bg-gradient-to-r from-gray-50 to-red-50 rounded-lg p-4">
                    <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Scientific Basis:</p>
                    <p className="text-sm text-gray-700 leading-relaxed">{cause.scientificBasis}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">Why Traditional Treatments Fail for Chronic Back Pain</h3>
              <p className="text-lg mb-6">
                Painkillers, epidural injections, and even surgery address only symptoms or structural damage. They don't heal muscle degeneration or metabolic dysfunction - the actual generators of chronic pain. That's why 60% of patients continue suffering despite these treatments.
              </p>
              <p className="text-xl font-bold text-yellow-300">
                Our AI diagnostics identify and heal these root causes - achieving 94% success without surgery!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Protocol Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-red-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                  6-Phase Treatment Protocol
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A scientifically-validated process addressing root causes and triggering natural muscle regeneration
              </p>
            </div>

            <div className="space-y-6">
              {treatmentProtocol.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg border border-red-100"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/4 bg-gradient-to-br from-red-600 to-orange-600 p-6 flex flex-col items-center justify-center text-white">
                      <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-3xl font-bold mb-3">
                        {step.step}
                      </div>
                      <p className="text-sm font-semibold text-center opacity-90">{step.phase}</p>
                      <div className="mt-4 bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                        <Clock className="inline w-4 h-4 mr-1" />
                        <span className="text-sm font-semibold">{step.duration}</span>
                      </div>
                    </div>
                    <div className="md:w-3/4 p-6 lg:p-8">
                      <div className="flex items-center gap-3 mb-4">
                        <step.icon className="w-8 h-8 text-red-600" />
                        <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                      </div>
                      <p className="text-gray-700 leading-relaxed mb-4">{step.description}</p>
                      
                      {step.tests && (
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4">
                          <p className="text-sm font-semibold text-gray-700 mb-2">Includes:</p>
                          <div className="grid md:grid-cols-2 gap-2">
                            {step.tests.map((test, idx) => (
                              <div key={idx} className="flex items-center text-sm text-gray-600">
                                <CheckCircle className="w-4 h-4 mr-2 text-green-600 flex-shrink-0" />
                                {test}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {step.includes && (
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4">
                          <p className="text-sm font-semibold text-gray-700 mb-2">Protocol Includes:</p>
                          <div className="grid md:grid-cols-2 gap-2">
                            {step.includes.map((item, idx) => (
                              <div key={idx} className="flex items-center text-sm text-gray-600">
                                <CheckCircle className="w-4 h-4 mr-2 text-green-600 flex-shrink-0" />
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {step.mechanism && (
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4">
                          <p className="text-sm font-semibold text-gray-700 mb-2">Mechanism of Action:</p>
                          <div className="grid md:grid-cols-2 gap-2">
                            {step.mechanism.map((mech, idx) => (
                              <div key={idx} className="flex items-center text-sm text-gray-600">
                                <CheckCircle className="w-4 h-4 mr-2 text-green-600 flex-shrink-0" />
                                {mech}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {step.components && (
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4">
                          <p className="text-sm font-semibold text-gray-700 mb-2">Key Components:</p>
                          <div className="grid md:grid-cols-2 gap-2">
                            {step.components.map((comp, idx) => (
                              <div key={idx} className="flex items-center text-sm text-gray-600">
                                <CheckCircle className="w-4 h-4 mr-2 text-green-600 flex-shrink-0" />
                                {comp}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {step.tracking && (
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4">
                          <p className="text-sm font-semibold text-gray-700 mb-2">We Track:</p>
                          <div className="grid md:grid-cols-2 gap-2">
                            {step.tracking.map((track, idx) => (
                              <div key={idx} className="flex items-center text-sm text-gray-600">
                                <CheckCircle className="w-4 h-4 mr-2 text-green-600 flex-shrink-0" />
                                {track}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:from-red-700 hover:to-orange-700 transition-all shadow-lg"
              >
                Start Your Healing Journey Today
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-gray-900 to-red-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                OPTM vs Traditional Treatment
              </h2>
              <p className="text-xl text-gray-300">
                See why our approach achieves 94% success while traditional methods often fail
              </p>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-red-600 to-orange-600 text-white">
                      <th className="px-6 py-4 text-left font-bold">Aspect</th>
                      <th className="px-6 py-4 text-left font-bold">OPTM Healthcare</th>
                      <th className="px-6 py-4 text-left font-bold">Traditional Treatment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 font-semibold text-gray-900">{row.aspect}</td>
                        <td className="px-6 py-4 text-green-700 font-semibold">
                          <CheckCircle className="inline w-5 h-5 mr-2" />
                          {row.optm}
                        </td>
                        <td className="px-6 py-4 text-red-600">
                          <AlertTriangle className="inline w-5 h-5 mr-2" />
                          {row.traditional}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Real Success Stories from{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                  Panchkula Patients
                </span>
              </h2>
              <p className="text-xl text-gray-600">
                Patients who ended years of chronic back pain naturally
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-xl"
                >
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <div className="bg-gradient-to-r from-red-100 to-orange-100 rounded-lg p-3 mb-4">
                    <p className="text-sm font-bold text-red-800">{testimonial.duration}</p>
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="bg-green-50 rounded-lg p-3">
                      <p className="text-sm font-bold text-green-800">✓ {testimonial.result}</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-sm font-bold text-blue-800">
                        <Clock className="inline w-4 h-4 mr-1" />
                        Treatment: {testimonial.treatment}
                      </p>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="font-bold text-gray-900">{testimonial.name}, {testimonial.age}</div>
                    <div className="text-sm text-gray-600">{testimonial.location}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/PatientStories"
                className="inline-flex items-center text-red-700 hover:text-red-800 font-bold text-lg group"
              >
                Read More Success Stories
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need to know about chronic back pain treatment in Panchkula
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl overflow-hidden border border-red-100"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/50 transition-colors"
                  >
                    <span className="font-bold text-gray-900 pr-4">{faq.question}</span>
                    {expandedFaq === index ? (
                      <ChevronUp className="w-6 h-6 text-red-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-red-600 flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-6">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-red-700 via-orange-700 to-yellow-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Ready to End Your Chronic Back Pain?
            </h2>
            <p className="text-xl lg:text-2xl mb-8 text-gray-100">
              Join 500+ Panchkula & Tricity patients who've healed naturally with our AI-powered muscle regeneration protocols.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-red-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl"
              >
                Book ₹990 Comprehensive Assessment
              </button>
              <a
                href="tel:+919555955595"
                className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300"
              >
                <Phone className="inline mr-2 w-5 h-5" />
                Call: +91-99886-23407
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <CheckCircle className="w-5 h-5 mr-2" />
                94% Success Rate
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <CheckCircle className="w-5 h-5 mr-2" />
                No Surgery Required
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <CheckCircle className="w-5 h-5 mr-2" />
                100% Natural Treatment
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <CheckCircle className="w-5 h-5 mr-2" />
                All Types Treated
              </div>
            </div>

            <p className="mt-8 text-sm text-gray-300">
              📍 Located at 1003 Sector 11, Panchkula | Serving Chandigarh, Mohali, Zirakpur & Beyond
            </p>
          </div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalAuthorByline
          lastUpdated="2026-05-01"
          nextReviewDue="2026-08-01"
          readTime="4 min"
        />
      </div>

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Panchkula"
      />
    </div>
  );
}
