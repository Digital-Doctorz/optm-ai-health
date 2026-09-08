import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Phone, AlertTriangle, Target, Activity, Heart, Brain, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';

export default function SciaticaTreatmentPanchkula() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Sciatica Treatment in Panchkula - Natural Relief Without Surgery",
    "description": "Advanced AI-powered sciatica treatment in Panchkula. 95% success rate with natural nerve healing therapy. Relief from leg pain, numbness, and tingling without invasive procedures.",
    "medicalSpecialty": "Neurology"
  };

  const sciaticaTypes = [
    {
      type: "Acute Sciatica",
      duration: "Less than 6 weeks",
      description: "Sudden onset of sharp, shooting pain down the leg. Usually triggered by a specific event like lifting, twisting, or prolonged sitting.",
      commonCauses: ["Herniated disc", "Muscle spasm", "Acute inflammation", "Piriformis syndrome"],
      successRate: "98%",
      recoveryTime: "4-6 weeks",
      color: "from-red-500 to-orange-500"
    },
    {
      type: "Chronic Sciatica",
      duration: "More than 12 weeks",
      description: "Persistent or recurring nerve pain lasting months or years. Often accompanied by weakness, numbness, and functional limitations.",
      commonCauses: ["Degenerative disc disease", "Spinal stenosis", "Chronic inflammation", "Muscle degeneration"],
      successRate: "95%",
      recoveryTime: "8-12 weeks",
      color: "from-purple-500 to-pink-500"
    },
    {
      type: "Neurogenic Sciatica",
      duration: "Variable",
      description: "True nerve compression causing radiating pain, numbness, tingling, and weakness following the sciatic nerve pathway.",
      commonCauses: ["Disc herniation", "Bone spurs", "Spinal stenosis", "Spondylolisthesis"],
      successRate: "93%",
      recoveryTime: "10-12 weeks",
      color: "from-blue-500 to-cyan-500"
    },
    {
      type: "Referred Pain (Pseudo-Sciatica)",
      duration: "Variable",
      description: "Leg pain mimicking sciatica but originating from muscles, joints, or other structures rather than nerve compression.",
      commonCauses: ["Piriformis syndrome", "Sacroiliac dysfunction", "Myofascial pain", "Hip problems"],
      successRate: "97%",
      recoveryTime: "6-8 weeks",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const symptoms = [
    { symptom: "Sharp, shooting pain from lower back down the leg", severity: "Very Common", icon: "âš¡", location: "Buttock to foot" },
    { symptom: "Burning or tingling sensation (pins and needles)", severity: "Very Common", icon: "ðŸ”¥", location: "Leg and foot" },
    { symptom: "Numbness in leg or foot", severity: "Common", icon: "ðŸ¦µ", location: "Specific dermatomes" },
    { symptom: "Muscle weakness in affected leg", severity: "Concerning", icon: "ðŸ’ª", location: "Calf, foot, toes" },
    { symptom: "Pain worse with sitting, standing, or walking", severity: "Very Common", icon: "ðŸ’º", location: "Entire pathway" },
    { symptom: "Difficulty lifting foot (foot drop)", severity: "Advanced", icon: "âš ï¸", location: "Ankle/foot" },
    { symptom: "Loss of reflexes in leg", severity: "Advanced", icon: "ðŸ”´", location: "Knee or ankle" },
    { symptom: "Bowel or bladder dysfunction", severity: "EMERGENCY", icon: "ðŸš¨", location: "Cauda equina syndrome" }
  ];

  const rootCauses = [
    {
      icon: Target,
      title: "Herniated Disc (Most Common - 90%)",
      description: "A ruptured or bulging disc in the lumbar spine compresses the sciatic nerve root. Our AI biomarker testing identifies disc inflammation markers (MMP-3, COMP) and muscle enzyme imbalances that predict disc integrity.",
      scientificBasis: "Studies show 90% of sciatica cases involve disc herniation at L4-L5 or L5-S1 levels. Disc degeneration starts years before symptoms appear.",
      treatment: "Natural anti-inflammatory phytotherapy reduces disc swelling without steroids. Targeted exercises decompress nerve roots.",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Brain,
      title: "Spinal Stenosis",
      description: "Narrowing of the spinal canal or nerve root foramen due to age-related changes, bone spurs, or ligament thickening. Our testing measures inflammatory markers driving stenosis progression.",
      scientificBasis: "Affects 10% of population over 50. Stenosis causes chronic nerve compression leading to progressive symptoms.",
      treatment: "Biomarker-guided therapy prevents stenosis progression. Movement protocols improve spinal canal space.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Activity,
      title: "Piriformis Syndrome",
      description: "The piriformis muscle in the buttock becomes tight or inflamed, compressing the sciatic nerve. Often misdiagnosed as disc herniation.",
      scientificBasis: "Accounts for 6-8% of sciatica cases. Muscle trigger points and fascial restrictions cause nerve irritation.",
      treatment: "Specialized manual therapy releases piriformis tension. Natural muscle relaxants without sedative side effects.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Heart,
      title: "Inflammatory Cascade",
      description: "Chronic inflammation (elevated CRP, IL-6, TNF-alpha) sensitizes nerve tissue, amplifying pain signals. Our biomarker analysis quantifies inflammation severity.",
      scientificBasis: "Pro-inflammatory cytokines increase nerve sensitivity by 200-300%, explaining why minor compression causes severe pain.",
      treatment: "Phyto-molecular therapy targets specific inflammatory pathways. Reduces nerve sensitivity without NSAIDs.",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const painPathway = [
    { level: "L4 Nerve Root", symptoms: "Inner thigh, knee, inner leg weakness", muscles: "Quadriceps weakness, knee buckling" },
    { level: "L5 Nerve Root (Most Common)", symptoms: "Outer leg, top of foot, big toe numbness/weakness", muscles: "Foot drop, difficulty heel walking" },
    { level: "S1 Nerve Root", symptoms: "Back of leg, outer foot, small toes", muscles: "Calf weakness, difficulty toe walking" }
  ];

  const ourApproach = [
    {
      step: "01",
      title: "AI Nerve Function & Biomarker Analysis",
      description: "Comprehensive assessment including nerve conduction evaluation, reflex testing, and blood biomarker analysis (CRP, ESR, inflammatory cytokines, muscle enzymes). AI algorithms determine exact nerve compression level and inflammation severity.",
      duration: "Day 1",
      icon: Brain,
      outcomes: ["Identifies precise nerve root involvement", "Quantifies inflammation levels", "Predicts recovery timeline"]
    },
    {
      step: "02",
      title: "Nerve Decompression Therapy",
      description: "Specialized manual therapy techniques and postural corrections to reduce nerve compression. Natural anti-inflammatory phytotherapy penetrates deep into affected tissues, reducing disc swelling and nerve irritation.",
      duration: "Weeks 1-4",
      icon: Target,
      outcomes: ["Reduces disc bulge/herniation", "Decreases nerve inflammation", "Improves spinal alignment"]
    },
    {
      step: "03",
      title: "Nerve Healing & Regeneration",
      description: "Evidence-based nerve regeneration protocols using natural compounds that promote myelin repair and axonal healing. Addresses underlying metabolic factors affecting nerve health.",
      duration: "Weeks 4-8",
      icon: Heart,
      outcomes: ["Accelerates nerve tissue repair", "Restores nerve conduction", "Reduces neuropathic pain"]
    },
    {
      step: "04",
      title: "Core Strengthening & Prevention",
      description: "Targeted exercises to strengthen core, paraspinal, and gluteal muscles. Prevents recurrence by correcting biomechanical dysfunctions and improving spinal stability.",
      duration: "Weeks 8-12",
      icon: Activity,
      outcomes: ["Prevents future episodes", "Restores normal movement patterns", "Long-term spinal health"]
    }
  ];

  const redFlags = [
    { flag: "Cauda Equina Syndrome", symptoms: "Loss of bowel/bladder control, saddle anesthesia, bilateral leg weakness", action: "IMMEDIATE EMERGENCY - Call ambulance" },
    { flag: "Progressive Weakness", symptoms: "Rapidly worsening leg weakness, foot drop", action: "Urgent medical evaluation within 24 hours" },
    { flag: "Severe Night Pain", symptoms: "Pain that wakes you from sleep, unrelieved by position changes", action: "Rule out serious pathology - schedule assessment" }
  ];

  const comparisonData = [
    {
      approach: "OPTM Natural Protocol",
      success: "95%",
      time: "8-12 weeks",
      sideEffects: "None",
      recurrence: "8%",
      surgery: "No",
      cost: "â‚¹â‚¹",
      color: "from-green-600 to-emerald-600"
    },
    {
      approach: "Epidural Steroid Injections",
      success: "50-60%",
      time: "Variable, temporary",
      sideEffects: "Infection risk, nerve damage, bone loss",
      recurrence: "40%",
      surgery: "Invasive procedure",
      cost: "â‚¹â‚¹â‚¹",
      color: "from-yellow-600 to-orange-600"
    },
    {
      approach: "Pain Medications Only",
      success: "20-30%",
      time: "Symptom masking",
      sideEffects: "Addiction, organ damage, drowsiness",
      recurrence: "70%",
      surgery: "No",
      cost: "â‚¹",
      color: "from-red-600 to-rose-600"
    },
    {
      approach: "Microdiscectomy Surgery",
      success: "75-85%",
      time: "3-6 months recovery",
      sideEffects: "Surgical risks, scar tissue, instability",
      recurrence: "15-20%",
      surgery: "Yes - irreversible",
      cost: "â‚¹â‚¹â‚¹â‚¹â‚¹",
      color: "from-purple-600 to-pink-600"
    }
  ];

  const faqs = [
    {
      question: "How quickly can I expect relief from sciatica pain?",
      answer: "Most patients experience significant pain reduction within 2-3 weeks of starting treatment. Complete resolution typically occurs in 8-12 weeks depending on severity. Acute sciatica (less than 6 weeks duration) responds faster than chronic cases, but even long-standing sciatica shows excellent improvement with our protocol."
    },
    {
      question: "Can sciatica be cured without surgery?",
      answer: "Yes! 95% of sciatica cases resolve with proper conservative treatment. Surgery should only be considered for cauda equina syndrome (emergency) or after 12+ weeks of failed conservative care. Our natural protocol addresses the root causeâ€”disc inflammation and nerve compressionâ€”without surgical risks."
    },
    {
      question: "Why is OPTM's treatment more effective than pain medications?",
      answer: "Pain medications (NSAIDs, opioids, gabapentin) only mask symptoms without healing the underlying nerve damage. They carry significant side effects and addiction risks. Our biomarker-guided therapy actually heals inflamed discs and compressed nerves, providing lasting relief without harmful drugs."
    },
    {
      question: "Will the numbness and tingling go away?",
      answer: "Yes, in most cases. As nerve compression reduces and inflammation resolves, sensory symptoms (numbness, tingling) typically improve. Nerve regeneration takes longer than pain reliefâ€”expect gradual improvement over 8-12 weeks. Our nerve healing protocols accelerate this process significantly."
    },
    {
      question: "What causes sciatica to keep coming back?",
      answer: "Recurrence happens when underlying muscle weakness, poor posture, and biomechanical dysfunction aren't addressed. Our comprehensive approach strengthens supporting muscles, corrects movement patterns, and heals disc tissueâ€”reducing recurrence rate to just 8% compared to 40% with injections."
    },
    {
      question: "Can I continue my normal activities during treatment?",
      answer: "Yes, with modifications. We provide specific activity guidelines based on your symptoms. Generally, avoid prolonged sitting, heavy lifting, and twisting. Walking and gentle movement actually help healing. Most patients return to full activities within 8-12 weeks."
    },
    {
      question: "How do I know if I need emergency care?",
      answer: "Seek immediate emergency care if you experience: loss of bowel/bladder control, saddle anesthesia (numbness in groin/buttocks), bilateral leg weakness, or rapidly progressive weakness. These indicate cauda equina syndromeâ€”a surgical emergency. For other symptoms, our assessment can determine urgency."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOOptimizer page={{ name: 'Sciatica Treatment Panchkula', url: '/sciatica-treatment-panchkula' }} customSchema={pageSchema} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white py-16 lg:py-24">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <div className="inline-block bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-bold mb-4">
                âš¡ Sciatica & Nerve Pain Treatment
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Sciatica Treatment in Panchkula:{' '}<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
                  Non-Surgical Pain Relief
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-purple-100 mb-8 leading-relaxed">
                95% success rate with natural nerve healing therapy â€¢ Relief in 8-12 weeks â€¢ Serving Panchkula, Chandigarh & Tricity
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-gradient-to-r from-cyan-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-cyan-600 hover:to-pink-600 transition-all shadow-xl transform hover:scale-105 flex items-center"
                >
                  Book â‚¹ Assessment <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <a
                  href="tel:+919555955595"
                  className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center"
                >
                  <Phone className="mr-2 w-5 h-5" /> Call +91-99886-23407
                </a>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-cyan-400 mb-1">95%</div>
                  <div className="text-sm">Success Rate</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-pink-400 mb-1">8-12</div>
                  <div className="text-sm">Weeks Recovery</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-purple-400 mb-1">Zero</div>
                  <div className="text-sm">Surgery Needed</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-indigo-400 mb-1">600+</div>
                  <div className="text-sm">Sciatica Cases Resolved</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Red Flags Warning */}
      <section className="py-8 bg-gradient-to-r from-red-600 to-red-700">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-white mr-3" />
              <h2 className="text-2xl font-bold text-white">EMERGENCY WARNING SIGNS</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {redFlags.map((item, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30">
                  <h3 className="font-bold text-white mb-2">{item.flag}</h3>
                  <p className="text-sm text-white/90 mb-2">{item.symptoms}</p>
                  <p className="text-xs font-semibold text-yellow-300">{item.action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Types of Sciatica */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Understanding Different Types of Sciatica
              </h2>
              <p className="text-xl text-gray-600">
                Accurate diagnosis determines the most effective treatment approach
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {sciaticaTypes.map((type, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all"
                >
                  <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${type.color} text-white text-sm font-bold mb-4`}>
                    {type.type}
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-3">Duration: {type.duration}</div>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">{type.description}</p>
                  
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <div className="text-sm font-semibold text-gray-700 mb-2">Common Causes:</div>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {type.commonCauses.map((cause, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{cause}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex justify-between items-center border-t pt-4">
                    <div>
                      <div className="text-2xl font-bold text-green-600">{type.successRate}</div>
                      <div className="text-xs text-gray-600">Success Rate</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-600">{type.recoveryTime}</div>
                      <div className="text-xs text-gray-600">Recovery Time</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms & Pain Pathway */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Sciatica Symptoms & Nerve Pathways
              </h2>
              <p className="text-xl text-gray-600">
                Understanding where pain travels helps identify the affected nerve root
              </p>
            </div>

            {/* Symptoms Grid */}
            <div className="grid md:grid-cols-2 gap-4 mb-12">
              {symptoms.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className={`bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all flex items-start space-x-3 ${item.severity === 'EMERGENCY' ? 'border-2 border-red-500' : ''}`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{item.symptom}</div>
                    <div className="text-sm text-gray-600">{item.location}</div>
                    <div className={`text-sm font-medium mt-1 ${item.severity === 'EMERGENCY' ? 'text-red-600' : 'text-orange-600'}`}>
                      {item.severity}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pain Pathway Chart */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Nerve Root Compression Patterns</h3>
              <div className="space-y-4">
                {painPathway.map((item, index) => (
                  <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-l-4 border-purple-600">
                    <h4 className="font-bold text-lg text-purple-900 mb-2">{item.level}</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold text-gray-700">Symptoms: </span>
                        <span className="text-gray-600">{item.symptoms}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700">Weakness: </span>
                        <span className="text-gray-600">{item.muscles}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Root Causes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Root Causes of Sciatica
              </h2>
              <p className="text-xl text-gray-600">
                Identifying the underlying cause enables targeted, effective treatment
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {rootCauses.map((cause, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200"
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${cause.color} text-white mb-4`}>
                    <cause.icon className="w-7 h-7" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{cause.title}</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">{cause.description}</p>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-4">
                    <div className="text-sm font-semibold text-blue-900 mb-1">Scientific Evidence:</div>
                    <p className="text-sm text-blue-800">{cause.scientificBasis}</p>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                    <div className="text-sm font-semibold text-green-900 mb-1">OPTM Treatment:</div>
                    <p className="text-sm text-green-800">{cause.treatment}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Protocol */}
      <section className="py-16 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                OPTM's 4-Step Sciatica Recovery Protocol
              </h2>
              <p className="text-xl text-gray-600">
                Comprehensive nerve healing approach for lasting relief
              </p>
            </div>

            <div className="space-y-6">
              {ourApproach.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-l-4 border-indigo-500"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                        {step.step}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                        <span className="text-sm font-semibold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
                          {step.duration}
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed mb-4">{step.description}</p>
                      
                      <div className="bg-green-50 rounded-lg p-4">
                        <div className="text-sm font-semibold text-green-900 mb-2">Expected Outcomes:</div>
                        <ul className="space-y-1">
                          {step.outcomes.map((outcome, i) => (
                            <li key={i} className="flex items-start text-sm text-green-800">
                              <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <step.icon className="w-12 h-12 text-indigo-500 flex-shrink-0 hidden lg:block" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Comparison */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Compare Treatment Options
              </h2>
              <p className="text-xl text-gray-600">
                Why natural nerve healing outperforms conventional treatments
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
                <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold">Treatment</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Success Rate</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Recovery Time</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Side Effects</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Recurrence</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Surgery</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="px-6 py-4">
                        <div className={`font-bold text-transparent bg-clip-text bg-gradient-to-r ${row.color}`}>
                          {row.approach}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center font-semibold">{row.success}</td>
                      <td className="px-6 py-4 text-center">{row.time}</td>
                      <td className="px-6 py-4 text-center text-sm">{row.sideEffects}</td>
                      <td className="px-6 py-4 text-center">{row.recurrence}</td>
                      <td className="px-6 py-4 text-center">{row.surgery}</td>
                      <td className="px-6 py-4 text-center">{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 pr-8">{faq.question}</span>
                    {expandedFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  
                  {expandedFaq === index && (
                    <div className="px-6 py-4 bg-indigo-50 border-t border-gray-200">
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
      <section className="py-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to End Your Sciatica Pain?
            </h2>
            <p className="text-xl mb-8">
              Join hundreds who've achieved lasting nerve pain relief with our natural, AI-powered protocol
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-indigo-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl transform hover:scale-105 flex items-center justify-center"
              >
                Book â‚¹ Assessment <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <a
                href="tel:+919555955595"
                className="bg-white/10 backdrop-blur-sm border-2 border-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" /> Call Now
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                95% Success Rate
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                8-12 Weeks Recovery
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                No Surgery or Injections
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Visit Our Panchkula Clinic
            </h3>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-indigo-600 mb-2"><Phone className="w-6 h-6 mx-auto" /></div>
                  <div className="font-semibold text-gray-900">Call Us</div>
                  <a href="tel:+919555955595" className="text-indigo-600 hover:underline">
                    +91-99886-23407
                  </a>
                </div>
                
                <div>
                  <div className="text-indigo-600 mb-2"><Clock className="w-6 h-6 mx-auto" /></div>
                  <div className="font-semibold text-gray-900">Hours</div>
                  <div className="text-gray-600">Mon-Sat: 9:30 AM - 6:30 PM</div>
                </div>
                
                <div>
                  <div className="text-indigo-600 mb-2"><Target className="w-6 h-6 mx-auto" /></div>
                  <div className="font-semibold text-gray-900">Location</div>
                  <div className="text-gray-600">1003 Sector 11, Panchkula</div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-gray-600">
                  Serving patients from Panchkula, Chandigarh, Zirakpur, Ambala, and Yamunanagar
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <React.Suspense fallback={null}>
        <AppointmentModal 
          isOpen={isBookingModalOpen} 
          onClose={() => setIsBookingModalOpen(false)}
          defaultLocation="Panchkula"
        />
      </React.Suspense>
    </div>
  );
}

