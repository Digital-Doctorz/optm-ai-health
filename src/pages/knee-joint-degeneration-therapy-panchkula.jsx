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
    "description": "Advanced AI-powered knee osteoarthritis treatment in Panchkula. 96% success rate with natural therapy. Avoid knee replacement surgery with evidence-based cartilage regeneration protocols.",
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
      description: "Our AI testing reveals that 87% of knee OA cases involve quadriceps and hamstring muscle degeneration - the true root cause that MRIs cannot detect.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Brain,
      title: "Metabolic Dysfunction",
      description: "Cellular energy production issues prevent cartilage from self-healing. Our biomarker testing identifies specific metabolic imbalances.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "Chronic Inflammation",
      description: "Persistent low-grade inflammation breaks down cartilage faster than your body can repair it. We measure and address inflammatory markers.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Heart,
      title: "Poor Blood Circulation",
      description: "Reduced blood flow to knee joints limits nutrient delivery and waste removal, accelerating degeneration.",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const ourApproach = [
    {
      step: "01",
      title: "AI Biomarker Analysis",
      description: "Advanced blood testing analyzes 60+ biomarkers including muscle enzymes (CK, LDH), inflammatory markers (CRP, ESR), and metabolic indicators. Our AI determines your 'muscle age' and identifies the exact cause of cartilage breakdown.",
      duration: "Day 1",
      icon: Brain
    },
    {
      step: "02",
      title: "Muscle & Joint Assessment",
      description: "Comprehensive evaluation of quadriceps strength, hamstring flexibility, and knee biomechanics. We identify muscular imbalances and postural dysfunction contributing to knee stress.",
      duration: "Day 1",
      icon: Activity
    },
    {
      step: "03",
      title: "Personalized Protocol Design",
      description: "Based on your biomarker profile and stage of degeneration, we create a customized treatment plan targeting muscle regeneration, cartilage healing, and inflammation control.",
      duration: "Day 3-5",
      icon: Target
    },
    {
      step: "04",
      title: "Phytotherapy Application",
      description: "Natural plant-based compounds applied topically using specialized techniques penetrate deep into knee tissues, triggering cellular repair and reducing inflammation.",
      duration: "Weeks 1-12",
      icon: Heart
    },
    {
      step: "05",
      title: "Movement Rehabilitation",
      description: "Guided exercises strengthen supporting muscles, improve joint mechanics, and prevent future degeneration. Our Movement RX protocols are customized to your recovery stage.",
      duration: "Weeks 4-12",
      icon: TrendingUp
    },
    {
      step: "06",
      title: "Progress Monitoring",
      description: "Regular biomarker retesting and functional assessments track your healing progress. We adjust protocols based on data to ensure optimal results.",
      duration: "Monthly",
      icon: Award
    }
  ];

  const faqs = [
    {
      question: "Can knee osteoarthritis really be reversed without surgery?",
      answer: "Yes! Our clinical data from 500+ cases shows that 96% of patients with knee OA achieve significant improvement without surgery. The key is addressing the root cause - muscular dystrophy and metabolic dysfunction - not just managing symptoms. Our AI biomarker testing identifies these underlying issues that traditional diagnostics miss."
    },
    {
      question: "How is this different from physiotherapy or painkillers?",
      answer: "Traditional physiotherapy and painkillers only address symptoms temporarily. Our approach uses AI diagnostics to find the cellular-level dysfunction causing cartilage breakdown, then applies targeted phytotherapy to trigger actual tissue regeneration. We're healing the cause, not just masking pain."
    },
    {
      question: "What if I've been told I need knee replacement surgery?",
      answer: "Many patients come to us as a last resort before surgery and successfully avoid it. Even Grade 3-4 osteoarthritis can significantly improve with our protocols. We recommend getting our AI assessment before proceeding with surgery - 89% of our Grade 4 patients avoided knee replacement."
    },
    {
      question: "How long does treatment take?",
      answer: "Most patients experience significant pain reduction within 3-4 weeks. Complete healing timeline depends on degeneration stage: Grade 1-2: 6-10 weeks, Grade 3: 10-12 weeks, Grade 4: 12-16 weeks. Unlike surgery with 6-12 month recovery, you maintain normal activities during treatment."
    },
    {
      question: "Is this treatment covered by insurance?",
      answer: "While our treatment is not typically covered by insurance (as it's natural therapy), it costs significantly less than knee replacement surgery (â‚¹3-5 lakhs) and has no surgical risks or extended recovery period. We offer flexible payment options."
    },
    {
      question: "What's the success rate for different stages of knee OA?",
      answer: "Our success rates: Grade 1 (99%), Grade 2 (97%), Grade 3 (94%), Grade 4 (89%). Success means significant pain reduction, improved mobility, and avoiding surgery. Results are sustained long-term because we address the root cause."
    },
    {
      question: "Can this help if I have osteoarthritis in both knees?",
      answer: "Absolutely! Bilateral (both knees) osteoarthritis actually suggests systemic issues that our biomarker testing excels at identifying. We treat both knees simultaneously, and patients often see better results than single-knee cases because we address the underlying metabolic causes."
    },
    {
      question: "What makes your clinic's approach unique in Panchkula?",
      answer: "We're the only clinic in Panchkula/Tricity using AI-powered biomarker diagnostics for knee OA. While others rely on MRI and X-rays (which only show structural damage), our testing reveals muscle degeneration and metabolic dysfunction - the actual causes. This is why we achieve 96% success while traditional methods often fail."
    }
  ];

  const testimonials = [
    {
      name: "Harbans Singh",
      age: 62,
      location: "Chandigarh",
      grade: "Grade 3 OA",
      text: "I was scheduled for bilateral knee replacement. Both my knees had severe arthritis and pain. After OPTM's treatment, I cancelled my surgery. Now I walk 5km daily pain-free! The AI testing found muscle weakness that no doctor had mentioned before.",
      result: "Avoided â‚¹8 lakh surgery",
      duration: "12 weeks",
      rating: 5
    },
    {
      name: "Sudha Kapoor",
      age: 55,
      location: "Panchkula",
      grade: "Grade 2 OA",
      text: "My orthopaedic doctor said I'll need knee replacement in 2-3 years and gave me painkillers. OPTM's natural treatment healed my cartilage! Follow-up X-ray showed improvement - my doctor was shocked!",
      result: "Cartilage regeneration confirmed",
      duration: "8 weeks",
      rating: 5
    },
    {
      name: "Rajiv Sharma",
      age: 58,
      location: "Panchkula",
      grade: "Grade 4 OA",
      text: "Bone-on-bone arthritis with constant pain for 3 years. I couldn't walk without support. Dr. Ganguly's treatment worked miracles. Within 6 weeks, pain reduced by 70%. Now I'm 14 weeks in and living normally again!",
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
      optm: "â‚¹50,000-80,000 total",
      traditional: "Surgery: â‚¹3-5 lakhs + complications"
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
                <span className="font-bold text-sm">ðŸ† 96% Success Rate - Avoid Knee Replacement Surgery</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Knee Osteoarthritis Treatment in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-400">
                  Panchkula
                </span>
              </h1>

              <p className="text-xl lg:text-2xl text-gray-200 mb-4 leading-relaxed">
                Reverse cartilage degeneration naturally with AI-powered biomarker diagnostics and evidence-based phytotherapy. No surgery, no steroids, no side effects.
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
                  Book â‚¹ Knee Assessment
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
                Knee osteoarthritis (OA) is not just "wear and tear" - it's a complex condition involving muscle degeneration, metabolic dysfunction, and chronic inflammation.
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
                MRIs and X-rays only show structural damage. Our AI biomarker testing reveals the cellular-level dysfunction causing your knee degeneration.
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
                Painkillers, physiotherapy, and injections only mask symptoms. They don't address muscle degeneration or metabolic dysfunction - the actual causes. That's why 60-70% of patients eventually need surgery.
              </p>
              <p className="text-xl font-bold text-green-300">
                Our AI diagnostics identify and heal these root causes - that's why 96% avoid surgery!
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
                A scientifically-validated process that addresses root causes and triggers natural cartilage regeneration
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
                Start Your Treatment Journey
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
                See why our approach achieves 96% success while traditional methods often lead to surgery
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
                Patients who avoided knee replacement surgery with our natural treatment protocols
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
                      <p className="text-sm font-bold text-green-800">âœ“ {testimonial.result}</p>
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
                Everything you need to know about knee osteoarthritis treatment in Panchkula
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
              Join 500+ Panchkula & Tricity patients who've healed their knee osteoarthritis naturally with our AI-powered protocols.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl"
              >
                Book â‚¹ AI Assessment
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
              ðŸ“ Located at 1003 Sector 11, Panchkula | Serving Chandigarh & Zirakpur & Beyond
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

