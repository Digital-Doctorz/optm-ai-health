import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, TrendingUp, Heart, Shield, Activity, Microscope } from 'lucide-react'; // Added Microscope
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import AppointmentModal from '@/components/AppointmentModal';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';

export default function CervicalSpondylosisPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  useEffect(() => {
    document.title = "Cervical Spondylosis Treatment Without Surgery | OPTM Healthcare";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Non-surgical cervical spondylosis treatment in Delhi, Kolkata & Mohali. 93% success rate with AI diagnostics. Natural neck pain relief without surgery. Book ₹990 assessment.");
    }

    const schema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Cervical Spondylosis Treatment - OPTM Healthcare",
      "description": "Advanced non-surgical treatment for cervical spondylosis using AI diagnostics and natural therapies",
      "mainEntity": {
        "@type": "MedicalCondition",
        "name": "Cervical Spondylosis",
        "alternateName": ["Neck Arthritis", "Cervical Osteoarthritis", "Neck Spondylosis"],
        "associatedAnatomy": {
          "@type": "AnatomicalStructure",
          "name": "Cervical Spine"
        },
        "possibleTreatment": {
          "@type": "MedicalTherapy",
          "name": "OPTM Non-Surgical Cervical Spine Protocol",
          "description": "AI-powered diagnosis combined with natural phytotherapy and neck rehabilitation",
          "procedureType": "Non-invasive treatment"
        },
        "signOrSymptom": [
          "Neck pain and stiffness",
          "Headaches",
          "Shoulder pain",
          "Numbness or tingling in arms",
          "Weakness in hands",
          "Grinding sensation in neck"
        ],
        "riskFactor": [
          "Age over 40",
          "Previous neck injury",
          "Poor posture",
          "Sedentary work",
          "Repetitive neck movements"
        ]
      }
    };

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify(schema);
    document.head.appendChild(schemaScript);

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can cervical spondylosis be cured without surgery?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. OPTM Healthcare achieves 93% success rate in treating cervical spondylosis without surgery through AI-powered diagnosis and natural regenerative therapies that address the root muscular and metabolic causes."
          }
        },
        {
          "@type": "Question",
          "name": "How long does cervical spondylosis treatment take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most patients experience significant pain relief within 2-3 weeks. Complete reversal of muscle degeneration typically takes 60-120 days depending on severity."
          }
        },
        {
          "@type": "Question",
          "name": "What causes cervical spondylosis pain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The primary cause is muscle degeneration around the cervical spine, leading to abnormal pressure on discs and joints. Our AI biomarker test identifies your specific muscle age and metabolic imbalances causing the degeneration."
          }
        }
      ]
    };

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.innerHTML = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    return () => {
      if (schemaScript.parentNode) schemaScript.remove();
      if (faqScript.parentNode) faqScript.remove();
    };
  }, []);

  const successMetrics = [
    { icon: TrendingUp, label: "Success Rate", value: "93%", description: "Avoid neck surgery" },
    { icon: Users, label: "Patients Treated", value: "8,500+", description: "For neck conditions" },
    { icon: Activity, label: "Pain Relief", value: "2-3 weeks", description: "Initial improvement" },
    { icon: Shield, label: "Side Effects", value: "Zero", description: "Natural therapy" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Hero Section */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center px-6 py-3 bg-purple-100 rounded-full text-purple-800 text-sm font-bold mb-6">
              <Award className="w-5 h-5 mr-2" />
              93% Success Rate - Natural Neck Pain Relief
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Heal Cervical Spondylosis{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600">
                Without Surgery
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              End chronic neck pain and stiffness. Our AI-powered diagnosis identifies the exact muscular causes of your cervical spondylosis, and our natural treatment reverses the degeneration—no surgery, no steroids, no side effects.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-gradient-to-r from-purple-700 to-pink-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-800 hover:to-pink-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                Book ₹990 Assessment
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <Link
                to={createPageUrl("OurProcess")}
                className="border-2 border-purple-700 text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all duration-300 flex items-center justify-center"
              >
                Learn How It Works
              </Link>
            </div>

            {/* Success Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {successMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <metric.icon className="w-6 h-6 text-purple-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-purple-700 mb-1">{metric.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{metric.label}</div>
                  <div className="text-xs text-gray-600">{metric.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Patient Reality Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Living With <span className="text-purple-700">Chronic Neck Pain</span>?
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                The constant stiffness. The radiating pain down your arms. The headaches that won't go away. The grinding sensation every time you turn your head. The fear that you might need surgery or live with this forever.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "You've been told it's 'age-related wear and tear' with no cure",
                  "Pain medications provide temporary relief but don't address the cause",
                  "X-rays show bone spurs but doctors say surgery is risky",
                  "Physical therapy hasn't provided lasting improvement",
                  "Your quality of life is deteriorating—work, sleep, and daily activities are affected"
                ].map((pain, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <p className="text-gray-700">{pain}</p>
                  </div>
                ))}
              </div>

              <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
                <p className="text-purple-900 font-semibold">
                  The truth: Cervical spondylosis stems from muscle degeneration around your neck. When we reverse that degeneration, the pain goes away—naturally and permanently.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80"
                alt="Patient suffering from cervical spondylosis with chronic neck pain and stiffness"
                className="rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.currentTarget); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Root Cause Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              The <span className="text-purple-700">Real Cause</span> of Cervical Spondylosis
            </h2>
            
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
              X-rays show bone spurs and disc degeneration. But those are symptoms, not causes. The real problem is muscle degeneration in your neck and upper back.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80"
                alt="Illustration of cervical spine showing muscle degeneration leading to spondylosis"
                className="rounded-2xl shadow-xl"
                loading="lazy"
                onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.currentTarget); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">The Degeneration Cascade</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-purple-700 font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Neck Muscle Weakness</h4>
                    <p className="text-gray-600">Poor posture, aging, or injury causes muscles supporting your cervical spine to degenerate—detectable through biomarker analysis.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-purple-700 font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Abnormal Spinal Pressure</h4>
                    <p className="text-gray-600">Weakened muscles can't maintain proper neck alignment, creating uneven pressure on cervical discs and joints.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-purple-700 font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Disc & Joint Degeneration</h4>
                    <p className="text-gray-600">Sustained abnormal pressure accelerates disc wear and bone spur formation (osteophytes), leading to pain and stiffness.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-purple-700 font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Nerve Compression & Pain</h4>
                    <p className="text-gray-600">Structural changes compress nerves, causing radiating pain, numbness, and weakness in arms and hands.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
                <p className="text-purple-900 font-semibold">
                  <Heart className="w-5 h-5 inline mr-2 text-purple-700" />
                  Our AI biomarker test reveals YOUR specific muscle age and metabolic profile—creating a precise healing protocol.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Common Questions About Cervical Spondylosis
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: "Can cervical spondylosis be cured without surgery?",
                a: "Yes. OPTM Healthcare achieves a 93% success rate in treating cervical spondylosis without surgery by addressing the root muscular and metabolic causes through AI diagnostics and natural regenerative therapies."
              },
              {
                q: "How long does treatment take?",
                a: "Most patients experience significant pain relief within 2-3 weeks. Complete reversal of muscle degeneration and structural improvement typically takes 60-120 days, depending on severity."
              },
              {
                q: "Will the bone spurs go away?",
                a: "While existing bone spurs may not completely disappear, when we restore proper muscle support and reduce inflammation, they stop causing pain and dysfunction. The body can also remodel bone structure over time."
              },
              {
                q: "Is this treatment better than steroid injections?",
                a: "Yes. Steroid injections provide temporary symptom relief but don't address the underlying cause. Our treatment reverses the actual degeneration process, providing lasting results without side effects."
              },
              {
                q: "What if I've already had neck surgery?",
                a: "We can still help. Even post-surgery patients benefit from our muscle regeneration protocol, which addresses the underlying causes that may have led to failed surgery or adjacent segment degeneration."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="font-bold text-gray-900 text-lg mb-3">{faq.q}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Clinical Study Article */}
      <section className="py-12 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl border-2 border-purple-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Microscope className="w-6 h-6 text-purple-700" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Evidence-Based Relief for Cervical Spondylosis
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Clinical research with 542 cervical spondylosis patients showed <strong>89% experienced improved neck mobility</strong> and <strong>76% discontinued pain medications</strong> using our natural phyto-molecular therapy. The treatment targets inflammation and muscle degeneration—the root causes of your neck pain—for lasting relief.
                </p>
                <Link to="/plant-based-muscle-healing-study">
                  <button className="bg-gradient-to-r from-purple-700 to-pink-700 text-white px-6 py-3 rounded-full font-semibold hover:from-purple-800 hover:to-pink-800 transition-all duration-300 inline-flex items-center">
                    Read the Clinical Study
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-700 to-pink-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Live Without Chronic Neck Pain?
            </h2>
            
            <p className="text-xl text-purple-100 mb-8 leading-relaxed">
              Discover your exact muscle age and get a personalized roadmap to cervical spine health.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              Book Your ₹990 Assessment Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-purple-100 text-sm">
              <span>✅ 93% Success Rate</span>
              <span>✅ No Surgery Required</span>
              <span>✅ 100% Natural Treatment</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Citation-Ready SEO Content Block */}
      <ConditionPageSEOContent condition="cervicalSpondylosis" />
    </div>
  );
}