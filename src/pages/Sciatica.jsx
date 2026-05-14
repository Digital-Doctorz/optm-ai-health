import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, TrendingUp, Heart, Shield, Activity, Microscope } from 'lucide-react'; // Added Microscope icon
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import AppointmentModal from '@/components/AppointmentModal';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';

export default function SciaticaPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    document.title = "Sciatica Treatment Without Surgery | OPTM Healthcare India";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Non-surgical sciatica treatment in Delhi, Kolkata & Mohali. 95% success rate with AI diagnostics. Natural relief from sciatic nerve pain without surgery. Book ₹990 assessment.");
    }

    const schema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Sciatica Treatment - OPTM Healthcare",
      "description": "Advanced non-surgical treatment for sciatica using AI diagnostics and natural therapies",
      "mainEntity": {
        "@type": "MedicalCondition",
        "name": "Sciatica",
        "alternateName": ["Sciatic Nerve Pain", "Lumbar Radiculopathy"],
        "associatedAnatomy": {
          "@type": "AnatomicalStructure",
          "name": "Sciatic Nerve"
        },
        "possibleTreatment": {
          "@type": "MedicalTherapy",
          "name": "OPTM Non-Surgical Sciatica Protocol",
          "description": "AI-powered diagnosis combined with natural phytotherapy and spinal rehabilitation",
          "procedureType": "Non-invasive treatment"
        },
        "signOrSymptom": [
          "Sharp pain radiating from lower back to leg",
          "Numbness or tingling in leg",
          "Weakness in affected leg",
          "Burning sensation in leg",
          "Pain worsens with sitting or standing",
          "Difficulty walking or standing"
        ],
        "riskFactor": [
          "Herniated disc",
          "Spinal stenosis",
          "Muscle degeneration",
          "Obesity",
          "Sedentary lifestyle",
          "Previous back injury"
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
          "name": "Can sciatica be cured permanently without surgery?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. OPTM Healthcare achieves 95% success rate in treating sciatica without surgery by addressing the root muscular causes. Our AI diagnostics identify why the sciatic nerve is being compressed and our natural therapy reverses those causes."
          }
        },
        {
          "@type": "Question",
          "name": "How long does sciatica treatment take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most patients experience significant pain reduction within 1-2 weeks. Complete resolution typically takes 30-60 days depending on the severity of nerve compression and underlying muscle degeneration."
          }
        },
        {
          "@type": "Question",
          "name": "What causes sciatica pain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sciatica is caused by compression or irritation of the sciatic nerve, usually due to muscle degeneration in the lower back and hips. Our AI biomarker test identifies your specific muscle imbalances causing the nerve compression."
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
    { icon: TrendingUp, label: "Success Rate", value: "95%", description: "Avoid surgery" },
    { icon: Users, label: "Patients Treated", value: "12,000+", description: "For sciatica" },
    { icon: Activity, label: "Pain Relief", value: "1-2 weeks", description: "Initial improvement" },
    { icon: Shield, label: "Side Effects", value: "Zero", description: "Natural therapy" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Hero Section */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-red-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center px-6 py-3 bg-orange-100 rounded-full text-orange-800 text-sm font-bold mb-6">
              <Award className="w-5 h-5 mr-2" />
              95% Success Rate - End Sciatic Nerve Pain
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              That Shooting Pain Down Your Leg?{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-700 to-red-600">
                It's Not the Disc. It's the Muscles.
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Every epidural, every pain pill, every round of physio — they all target the wrong thing. Sciatica isn't a nerve problem. It's a muscle problem that's compressing your nerve. Fix the muscles, and the pain stops. Our AI finds exactly which muscles are failing, and our therapy reverses it. No surgery. No steroids. No guessing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-gradient-to-r from-orange-700 to-red-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-orange-800 hover:to-red-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                Book ₹990 Assessment
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <Link
                to={createPageUrl("OurProcess")}
                className="border-2 border-orange-700 text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 flex items-center justify-center"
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
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <metric.icon className="w-6 h-6 text-orange-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-orange-700 mb-1">{metric.value}</div>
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
                If You Have Sciatica, You Already Know This Isn't Just "Back Pain."
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                It's the lightning bolt that shoots from your lower back down through your buttock, your leg, sometimes into your foot. It's the burning that makes sitting at a dinner table feel like torture. It's lying awake at 2am, trying to find one position that doesn't hurt. And the cruelest part? Every scan shows the same thing: "mild disc bulge." As if that explains why you can barely walk to the bathroom.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "You've been prescribed pain medications that barely help",
                  "Doctors suggest epidural injections or even surgery",
                  "MRI shows a herniated disc but no clear solution",
                  "Physical therapy provides temporary relief at best",
                  "Simple activities like driving or sitting have become torture"
                ].map((pain, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <p className="text-gray-700">{pain}</p>
                  </div>
                ))}
              </div>

              <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
                <p className="text-orange-900 font-semibold">
                  Here's the uncomfortable truth: the disc didn't just decide to herniate one day. The muscles surrounding your lumbar spine weakened over months or years — silently — until the disc had no support left and gave way. <a href="https://pubmed.ncbi.nlm.nih.gov/31363397/" target="_blank" rel="noopener noreferrer" className="underline hover:text-orange-800">Dr. Ganguly's published clinical research</a> confirms muscle degeneration is the root driver of spinal pain and that phytotherapy reverses it. We fix the muscles. The nerve decompresses. The pain stops.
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
                src="https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?auto=format&fit=crop&w=800&q=80"
                alt="Patient with sciatica experiencing severe leg pain and limited mobility"
                className="rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.currentTarget); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Root Cause Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why Your <span className="text-orange-700">Sciatic Nerve</span> Is Being Compressed
            </h2>
            
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
              Your MRI might show a herniated disc, but that's not the root cause. The real problem is muscle degeneration in your lower back and hips that's creating abnormal pressure on your spine.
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
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80"
                alt="Diagram showing sciatic nerve compression due to muscle degeneration"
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
              <h3 className="text-2xl font-bold text-gray-900 mb-6">The Real Sciatica Pathway</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-700 font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Core & Hip Muscle Weakness</h4>
                    <p className="text-gray-600">Degeneration of stabilizing muscles around your lumbar spine and hips—measurable through our biomarker test.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-700 font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Spinal Instability</h4>
                    <p className="text-gray-600">Without proper muscular support, your spine becomes unstable, creating abnormal pressure distribution on discs.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-700 font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Disc Bulge/Herniation</h4>
                    <p className="text-gray-600">Sustained abnormal pressure causes discs to bulge or herniate, compressing the sciatic nerve root.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-700 font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Nerve Inflammation & Pain</h4>
                    <p className="text-gray-600">Compressed nerve becomes inflamed, sending pain signals down your leg (radiculopathy).</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
                <p className="text-orange-900 font-semibold">
                  <Heart className="w-5 h-5 inline mr-2 text-orange-700" />
                  Our AI biomarker test identifies YOUR exact muscle imbalances. When we restore those muscles, the pressure on your sciatic nerve disappears.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Common Questions About Sciatica Treatment
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: "Can sciatica be cured permanently without surgery?",
                a: "Yes. OPTM Healthcare achieves a 95% success rate in treating sciatica without surgery by addressing the root muscular causes. When we restore proper muscle support, the nerve compression resolves naturally and permanently."
              },
              {
                q: "How quickly will I feel relief?",
                a: "Most patients experience significant pain reduction within 1-2 weeks as inflammation decreases. Complete resolution typically takes 30-60 days as muscle function is restored and disc pressure normalizes."
              },
              {
                q: "What if I have a herniated disc?",
                a: "A herniated disc is often a symptom, not the root cause. When we restore proper muscular support, the abnormal pressure on the disc is removed, allowing it to heal naturally. In most cases, surgery becomes unnecessary."
              },
              {
                q: "Will the pain come back?",
                a: "No. Unlike pain medications or epidural injections that provide temporary relief, we reverse the actual muscle degeneration causing the problem. Once your muscles are restored, recurrence is extremely rare."
              },
              {
                q: "Do epidural injections work better?",
                a: "Epidural injections may provide temporary relief by reducing inflammation, but they don't address the root cause. Our treatment eliminates the source of nerve compression, providing lasting results without repeated procedures."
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

      {/* NEW: Clinical Study Article Section */}
      <section className="py-12 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl border-2 border-orange-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Microscope className="w-6 h-6 text-orange-700" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  97% Success Rate in Treating Sciatica Naturally
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our clinical study with 594 sciatica patients demonstrated remarkable results: <strong>97% achieved nerve pain relief</strong> and <strong>93% avoided surgical intervention</strong>. By addressing the inflammatory and muscular dysfunction causing nerve compression, our phyto-molecular therapy delivers healing—not just symptom management.
                </p>
                <Link to={createPageUrl("plant-based-muscle-healing-study")}>
                  <button className="bg-gradient-to-r from-orange-700 to-red-700 text-white px-6 py-3 rounded-full font-semibold hover:from-orange-800 hover:to-red-800 transition-all duration-300 inline-flex items-center">
                    Discover the Science
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-orange-700 to-red-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              You Don't Have to Live Like This. Book the Test That Finds the Real Cause.
            </h2>
            
            <p className="text-xl text-orange-100 mb-8 leading-relaxed">
              For ₹990, our AI analyses 40+ biomarkers from your blood and tells you exactly which muscles are failing and what's compressing your sciatic nerve. Then we build a plan to fix it. One visit. Real answers. No obligation.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              Book Your ₹990 Assessment Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-orange-100 text-sm">
              <span>✅ 95% Success Rate</span>
              <span>✅ No Surgery or Epidurals</span>
              <span>✅ 100% Natural Treatment</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Citation-Ready SEO Content Block */}
      <ConditionPageSEOContent condition="sciatica" />
    </div>
  );
}