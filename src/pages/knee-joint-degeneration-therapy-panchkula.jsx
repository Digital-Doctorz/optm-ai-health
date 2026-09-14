import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Phone, AlertTriangle, Target, Award, Activity, TrendingUp, Heart, Brain, Clock, Star, ChevronDown, ChevronUp } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import { Link } from 'react-router-dom';

export default function KneeJointDegenerationPanchkula() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Knee Osteoarthritis Treatment in Panchkula - Natural, Non-Surgical",
    "description": "Knee osteoarthritis treatment in Sector 11, Panchkula. 96% success without replacement. AI diagnosis and phytotherapy.",
    "medicalSpecialty": "Orthopedics",
    "about": {
      "@type": "MedicalCondition",
      "name": "Knee Osteoarthritis",
      "alternateName": ["Knee Joint Degeneration", "Degenerative Knee Disease"],
      "possibleTreatment": {
        "@type": "MedicalTherapy",
        "name": "AI-Powered Natural Knee Regeneration",
        "drug": "Phytotherapy"
      }
    }
  };

  const symptoms = [
    { symptom: "Knee pain that worsens with activity", severity: "Common" },
    { symptom: "Morning stiffness lasting 15-30 minutes", severity: "Very Common" },
    { symptom: "Grinding or clicking sounds (crepitus)", severity: "Common" },
    { symptom: "Swelling and inflammation", severity: "Common" },
    { symptom: "Reduced range of motion", severity: "Progressive" },
    { symptom: "Difficulty climbing stairs or squatting", severity: "Very Common" },
    { symptom: "Knee buckling or instability", severity: "Advanced Stage" },
    { symptom: "Pain at rest or during sleep", severity: "Severe Stage" }
  ];

  const stages = [
    {
      stage: "Grade 1",
      severity: "Minor",
      description: "Minimal cartilage damage, slight joint space narrowing",
      symptoms: "Occasional mild discomfort, morning stiffness",
      treatmentSuccess: "99%",
      recoveryTime: "6-8 weeks",
      color: "from-green-500 to-emerald-500"
    },
    {
      stage: "Grade 2",
      severity: "Mild",
      description: "Visible cartilage damage, bone spurs beginning to form",
      symptoms: "Regular pain after activity, stiffness lasting longer",
      treatmentSuccess: "97%",
      recoveryTime: "8-10 weeks",
      color: "from-blue-500 to-cyan-500"
    },
    {
      stage: "Grade 3",
      severity: "Moderate",
      description: "Significant cartilage loss, increased inflammation",
      symptoms: "Frequent pain, limited mobility, visible swelling",
      treatmentSuccess: "94%",
      recoveryTime: "10-12 weeks",
      color: "from-yellow-500 to-orange-500"
    },
    {
      stage: "Grade 4",
      severity: "Severe",
      description: "Bone-on-bone contact, severe cartilage deterioration",
      symptoms: "Constant pain, severe mobility restriction",
      treatmentSuccess: "89%",
      recoveryTime: "12-16 weeks",
      color: "from-red-500 to-rose-500"
    }
  ];

  const whyItHappens = [
    {
      icon: Activity,
      title: "Muscular Dystrophy",
      description: "87% of the knee OA we see has wasted quadriceps and hamstrings. The MRI never names that. The blood test does.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Brain,
      title: "Metabolic Dysfunction",
      description: "Cartilage cannot repair if the cell has no energy. The biomarker panel names which metabolic problem is blocking that repair.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "Chronic Inflammation",
      description: "Quiet inflammation eats cartilage faster than you can rebuild it. We measure those markers and treat them, instead of guessing with a painkiller.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Heart,
      title: "Poor Blood Circulation",
      description: "A poorly supplied knee cannot feed cartilage or clear waste. Degeneration speeds up. Circulation is part of the plan, not an afterthought.",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const ourApproach = [
    {
      step: "01",
      title: "AI Biomarker Analysis",
      description: "60+ markers: muscle enzymes (CK, LDH), inflammation (CRP, ESR), metabolism. The AI reads muscle age and names why the cartilage is breaking down.",
      duration: "Day 1",
      icon: Brain
    },
    {
      step: "02",
      title: "Muscle & Joint Assessment",
      description: "We test quadriceps strength, hamstring flexibility, and how the knee actually tracks. Imbalance and posture are often the load that wrecked the joint.",
      duration: "Day 1",
      icon: Activity
    },
    {
      step: "03",
      title: "Personalized Protocol Design",
      description: "The plan follows your grade and your blood: rebuild muscle, give cartilage a chance, get inflammation down.",
      duration: "Day 3-5",
      icon: Target
    },
    {
      step: "04",
      title: "Phytotherapy Application",
      description: "Plant compounds go into the knee tissue, not only onto the skin as a gesture. Inflammation drops. Repair has a chance.",
      duration: "Weeks 1-12",
      icon: Heart
    },
    {
      step: "05",
      title: "Movement Rehabilitation",
      description: "Movement RX is written for the stage you are in. Stronger support muscle, cleaner tracking, less chance of the next collapse.",
      duration: "Weeks 4-12",
      icon: TrendingUp
    },
    {
      step: "06",
      title: "Progress Monitoring",
      description: "We retest the blood and the function. If the numbers stall, the protocol changes. That is the point of measuring.",
      duration: "Monthly",
      icon: Award
    }
  ];

  const faqs = [
    {
      question: "Can knee osteoarthritis really be reversed without surgery?",
      answer: "Yes. In 500+ knee OA cases, 96% improved without surgery. The work is wasted muscle and a metabolic problem — not another tablet. The AI panel finds what MRI misses."
    },
    {
      question: "How is this different from physiotherapy or painkillers?",
      answer: "Physio and painkillers buy a quieter week. We find the cellular problem driving the cartilage loss, then treat that with phytotherapy. The pain eases because the tissue is changing, not because we numbed it."
    },
    {
      question: "What if I've been told I need knee replacement surgery?",
      answer: "A lot of people arrive with a replacement date already booked. Grade 3 and 4 still move on this protocol. Get the assessment before you sign the consent. 89% of our Grade 4 cases stayed off the table."
    },
    {
      question: "How long does treatment take?",
      answer: "Pain often drops in 3–4 weeks. Grade 1–2: 6–10 weeks. Grade 3: 10–12. Grade 4: 12–16. You keep walking. Replacement asks for 6–12 months of rehab."
    },
    {
      question: "Is this treatment covered by insurance?",
      answer: "Insurance often does not cover this. Replacement is ₹3–5 lakhs plus risk and months of rehab. We will talk through payment. Do the sum before you assume surgery is cheaper in the long run."
    },
    {
      question: "What's the success rate for different stages of knee OA?",
      answer: "Grade 1: 99%. Grade 2: 97%. Grade 3: 94%. Grade 4: 89%. Success means less pain, better walking, and no replacement. It holds because we treated the cause."
    },
    {
      question: "Can this help if I have osteoarthritis in both knees?",
      answer: "Yes. Both knees usually means a systemic problem, which is exactly what the blood test is for. We treat both at once. Those cases often move better than a single-knee case because we are not ignoring the metabolism."
    },
    {
      question: "What makes your clinic's approach unique in Panchkula?",
      answer: "We are the clinic in Panchkula and Tricity running AI biomarker diagnostics for knee OA. Others stop at MRI and X-ray. We measure muscle failure and metabolism — the actual drivers. That is why 96% of our cases improve when the usual path does not."
    }
  ];

  const testimonials = [
    {
      name: "Harbans Singh",
      age: 62,
      location: "Chandigarh",
      grade: "Grade 3 OA",
      text: "I had dates for both knees. After this treatment I cancelled. I walk 5 km most days. The AI test found muscle weakness no one had mentioned.",
      result: "Avoided ₹8 lakh surgery",
      duration: "12 weeks",
      rating: 5
    },
    {
      name: "Sudha Kapoor",
      age: 55,
      location: "Panchkula",
      grade: "Grade 2 OA",
      text: "My ortho said replacement in two or three years and handed me painkillers. After OPTM the follow-up X-ray looked better. He was surprised. I was mostly relieved.",
      result: "Cartilage regeneration confirmed",
      duration: "8 weeks",
      rating: 5
    },
    {
      name: "Rajiv Sharma",
      age: 58,
      location: "Panchkula",
      grade: "Grade 4 OA",
      text: "Bone-on-bone, three years, walking with support. In six weeks the pain was down about 70%. At 14 weeks I am living a normal week. Not a miracle — a protocol that matched the blood.",
      result: "Avoided surgery despite Grade 4",
      duration: "14 weeks ongoing",
      rating: 5
    }
  ];

  const comparisonData = [
    {
      aspect: "Treatment Approach",
      optm: "Heals root cause: muscle dystrophy & metabolic dysfunction",
      traditional: "Manages symptoms: pain relief only"
    },
    {
      aspect: "Diagnosis Method",
      optm: "AI biomarker testing (50+ parameters)",
      traditional: "MRI/X-ray (shows only structural damage)"
    },
    {
      aspect: "Success Rate",
      optm: "96% avoid surgery",
      traditional: "60-70% eventually need surgery"
    },
    {
      aspect: "Side Effects",
      optm: "Zero - 100% natural",
      traditional: "NSAID complications, surgery risks"
    },
    {
      aspect: "Recovery Time",
      optm: "6-16 weeks (stay active)",
      traditional: "Surgery: 6-12 months intensive rehab"
    },
    {
      aspect: "Long-term Results",
      optm: "Sustained (root cause resolved)",
      traditional: "Temporary (symptoms return)"
    },
    {
      aspect: "Cost",
      optm: "₹50,000-80,000 total",
      traditional: "Surgery: ₹3-5 lakhs + complications"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOOptimizer page={{ name: 'Knee Osteoarthritis Treatment Panchkula', url: '/knee-joint-degeneration-therapy-panchkula' }} customSchema={pageSchema} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
                <Activity className="w-5 h-5 mr-2 text-green-400" />
                <span className="font-bold text-sm">🏆 96% Success Rate - Avoid Knee Replacement Surgery</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Knee Osteoarthritis Treatment in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-400">
                  Panchkula
                </span>
              </h1>

              <p className="text-xl lg:text-2xl text-gray-200 mb-4 leading-relaxed">
                Knee OA is not only “wear and tear.” We read the blood, treat the muscle and the inflammation, and keep most people off the replacement list. No steroid series. No theatre as the first plan.
              </p>

              <div className="flex flex-wrap justify-center gap-4 text-sm mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                  Serving Panchkula & Chandigarh
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                  500+ Successful Cases
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                  Grades 1-4 OA Treated
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl flex items-center justify-center group"
                >
                  Book Knee Assessment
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

      {/* Understanding Knee OA Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Understanding{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Knee Osteoarthritis
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Knee OA is not just miles on the joint. Muscle fails, metabolism fails, inflammation stays on. Treat those and the X-ray is no longer the whole story.
              </p>
            </div>

            {/* Symptoms Grid */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Common Symptoms of Knee Osteoarthritis</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {symptoms.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100"
                  >
                    <div className="flex items-start">
                      <AlertTriangle className="w-5 h-5 text-orange-600 mr-2 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-gray-900 font-semibold mb-1">{item.symptom}</p>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">
                          {item.severity}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* OA Stages */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Stages of Knee Osteoarthritis & Our Success Rates</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {stages.map((stage, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200"
                  >
                    <div className={`h-2 bg-gradient-to-r ${stage.color}`}></div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-2xl font-bold text-gray-900">{stage.stage}</h4>
                          <p className="text-sm text-gray-600 font-semibold">{stage.severity} Degeneration</p>
                        </div>
                        <div className="text-right">
                          <div className={`text-3xl font-bold bg-gradient-to-r ${stage.color} bg-clip-text text-transparent`}>
                            {stage.treatmentSuccess}
                          </div>
                          <p className="text-xs text-gray-600 font-semibold">Success Rate</p>
                        </div>
                      </div>

                      <div className="space-y-3 mb-4">
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Condition:</p>
                          <p className="text-gray-700">{stage.description}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Symptoms:</p>
                          <p className="text-gray-700">{stage.symptoms}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-3">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-2 text-blue-600" />
                          <span className="text-sm font-semibold text-gray-700">Recovery Time:</span>
                        </div>
                        <span className="text-sm font-bold text-blue-700">{stage.recoveryTime}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Happens Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                The{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Root Causes
                </span>
                {" "}Traditional Doctors Miss
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                MRI and X-ray show the damage already done. The biomarker panel shows why it is still happening.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {whyItHappens.map((cause, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${cause.color} rounded-xl flex items-center justify-center mb-6`}>
                    <cause.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{cause.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{cause.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">Why Traditional Treatments Fail</h3>
              <p className="text-lg mb-6">
                Painkillers, physio, and injections hide the week. They do not rebuild muscle or fix metabolism. That is why 60–70% of those patients eventually get listed for replacement.
              </p>
              <p className="text-xl font-bold text-green-300">
                We treat those causes. 96% of our knee OA cases stay off the replacement list.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Treatment Approach Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  6-Step Protocol
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Six steps. Blood, muscle test, a written plan, phytotherapy, rehab, then we measure again.
              </p>
            </div>

            <div className="space-y-6">
              {ourApproach.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="flex flex-col md:flex-row items-start gap-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 lg:p-8 border border-blue-100"
                >
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                      {step.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <step.icon className="w-8 h-8 text-blue-600" />
                      <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-3">{step.description}</p>
                    <span className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      <Clock className="inline w-4 h-4 mr-1" />
                      {step.duration}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
              >
                Book Knee Assessment
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                OPTM vs Traditional Treatment
              </h2>
              <p className="text-xl text-gray-300">
                96% of our cases avoid replacement. The usual path often ends in theatre. Here is why.
              </p>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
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

      {/* Patient Success Stories */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Real Success Stories from{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Panchkula Patients
                </span>
              </h2>
              <p className="text-xl text-gray-600">
                People from Panchkula and Chandigarh who cancelled a replacement date.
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

                  <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-3 mb-4">
                    <p className="text-sm font-bold text-blue-800">{testimonial.grade}</p>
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
                        Treatment Duration: {testimonial.duration}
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
                to="/patient-stories"
                className="inline-flex items-center text-blue-700 hover:text-blue-800 font-bold text-lg group"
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
                Straight answers before you book Sector 11.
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
                  className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl overflow-hidden border border-blue-100"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/50 transition-colors"
                  >
                    <span className="font-bold text-gray-900 pr-4">{faq.question}</span>
                    {expandedFaq === index ? (
                      <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-blue-600 flex-shrink-0" />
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
      <section className="py-16 lg:py-20 bg-gradient-to-br from-blue-700 via-purple-700 to-indigo-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Ready to Avoid Knee Replacement Surgery?
            </h2>
            <p className="text-xl lg:text-2xl mb-8 text-gray-100">
              500+ people in Panchkula and Tricity have used this protocol on a knee that was headed for replacement. Call +91-99886-23407.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl"
              >
                Book AI Assessment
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
                96% Success Rate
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
                All Grades Treated
              </div>
            </div>

            <p className="mt-8 text-sm text-gray-300">
              📍 Located at 1003 Sector 11, Panchkula | Serving Chandigarh & Zirakpur & Beyond
            </p>
          </div>
        </div>
      </section>

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Panchkula"
      />
    </div>
  );
}

