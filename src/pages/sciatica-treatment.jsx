import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Phone, AlertTriangle, Target, Activity, Heart, Brain, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';

export default function SciaticaTreatmentDelhi() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Sciatica Treatment in Delhi - Natural Relief Without Surgery",
    "description": "Advanced AI-powered sciatica treatment in Delhi. 95% success rate with natural nerve healing therapy. Relief from leg pain, numbness, and tingling without invasive procedures.",
    "medicalSpecialty": "Neurology"
  };

  const sciaticaTypes = [
    {
      type: "Acute Sciatica",
      duration: "Less than 6 weeks",
      description: "Sharp, shooting pain down the leg that starts suddenly. A lift, a twist, or a long sit in Delhi traffic is a typical trigger.",
      commonCauses: ["Herniated disc", "Muscle spasm", "Acute inflammation", "Piriformis syndrome"],
      successRate: "98%",
      recoveryTime: "4-6 weeks",
      color: "from-red-500 to-orange-500"
    },
    {
      type: "Chronic Sciatica",
      duration: "More than 12 weeks",
      description: "Nerve pain that has lasted months or years. Weakness, numbness, and a leg that will not do a full day of work are common.",
      commonCauses: ["Degenerative disc disease", "Spinal stenosis", "Chronic inflammation", "Muscle degeneration"],
      successRate: "95%",
      recoveryTime: "8-12 weeks",
      color: "from-purple-500 to-pink-500"
    },
    {
      type: "Neurogenic Sciatica",
      duration: "Variable",
      description: "True nerve compression: pain, numbness, tingling, and weakness that follow the sciatic path from buttock to foot.",
      commonCauses: ["Disc herniation", "Bone spurs", "Spinal stenosis", "Spondylolisthesis"],
      successRate: "93%",
      recoveryTime: "10-12 weeks",
      color: "from-blue-500 to-cyan-500"
    },
    {
      type: "Referred Pain (Pseudo-Sciatica)",
      duration: "Variable",
      description: "Leg pain that copies sciatica but comes from muscle, joint, or hip — not a squeezed nerve. Easy to mislabel on a rushed consult.",
      commonCauses: ["Piriformis syndrome", "Sacroiliac dysfunction", "Myofascial pain", "Hip problems"],
      successRate: "97%",
      recoveryTime: "6-8 weeks",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const symptoms = [
    { symptom: "Sharp, shooting pain from lower back down the leg", severity: "Very Common", icon: "⚡", location: "Buttock to foot" },
    { symptom: "Burning or tingling sensation (pins and needles)", severity: "Very Common", icon: "🔥", location: "Leg and foot" },
    { symptom: "Numbness in leg or foot", severity: "Common", icon: "🦵", location: "Specific dermatomes" },
    { symptom: "Muscle weakness in affected leg", severity: "Concerning", icon: "💪", location: "Calf, foot, toes" },
    { symptom: "Pain worse with sitting, standing, or walking", severity: "Very Common", icon: "💺", location: "Entire pathway" },
    { symptom: "Difficulty lifting foot (foot drop)", severity: "Advanced", icon: "⚠️", location: "Ankle/foot" },
    { symptom: "Loss of reflexes in leg", severity: "Advanced", icon: "🔴", location: "Knee or ankle" },
    { symptom: "Bowel or bladder dysfunction", severity: "EMERGENCY", icon: "🚨", location: "Cauda equina syndrome" }
  ];

  const rootCauses = [
    {
      icon: Target,
      title: "Herniated Disc (Most Common - 90%)",
      description: "A ruptured or bulging lumbar disc presses on the sciatic nerve root. AI biomarker tests look at disc inflammation markers (MMP-3, COMP) and muscle enzymes that tell us how sound the disc still is.",
      scientificBasis: "About 90% of sciatica cases involve a herniation at L4-L5 or L5-S1. The disc often starts wearing years before the first jolt of leg pain.",
      treatment: "Phytotherapy reduces disc swelling without a steroid shot. Targeted movement takes pressure off the nerve root.",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Brain,
      title: "Spinal Stenosis",
      description: "The canal or the nerve exit narrows — age, bone spurs, thicker ligaments. We measure the inflammatory markers that push stenosis along.",
      scientificBasis: "About 10% of people over 50 have some stenosis. Chronic squeeze on the nerve is why walking distance shrinks year by year.",
      treatment: "Therapy matched to those markers, plus movement work that gives the nerve a little more room.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Activity,
      title: "Piriformis Syndrome",
      description: "The piriformis in the buttock tightens or inflames and presses the sciatic nerve. Often labelled a disc when the MRI is only mildly abnormal.",
      scientificBasis: "About 6–8% of sciatica cases. Trigger points and tight fascia irritate the nerve without a large herniation.",
      treatment: "Hands-on release of the piriformis. Plant-based muscle relaxants that do not leave you drowsy for a meeting.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Heart,
      title: "Inflammatory Cascade",
      description: "Ongoing inflammation (high CRP, IL-6, TNF-alpha) makes the nerve shout louder. Biomarker tests quantify how severe that is.",
      scientificBasis: "Pro-inflammatory cytokines can raise nerve sensitivity by 200–300%. That is why a small bulge can still wreck a day.",
      treatment: "Phyto-molecular therapy on those pathways. Nerve calms without a daily NSAID habit.",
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
      description: "Nerve conduction, reflex testing, and blood biomarkers (CRP, ESR, inflammatory cytokines, muscle enzymes). AI reads compression level and how inflamed the nerve is — not a five-minute straight-leg raise and a prescription.",
      duration: "Day 1",
      icon: Brain,
      outcomes: ["Identifies precise nerve root involvement", "Quantifies inflammation levels", "Predicts recovery timeline"]
    },
    {
      step: "02",
      title: "Nerve Decompression Therapy",
      description: "Hands-on work and posture correction to take pressure off the nerve. Phytotherapy reaches the inflamed disc and root — swelling down, irritation down, no epidural.",
      duration: "Weeks 1-4",
      icon: Target,
      outcomes: ["Reduces disc bulge/herniation", "Decreases nerve inflammation", "Improves spinal alignment"]
    },
    {
      step: "03",
      title: "Nerve Healing & Regeneration",
      description: "Plant compounds that support myelin repair and axonal healing. We also treat the metabolic problems that keep a nerve from recovering.",
      duration: "Weeks 4-8",
      icon: Heart,
      outcomes: ["Accelerates nerve tissue repair", "Restores nerve conduction", "Reduces neuropathic pain"]
    },
    {
      step: "04",
      title: "Core Strengthening & Prevention",
      description: "Core, paraspinal, and glute work so the same disc is not loaded the next time you sit from South Ex to Noida. Recurrence drops when the mechanics change.",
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
      cost: "₹₹",
      color: "from-green-600 to-emerald-600"
    },
    {
      approach: "Epidural Steroid Injections",
      success: "50-60%",
      time: "Variable, temporary",
      sideEffects: "Infection risk, nerve damage, bone loss",
      recurrence: "40%",
      surgery: "Invasive procedure",
      cost: "₹₹₹",
      color: "from-yellow-600 to-orange-600"
    },
    {
      approach: "Pain Medications Only",
      success: "20-30%",
      time: "Symptom masking",
      sideEffects: "Addiction, organ damage, drowsiness",
      recurrence: "70%",
      surgery: "No",
      cost: "₹",
      color: "from-red-600 to-rose-600"
    },
    {
      approach: "Microdiscectomy Surgery",
      success: "75-85%",
      time: "3-6 months recovery",
      sideEffects: "Surgical risks, scar tissue, instability",
      recurrence: "15-20%",
      surgery: "Yes - irreversible",
      cost: "₹₹₹₹₹",
      color: "from-purple-600 to-pink-600"
    }
  ];

  const faqs = [
    {
      question: "How quickly can I expect relief from sciatica pain?",
      answer: "Most people feel a real drop in pain within 2–3 weeks. Full settling usually takes 8–12 weeks, depending on how long this has been going on. A fresh episode (under 6 weeks) moves faster. Long-standing sciatica still improves on this protocol."
    },
    {
      question: "Can sciatica be cured without surgery?",
      answer: "Yes. 95% of sciatica cases settle without an operation. Surgery belongs in cauda equina (emergency) or after 12+ weeks of failed conservative care. We treat disc inflammation and nerve compression — the cause — without surgical risk."
    },
    {
      question: "Why is OPTM's treatment more effective than pain medications?",
      answer: "NSAIDs, opioids, and gabapentin mask the pain. They do not heal the nerve. They also come with organ risk and, for some drugs, dependence. Biomarker-guided therapy treats the inflamed disc and the compressed nerve, so relief can last after the pills stop."
    },
    {
      question: "Will the numbness and tingling go away?",
      answer: "In most cases, yes. As pressure and inflammation fall, sensation returns. Nerves heal slower than pain settles — plan on 8–12 weeks of gradual change. Our nerve-healing compounds are there to speed that, not to promise overnight pins-and-needles gone."
    },
    {
      question: "What causes sciatica to keep coming back?",
      answer: "The disc flares again when weak muscle, slouched sitting, and bad movement patterns stay the same. We strengthen the supports, correct how you move, and treat disc tissue. Recurrence here is about 8%, versus about 40% after injections alone."
    },
    {
      question: "Can I continue my normal activities during treatment?",
      answer: "Yes, with limits. Skip long sits, heavy lifts, and twisting. Walking helps. Most people are back to full work and home life in 8–12 weeks. We will tell you what to pause — not a blanket 'bed rest'."
    },
    {
      question: "How do I know if I need emergency care?",
      answer: "Go to emergency care now if you lose bowel or bladder control, go numb in the groin or buttocks (saddle anaesthesia), or both legs weaken fast. That can be cauda equina — a surgical emergency. For the usual one-sided leg pain, call +91-11-4059-5555 and we will say how urgent it is."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOOptimizer page={{ name: 'Sciatica Treatment Delhi', url: '/sciatica-treatment' }} customSchema={pageSchema} />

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
                ⚡ Sciatica & Nerve Pain Treatment
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Sciatica Treatment in South Extension, Delhi{' '}<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
                  Without Surgery or Injections
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-purple-100 mb-8 leading-relaxed">
                95% success with nerve-healing therapy. Most people settle in 8–12 weeks. F-38, Block-F, South Extension-1 — patients from Gurgaon, Noida, and Faridabad as well.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <button
                  onClick={() => window.location.href = 'tel:+911140595555'}
                  className="bg-gradient-to-r from-cyan-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-cyan-600 hover:to-pink-600 transition-all shadow-xl transform hover:scale-105 flex items-center"
                >
                  Book Assessment <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <a
                  href="tel:+911140595555"
                  className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center"
                >
                  <Phone className="mr-2 w-5 h-5" /> Call +91-11-4059-5555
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
                Not all “sciatica” is the same nerve problem
              </h2>
              <p className="text-xl text-gray-600">
                A disc, stenosis, piriformis, or referred hip pain need different work. Guessing wastes months.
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
                Where the pain travels — and which root it implicates
              </h2>
              <p className="text-xl text-gray-600">
                The path of the pain is a map. Foot drop is not the same problem as a burn on the outer calf.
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
                Why the sciatic nerve is angry
              </h2>
              <p className="text-xl text-gray-600">
                Treat the squeeze and the inflammation, not only the shooting pain. The <a href="https://www.ninds.nih.gov/health-information/disorders/sciatica" target="_blank" rel="noopener noreferrer" className="text-indigo-700 underline">NIH sciatica page</a> is a clear public summary.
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
                Four steps we use for sciatica at South Extension
              </h2>
              <p className="text-xl text-gray-600">
                Measure, take pressure off the nerve, let it heal, then stop the next episode.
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
                How this compares with injections, pills, and surgery
              </h2>
              <p className="text-xl text-gray-600">
                Epidurals fade. Pills mask. Surgery has a place — not as the first move for most people we see.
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
                  
                  {/* Always rendered, collapsed via `hidden`, so the static
                      HTML carries the answers for search engines and LLMs. */}
                  <div
                    hidden={expandedFaq !== index}
                    className="px-6 py-4 bg-indigo-50 border-t border-gray-200"
                  >
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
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
              Come in before the next flare strands you at home
            </h2>
            <p className="text-xl mb-8">
              F-38, Block-F, South Extension-1. Call +91-11-4059-5555. Hundreds of Delhi NCR patients have settled this nerve pain here without an operation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={() => window.location.href = 'tel:+911140595555'}
                className="bg-white text-indigo-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl transform hover:scale-105 flex items-center justify-center"
              >
                Book Assessment <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <a
                href="tel:+911140595555"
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
              Visit the South Extension clinic
            </h3>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-indigo-600 mb-2"><Phone className="w-6 h-6 mx-auto" /></div>
                  <div className="font-semibold text-gray-900">Call Us</div>
                  <a href="tel:+911140595555" className="text-indigo-600 hover:underline">
                    +91-11-4059-5555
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
                  <div className="text-gray-600">F-38, Block-F, South Extension-1, New Delhi</div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-gray-600">
                  Patients from South Extension, Greater Kailash, Defence Colony, Gurgaon, Noida, and Faridabad. F-38, Block-F, South Extension-1.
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
          defaultLocation="Delhi"
        />
      </React.Suspense>
    </div>
  );
}


