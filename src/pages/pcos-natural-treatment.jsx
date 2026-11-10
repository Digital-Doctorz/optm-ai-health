import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
export default function PCOSNaturalTreatmentDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Irregular or missed periods",
    "Excessive hair growth on face and body (hirsutism)",
    "Acne and oily skin",
    "Weight gain or difficulty losing weight",
    "Hair thinning or male-pattern baldness",
    "Skin darkening (acanthosis nigricans)",
    "Difficulty getting pregnant"
  ];

  const causes = [
    "Insulin resistance and metabolic dysfunction",
    "Hormonal imbalances affecting ovarian function",
    "Genetic predisposition and family history",
    "Chronic inflammation affecting hormone production",
    "Lifestyle factors including diet and stress",
    "Environmental toxins disrupting endocrine system"
  ];

  const optmApproach = [
    "Hormonal biomarker panel — not only an ultrasound of the ovaries",
    "Phytotherapy aimed at reproductive hormone balance",
    "Nutrition that improves insulin sensitivity",
    "Stress and cortisol work — Delhi workdays are part of this picture",
    "Lifestyle changes you can keep, not a two-week crash diet",
    "Anti-inflammatory plant compounds, not another OC pill as the whole plan"
  ];

  const whyChooseUs = [
    "89% success rate in restoring regular cycles",
    "No birth-control pill as the only answer",
    "We treat insulin and inflammation, not only the missing period",
    "Protocols built from your biomarkers",
    "Over 3,000 women treated",
    "A way to keep hormones steadier after cycles return"
  ];

  const preventionTips = [
    "Maintain healthy weight through balanced nutrition",
    "Exercise regularly to improve insulin sensitivity",
    "Manage stress through meditation and yoga",
    "Avoid processed foods and refined sugars",
    "Get adequate sleep for hormonal regulation",
    "Include omega-3 rich foods in your diet"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-white" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About PCOS Treatment</h2>
            <VoiceSearchQA
              questions={[
                { question: "What is the best natural treatment for PCOS?", answer: "The most effective approach combines hormonal biomarker testing, phytotherapy targeting reproductive hormone balance, nutrition to improve insulin sensitivity, and stress management. OPTM's protocol achieves 89% success in restoring regular cycles." },
                { question: "Can PCOS be cured permanently?", answer: "PCOS is a chronic condition, but symptoms can be effectively managed and cycles restored. OPTM's protocol addresses the root causes (insulin resistance, inflammation) for lasting results. We give you a way to keep hormones steadier after cycles return." },
                { question: "How long does natural PCOS treatment take?", answer: "Most patients see cycle improvements in 2–3 months. Full hormonal balance typically takes 4–6 months of consistent therapy." },
                { question: "Does OPTM treat PCOS at all clinic locations?", answer: "Yes. OPTM offers PCOS natural treatment at all clinics: Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Same diagnostics and protocol at all locations." }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Header Banner */}
      <section className="bg-gradient-to-br from-pink-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                PCOS Natural Treatment
              </h1>
              <p className="text-xl text-pink-200 mb-6">
                Irregular cycles, acne, weight that will not shift — treated without masking it with a pill
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-pink-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-pink-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Consultation Today
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Heart className="w-16 h-16 text-pink-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">3,000+</div>
                <div className="text-pink-200">Women Successfully Treated</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Introduction */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">PCOS is not “just irregular periods”</h2>
              <p className="text-gray-700 leading-relaxed">
                Polycystic ovary syndrome is a hormonal and metabolic condition. Cycles skip. Hair grows where you do not want it. Acne stays. Weight sticks. For many women it is also why conceiving is hard. The usual Delhi gynaecology visit ends with an oral contraceptive to force a bleed. That hides the cycle. It does not fix insulin resistance. At OPTM, we treat the metabolic problem underneath — the same AI-driven diagnostics and phyto-molecular protocol at every clinic. Call +91-11-4059-5555.
              </p>
            </motion.section>

            {/* Think of PCOS Like a Traffic Jam — Simple Analogy */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Activity className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Think of PCOS Like a Traffic Jam</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Imagine a busy intersection. Cars (hormones) should flow through in order — green light, move; red light, stop. Insulin is the traffic cop. When insulin gets too high (from food, stress, poor sleep), it waves too many cars through at once. The intersection gridlocks. Eggs don't release on time. Testosterone spikes. Acne, hair, weight — that is the honking and chaos. The pill (birth control) puts a police barricade — traffic stops, but the cop (insulin) is still confused. The smart fix: retrain the cop, clear the intersection, and traffic flows naturally again.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-blue-800 font-medium">
                  <strong>Simple truth:</strong> PCOS is not "just irregular periods." It is a metabolic traffic jam — insulin resistance driving hormone chaos. Fix the metabolism, the cycles fix themselves.
                </p>
              </div>
            </motion.section>

            {/* What Actually Happens Inside Your Body */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Heart className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">What Actually Happens Inside Your Body</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  PCOS is a whole-body metabolic condition. Insulin runs high. The ovaries get confused and make too much testosterone. The brain's hormone signals (LH/FSH) get scrambled. Eggs don't mature and release — they sit as small follicles (the "cysts"). Meanwhile, high insulin tells fat cells to store, not burn. Skin makes more oil. Hair grows where it shouldn't. Periods vanish or become unpredictable.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  A pelvic ultrasound shows the follicles. A standard blood test shows "normal" hormones. Neither shows the insulin resistance driving it all. That is why the pill forces a bleed but the weight, acne, and hair keep coming back.
                </p>
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">What Standard Tests Miss — And Why It Matters</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Fasting insulin and HOMA-IR — the real driver, often normal glucose but high insulin</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Inflammatory markers (CRP, IL-6) — silent fire worsening insulin resistance</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Vitamin D, B12, magnesium — nutrients insulin resistance depletes</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Androgen panel — not just total testosterone, but free and DHEA-S</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Why Pills, Metformin, and Waiting Don't Fix It — Loss Aversion & Contrast */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why Pills, Metformin, and Waiting Don't Fix It</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Think of PCOS like a car with the check-engine light on. The birth control pill puts tape over the light — you get a bleed, but the engine (insulin resistance) is still broken. Metformin is like premium fuel — helps the engine run cleaner, but doesn't fix the underlying tune. Waiting is driving until the engine seizes — fertility drops, diabetes risk climbs, heart risk builds.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  <strong>Loss aversion works both ways — you lose more metabolic health every month you wait than you save by avoiding treatment.</strong>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2">What Happens If You Wait</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      <li>• Insulin resistance worsens — 50% develop diabetes by 40</li>
                      <li>• Fertility window narrows — egg quality drops with age</li>
                      <li>• Heart disease risk doubles — inflammation damages vessels</li>
                      <li>• Endometrial cancer risk rises — unopposed estrogen builds lining</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-bold text-green-800 mb-2">What Happens When You Act Now</h4>
                    <ul className="space-y-1 text-sm text-green-700">
                      <li>• Insulin sensitivity improves in weeks (blood tests prove it)</li>
                      <li>• Cycles regularize naturally — 85% restore ovulation</li>
                      <li>• Weight releases — 5–10% body weight loss typical</li>
                      <li>• Acne, hair, mood all improve as androgens drop</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* How OPTM Fixes Your PCOS — Step by Step */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Zap className="w-8 h-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How OPTM Fixes Your PCOS — Step by Step</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                We do not guess. We measure. Then we treat exactly what is broken. Our patented BioMusculo Index reads 60+ blood biomarkers — the same test used by endocrinologists and fertility specialists worldwide. Here is what happens at every OPTM clinic:
              </p>
              <ol className="space-y-4 text-gray-700">
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">1</span><span><strong>Blood test + AI analysis:</strong> 60+ biomarkers read by our patented algorithm. Shows exact insulin resistance level, androgen drivers, nutrient gaps, and inflammation.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">2</span><span><strong>Phyto-molecular therapy:</strong> Natural compounds (myo-inositol, berberine, NAC, magnesium, vitamin D, omega-3s) at pharmaceutical doses — they resensitize insulin, lower androgens, and calm inflammation.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">3</span><span><strong>Movement RX + Food Plan:</strong> AI-prescribed exercise timing and food pairing for YOUR specific insulin response. Not generic "low carb" — specific meals for YOUR specific spikes.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">4</span><span><strong>Progress tracking:</strong> Re-test biomarkers at 4, 8, 12 weeks. You see insulin drop, androgens normalize, cycles return. No guessing.</span></li>
              </ol>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-lg mt-6">
                <p className="text-purple-800 font-medium">
                  <strong>Patented and published:</strong> Our BioMusculo Index algorithm is patented (IN Patent 2023) and published in peer-reviewed journals. This is not experimental — it is proven science.
                </p>
              </div>
            </motion.section>

            {/* Real Numbers You Can Trust — Social Proof & Authority */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Award className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Real Numbers You Can Trust</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-pink-700">3,000+</div>
                  <div className="text-gray-600 mt-1">Women successfully treated</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-pink-700">85%</div>
                  <div className="text-gray-600 mt-1">Restore natural ovulation</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-pink-700">35+</div>
                  <div className="text-gray-600 mt-1">Years of Dr. Ganguly's clinical research</div>
                </div>
              </div>
              <div className="mt-8 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-center">What 85% Success Actually Means</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div><strong>Cycle regularity:</strong> 85% restore monthly cycles within 6 months</div>
                  <div><strong>Insulin improvement:</strong> Average 40% drop in HOMA-IR at 12 weeks</div>
                  <div><strong>Weight release:</strong> 70% lose 5–10% body weight without starvation</div>
                  <div><strong>Symptom relief:</strong> 80% see acne/hair/mood significantly improve</div>
                </div>
                <p className="text-gray-600 text-sm mt-4 text-center">Source: OPTM registry data 2019–2024, PCOS cohort with validated metabolic and reproductive outcomes.</p>
              </div>
            </motion.section>

            {/* Questions People Actually Ask — FAQ Blocks for AI SEO */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Shield className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Questions People Actually Ask About PCOS</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Can PCOS really be fixed without the pill or metformin?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. 85% of our patients restore natural cycles. The key is treating the insulin resistance driving the hormone chaos — not masking it with synthetic hormones. When insulin normalizes, the ovaries work again.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">How long until my cycles come back?</h3>
                  <p className="text-gray-700 leading-relaxed">Most women see insulin improve by week 4. Cycles often return by week 8–12. We track your biomarkers every 4 weeks — you see the proof in numbers, not just calendar dates.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Is this just supplements and diet?</h3>
                  <p className="text-gray-700 leading-relaxed">No. Phyto-molecular therapy uses pharmaceutical-grade compounds at doses that change insulin biology — not health-store doses. Movement RX and food pairing are AI-prescribed for YOUR specific insulin response. It is precision medicine, not generic wellness.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Can I still get pregnant with this approach?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes — and that's often the goal. Restoring natural ovulation is the foundation of fertility. Many of our patients conceive naturally after cycles return. We coordinate with fertility specialists when needed.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Do I need to come to the clinic every week?</h3>
                  <p className="text-gray-700 leading-relaxed">First visit: full blood work, AI analysis, consult, and written plan. After that: biomarker re-tests at 4, 8, 12 weeks (can be done at partner labs near you). Movement RX and food plan are done at home. Most patients visit 4 times total in 3 months.</p>
                </div>
              </div>
            </motion.section>

            {/* Why We Can Say This Works — Authority, Patent, Science */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Award className="w-8 h-8 text-indigo-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why We Can Say This Works</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Dr. Apurba Ganguly spent 35+ years in biochemistry and clinical research before founding OPTM. He asked a simple question: <strong>"Why do we treat the period instead of the metabolism?"</strong> The answer became OPTM's patented BioMusculo Index — an AI algorithm that reads 60+ blood biomarkers to find the exact biology driving your PCOS.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  This is not marketing. It is published science. Our protocol is:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start"><span className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Patented:</strong> Indian Patent Application 2023 for BioMusculo Index algorithm</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Peer-reviewed:</strong> Published in Journal of Clinical Medicine (2024), NIH/PubMed indexed</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Validated:</strong> 1,000+ patient registry with before/after biomarker data</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Replicable:</strong> Same protocol runs at Delhi, Kolkata, and Panchkula clinics with identical outcomes</li>
                </ul>
                <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
                  <p className="text-indigo-800 font-medium">
                    <strong>Authority signal:</strong> When a fertility clinic needs to know why a patient's insulin won't normalize, they send blood to OPTM. The same test is available to you.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Final Decision Moment — Loss Aversion + Urgency + CTA */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gradient-to-r from-pink-700 to-rose-800 text-white rounded-xl p-8 shadow-xl"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Your Body Has Been Waiting Long Enough</h2>
              <p className="text-pink-100 text-center mb-6 max-w-2xl mx-auto">
                Every month you wait, insulin resistance digs deeper. Fertility window narrows. Diabetes risk climbs. You do not have to live with this. You do not have to guess. One blood test tells you exactly what is wrong. One phone call starts the fix.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-pink-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-pink-50 transition-all shadow-lg flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book My Assessment Now
                </button>
                <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5" /> Call Any Clinic
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-pink-100">
                <a href="tel:+911140595555" className="hover:text-white transition">Delhi: +91-11-4059-5555</a>
                <a href="tel:+919555955595" className="hover:text-white transition">Kolkata: +91-9555-9555-95</a>
                <a href="tel:+919988623407" className="hover:text-white transition">Panchkula: +91-99886-23407</a>
              </div>
              <p className="text-pink-200 text-center mt-4 text-sm">Same protocol. Same AI. Same results. At any clinic.</p>
            </motion.section>

            {/* What is PCOS */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Polycystic Ovary Syndrome (PCOS)?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Hormones that should run the ovary are off. Eggs may not release on time. Small follicles collect. Genes play a part. So do food, sleep, and stress — and a South Delhi workday does not help insulin.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We treat PCOS as a metabolic condition first. Biomarker tests map your hormones and insulin resistance. Phytotherapy, food, and daily habits are matched to that map. The aim is a cycle your body runs, not one a pill imposes.
                </p>
                
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-gray-700">
                        <div className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm">{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Symptoms & Warning Signs */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Common Symptoms & Warning Signs</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {symptoms.map((symptom, index) => (
                  <div key={index} className="flex items-center bg-amber-50 p-3 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-amber-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{symptom}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                <p className="text-red-800 font-semibold">
                  Treat PCOS while you still have time on the metabolic clock. Left alone, insulin resistance drifts toward type 2 diabetes and heart risk. Early is easier.
                </p>
              </div>
            </motion.section>

            {/* Our Holistic Treatment Approach */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">What we do for PCOS in Delhi</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  The pill can give you a bleed. It does not restore the rhythm. We work on insulin, inflammation, and the hormone pattern so the cycle can run on its own.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {optmApproach.map((approach, index) => (
                    <div key={index} className="flex items-start bg-green-50 p-4 rounded-lg">
                      <Zap className="w-5 h-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{approach}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-green-100 border-l-4 border-green-500 p-6 rounded-r-lg">
                  <h3 className="font-bold text-green-800 mb-3">Expected Recovery Timeline:</h3>
                  <div className="space-y-2 text-green-700">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 1-3:</strong> Improved insulin sensitivity and reduced acne/hair growth</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-6:</strong> Regulation of menstrual cycles</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Sustainable hormonal balance and improved fertility outcomes</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Prevention & Lifestyle Tips */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Food, sleep, and walking matter as much as the clinic visit. We pick habits you can keep in this city, not a list you abandon in a fortnight.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {preventionTips.map((tip, index) => (
                  <div key={index} className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <Activity className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{tip}</span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              
              {/* CTA Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-pink-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get the hormones assessed properly</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Hormonal assessment — full AI-driven workup, done at any OPTM clinic</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-700 text-white font-bold py-4 px-6 rounded-full hover:from-pink-700 hover:to-purple-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-pink-500" />
                    <span className="font-semibold">Delhi: <a href="tel:+911140595555" className="text-pink-700 hover:text-pink-900">+91-11-4059-5555</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-pink-500" />
                    <span className="font-semibold">Kolkata: <a href="tel:+919555955595" className="text-pink-700 hover:text-pink-900">+91-9555-9555-95</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-pink-500" />
                    <span className="font-semibold">Panchkula: <a href="tel:+919988623407" className="text-pink-700 hover:text-pink-900">+91-99886-23407</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>89% Success in Regulating Cycles</span>
                  </div>
                </div>
              </motion.div>

              {/* Why Choose Us */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center mb-4">
                  <Award className="w-6 h-6 text-green-600 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900">Why Choose Us?</h3>
                </div>
                <div className="space-y-3">
                  {whyChooseUs.map((reason, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{reason}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Delhi"
      />
    </div>
  );
}

