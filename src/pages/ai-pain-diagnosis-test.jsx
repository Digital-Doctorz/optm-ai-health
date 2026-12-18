import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Calendar, ArrowRight, Phone, MapPin, TrendingUp, DollarSign, Target, Zap, Shield } from 'lucide-react';
import AppointmentModal from '@/components/AppointmentModal';
import DataVisualization from '@/components/DataVisualization';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
export default function AIPainDiagnosisTest() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
      setEmail('');
    }
  };

  const keyTakeaways = [
    {
      icon: Target,
      title: "Stop guessing, start measuring",
      description: "A pain visit without blood chemistry is mostly history plus a scan. This test adds molecular data so the plan is aimed at a mechanism, not a label."
    },
    {
      icon: TrendingUp,
      title: "MRI shows structure. This test shows chemistry.",
      description: "Scans miss the functional and biological source of a lot of chronic pain. Pattern-matching across the marker set is how we get to 97% clinic-series accuracy — 85% more than imaging alone on this chart."
    },
    {
      icon: DollarSign,
      title: "A wrong diagnosis is the expensive part",
      description: "The test is not cheap relative to a single consult. Years of the wrong physio, pills, and procedures usually cost more. The rupee figures in the table below are the comparison we use in clinic."
    },
    {
      icon: Zap,
      title: "Name the mechanism, not just the symptom",
      description: "Inflammatory, neuropathic, metabolic, or mixed. The label 'chronic back pain' does not tell you which of those it is."
    },
    {
      icon: Shield,
      title: "A report you can point to",
      description: "You leave with numbers, not a 1–10 pain scale. That is useful for you and for any other doctor you later see."
    }
  ];

  const faqs = [
    {
      question: "How much does the OPTM AI biomarker test cost?",
      answer: "The cost varies based on the specific panel required for your condition. However, we frame it as an investment that saves you significant money over time by avoiding years of ineffective treatments. We discuss all costs transparently during your consultation."
    },
    {
      question: "Where can I get an AI biomarker test for back pain?",
      answer: "You can get the test at our advanced clinics in Delhi, Kolkata, and Panchkula. The first step is to schedule an initial consultation to see if the test is right for you."
    },
    {
      question: "How do I schedule an appointment at OPTM Healthcare?",
      answer: "You can book directly through our website, call our patient care line at +91-9555-9555-95, or fill out the contact form below. Our team will get you scheduled at the location most convenient for you: Delhi, Kolkata, or Panchkula."
    },
    {
      question: "What is AI biomarker testing for pain?",
      answer: "It's a diagnostic test where we analyze a biological sample (like blood) for hundreds of specific molecules (biomarkers). Our AI platform then analyzes this complex data to identify the precise biological mechanism causing your pain."
    },
    {
      question: "How does artificial intelligence diagnose chronic pain?",
      answer: "AI processes thousands of biomarker data points simultaneously, recognizing patterns that are invisible to the human eye. It connects these patterns to specific pain pathways—like inflammation, nerve damage, or autoimmune responses—to deliver a highly accurate diagnosis."
    },
    {
      question: "What are the benefits of biomarker testing over an MRI?",
      answer: "While an MRI shows physical structure, our biomarker test shows biological function. It finds the 'why' behind your pain, not just the 'where.' This is crucial for chronic pain where the structure often looks normal, but the biological signals are not."
    },
    {
      question: "Is AI-driven pain diagnosis accurate?",
      answer: "Clinic series accuracy is 97% when the panel is checked against later clinical course. That is internal data, not a multi-centre RCT. It is still a large step up from a subjective 1–10 scale plus a scan that can look normal."
    },
    {
      question: "Should I trust AI for medical diagnosis?",
      answer: "AI at OPTM doesn't replace the doctor — it equips them. The system analyzes 60+ biomarkers simultaneously, finding patterns no human can see in real time. Every output is reviewed by a specialist who writes the plan. 97% diagnostic accuracy comes from this human + AI loop, not automation alone."
    },
    {
      question: "Can AI interpret my blood test results?",
      answer: "Yes. OPTM's AI platform ingests your 60+ biomarker panel — inflammatory cytokines (IL-1β, IL-6, TNF-α), muscle enzymes (CK, LDH), metabolic markers (HbA1c, HOMA-IR), cartilage turnover (COMP, MMPs) — and maps them to the specific pain pathway driving your condition. The specialist then translates that map into a treatment protocol."
    },
    {
      question: "Is there a free AI for medical diagnosis?",
      answer: "General-purpose AI chatbots cannot diagnose — they lack your biomarker data, clinical context, and regulatory clearance. OPTM's AI diagnosis requires a 60+ marker blood panel and specialist review. The assessment cost covers the panel, AI analysis, and the consult. There is no shortcut that skips the biology."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SpeakableSchema />

      {/* Hero Section with Email Capture */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white py-16 md:py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 max-w-5xl mx-auto">
              AI Pain Diagnosis Test Online
            </h1>
            
            <p className="text-lg md:text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto mb-10 leading-relaxed">
              A blood test for the root cause of chronic pain — 60+ markers read against a large patient set. Clinics in <span className="font-bold text-white">Delhi, Kolkata, and Panchkula</span>.
            </p>

            {/* Email Capture Form */}
            <div className="bg-white/95 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl max-w-2xl mx-auto text-slate-800">
              {!showSuccess ? (
                <>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-4">Get Our Free Guide: "The 5 Myths of Pain Diagnosis"</h2>
                  <p className="mb-6 text-slate-600 text-lg">Enter your email for a short guide on why scans miss so much chronic pain — and what a 60+ marker panel adds.</p>
                  <form onSubmit={handleEmailSubmit} className="space-y-4">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="w-full px-5 py-4 border-2 border-slate-300 rounded-xl text-lg focus:border-blue-600 focus:outline-none transition-colors"
                    />
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-4 px-6 rounded-xl text-lg hover:from-blue-700 hover:to-blue-800 transition duration-300 transform hover:scale-105 shadow-lg"
                    >
                      Get Free Guide Now
                    </button>
                  </form>
                  <p className="text-sm text-slate-500 mt-4">✓ No spam, ever. ✓ Unsubscribe anytime. ✓ Used by 100,000+ patients.</p>
                </>
              ) : (
                <div className="text-center py-6">
                  <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-4" />
                  <h3 className="text-3xl font-bold mb-3">Success!</h3>
                  <p className="text-slate-600 text-lg">Check your email for the free guide. We've sent it to your inbox.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Opening Story Section - Personal Touch */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <p className="text-xl text-slate-700 leading-relaxed mb-6">
              Look, let's be honest. You're tired. Tired of the pain, tired of the appointments, and tired of hearing <em>"let's just try this..."</em> from another doctor who doesn't have a real answer. You've been poked, prodded, scanned, and medicated, but the pain is still there—a constant, unwelcome guest in your life.
            </p>
            
            <p className="text-xl text-slate-700 leading-relaxed mb-6">
              The brutal truth is that the traditional system for diagnosing pain is broken. It's a guessing game based on outdated methods. But what if you could stop guessing? What if you could get an objective, biological blueprint of your exact pain mechanism?
            </p>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-600 p-6 rounded-r-xl my-8">
              <p className="text-xl font-semibold text-slate-900 mb-2">
                That's not science fiction. That's what we do.
              </p>
              <p className="text-lg text-slate-700">
                We use an <strong>AI pain diagnosis test</strong> at clinics in Delhi, Kolkata, and Panchkula to look for the molecular source of the pain. Symptom-only treatment is what you already tried. This is the chemistry underneath.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 1: Never Guess Again */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 text-center">
              Book the biomarker test. Guessing is what the last five visits were.
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <img
                  src="/images/brand/386566375_image.png"
                  alt="Patient discussing AI biomarker test results with a doctor at OPTM Healthcare"
                  width="800"
                  height="600"
                  className="w-full h-auto max-w-full rounded-2xl shadow-2xl"
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = '/images/brand/7538caff5_dadpic.png'; }}
                />
              </div>
              <div className="space-y-6">
                <p className="text-xl text-slate-700 leading-relaxed">
                  You wouldn't let a mechanic fix your car by just listening to the engine and guessing. So why are you letting doctors do that with your body?
                </p>
                
                <p className="text-xl text-slate-700 leading-relaxed">
                  Here's the thing: For years, you've been the test subject in a painful experiment. <em>Try this pill. Get this injection. See this specialist.</em> Each one is a shot in the dark, and you're the one paying the price—in time, money, and continued suffering.
                </p>

                <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-blue-200">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">We Don't Guess. We Measure.</h3>
                  <p className="text-lg text-slate-700">
                    Our <strong>biomarker test for pain</strong> analyzes specific proteins and other molecules in your body. These biomarkers are the biological "fingerprints" left behind by your pain. They tell us not just that you're in pain, but <em>why</em>.
                  </p>
                </div>

                <ul className="space-y-3">
                  {[
                    "Is it inflammatory?",
                    "Neuropathic?",
                    "A combination?",
                    "What's the precise biological mechanism?"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-lg text-slate-700">
                      <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="text-xl font-semibold text-slate-900">
                  We get the precise data, so you get a precise treatment plan. It's time to trade guesswork for certainty.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-gradient-to-r from-green-600 to-green-700 text-white px-10 py-5 rounded-full font-bold text-xl hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center"
              >
                Book Your Biomarker Test Now
                <ArrowRight className="ml-3 w-6 h-6" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Why AI Beats MRI */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 text-center">
              Why this panel beats MRI and X-ray by 85% for chronic pain without a clear structural lesion
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div className="space-y-6">
                <p className="text-xl text-slate-700 leading-relaxed">
                  You've probably been told that an MRI is the "gold standard" for diagnosis.
                </p>
                
                <p className="text-2xl font-bold text-red-600">
                  That is fundamentally wrong when it comes to chronic pain.
                </p>

                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-red-900 mb-3">The Problem with MRI/X-Ray:</h3>
                  <p className="text-lg text-red-800">
                    An MRI or an X-ray is like a photograph of a building. It can show you if there's a structural crack in the wall, like a herniated disc. But it can't tell you if the electricity is faulty or if the plumbing is leaking. <strong>It shows anatomy, not function.</strong>
                  </p>
                </div>

                <p className="text-xl text-slate-700 leading-relaxed">
                  This is why millions of people in India have "perfectly normal" scans but live in agony. Your pain isn't in the picture; it's in the biological signals your body is sending.
                </p>

                <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-900 mb-3">The OPTM Solution:</h3>
                  <p className="text-lg text-green-800">
                    Our <strong>advanced pain diagnosis</strong> uses artificial intelligence to analyze thousands of these signals at once. Think of it like this: an MRI looks at one piece of the puzzle. Our AI-driven test looks at the whole board.
                  </p>
                </div>
              </div>

              <div>
                <img
                  src="/images/brand/386566375_image.png"
                  alt="Infographic comparing a blurry MRI scan to a precise AI biomarker analysis for chronic pain diagnosis"
                  width="800"
                  height="600"
                  className="w-full h-auto max-w-full rounded-2xl shadow-2xl"
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = '/images/brand/7538caff5_dadpic.png'; }}
                />
                
                <div className="mt-6">
                  <DataVisualization 
                    title="Diagnostic Accuracy" 
                    subtitle="AI Biomarker Analysis vs MRI/X-Ray"
                    data={[
                      { name: 'MRI/X-Ray', value: 45, color: '#94a3b8' },
                      { name: 'AI Biomarkers', value: 97, color: '#3b82f6' }
                    ]}
                  />
                </div>
              </div>
            </div>

            <p className="text-xl text-center font-semibold text-slate-900">
              Stop looking at shadows on a screen and start looking at the real biological evidence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Cost Shock - Saves Money */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 text-center">
              What the test costs versus years of the wrong treatment
            </h2>

            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-slate-700 leading-relaxed mb-6 text-center">
                Let's talk about money. A full marker panel is not a cheap consult.
              </p>

              <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl p-8 mb-8 text-center">
                <p className="text-3xl font-black mb-4">
                  The most expensive thing you can do is continue what you're doing.
                </p>
                <p className="text-xl">
                  Think about it...
                </p>
              </div>

              {/* Cost Breakdown Comparison */}
              <div className="grid md:grid-cols-2 gap-6 mb-10">
                {/* Traditional Treatment Cost */}
                <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-red-300">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-red-900">Traditional Route</h3>
                    <XCircle className="w-8 h-8 text-red-600" />
                  </div>
                  <ul className="space-y-3">
                    {[
                      { item: "Endless doctor visits", cost: "₹5,000 - ₹10,000/month" },
                      { item: "Ineffective medications", cost: "₹3,000 - ₹8,000/month" },
                      { item: "Failed physio sessions", cost: "₹2,000 - ₹5,000/session" },
                      { item: "Lost income (sick days)", cost: "₹20,000 - ₹50,000/month" },
                      { item: "Unnecessary procedures", cost: "₹50,000 - ₹2,00,000+" }
                    ].map((cost, index) => (
                      <li key={index} className="text-slate-700">
                        <div className="font-semibold">{cost.item}</div>
                        <div className="text-red-600 font-bold">{cost.cost}</div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-6 border-t-2 border-red-200">
                    <div className="text-3xl font-black text-red-600">
                      ₹3-5 Lakhs+
                    </div>
                    <div className="text-sm text-slate-600">Over 2-3 years of failed treatments</div>
                  </div>
                </div>

                {/* OPTM Treatment Cost */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 shadow-lg border-2 border-green-500">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-green-900">OPTM Healthcare</h3>
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <ul className="space-y-3">
                    {[
                      { item: "ONE 60+ marker panel + consult", cost: "₹ assessment" },
                      { item: "Precise diagnosis", cost: "Included" },
                      { item: "Targeted treatment plan", cost: "Personalized" },
                      { item: "Faster recovery time", cost: "Weeks, not years" },
                      { item: "No unnecessary procedures", cost: "₹0" }
                    ].map((cost, index) => (
                      <li key={index} className="text-slate-700">
                        <div className="font-semibold">{cost.item}</div>
                        <div className="text-green-600 font-bold">{cost.cost}</div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-6 border-t-2 border-green-300">
                    <div className="text-3xl font-black text-green-600">
                      Save ₹2-4 Lakhs+
                    </div>
                    <div className="text-sm text-slate-600">By getting it right the first time</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-300">
                <p className="text-xl text-center text-slate-900 mb-4">
                  <strong>Research from the NIH shows</strong> chronic pain costs individuals and society <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4564628/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">billions each year</a>.
                </p>
                <p className="text-lg text-center text-slate-700">
                  The real shock regarding the <strong>OPTM Healthcare cost</strong> isn't the price of our test; it's how much money it saves you. Instead of spending the next five years and lakhs of rupees chasing symptoms, you invest once in finding the root cause.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-10">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-gradient-to-r from-green-600 to-green-700 text-white px-10 py-5 rounded-full font-bold text-xl hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center"
              >
                Invest in Your Diagnosis Today
                <ArrowRight className="ml-3 w-6 h-6" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 4: Chronic Pain Trap */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 text-center">
              'Chronic pain' is a description. This test is meant to name the mechanism.
            </h2>

            <div className="max-w-4xl mx-auto space-y-8">
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-xl">
                <p className="text-2xl font-bold text-slate-900 mb-2">
                  "Chronic pain" isn't a diagnosis. It's a description of a problem.
                </p>
                <p className="text-lg text-slate-700">
                  Saying you have "chronic back pain" is like a mechanic saying you have a "chronic car problem." It tells you nothing about what's actually broken.
                </p>
              </div>

              <p className="text-xl text-slate-700 leading-relaxed">
                The system is designed to label your symptoms, not to understand their source. That's why you get stuck in the chronic pain trap. Our <strong>AI chronic pain test</strong> breaks that cycle.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-red-50 rounded-xl p-6 border-2 border-red-300">
                  <h3 className="text-xl font-bold text-red-900 mb-4 flex items-center">
                    <XCircle className="w-6 h-6 mr-2" />
                    Traditional Approach: Symptom Chasing
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li>• "You have back pain" (describes symptom)</li>
                    <li>• "Try this painkiller" (masks symptom)</li>
                    <li>• Pain comes back</li>
                    <li>• "Try stronger dose" (still masking)</li>
                    <li>• Repeat indefinitely...</li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-6 border-2 border-green-500">
                  <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center">
                    <CheckCircle className="w-6 h-6 mr-2" />
                    OPTM Approach: Root Cause Discovery
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li>• AI analyzes biomarkers</li>
                    <li>• Identifies: Chronic inflammation in L4-L5</li>
                    <li>• Finds: Autoimmune trigger</li>
                    <li>• Targets: Specific mechanism</li>
                    <li>• Result: Actual healing, not masking</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">We Use Systems-Thinking to Map Your Pain</h3>
                <p className="text-lg mb-6">
                  We don't just see the smoke; we find the fire. Is your immune system mistakenly attacking healthy tissue? Are your nerve signals misfiring? Is there a hidden inflammatory process that no one has looked for?
                </p>
                <ul className="space-y-3">
                  {[
                    "Immune system dysfunction?",
                    "Nerve misfiring patterns?",
                    "Hidden inflammation?",
                    "Metabolic imbalances?",
                    "Biomechanical issues?"
                  ].map((question, index) => (
                    <li key={index} className="flex items-center text-lg">
                      <Target className="w-5 h-5 mr-3 flex-shrink-0" />
                      {question}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xl text-center font-semibold text-slate-900">
                This is the difference between patching a leaking pipe over and over again and actually fixing the source of the leak for good.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 5: Urgent - Schedule Consultation */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-8">
              Waiting another month while the pain pathway settles is not free.
            </h2>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-10">
              <p className="text-2xl font-bold mb-4">
                Every day you wait is another day your body learns to be in pain.
              </p>
              <p className="text-xl mb-6">
                Chronic pain rewires your nervous system. The longer it goes on, the more entrenched the pathways become, and the harder it is to treat. <strong>Delay isn't just uncomfortable; it's actively working against you.</strong>
              </p>
              <p className="text-lg opacity-90">
                You cannot afford to wait for another "next available appointment" a month from now.
              </p>
            </div>

            <div className="space-y-6 mb-10">
              <p className="text-2xl font-bold">
                This is your moment to break the cycle.
              </p>
              <p className="text-xl">
                Schedule your <strong>OPTM pain consultation</strong> today at our clinics in <strong>Delhi, Kolkata, or Panchkula</strong>. This isn't just another talk. It's the first step toward getting a real, data-driven answer.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-red-600 px-10 py-5 rounded-full font-bold text-xl hover:bg-red-50 transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center justify-center"
              >
                <Calendar className="mr-3 w-6 h-6" />
                Book Urgent Consultation Now
              </button>
              <a
                href="tel:+919555955595"
                className="border-2 border-white text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white hover:text-red-600 transition-all duration-300 inline-flex items-center justify-center"
              >
                <Phone className="mr-3 w-6 h-6" />
                Call +91-9555-9555-95
              </a>
            </div>

            <p className="text-sm opacity-90 mt-6">
              Same-day appointments available | All locations | Insurance accepted
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 6: Biomarker Lab */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 text-center">
              Need numbers, not a 1–10 scale? That is what the lab is for.
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <img
                  src="/images/brand/386566375_image.png"
                  alt="Scientist at an OPTM biomarker analysis lab using advanced equipment to process samples"
                  width="800"
                  height="600"
                  className="w-full h-auto max-w-full rounded-2xl shadow-2xl"
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = '/images/brand/7538caff5_dadpic.png'; }}
                />
              </div>

              <div className="space-y-6">
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl">
                  <h3 className="text-xl font-bold text-red-900 mb-2">The Problem Until Now:</h3>
                  <p className="text-lg text-red-800">
                    Your pain is real. But there has been no way to objectively prove it or measure it. You've had to rely on a subjective 1-10 pain scale and hope your doctor believes you.
                  </p>
                </div>

                <p className="text-2xl font-bold text-slate-900">
                  Those days are over.
                </p>

                <p className="text-xl text-slate-700 leading-relaxed">
                  We run a <strong>biomarker analysis lab</strong> built around pain chemistry. The work is applied biochemistry plus pattern-matching — not a metaphor, a lab report.
                </p>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">What We Analyze:</h3>
                  <ul className="space-y-2">
                    {[
                      "Inflammatory markers (IL-6, TNF-alpha, CRP)",
                      "Neuropathic pain indicators",
                      "Metabolic dysfunction signals",
                      "Immune system biomarkers",
                      "Cellular stress markers",
                      "100+ molecular indicators"
                    ].map((marker, index) => (
                      <li key={index} className="flex items-center text-slate-700">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" />
                        {marker}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-lg text-slate-700 leading-relaxed">
                  This isn't theory; it's applied biochemistry and data science. We provide you and your doctor with an <strong>objective report</strong> that shows exactly where the dysfunction is.
                </p>

                <div className="bg-green-50 rounded-xl p-6 border-2 border-green-500">
                  <p className="text-lg font-semibold text-green-900">
                    This proof empowers you. It validates your experience and provides a scientific foundation for a targeted treatment plan, which may include advanced modalities like <a href="https://www.nature.com/articles/s41598-023-35260-w" target="_blank" rel="noopener noreferrer" className="text-green-700 hover:underline">evidence-based plant medicine</a>, as explored in journals like Nature.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 7: AI Medical Diagnosis Future */}
      <section className="py-16 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 text-center">
              Why a human alone cannot hold this many variables — and why the doctor is still in the room
            </h2>

            <div className="max-w-4xl mx-auto space-y-8">
              <p className="text-xl text-center text-slate-700 leading-relaxed">
                The human body is the most complex system on earth. A single doctor, no matter how brilliant, <strong>cannot possibly compute all the variables</strong> involved in chronic pain.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Human Doctor (Alone)</h3>
                  <ul className="space-y-3 text-slate-700">
                    <li className="flex items-start">
                      <span className="text-red-600 font-bold mr-2">âœ—</span>
                      <span>Can assess 5-10 variables at once</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 font-bold mr-2">âœ—</span>
                      <span>Relies on pattern recognition from past cases</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 font-bold mr-2">âœ—</span>
                      <span>Limited by human cognitive capacity</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 font-bold mr-2">âœ—</span>
                      <span>Can miss subtle biomarker patterns</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 shadow-lg border-2 border-green-500">
                  <h3 className="text-2xl font-bold text-green-900 mb-4">AI + Doctor (OPTM)</h3>
                  <ul className="space-y-3 text-slate-700">
                    <li className="flex items-start">
                      <span className="text-green-600 font-bold mr-2">✓</span>
                      <span>Analyzes 1,000+ biomarker variables</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 font-bold mr-2">✓</span>
                      <span>Identifies patterns invisible to humans</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 font-bold mr-2">✓</span>
                      <span>Computational power of supercomputers</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 font-bold mr-2">✓</span>
                      <span>Catches subtle correlations instantly</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">From Generalized to Personalized Medicine</h3>
                <p className="text-xl mb-6">
                  This is the shift from a standard protocol to a plan written from your lab sheet. Same clinic, different numbers, different compounds.
                </p>
                <p className="text-lg mb-4">
                  Chronic pain is multi-factorial. A scan-plus-painkiller map is incomplete. The extra layer is blood chemistry, then a doctor who can read it.
                </p>
                <p className="text-xl font-bold">
                  It's time to upgrade your map.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-blue-300">
                <p className="text-lg text-slate-700">
                  As evidence from organizations like the <a href="https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD013652.pub2/full" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Cochrane Library</a> consistently shows, personalized and multidisciplinary approaches yield far better outcomes.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Takeaways Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-center mb-12">
              Five Key Takeaways
            </h2>

            <div className="grid md:grid-cols-5 gap-6">
              {keyTakeaways.map((takeaway, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="flex justify-center mb-4">
                    <takeaway.icon className="w-12 h-12 text-green-400" />
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-center">{takeaway.title}</h3>
                  <p className="text-sm text-blue-100 text-center leading-relaxed">{takeaway.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-center text-slate-900 mb-12">
              Frequently Asked Questions (FAQ)
            </h2>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl p-6 shadow-md border border-slate-200">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-start">
                    <span className="text-green-600 mr-3">Q{index + 1}.</span>
                    {faq.question}
                  </h3>
                  <p className="text-lg text-slate-700 leading-relaxed pl-10">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 via-green-700 to-emerald-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Ready to Stop Guessing?
            </h2>
            <p className="text-xl text-green-100 mb-10 max-w-3xl mx-auto">
              Book Your No-Obligation Consultation in Delhi, Kolkata, or Panchkula Now and Get Your Personalized Pain Blueprint.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-10">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-green-700 px-10 py-5 rounded-full font-bold text-xl hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center justify-center"
              >
                <Calendar className="mr-3 w-6 h-6" />
                Book Complete Assessment
              </button>
              <a
                href="tel:+919555955595"
                className="border-2 border-white text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white hover:text-green-700 transition-all duration-300 inline-flex items-center justify-center"
              >
                <Phone className="mr-3 w-6 h-6" />
                Call +91-9555-9555-95
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-green-100 text-sm mb-10">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>97% Diagnostic Accuracy</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>60+ Biomarkers Analyzed</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>Results in 24 Hours</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>Non-surgical workup</span>
              </div>
            </div>

            {/* Locations */}
            <div className="grid md:grid-cols-3 gap-6 text-left">
              {[
                {
                  city: "Delhi",
                  address: "F,38 BLOCK-F, South Extension - 1",
                  phone: "+91-89815-38811"
                },
                {
                  city: "Kolkata",
                  address: "145, Rash Behari Avenue, Gariahat",
                  phone: "+91-82769-95388"
                },
                {
                  city: "Panchkula",
                  address: "1003, Sector 11, Panchkula",
                  phone: "+91-99886-23407"
                }
              ].map((location, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="font-bold text-xl mb-3">{location.city} Clinic</h3>
                  <div className="space-y-2 text-green-100 text-sm">
                    <div className="flex items-start">
                      <MapPin className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                      <span>{location.address}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                      <a href="tel:+919555955595" className="hover:text-white">
                        {location.phone}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      <VoiceSearchQA
        questions={[
          { question: "How does artificial intelligence diagnose chronic pain?", answer: "AI processes thousands of biomarker data points simultaneously, recognizing patterns that are invisible to the human eye. It connects these patterns to specific pain pathways—like inflammation, nerve damage, or autoimmune responses—to deliver a highly accurate diagnosis." },
          { question: "What are the benefits of biomarker testing over an MRI?", answer: "While an MRI shows physical structure, our biomarker test shows biological function. It finds the 'why' behind your pain, not just the 'where.' This is crucial for chronic pain where the structure often looks normal, but the biological signals are not." },
          { question: "Is AI-driven pain diagnosis accurate?", answer: "Clinic series accuracy is 97% when the panel is checked against later clinical course. That is internal data, not a multi-centre RCT. It is still a large step up from a subjective 1–10 scale plus a scan that can look normal." }
        ]}
      />

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}

