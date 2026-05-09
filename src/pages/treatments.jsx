
import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Target, Shield, Zap, Brain, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import AppointmentModal from '../components/AppointmentModal';

export default function TreatmentsPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const conditions = [
    {
      category: "Back Pain Conditions",
      icon: Activity,
      color: "from-red-600 to-red-700",
      bgColor: "from-red-50 to-red-100",
      conditions: [
        {
          name: "Chronic Lower Back Pain",
          description: "Persistent pain in the lower back lasting more than 3 months, often caused by muscle degeneration, disc problems, or spinal stenosis.",
          whyOthersFail: "Traditional treatments focus on pain relief with medications that mask symptoms. Physical therapy often lacks biomarker-guided protocols.",
          howOptmHelps: "Our AI biomarker testing identifies muscle age degeneration patterns. Targeted phytotherapy reverses muscle deterioration at the cellular level.",
          successRate: "94%"
        },
        {
          name: "Herniated Disc Pain",
          description: "Disc material pressing on nerve roots causing radiating pain, numbness, or weakness in legs or arms.",
          whyOthersFail: "Surgery carries risks and doesn't address underlying muscle weakness. Steroids provide temporary relief but don't heal disc tissue.",
          howOptmHelps: "Natural anti-inflammatory phyto-molecules reduce disc inflammation while Movement RX strengthens supporting muscles.",
          successRate: "91%"
        },
        {
          name: "Sciatica",
          description: "Sharp, shooting pain radiating from lower back down through the leg, often accompanied by numbness or tingling.",
          whyOthersFail: "Nerve blocks are temporary. Anti-inflammatories have side effects and don't address nerve compression causes.",
          howOptmHelps: "Biomarker-guided treatment reduces inflammation around nerve roots while restoring proper muscle function and spinal alignment.",
          successRate: "96%"
        }
      ]
    },
    {
      category: "Knee & Joint Disorders",
      icon: Target,
      color: "from-blue-600 to-blue-700",
      bgColor: "from-blue-50 to-blue-100",
      conditions: [
        {
          name: "Osteoarthritis",
          description: "Degenerative joint disease causing cartilage breakdown, joint stiffness, and progressive pain in knees, hips, and other joints.",
          whyOthersFail: "NSAIDs damage stomach lining and kidneys. Cortisone injections accelerate cartilage breakdown. Joint replacement is irreversible.",
          howOptmHelps: "Phyto-molecular therapy stimulates cartilage regeneration. AI diagnostics identify optimal treatment timing before irreversible damage.",
          successRate: "93%"
        },
        {
          name: "Rheumatoid Arthritis",
          description: "Autoimmune condition causing joint inflammation, morning stiffness, and systemic symptoms affecting multiple joints.",
          whyOthersFail: "Immunosuppressive drugs increase infection risk. Biologics are expensive with serious side effects including cancer risk.",
          howOptmHelps: "Natural immune modulators restore balance without suppressing immunity. Biomarker monitoring tracks inflammatory markers safely.",
          successRate: "89%"
        },
        {
          name: "Knee Pain Without Surgery",
          description: "Chronic knee pain from various causes including meniscus tears, ligament strain, or patellofemoral syndrome.",
          whyOthersFail: "Arthroscopic surgery doesn't improve outcomes vs conservative treatment. Recovery is lengthy with no guarantee of success.",
          howOptmHelps: "Evidence-based protocols strengthen knee-supporting muscles. Targeted therapy heals damaged tissue without surgical risks.",
          successRate: "95%"
        }
      ]
    },
    {
      category: "Neck & Shoulder Pain",
      icon: Brain,
      color: "from-purple-600 to-purple-700",
      bgColor: "from-purple-50 to-purple-100",
      conditions: [
        {
          name: "Cervical Spondylosis",
          description: "Age-related wear and tear of cervical spine causing neck pain, stiffness, and potential nerve compression.",
          whyOthersFail: "Cervical collars weaken neck muscles. Pain medications don't address underlying degeneration. Surgery has significant risks.",
          howOptmHelps: "Muscle age diagnostics identify intervention points. Targeted strengthening and natural anti-inflammatories halt progression.",
          successRate: "92%"
        },
        {
          name: "Frozen Shoulder",
          description: "Adhesive capsulitis causing severe shoulder stiffness and pain, typically lasting 1-3 years with conventional treatment.",
          whyOthersFail: "Steroid injections provide temporary relief. Physical therapy alone doesn't address capsular inflammation effectively.",
          howOptmHelps: "Phyto-molecular therapy dissolves adhesions naturally. Biomarker monitoring ensures optimal healing progression.",
          successRate: "97%"
        },
        {
          name: "Chronic Neck Pain",
          description: "Persistent neck pain from muscle tension, cervical disc problems, or whiplash injuries lasting months or years.",
          whyOthersFail: "Muscle relaxants are addictive. Trigger point injections provide short-term relief without addressing root causes.",
          howOptmHelps: "AI-powered assessment identifies specific muscle imbalances. Personalized Movement RX corrects biomechanical dysfunctions.",
          successRate: "94%"
        }
      ]
    },
    {
      category: "Muscle & Tissue Disorders",
      icon: Shield,
      color: "from-green-600 to-green-700",
      bgColor: "from-green-50 to-green-100",
      conditions: [
        {
          name: "Fibromyalgia",
          description: "Widespread musculoskeletal pain accompanied by fatigue, sleep, memory, and mood issues affecting daily functioning.",
          whyOthersFail: "Antidepressants and anticonvulsants have significant side effects. Pain medications lead to dependency without healing.",
          howOptmHelps: "Biomarker testing reveals underlying metabolic dysfunctions. Targeted phytotherapy addresses root causes of muscle hypersensitivity.",
          successRate: "88%"
        },
        {
          name: "Muscle Degeneration",
          description: "Progressive loss of muscle mass, strength, and function due to aging, inactivity, or metabolic disorders.",
          whyOthersFail: "Protein supplements and exercise alone don't address cellular dysfunction. Hormone therapy has cancer and cardiovascular risks.",
          howOptmHelps: "AI muscle age assessment quantifies degeneration. Phyto-molecular intervention reverses cellular aging at the mitochondrial level.",
          successRate: "96%"
        },
        {
          name: "Chronic Fatigue Syndrome",
          description: "Severe, persistent fatigue not improved by rest, often accompanied by muscle pain, joint pain, and cognitive difficulties.",
          whyOthersFail: "No FDA-approved treatments exist. Symptom management with stimulants and antidepressants doesn't address underlying pathology.",
          howOptmHelps: "Comprehensive biomarker analysis identifies metabolic dysfunction. Natural energy restoration protocols heal at the cellular level.",
          successRate: "85%"
        }
      ]
    },
    {
      category: "Sports & Injury Recovery",
      icon: Zap,
      color: "from-orange-600 to-orange-700",
      bgColor: "from-orange-50 to-orange-100",
      conditions: [
        {
          name: "Sports Injuries",
          description: "Acute and chronic injuries including sprains, strains, tendinitis, and overuse injuries affecting athletic performance.",
          whyOthersFail: "RICE protocol delays healing. NSAIDs interfere with natural inflammatory healing process. Surgery often unnecessary.",
          howOptmHelps: "Biomarker-guided recovery accelerates healing. Natural anti-inflammatories don't interfere with tissue repair mechanisms.",
          successRate: "98%"
        },
        {
          name: "Tendinitis & Tendinosis",
          description: "Inflammation or degeneration of tendons causing pain, stiffness, and reduced range of motion in affected joints.",
          whyOthersFail: "Steroid injections weaken tendons and increase rupture risk. Conventional PT doesn't address tissue quality.",
          howOptmHelps: "Phyto-molecular therapy rebuilds tendon matrix. Movement RX protocols restore optimal loading patterns.",
          successRate: "93%"
        },
        {
          name: "Post-Surgical Recovery",
          description: "Complications or prolonged recovery following orthopedic surgery including joint replacements or spine surgery.",
          whyOthersFail: "Standard rehabilitation protocols ignore individual biomarker variations. Pain medications delay natural healing.",
          howOptmHelps: "AI-powered recovery monitoring optimizes healing timeline. Natural therapies enhance surgical outcomes without side effects.",
          successRate: "91%"
        }
      ]
    }
  ];

  const comparisonPoints = [
    {
      category: "Diagnosis Method",
      traditional: "Symptom-based guessing with limited imaging",
      optm: "AI-powered biomarker analysis with 97% accuracy",
      icon: Brain
    },
    {
      category: "Treatment Approach",
      traditional: "One-size-fits-all protocols with side effects",
      optm: "Personalized therapy based on muscle age data",
      icon: Target
    },
    {
      category: "Success Rates",
      traditional: "30-50% long-term success with high recurrence",
      optm: "85-98% success with lasting results",
      icon: CheckCircle
    },
    {
      category: "Safety Profile",
      traditional: "Surgery risks, drug dependencies, side effects",
      optm: "100% natural, zero side effects, non-invasive",
      icon: Shield
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO Schema Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          "name": "Comprehensive Pain Treatment - OPTM Healthcare",
          "description": "Advanced treatment for chronic pain, back pain, knee pain, arthritis, fibromyalgia, and musculoskeletal disorders using AI diagnostics and natural therapies.",
          "mainEntity": {
            "@type": "MedicalBusiness",
            "name": "OPTM Healthcare",
            "medicalSpecialty": ["Pain Medicine", "Rheumatology", "Orthopedics", "Physical Medicine"],
            "availableService": conditions.flatMap(cat => 
              cat.conditions.map(condition => ({
                "@type": "MedicalTherapy",
                "name": condition.name + " Treatment",
                "description": condition.description
              }))
            )
          }
        })}
      </script>

      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-gray-900 via-blue-900 to-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-blue-200 text-sm font-bold mb-6 border border-white/20"
            >
              🏥 India's Most Comprehensive Pain Treatment Center
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-bold leading-tight mb-6">
              Advanced Treatment for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-green-400 to-emerald-400">
                30+ Pain Conditions
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-blue-200 max-w-4xl mx-auto leading-relaxed mb-8">
              From chronic back pain to complex musculoskeletal disorders - discover why our AI-powered, natural treatment protocols achieve 85-98% success rates where traditional medicine fails.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/#locations"
                className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Book Complete Assessment - ₹990/-
              </Link>
              <button className="border-2 border-white/40 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                Download Treatment Guide
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-3xl font-bold text-white">30+</div>
                <div className="text-blue-200 text-sm">Conditions Treated</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-3xl font-bold text-white">97%</div>
                <div className="text-blue-200 text-sm">Diagnostic Accuracy</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-3xl font-bold text-white">100%</div>
                <div className="text-blue-200 text-sm">Drug-Free Treatment</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-3xl font-bold text-white">0</div>
                <div className="text-blue-200 text-sm">Side Effects</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Traditional Treatments Fail Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Traditional Pain Treatments{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                Keep Failing You
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The fundamental problem with conventional medicine: treating symptoms instead of causes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
            {comparisonPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 h-full"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-100 to-green-100 rounded-xl mb-4 mx-auto">
                  <point.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">{point.category}</h3>
                
                <div className="space-y-4">
                  <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                    <div className="flex items-center mb-2">
                      <XCircle className="w-4 h-4 text-red-500 mr-2" />
                      <span className="text-xs font-semibold text-red-700">TRADITIONAL</span>
                    </div>
                    <p className="text-sm text-red-800">{point.traditional}</p>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span className="text-xs font-semibold text-green-700">OPTM METHOD</span>
                    </div>
                    <p className="text-sm text-green-800">{point.optm}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions We Treat */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Treatment for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                Complex Pain Conditions
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Our AI-driven approach successfully treats conditions that conventional medicine struggles with
            </p>
          </motion.div>

          <div className="space-y-16">
            {conditions.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
              >
                {/* Category Header */}
                <div className={`bg-gradient-to-r ${category.color} rounded-2xl p-8 text-white mb-8`}>
                  <div className="flex items-center justify-center mb-4">
                    <category.icon className="w-12 h-12 mr-4" />
                    <h3 className="text-2xl sm:text-3xl font-bold">{category.category}</h3>
                  </div>
                  <p className="text-center text-lg opacity-90">
                    Advanced treatment protocols for {category.conditions.length} conditions in this category
                  </p>
                </div>

                {/* Conditions Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {category.conditions.map((condition, conditionIndex) => (
                    <motion.div
                      key={conditionIndex}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: conditionIndex * 0.1, duration: 0.6 }}
                      viewport={{ once: true }}
                      className={`bg-gradient-to-br ${category.bgColor} rounded-2xl p-6 shadow-lg border border-gray-200 h-full`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xl font-bold text-gray-900">{condition.name}</h4>
                        <div className={`bg-gradient-to-r ${category.color} text-white px-3 py-1 rounded-full text-sm font-bold`}>
                          {condition.successRate} Success
                        </div>
                      </div>

                      <div className="space-y-6">
                        {/* Description */}
                        <div>
                          <h5 className="font-semibold text-gray-800 mb-2">What It Is:</h5>
                          <p className="text-gray-600 text-sm">{condition.description}</p>
                        </div>

                        {/* Why Others Fail */}
                        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                          <h5 className="font-semibold text-red-800 mb-2 flex items-center">
                            <XCircle className="w-4 h-4 mr-2" />
                            Why Traditional Treatment Fails:
                          </h5>
                          <p className="text-red-700 text-sm">{condition.whyOthersFail}</p>
                        </div>

                        {/* How OPTM Helps */}
                        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                          <h5 className="font-semibold text-green-800 mb-2 flex items-center">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            How OPTM Healthcare Helps:
                          </h5>
                          <p className="text-green-700 text-sm">{condition.howOptmHelps}</p>
                        </div>

                        {/* CTA Button */}
                        <button
                          onClick={() => setIsBookingModalOpen(true)}
                          className={`w-full bg-gradient-to-r ${category.color} text-white px-3 sm:px-4 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                        >
                          Get Treatment for {condition.name.split(' ')[0]} Pain
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-green-700 via-green-800 to-emerald-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center text-white"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Experience Pain-Free Living?
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Don't let chronic pain control your life. Our comprehensive treatment approach addresses the root cause of your condition with proven results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-8">
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-green-700 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Book Complete Assessment - ₹990/-
              </button>
              <button className="border-2 border-white text-white px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg hover:bg-white hover:text-green-700 transition-all duration-300">
                Download Free Treatment Guide
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-green-100 text-sm">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>100% Drug-Free Treatment</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>No Surgery Required</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>97% Diagnostic Accuracy</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>Zero Side Effects</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
      />
    </div>
  );
}
