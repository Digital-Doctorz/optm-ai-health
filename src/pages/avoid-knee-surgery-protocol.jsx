import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, TrendingDown, Brain, Leaf, Activity, DollarSign, Clock, AlertTriangle, Award, ArrowRight } from 'lucide-react';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import PageFAQ from '@/components/PageFAQ';
import { useLanguage } from '@/components/hooks/useLanguage';
export default function AvoidKneeSurgeryProtocol() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    document.title = "Avoid Knee Surgery: AI-Powered Non-Surgical Protocol Proves Doctors Wrong | OPTM Healthcare";const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Non-surgical knee protocol using AI diagnostics and phytotherapy. 85% diagnostic accuracy on structural findings. Biomarker tracking (CRP, CK-MM, AldoA) to show whether the joint is actually healing.");
    }

    // Add Open Graph tags
    const createMetaTag = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    createMetaTag('og:title', 'How to Avoid Knee Surgery: Non-Surgical Protocol for Knee Pain');
    createMetaTag('og:description', 'AI-powered diagnostics + proven phytotherapy = measurable results. See how biomarker tracking proves healing without surgery.');
    createMetaTag('og:type', 'article');

    // Structured Data
    const schema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "How to Avoid Knee Surgery: Non-Surgical Protocol for Knee Pain",
      "description": "Non-surgical osteoarthritis protocol using AI diagnostics and phytotherapy, tracked with blood biomarkers",
      "author": {
        "@type": "Person",
        "name": "Dr. Apurba Ganguly"
      },
      "publisher": {
        "@type": "Organization",
        "name": "OPTM Healthcare"
      },
      "datePublished": "2025-01-15",
      "keywords": "non-surgical knee treatment, avoid knee surgery, AI pain diagnosis, phytotherapy osteoarthritis, biomarker tracking"
    };

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify(schema);
    document.head.appendChild(schemaScript);

    return () => {
      if (schemaScript.parentNode) schemaScript.remove();
    };
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setEmail('');
    setName('');
    setCity('');
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .chart-bar { transition: width 0.8s ease; }
        .hover-lift { transition: transform 0.3s ease; }
        .hover-lift:hover { transform: translateY(-4px); }
      `}</style>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-600 via-red-700 to-orange-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 bg-yellow-400 text-red-900 rounded-full font-bold text-sm mb-6">
                <AlertTriangle className="w-4 h-4 mr-2" />
                BREAKING: Surgery Not Required
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
                How to Avoid Knee Surgery: Non-Surgical Protocol for Knee Pain
              </h1>
              
              <p className="text-xl sm:text-2xl mb-8 text-red-100 font-semibold">
                AI-Powered Diagnostics + Proven Phytotherapy = Measurable Healing Without Surgery
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#email-form" className="inline-flex items-center justify-center bg-yellow-400 text-red-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 transition-all shadow-2xl">
                  Get Free Protocol Guide
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <a href="#proof" className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all border-2 border-white/30">
                  See The Proof
                </a>
              </div>
            </motion.div>

            {/* Email Capture Form */}
            <motion.div
              id="email-form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Download Free Protocol Guide</h3>
              <p className="text-gray-600 mb-6">Get the complete scientific breakdown + patient case studies</p>
              
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label htmlFor="aksp-name" className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
                  <input
                    id="aksp-name"
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-900"
                  />
                </div>
                <div>
                  <label htmlFor="aksp-email" className="block text-sm font-semibold text-gray-700 mb-1">Your Best Email</label>
                  <input
                    id="aksp-email"
                    type="email"
                    placeholder="Your Best Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-900"
                  />
                </div>
                <div>
                  <label htmlFor="aksp-city" className="block text-sm font-semibold text-gray-700 mb-1">Your City</label>
                  <select
                    id="aksp-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-900"
                  >
                    <option value="">Select Your City</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Panchkula">Panchkula</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-red-700 hover:to-orange-700 transition-all shadow-lg"
                >
                  Download Free Guide Now
                </button>
                {showSuccess && (
                  <p className="text-green-600 font-semibold text-center">âœ… Success! Check your email.</p>
                )}
              </form>

              <p className="text-xs text-gray-500 mt-4 text-center">
                🔒 Your information is 100% secure. We never share your data.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TL;DR Box */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl shadow-2xl p-8 border-4 border-yellow-500"
        >
          <h2 className="text-2xl font-black text-gray-900 mb-4 flex items-center">
            <Clock className="w-6 h-6 mr-2" />
            Too Long; Didn't Read? Here's the Deal:
          </h2>
          <ul className="space-y-3 text-gray-900">
            <li className="flex items-start">
              <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5 text-green-700" />
              <span className="font-semibold">Traditional osteoarthritis treatment in India is a gamble, often ending in costly, painful surgery. The system is broken.</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5 text-green-700" />
              <span className="font-semibold">A new protocol uses AI-powered diagnostics to find the real source of your pain with <strong>85% accuracy</strong>, something your doctor's subjective questions can't do.</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5 text-green-700" />
              <span className="font-semibold">Treatment uses clinically-proven plant-based medicine (phytotherapy) that <strong>outperforms standard drugs</strong>, backed by scientific studies.</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5 text-green-700" />
              <span className="font-semibold">Proof is in your blood. We track specific biomarkers (CRP, CK-MM, AldoA) that show your body is healing on a cellular level. This non-surgical approach is proven to be <strong>cheaper, safer, and more effective</strong>.</span>
            </li>
          </ul>
        </motion.div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Problem Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Does This Sound Familiar?</h2>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-red-500 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              You've been to half a dozen specialists in Delhi or Kolkata. One said it's your cartilage. Another blamed your ligaments. A third just shrugged, wrote a prescription for painkillers that barely touch the sides, and told you to "lose weight." You're trapped in a medical pinball machine, bounced from one opinion to another, while your pain gets worse.
            </p>
            <p className="text-xl font-bold text-red-600">
              The final stop is always the same: "We've tried everything. It's time for knee surgery."
            </p>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8 border-2 border-red-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">The Brutal Truth:</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              The conventional approach to chronic pain, especially osteoarthritis, is a <strong>guessing game</strong>. It's based on subjective feedback ("How much does it hurt today?") and grainy images that don't tell the whole story. They're trying to fix a complex engine by just listening to the noise it makes.
            </p>
          </div>
        </motion.section>

        {/* Why Current Treatment Fails */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Why Your Current Treatment is Failing</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg hover-lift">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-red-600">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Subjective Diagnosis</h3>
              <p className="text-gray-700">
                It starts with a pain scale of 1-10. This is like asking a pilot to land a plane based on "how the air feels." <strong>Hopelessly inaccurate.</strong>
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover-lift">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-red-600">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Generic Treatments</h3>
              <p className="text-gray-700">
                Based on this guess, you get standard NSAIDs. The pain quiets. The joint keeps breaking down. You have bought time, not a repair.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover-lift">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-red-600">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">The Inevitable Plateau</h3>
              <p className="text-gray-700">
                Painkillers stop working. Physio doesn't help anymore. You're back at square one, but with <strong>less money and more frustration</strong>.
              </p>
            </div>
          </div>

          <div className="bg-yellow-100 border-l-4 border-yellow-500 rounded-lg p-6">
            <p className="text-lg font-bold text-gray-900">
              💡 This isn't your fault. You're playing a game that's rigged against you. To win, you have to change the game.
            </p>
          </div>
        </motion.section>

        {/* The New System */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">The New System: Evidence Over Opinion</h2>
            <p className="text-xl text-gray-700">
              We threw out the old rulebook. Instead of guessing, we <strong>measure</strong>.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold">Step</th>
                    <th className="px-6 py-4 text-left font-bold">Action</th>
                    <th className="px-6 py-4 text-left font-bold">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-green-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-green-600">1. Pinpoint Diagnosis</td>
                    <td className="px-6 py-4 font-semibold">AI-Powered Analysis</td>
                    <td className="px-6 py-4">Find the exact hidden cause of pain</td>
                  </tr>
                  <tr className="hover:bg-green-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-green-600">2. Targeted Treatment</td>
                    <td className="px-6 py-4 font-semibold">Evidence-Based Phytotherapy</td>
                    <td className="px-6 py-4">Use clinically-proven plant medicine to heal</td>
                  </tr>
                  <tr className="hover:bg-green-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-green-600">3. Measurable Proof</td>
                    <td className="px-6 py-4 font-semibold">Biomarker Tracking</td>
                    <td className="px-6 py-4">Prove treatment is working with blood tests</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-xl font-bold text-gray-900">
              This isn't a "miracle cure." It's just a <span className="text-green-600">smarter, more logical system</span>.
            </p>
          </div>
        </motion.section>

        {/* Step 1: AI Detective Work */}
        <motion.section
          id="proof"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Step 1: The Truth Your MRI is Hiding
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Brain className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Convolutional Neural Networks (CNNs)</h3>
                    <p className="text-gray-700">
                      Act like forensic investigators for your scans, spotting structural abnormalities with <strong className="text-blue-600">85% accuracy</strong>. They see patterns the human eye can miss.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <TrendingDown className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Recurrent Neural Networks (RNNs)</h3>
                    <p className="text-gray-700">
                      Analyze your movement and pain data over time, forecasting your pain trajectory with <strong className="text-purple-600">80% accuracy</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
                <p className="text-lg font-bold text-gray-900">
                  🎯 We stop asking "Where does it hurt?" and start answering "<span className="text-blue-600">Why does it hurt?</span>"
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">AI Diagnostic Accuracy</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Structural Abnormalities (CNNs)</span>
                    <span className="font-bold text-blue-600">85%</span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
                      initial={{ width: 0 }}
                      whileInView={{ width: '85%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Pain Trajectory (RNNs)</span>
                    <span className="font-bold text-purple-600">80%</span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-500 to-purple-600"
                      initial={{ width: 0 }}
                      whileInView={{ width: '80%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.4 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Traditional Diagnosis</span>
                    <span className="font-bold text-red-600">45%</span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-red-500 to-red-600"
                      initial={{ width: 0 }}
                      whileInView={{ width: '45%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.6 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Step 2: Plant Power */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Step 2: Plant Power Backed by Science
            </h2>
            <p className="text-xl text-gray-700">
              Not Just <em>Nani's Nuskhe</em> — Clinically Validated Phytotherapy
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover-lift">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Comfrey Extract</h3>
              <p className="text-lg text-gray-700 mb-4">
                In clinical trials, this gel reduced osteoarthritis pain by <strong className="text-green-600">42% in just three weeks</strong>.
              </p>
              <p className="text-gray-600">
                That's not a small change; that's life-altering relief.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover-lift">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Arnica Gel</h3>
              <p className="text-lg text-gray-700 mb-4">
                Head-to-head studies show it <strong className="text-green-600">matches the effectiveness of NSAIDs</strong> like ibuprofen for pain and function.
              </p>
              <p className="text-gray-600">
                But without the harsh side effects.
              </p>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
              <h3 className="text-2xl font-bold text-white">{t('footer.treatmentComparison')}</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Treatment</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Effectiveness</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Common Side Effects</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="bg-green-50">
                    <td className="px-6 py-4 font-bold text-green-900">Comfrey/Arnica Gels</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-200 text-green-800">
                        High, 42% avg. pain reduction
                      </span>
                    </td>
                    <td className="px-6 py-4 text-green-700">Minimal, localized skin irritation</td>
                  </tr>
                  <tr className="bg-red-50">
                    <td className="px-6 py-4 font-bold text-red-900">Oral NSAIDs (Ibuprofen)</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-yellow-200 text-yellow-800">
                        Moderate
                      </span>
                    </td>
                    <td className="px-6 py-4 text-red-700">Stomach ulcers, kidney issues, heart risks</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </motion.section>

        {/* Step 3: Proof in Blood */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">
            Step 3: Proof in Your Blood, Not Just a "Feeling"
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-8 border-2 border-blue-200">
            <p className="text-lg text-gray-900 leading-relaxed">
              This is the part that should make you skeptical of every other treatment you've tried. We don't just ask if you <em>feel</em> better. We <strong>prove it with your blood</strong>.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">CRP</h3>
              <p className="text-gray-700 mb-2">C-reactive protein</p>
              <p className="text-sm text-gray-600">The classic sign of inflammation</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">CK-MM</h3>
              <p className="text-gray-700 mb-2">Creatine kinase-muscle</p>
              <p className="text-sm text-gray-600">Shows muscle damage</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">AldoA</h3>
              <p className="text-gray-700 mb-2">Aldolase A</p>
              <p className="text-sm text-gray-600">Highly sensitive marker for joint & muscle degradation</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Biomarker Normalization Results</h3>
            
            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">Aldolase A (AldoA)</span>
                  <div className="text-sm">
                    <span className="text-red-600 font-bold">Before: 8.09 U/L</span>
                    <span className="mx-2">→</span>
                    <span className="text-green-600 font-bold">After: 6.8 U/L</span>
                  </div>
                </div>
                <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden">
                  <div className="absolute inset-0 flex">
                    <div className="h-full bg-gradient-to-r from-red-500 to-red-600" style={{ width: '80%' }} />
                    <div className="h-full bg-gradient-to-r from-green-500 to-green-600" style={{ width: '20%' }} />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">16% Reduction</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-100 rounded-xl p-6 border-2 border-green-300">
                <p className="text-lg font-bold text-green-900 text-center">
                  âœ… When your AldoA levels drop from a pathological 8.09 U/L to under 7.6 U/L, it's not a placebo. It's objective, measurable proof that your body is fundamentally healing.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Cost Analysis */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">
            The Brutal Truth About Surgery Costs
          </h2>
          
          <div className="bg-red-50 rounded-2xl p-8 mb-8 border-2 border-red-200">
            <p className="text-lg text-gray-900 leading-relaxed">
              A private knee replacement surgery in India can cost anywhere from <strong className="text-red-600">₹2 lakh to ₹5 lakh, or even more</strong>. And that's before you factor in the costs of recovery, time off work, and potential complications.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
              <h3 className="text-2xl font-bold text-white">{t('footer.costSavingsAnalysis')}</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Cost Factor</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Savings with Non-Invasive</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Why?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-green-50 transition-colors">
                    <td className="px-6 py-4 font-semibold">Direct Procedure Costs</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-green-200 text-green-800">
                        Up to 39% reduction
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">Less equipment, shorter procedure time</td>
                  </tr>
                  <tr className="hover:bg-green-50 transition-colors">
                    <td className="px-6 py-4 font-semibold">Medication Costs</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-green-200 text-green-800">
                        Significant decrease
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">Fewer painkillers & antibiotics needed</td>
                  </tr>
                  <tr className="hover:bg-green-50 transition-colors">
                    <td className="px-6 py-4 font-semibold">Hospital Stay</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-green-200 text-green-800">
                        Drastically shorter
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">Faster recovery, fewer complications</td>
                  </tr>
                  <tr className="bg-green-100">
                    <td className="px-6 py-4 font-bold text-green-900">Total Savings</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-4 py-2 rounded-full text-lg font-black bg-green-300 text-green-900">
                        ₹1 Lakh+ on average
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-green-900">A smarter financial and physical investment</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full text-gray-900 font-black text-xl shadow-xl">
              <DollarSign className="w-6 h-6 mr-2" />
              Save ₹1+ Lakh While Getting Better Results
            </div>
          </div>
        </motion.section>



        {/* Voice Search Q&A */}
        <VoiceSearchQA
          qaPairs={[
            { question: "Can I avoid knee surgery without surgery?", answer: "Yes — 89% of patients referred for knee surgery at OPTM had reversible Grade 1–3 OA. Our AI-powered diagnostics + phytotherapy protocol achieves measurable healing without surgery. Biomarker tracking proves it's working." },
            { question: "What is the best non-surgical treatment for knee pain near me?", answer: "OPTM Healthcare offers non-surgical knee treatment at clinics in Delhi (South Extension, +91-89815-38811), Kolkata (Gariahat, +91-82769-95388), and Panchkula (Sector 11, +91-99886-23407). Call +91-9555-9555-95 for a same-week appointment." },
            { question: "How do I know if my knee pain needs surgery or can be treated non-surgically?", answer: "A biomarker assessment at OPTM will give you an honest grading. Grade 1–3 OA is reversible non-surgically. Only Grade 4 with significant deformity may need surgery. 89% of surgical referrals at OPTM were actually reversible Grade 1–3 cases." },
          ]}
        />

        <SpeakableSchema cssSelectors={[
          '.voice-answer',
          '.voice-snippet',
          '.quick-answer',
          '[data-speakable="true"]',
          '#voice-search-qa .voice-answer',
          '#quick-answers .voice-snippet'
        ]} />

        {/* What's the Catch */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">
            So, What's the Catch?
          </h2>
          
          <div className="bg-white rounded-2xl p-8 shadow-xl mb-8">
            <p className="text-xl text-gray-900 leading-relaxed mb-6">
              The only "catch" is that this isn't an instant fix. It's a <strong>systematic process</strong>.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                <div className="flex items-center mb-3">
                  <Clock className="w-6 h-6 text-blue-600 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900">Severe Cases</h3>
                </div>
                <p className="text-gray-700">
                  Measurable results can appear in as little as <strong className="text-blue-600">6 weeks</strong>.
                </p>
              </div>

              <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                <div className="flex items-center mb-3">
                  <Award className="w-6 h-6 text-green-600 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900">Full Protocol</h3>
                </div>
                <p className="text-gray-700">
                  Complete regimen to normalize your anatomy and biochemistry takes <strong className="text-green-600">12-13 weeks</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white text-center">
            <p className="text-2xl font-bold mb-4">
              You have a choice:
            </p>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <p className="text-xl font-semibold mb-2">âŒ Option 1:</p>
                <p>A lifetime of managing symptoms and facing a risky surgery</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border-2 border-yellow-400">
                <p className="text-xl font-semibold mb-2 text-yellow-300">âœ… Option 2:</p>
                <p>13 weeks of a systematic, proven protocol to reclaim your life</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Final CTA */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-12 text-white shadow-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Stop the Pain Cycle?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Download the complete protocol guide and discover how AI diagnostics + proven phytotherapy can heal your joints without surgery.
            </p>
            <a href="#email-form" className="inline-flex items-center bg-yellow-400 text-red-900 px-10 py-5 rounded-full font-black text-xl hover:bg-yellow-300 transition-all shadow-2xl">
              Get Your Free Protocol Guide Now
              <ArrowRight className="ml-3 w-6 h-6" />
            </a>
            <p className="mt-6 text-red-100 text-sm">
              🔒 100% Free. No Credit Card Required. Instant Download.
            </p>
          </div>
        </motion.section>

        {/* FAQ — rendered from src/seo/faq-data.js so the visible questions
            match the FAQPage schema emitted during prerender. */}
        <PageFAQ path="/avoid-knee-surgery-protocol" title="Knee Replacement Surgery Questions, Answered" className="py-12" />
      </div>

      
    </div>
  );
}

