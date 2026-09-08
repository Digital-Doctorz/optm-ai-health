import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Phone, AlertTriangle, Target, Shield, Award, Activity, Heart, Brain, Clock, ChevronDown, ChevronUp, TrendingUp } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';

export default function FrozenShoulderTherapyPanchkula() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Frozen Shoulder Treatment in Panchkula - Natural Adhesion Dissolution",
    "description": "Advanced AI-powered frozen shoulder treatment in Panchkula. 97% success rate with natural therapy. Restore full shoulder mobility without surgery or painful manipulation.",
    "medicalSpecialty": "Orthopedics"
  };

  const stages = [
    {
      stage: "Stage 1: Freezing (Pain Stage)",
      duration: "2-9 months",
      description: "Progressive onset of shoulder pain, especially at night. Range of motion begins to decrease as inflammation builds in the joint capsule.",
      symptoms: ["Gradual onset of shoulder pain", "Pain worsens at night", "Beginning stiffness", "Difficulty with overhead activities"],
      painLevel: "Severe",
      mobility: "Mild to Moderate Loss",
      treatmentSuccess: "99%",
      recoveryTime: "4-6 weeks",
      color: "from-red-500 to-orange-500",
      intervention: "Early intervention crucial - prevents progression to later stages"
    },
    {
      stage: "Stage 2: Frozen (Adhesive Stage)",
      duration: "4-12 months",
      description: "Shoulder becomes increasingly stiff as adhesions form. Pain may decrease but movement becomes severely limited. Daily activities significantly impacted.",
      symptoms: ["Severe stiffness in all directions", "Pain decreasing but stiffness increasing", "Cannot reach behind back", "Difficulty dressing, combing hair"],
      painLevel: "Moderate",
      mobility: "Severe Loss (50-80% reduced)",
      treatmentSuccess: "97%",
      recoveryTime: "8-10 weeks",
      color: "from-blue-500 to-cyan-500",
      intervention: "Adhesion dissolution protocols most effective at this stage"
    },
    {
      stage: "Stage 3: Thawing (Recovery Stage)",
      duration: "6-24 months",
      description: "Gradual improvement in range of motion. Without proper treatment, this stage can take years and may never achieve full recovery.",
      symptoms: ["Slow improvement in movement", "Pain minimal", "Residual stiffness persists", "Weak shoulder muscles"],
      painLevel: "Mild",
      mobility: "Gradual Improvement",
      treatmentSuccess: "95%",
      recoveryTime: "10-12 weeks",
      color: "from-green-500 to-emerald-500",
      intervention: "Accelerate recovery with targeted therapy - avoid prolonged disability"
    }
  ];

  const symptoms = [
    { 
      symptom: "Severe pain in shoulder and upper arm", 
      stage: "Stage 1-2", 
      icon: "ðŸ”´",
      timing: "Especially at night",
      impact: "Sleep disruption"
    },
    { 
      symptom: "Progressive stiffness in all directions", 
      stage: "All Stages", 
      icon: "ðŸ”’",
      timing: "Worsens gradually",
      impact: "Functional limitation"
    },
    { 
      symptom: "Inability to reach overhead", 
      stage: "Stage 2-3", 
      icon: "â¬†ï¸",
      timing: "Constant",
      impact: "Cannot retrieve high objects"
    },
    { 
      symptom: "Cannot reach behind back", 
      stage: "Stage 2-3", 
      icon: "ðŸ¤š",
      timing: "Constant",
      impact: "Dressing, personal care affected"
    },
    { 
      symptom: "Difficulty combing hair or brushing teeth", 
      stage: "Stage 2-3", 
      icon: "ðŸ’‡",
      timing: "Daily activities",
      impact: "Loss of independence"
    },
    { 
      symptom: "Night pain disrupting sleep", 
      stage: "Stage 1", 
      icon: "ðŸŒ™",
      timing: "Nighttime",
      impact: "Fatigue, poor sleep quality"
    },
    { 
      symptom: "Muscle atrophy in shoulder", 
      stage: "Stage 2-3", 
      icon: "ðŸ’ª",
      timing: "Chronic disuse",
      impact: "Weakness persists after stiffness resolves"
    },
    { 
      symptom: "Compensatory neck and back pain", 
      stage: "All Stages", 
      icon: "ðŸ”—",
      timing: "Secondary to altered mechanics",
      impact: "Widespread musculoskeletal dysfunction"
    }
  ];

  const riskFactors = [
    {
      icon: Heart,
      title: "Diabetes (Leading Risk Factor)",
      description: "Diabetics are 5x more likely to develop frozen shoulder. High blood sugar causes glycation of collagen, making capsule tissue stiff and prone to adhesions.",
      prevalence: "20-30% of frozen shoulder patients have diabetes",
      prevention: "Blood sugar control + early biomarker monitoring",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Brain,
      title: "Thyroid Disorders",
      description: "Both hypo and hyperthyroidism increase risk through metabolic dysregulation affecting connective tissue healing and inflammation.",
      prevalence: "10-15% association",
      prevention: "Thyroid hormone optimization",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Activity,
      title: "Previous Shoulder Injury or Surgery",
      description: "Trauma, rotator cuff tears, or post-surgical immobilization trigger inflammatory cascade leading to capsular fibrosis.",
      prevalence: "15-20% have prior trauma",
      prevention: "Early mobilization after injury/surgery",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "Prolonged Immobilization",
      description: "Extended periods of shoulder immobility (sling use, stroke, Parkinson's) cause capsular contracture and adhesion formation.",
      prevalence: "10% of cases",
      prevention: "Gentle range of motion exercises",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Heart,
      title: "Cardiovascular Disease",
      description: "Heart conditions and related medications can trigger frozen shoulder through vascular and inflammatory mechanisms.",
      prevalence: "5-10% association",
      prevention: "Cardiovascular health optimization",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Shield,
      title: "Autoimmune Conditions",
      description: "Lupus and other autoimmune or chronic inflammatory diseases increase risk through systemic inflammation.",
      prevalence: "5-8% overlap",
      prevention: "Immune system modulation",
      color: "from-indigo-500 to-purple-500"
    }
  ];

  const whyItHappens = [
    {
      icon: Target,
      title: "Capsular Inflammation",
      description: "The shoulder joint capsule becomes inflamed and thickened. Our AI biomarker testing measures inflammatory cytokines (IL-6, TNF-alpha) that drive this process.",
      mechanism: "Pro-inflammatory signals activate fibroblasts, causing excessive collagen deposition",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Brain,
      title: "Adhesion Formation",
      description: "Scar tissue (adhesions) forms between layers of the joint capsule, gluing them together. Collagen fibers become disorganized and contracted.",
      mechanism: "Myofibroblasts contract, pulling capsule tissue together like a shrinking plastic wrap",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Activity,
      title: "Metabolic Dysfunction",
      description: "Impaired cellular metabolism (especially in diabetics) prevents normal tissue remodeling. Our testing reveals metabolic markers predicting healing capacity.",
      mechanism: "Reduced tissue oxygenation and nutrient delivery impair collagen turnover",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Heart,
      title: "Microvascular Compromise",
      description: "Poor blood flow to the joint capsule limits healing and allows inflammation to persist. Biomarkers reveal circulation deficits.",
      mechanism: "Ischemia triggers fibrosis, creating a vicious cycle of stiffness",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const ourApproach = [
    {
      step: "01",
      title: "AI Biomarker & Metabolic Analysis",
      description: "Comprehensive testing measures inflammatory markers (CRP, ESR, IL-6), metabolic indicators (glucose, HbA1c, thyroid hormones), and tissue healing capacity. AI algorithms predict stage, severity, and optimal treatment pathway.",
      duration: "Day 1",
      outcomes: ["Identify root metabolic dysfunction", "Determine stage and prognosis", "Create personalized protocol"],
      icon: Brain,
      color: "from-blue-500 to-cyan-500"
    },
    {
      step: "02",
      title: "Natural Adhesion Dissolution Therapy",
      description: "Proprietary phyto-molecular compounds penetrate joint capsule, breaking down adhesions at the molecular level. Natural anti-inflammatory agents reduce capsular inflammation without steroids.",
      duration: "Weeks 1-6",
      outcomes: ["Dissolve capsular adhesions", "Reduce inflammation", "Restore synovial fluid production"],
      icon: Target,
      color: "from-purple-500 to-pink-500"
    },
    {
      step: "03",
      title: "Controlled Mobility Restoration",
      description: "Gentle, progressive range-of-motion protocols prevent re-adhesion while tissues heal. Unlike painful manipulation under anesthesia, our approach is gradual and non-traumatic.",
      duration: "Weeks 4-10",
      outcomes: ["Restore full range of motion", "Prevent muscle atrophy", "Re-establish normal mechanics"],
      icon: Activity,
      color: "from-green-500 to-emerald-500"
    },
    {
      step: "04",
      title: "Strength & Function Recovery",
      description: "Targeted strengthening of rotator cuff and scapular stabilizers. Functional movement retraining ensures long-term success and prevents recurrence.",
      duration: "Weeks 8-12",
      outcomes: ["Rebuild shoulder strength", "Prevent recurrence", "Full functional restoration"],
      icon: Award,
      color: "from-orange-500 to-red-500"
    }
  ];

  const conventionalVsOptm = [
    {
      treatment: "OPTM Natural Protocol",
      successRate: "97%",
      recoveryTime: "8-12 weeks",
      painLevel: "Minimal",
      approach: "Natural adhesion dissolution + metabolic optimization",
      sideEffects: "None",
      recurrence: "3%",
      cost: "â‚¹â‚¹",
      color: "from-green-600 to-emerald-600"
    },
    {
      treatment: "Corticosteroid Injections",
      successRate: "40-50%",
      recoveryTime: "Temporary relief only",
      painLevel: "Injection pain",
      approach: "Steroids reduce inflammation temporarily",
      sideEffects: "Tendon weakening, cartilage damage, infection risk",
      recurrence: "High",
      cost: "â‚¹â‚¹",
      color: "from-yellow-600 to-orange-600"
    },
    {
      treatment: "Physical Therapy Alone",
      successRate: "30-40%",
      recoveryTime: "6-24 months",
      painLevel: "Significant",
      approach: "Passive stretching, exercises",
      sideEffects: "Can worsen if too aggressive",
      recurrence: "Moderate",
      cost: "â‚¹",
      color: "from-blue-600 to-cyan-600"
    },
    {
      treatment: "Manipulation Under Anesthesia",
      successRate: "60-70%",
      recoveryTime: "3-6 months",
      painLevel: "Severe post-procedure",
      approach: "Forceful breaking of adhesions while unconscious",
      sideEffects: "Fractures, nerve injury, rotator cuff tears",
      recurrence: "15-20%",
      cost: "â‚¹â‚¹â‚¹â‚¹",
      color: "from-red-600 to-rose-600"
    },
    {
      treatment: "Arthroscopic Capsular Release",
      successRate: "70-80%",
      recoveryTime: "4-6 months",
      painLevel: "Surgical recovery pain",
      approach: "Surgical cutting of joint capsule",
      sideEffects: "Surgical risks, nerve damage, infection",
      recurrence: "10-15%",
      cost: "â‚¹â‚¹â‚¹â‚¹â‚¹",
      color: "from-purple-600 to-pink-600"
    }
  ];

  const faqs = [
    {
      question: "How long does it take to recover from frozen shoulder naturally?",
      answer: "With our AI-guided natural protocol, most patients achieve 80-90% mobility restoration within 8-12 weeks. Without treatment, frozen shoulder can take 1.5 to 3 years to resolve and may never achieve full recovery. Our biomarker-guided approach accelerates healing by addressing root metabolic dysfunction and dissolving adhesions naturally."
    },
    {
      question: "Is frozen shoulder the same as rotator cuff tear?",
      answer: "No, they're different conditions. Rotator cuff tears involve muscle/tendon damage, while frozen shoulder (adhesive capsulitis) is capsular inflammation and adhesion formation. However, rotator cuff injuries can trigger frozen shoulder if immobilization occurs. Our AI diagnostics precisely differentiate these conditions through specific biomarker patterns."
    },
    {
      question: "Why do diabetics get frozen shoulder more often?",
      answer: "Elevated blood sugar causes glycationâ€”glucose molecules attach to collagen proteins, making capsule tissue stiff and prone to adhesions. Diabetics are 5x more likely to develop frozen shoulder. Our metabolic optimization protocol addresses glycation markers (HbA1c, AGEs) alongside shoulder-specific treatment."
    },
    {
      question: "Can frozen shoulder come back after treatment?",
      answer: "Recurrence is rare (3%) with our protocol because we address underlying metabolic dysfunction, not just symptoms. Conventional treatments have 15-20% recurrence rates because they don't fix the root cause. Our biomarker monitoring identifies early warning signs, allowing preventive intervention."
    },
    {
      question: "Should I get cortisone injections for frozen shoulder?",
      answer: "Cortisone provides temporary pain relief but doesn't dissolve adhesions or address inflammation causes. Side effects include tendon weakening, cartilage damage, and potential infection. Our natural anti-inflammatory compounds are equally effective without risks, while actively healing tissue."
    },
    {
      question: "Is manipulation under anesthesia (MUA) necessary?",
      answer: "MUA forcefully breaks adhesions while you're unconscious. It carries risks of fractures, nerve injury, and rotator cuff tears. Our natural adhesion dissolution achieves the same outcome gradually and safely, with 97% success rate vs 60-70% for MUA. We reserve MUA recommendation only for the rare cases unresponsive to conservative care."
    },
    {
      question: "Can I sleep on my affected shoulder?",
      answer: "Sleeping on the frozen shoulder typically worsens night pain, especially in Stage 1. We recommend sleeping on your back or opposite side with a pillow supporting the affected arm. As inflammation reduces with treatment (usually within 2-3 weeks), sleep quality improves dramatically."
    },
    {
      question: "Will my shoulder ever be completely normal again?",
      answer: "Yes! With proper treatment, 95-100% functional recovery is achievable. Our protocol not only restores range of motion but rebuilds strength and corrects biomechanical dysfunction. Without treatment, many patients retain 10-20% permanent stiffness. The key is addressing metabolic root causes, not just mechanical restrictions."
    }
  ];

  const preventionTips = [
    {
      title: "Early Mobility After Injury",
      description: "If you injure your shoulder or have surgery, begin gentle range-of-motion exercises as soon as medically appropriate. Prolonged immobilization is the #1 preventable cause.",
      icon: Activity
    },
    {
      title: "Diabetes Management",
      description: "Maintain HbA1c below 7% if diabetic. Regular biomarker monitoring identifies glycation markers before they cause capsular stiffness.",
      icon: Heart
    },
    {
      title: "Address Shoulder Pain Early",
      description: "Don't ignore persistent shoulder pain. Early intervention in Stage 1 prevents progression to severe adhesive stages. Our AI assessment catches frozen shoulder before full adhesion forms.",
      icon: AlertTriangle
    },
    {
      title: "Maintain Shoulder Flexibility",
      description: "Regular stretching and mobility exercises keep capsule supple. Especially important for desk workers, older adults, and those with diabetes or thyroid conditions.",
      icon: TrendingUp
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOOptimizer page={{ name: 'Frozen Shoulder Therapy Panchkula', url: '/frozen-shoulder-therapy-panchkula' }} customSchema={pageSchema} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-900 via-red-900 to-pink-900 text-white py-16 lg:py-24">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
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
                ðŸ¦´ Frozen Shoulder Treatment
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Restore Full Shoulder Mobility{' '}<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">
                  Without Surgery or Painful Manipulation
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-orange-100 mb-8 leading-relaxed">
                97% success rate with natural adhesion dissolution therapy â€¢ Full recovery in 8-12 weeks â€¢ Serving Panchkula & Chandigarh
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-orange-600 hover:to-pink-600 transition-all shadow-xl transform hover:scale-105 flex items-center"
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
                  <div className="text-3xl font-bold text-orange-400 mb-1">97%</div>
                  <div className="text-sm">Success Rate</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-pink-400 mb-1">8-12</div>
                  <div className="text-sm">Weeks Recovery</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-orange-400 mb-1">Zero</div>
                  <div className="text-sm">Surgery Needed</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-pink-400 mb-1">400+</div>
                  <div className="text-sm">Frozen Shoulders Healed</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stages of Frozen Shoulder */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                The Three Stages of Frozen Shoulder
              </h2>
              <p className="text-xl text-gray-600">
                Early diagnosis and intervention dramatically improves outcomes
              </p>
            </div>

            <div className="space-y-6">
              {stages.map((stage, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-l-4 border-orange-500"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-r ${stage.color} flex items-center justify-center text-white text-2xl font-bold`}>
                      {index + 1}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <h3 className="text-xl font-bold text-gray-900">{stage.stage}</h3>
                        <span className="text-sm font-semibold text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
                          Duration: {stage.duration}
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed mb-4">{stage.description}</p>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-2">Symptoms:</h4>
                          <ul className="space-y-1">
                            {stage.symptoms.map((symptom, i) => (
                              <li key={i} className="flex items-start text-sm text-gray-600">
                                <CheckCircle className="w-4 h-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                                <span>{symptom}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="bg-red-50 rounded-lg p-3">
                            <span className="text-sm font-semibold text-red-800">Pain Level: </span>
                            <span className="text-sm text-red-700">{stage.painLevel}</span>
                          </div>
                          <div className="bg-blue-50 rounded-lg p-3">
                            <span className="text-sm font-semibold text-blue-800">Mobility: </span>
                            <span className="text-sm text-blue-700">{stage.mobility}</span>
                          </div>
                          <div className="bg-green-50 rounded-lg p-3">
                            <span className="text-sm font-semibold text-green-800">Success Rate: </span>
                            <span className="text-sm text-green-700 font-bold">{stage.treatmentSuccess}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-lg p-4 border border-orange-200">
                        <div className="text-sm font-semibold text-orange-900 mb-1">OPTM Intervention:</div>
                        <p className="text-sm text-orange-800">{stage.intervention}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms & Warning Signs */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Recognizing Frozen Shoulder Symptoms
              </h2>
              <p className="text-xl text-gray-600">
                Don't ignore these warning signs - early treatment prevents years of disability
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {symptoms.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all flex items-start space-x-3"
                >
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 mb-1">{item.symptom}</div>
                    <div className="text-sm text-gray-600 mb-1">Stage: {item.stage}</div>
                    <div className="text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded inline-block">
                      {item.impact}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Risk Factors */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Who's at Risk for Frozen Shoulder?
              </h2>
              <p className="text-xl text-gray-600">
                Understanding risk factors enables prevention
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {riskFactors.map((factor, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200"
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${factor.color} text-white mb-4`}>
                    <factor.icon className="w-7 h-7" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{factor.title}</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed text-sm">{factor.description}</p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="bg-blue-50 rounded p-2">
                      <span className="font-semibold text-blue-900">Prevalence: </span>
                      <span className="text-blue-800">{factor.prevalence}</span>
                    </div>
                    <div className="bg-green-50 rounded p-2">
                      <span className="font-semibold text-green-900">Prevention: </span>
                      <span className="text-green-800">{factor.prevention}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why It Happens */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                The Science Behind Frozen Shoulder
              </h2>
              <p className="text-xl text-gray-600">
                Understanding the mechanism enables targeted treatment
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {whyItHappens.map((cause, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${cause.color} text-white mb-4`}>
                    <cause.icon className="w-7 h-7" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{cause.title}</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">{cause.description}</p>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                    <div className="text-sm font-semibold text-blue-900 mb-1">Mechanism:</div>
                    <p className="text-sm text-blue-800">{cause.mechanism}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                OPTM's 4-Step Frozen Shoulder Recovery Protocol
              </h2>
              <p className="text-xl text-gray-600">
                Natural adhesion dissolution for lasting shoulder mobility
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
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-l-4 border-orange-500"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white text-2xl font-bold`}>
                      {step.step}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                        <span className="text-sm font-semibold text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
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
                    
                    <step.icon className="w-12 h-12 text-orange-500 flex-shrink-0 hidden lg:block" />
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
                Why natural adhesion dissolution outperforms conventional approaches
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
                <thead className="bg-gradient-to-r from-orange-600 to-pink-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold">Treatment</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Success</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Recovery</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Pain</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Side Effects</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Recurrence</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {conventionalVsOptm.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="px-6 py-4">
                        <div className={`font-bold text-transparent bg-clip-text bg-gradient-to-r ${row.color}`}>
                          {row.treatment}
                        </div>
                        <div className="text-xs text-gray-600 mt-1">{row.approach}</div>
                      </td>
                      <td className="px-6 py-4 text-center font-semibold">{row.successRate}</td>
                      <td className="px-6 py-4 text-center text-sm">{row.recoveryTime}</td>
                      <td className="px-6 py-4 text-center text-sm">{row.painLevel}</td>
                      <td className="px-6 py-4 text-center text-sm">{row.sideEffects}</td>
                      <td className="px-6 py-4 text-center">{row.recurrence}</td>
                      <td className="px-6 py-4 text-center">{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Prevention Tips */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Preventing Frozen Shoulder
              </h2>
              <p className="text-xl text-gray-600">
                Proactive steps to protect your shoulder health
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {preventionTips.map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center text-white">
                      <tip.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{tip.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{tip.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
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
                      <ChevronUp className="w-5 h-5 text-orange-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  
                  {expandedFaq === index && (
                    <div className="px-6 py-4 bg-orange-50 border-t border-gray-200">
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
      <section className="py-16 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Restore Your Shoulder Mobility?
            </h2>
            <p className="text-xl mb-8">
              Don't wait years for natural recovery. Our protocol achieves full mobility in 8-12 weeks.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl transform hover:scale-105 flex items-center justify-center"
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
                97% Success Rate
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                8-12 Weeks Recovery
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                No Surgery or Manipulation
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
                  <div className="text-orange-600 mb-2"><Phone className="w-6 h-6 mx-auto" /></div>
                  <div className="font-semibold text-gray-900">Call Us</div>
                  <a href="tel:+919555955595" className="text-orange-600 hover:underline">
                    +91-99886-23407
                  </a>
                </div>
                
                <div>
                  <div className="text-orange-600 mb-2"><Clock className="w-6 h-6 mx-auto" /></div>
                  <div className="font-semibold text-gray-900">Hours</div>
                  <div className="text-gray-600">Mon-Sat: 9:30 AM - 6:30 PM</div>
                </div>
                
                <div>
                  <div className="text-orange-600 mb-2"><Target className="w-6 h-6 mx-auto" /></div>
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

