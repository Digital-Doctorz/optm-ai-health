import { getFaqsForPath } from '@/seo/faq-data';
﻿import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Target, Shield, Zap, Brain, Activity, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import AppointmentModal from '../components/AppointmentModal';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';

export default function TreatmentsPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const conditions = [
    {
      category: "Back Pain Conditions",
      icon: Activity,
      color: "from-red-600 to-red-700",
      bgColor: "from-red-50 to-red-100",
      conditions: [
        {
          name: "Chronic Lower Back Pain",
          description: "Pain in the lower back that has lasted more than 3 months. Often the disc is blamed. Often the real issue is muscle degeneration, disc chemistry, or a narrowed canal — and you cannot tell which from a pain score.",
          whyOthersFail: "Tablets hide the pain. Physio is usually a generic sheet. Neither one measures the muscle biology driving the ache.",
          howOptmHelps: "Blood biomarkers show muscle-age patterns an MRI misses. Phytotherapy treats that biology. Expect weeks, not overnight. We watch walking, sitting, and sleep.",
          successRate: "94%"
        },
        {
          name: "Herniated Disc Pain",
          description: "Disc material pressing on a nerve root. Pain, numbness, or weakness down a leg or arm. Surgery is one option. It is not the only one, and it does not fix weak supporting muscle.",
          whyOthersFail: "Surgery has real risk and leaves the muscle problem untouched. Steroids quiet the flare, then it comes back.",
          howOptmHelps: "Plant-molecular anti-inflammatories to settle disc chemistry, then Movement RX so the segment is actually supported. Typical active phase is 4–12 weeks.",
          successRate: "91%"
        },
        {
          name: "Sciatica",
          description: "Sharp pain from the lower back down the leg, often with numbness or tingling. The nerve is irritated. The job is to find why.",
          whyOthersFail: "A nerve block lasts days to weeks. NSAIDs do not change what is compressing the nerve, and they cost the gut and kidneys.",
          howOptmHelps: "We treat inflammation around the root and rebuild the muscle that should be unloading the spine. Measure: how far you walk before the leg lights up.",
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
          description: "Cartilage wears, the joint stiffens, stairs get loud. Knees and hips most often. Wear is real. It is not always a one-way ticket to a replacement.",
          whyOthersFail: "NSAIDs cost the stomach and kidneys. Cortisone can speed cartilage loss. A replacement cannot be undone.",
          howOptmHelps: "Phyto-molecular therapy aimed at cartilage repair, timed from bloodwork before the joint is a write-off. We measure pain on stairs, swelling, and markers over 8–16 weeks.",
          successRate: "93%",
          href: "/knee-oa-reversal"
        },
        {
          name: "Knee Pain Without Surgery",
          description: "A knee that has hurt for months — meniscus, ligament strain, or kneecap tracking. The scan is not always the whole story.",
          whyOthersFail: "Keyhole surgery often does no better than careful non-surgical care, and recovery is long either way.",
          howOptmHelps: "Strengthen the muscles that unload the knee and treat the tissue, not the report. No scalpel. Progress is walking distance and night pain, not a promise of a perfect MRI.",
          successRate: "95%",
          href: "/knee-pain"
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
          description: "Wear in the neck joints. Stiffness, pain, sometimes a nerve getting crowded. Age is a factor. It is not an instruction to live with it.",
          whyOthersFail: "A collar weakens the neck. Painkillers do not slow the wear. Surgery is a real operation with real risk.",
          howOptmHelps: "Muscle-age bloodwork shows where to treat. Plant-based anti-inflammatories plus targeted strengthening. We watch rotation, night pain, and arm symptoms over weeks.",
          successRate: "92%"
        },
        {
          name: "Frozen Shoulder",
          description: "The capsule sticks. You cannot raise the arm. Conventional care often runs 1–3 years.",
          whyOthersFail: "A steroid shot buys a quieter month. Physio alone rarely settles the capsule inflammation that is locking the joint.",
          howOptmHelps: "Phyto-molecular therapy for the adhesions, with bloodwork so we know the inflammation is actually moving. Range of motion is the measure, not a hope.",
          successRate: "97%"
        },
        {
          name: "Chronic Neck Pain",
          description: "Neck pain that has lasted months or years — muscle tension, a disc, or an old whiplash. Desk work usually makes it worse.",
          whyOthersFail: "Muscle relaxants can hook you. Trigger-point shots last days. Neither one names the imbalance.",
          howOptmHelps: "The assessment finds which muscles are doing the wrong job. Movement RX retrains that. Desk setup is part of the plan, not a footnote.",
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
          description: "Pain in many places, plus fatigue, broken sleep, and a foggy head. It is real. It is not 'all in your mind', and it is not one tablet.",
          whyOthersFail: "Antidepressants and anticonvulsants have a long side-effect list. Painkillers create a second problem without treating the muscle hypersensitivity.",
          howOptmHelps: "Bloodwork looks for metabolic drivers. Phytotherapy is aimed at those, not at the symptom list. Sleep and morning stiffness are what we track.",
          successRate: "88%"
        },
        {
          name: "Muscle Degeneration",
          description: "Muscle getting smaller, weaker, slower — from age, sitting, or metabolism. Joints then take a beating they were not built for.",
          whyOthersFail: "Protein powder and a gym plan do not fix the cell-level problem. Hormone therapy brings cancer and heart risk for some people.",
          howOptmHelps: "AI muscle-age scoring tells us how far this has gone. Phyto-molecular treatment is aimed at that biology. Strength and stair count are the measures.",
          successRate: "96%"
        },
        {
          name: "Chronic Fatigue Syndrome",
          description: "Exhaustion that rest does not fix, often with muscle pain, joint pain, and trouble thinking clearly.",
          whyOthersFail: "There is no FDA-approved cure. Stimulants and antidepressants manage the day. They do not treat the metabolism underneath.",
          howOptmHelps: "A 60+ biomarker panel to find metabolic gaps, then a plant-based plan aimed at those gaps. Energy across the day is the measure, not a pep talk.",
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
          description: "Sprains, strains, tendinitis, overuse. You want to train again, not sit on ice for a month.",
          whyOthersFail: "RICE can slow repair. NSAIDs blunt the inflammation the tissue needs. Surgery is often more than the injury required.",
          howOptmHelps: "Recovery timed from bloodwork. Plant-based anti-inflammatories that do not block repair the way NSAIDs can. Return to training is the measure.",
          successRate: "98%"
        },
        {
          name: "Tendinitis & Tendinosis",
          description: "A tendon that is inflamed or worn. Pain, stiffness, less motion. Resting it forever is not a plan.",
          whyOthersFail: "Steroid shots weaken tendon and raise rupture risk. Standard PT often ignores tissue quality.",
          howOptmHelps: "Phyto-molecular work on the tendon matrix, then Movement RX so load is put on correctly. Pain on the first 20 steps of a run is a useful score.",
          successRate: "93%"
        },
        {
          name: "Post-Surgical Recovery",
          description: "Slow or messy recovery after joint replacement or spine surgery. The operation is done. The biology still needs help.",
          whyOthersFail: "One rehab sheet for everyone. Painkillers that slow the repair you are waiting for.",
          howOptmHelps: "Follow-up markers to see if healing is actually on track, then plant-based support around the surgery you already had. We do not replace your surgeon. We try to make the months after less grim.",
          successRate: "91%"
        }
      ]
    }
  ];

  const comparisonPoints = [
    {
      category: "Diagnosis Method",
      traditional: "Symptoms plus a scan, then a guess",
      optm: "AI bloodwork of 60+ markers, 97% diagnostic accuracy",
      icon: Brain
    },
    {
      category: "Treatment Approach",
      traditional: "The same physio sheet and the same tablet",
      optm: "Plan written from your muscle-age bloodwork",
      icon: Target
    },
    {
      category: "Success Rates",
      traditional: "30–50% lasting success, pain often returns",
      optm: "85–98% clinic-reported success, followed over weeks",
      icon: CheckCircle
    },
    {
      category: "Safety Profile",
      traditional: "Surgery risk, tablet dependence, side effects",
      optm: "Non-surgical, plant-based, no scalpel",
      icon: Shield
    }
  ];

  const faqData = [
    { q: "How do I know which treatment is right for my condition?", a: "Start with the AI biomarker assessment. A 60+ marker blood test locates the cause with 97% diagnostic accuracy. From that, we write the protocol. We will not pick a package before we have seen your numbers." },
    { q: "How long does it take to see results?", a: "Many people feel a real change in 2–4 weeks. A full course is usually 8–16 weeks, depending on how long this has been going on. We re-check biomarkers so we are not guessing from a good Tuesday." },
    { q: "Are all treatments available at all clinics?", a: "Yes. All clinics — Delhi, Kolkata, and Panchkula — run the same protocol. You are not getting a lighter version at one site." },
    { q: "What if I've already tried physiotherapy or other treatments?", a: "Most people who walk in already have. We start with blood biomarkers, which is the part almost nobody else did. If the biology was never measured, the last physio round was never aimed at it." },
    { q: "Is there a money-back guarantee?", a: "No. Outcomes vary. What you do get, on visit one, is an honest read: if we do not think we can help, we will say so. That call sits on 35 years of research and 100,000+ patients treated." },

    // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
    ...getFaqsForPath('/treatments').map((f) => ({ q: f.question, a: f.answer })),
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO Schema Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          "name": "Non-Surgical Pain Treatment - OPTM Healthcare",
          "description": "Treatment for chronic pain, back pain, knee pain, arthritis, fibromyalgia, and musculoskeletal disorders using AI diagnostics and plant-based therapies.",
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
              Non-surgical pain care in Delhi, Kolkata, and Panchkula
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-bold leading-tight mb-6">
              Non-Surgical Pain Treatments We Offer
            </h1>
            
            <p className="text-xl sm:text-2xl text-blue-200 max-w-4xl mx-auto leading-relaxed mb-8">
              Back pain, knees, neck, frozen shoulder, tendons. We measure 60+ blood biomarkers, then treat the biology. Clinic-reported success sits between 85% and 98%, depending on the condition. Weeks, not overnight.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/#locations"
                className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Book Complete Assessment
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
              Why the usual pain plan{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                keeps stalling
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tablets and injections treat the volume knob. They rarely treat the leak.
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
              Conditions we treat{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                without a default surgery referral
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Bloodwork first, then a written plan. For a standard medical overview of joint wear, read the NIH page on{" "}
              <a href="https://www.niams.nih.gov/health-topics/osteoarthritis" className="text-green-700 underline">osteoarthritis</a>.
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
                    {category.conditions.length} conditions in this group — same clinic method, different tissues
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
                          <h5 className="font-semibold text-gray-800 mb-2">What it is</h5>
                          <p className="text-gray-600 text-sm">{condition.description}</p>
                        </div>

                        {/* Why Others Fail */}
                        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                          <h5 className="font-semibold text-red-800 mb-2 flex items-center">
                            <XCircle className="w-4 h-4 mr-2" />
                            Why the usual plan stalls
                          </h5>
                          <p className="text-red-700 text-sm">{condition.whyOthersFail}</p>
                        </div>

                        {/* How OPTM Helps */}
                        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                          <h5 className="font-semibold text-green-800 mb-2 flex items-center">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            What we do instead
                          </h5>
                          <p className="text-green-700 text-sm">{condition.howOptmHelps}</p>
                        </div>

                        {/* CTA Button */}
                        <div className="flex gap-2">
                          <a
                            href="tel:+919555955595"
                            className={`flex-1 bg-gradient-to-r ${category.color} text-white px-3 py-2 rounded-lg font-semibold text-sm text-center hover:shadow-lg transition-all duration-300`}
                          >
                            Call to Book
                          </a>
                          {condition.href && (
                            <Link to={condition.href} className="flex-shrink-0 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                              Learn More →
                            </Link>
                          )}
                        </div>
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
              Book the bloodwork, not another guess
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              If this has gone on for months, start with a 60+ biomarker assessment. We will tell you what we can treat, and over how many weeks.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-8">
              <a
                href="tel:+919555955595"
                className="bg-white text-green-700 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-xl inline-block"
              >
                Call to Book Assessment
              </a>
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
      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-100 transition-colors flex justify-between items-center">
                  {faq.q}
                  <ChevronDown className={`w-5 h-5 text-green-600 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 pb-5">
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-6">What you pay for</h2>
            <p className="text-lg text-gray-600 text-center mb-8">Assessment is one visit. Treatment cost depends on the condition we find — no surprise add-ons on the day.</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Initial Assessment</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Head to Toe Checkup</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Head to Toe Diagnosis</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Consultation</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Registration Fees</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6 shadow-md border border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Treatment Program</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Custom-priced by condition</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> All therapies & compounds included</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Biomarker monitoring throughout</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> EMI options available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Pages Links */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Compare OPTM with other treatment providers</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/qi-spine-vs-optm", "QI Spine vs OPTM"],
              ["/dpmc-vs-optm", "DPMC vs OPTM"],
              ["/jiva-ayurveda-vs-optm", "Jiva Ayurveda vs OPTM"],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-white text-green-700 rounded-full text-sm font-medium hover:bg-green-50 border border-green-200 transition-colors shadow-sm">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MedicalSafetyDisclaimer
          condition="musculoskeletal disorders"
          emergencySymptoms={[
            "Sudden, severe pain with trauma or injury",
            "Loss of bowel or bladder control",
            "Progressive weakness or numbness in limbs",
            "Signs of infection (fever, redness, swelling)"
          ]}
          surgeryIndications={[
            "Structural damage requiring surgical intervention",
            "Progressive neurological deficit despite care",
            "Spinal cord compression with motor deficits",
            "Failed conservative treatment with progression"
          ]}
          contraindications={[
            "Active pregnancy — requires medical clearance",
            "Blood thinning medications — full disclosure required",
            "Active infection or recent surgery (within 6 weeks)",
            "Severe uncontrolled systemic disease"
          ]}
        />
      </div>

      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
      />
    </div>
  );
}

