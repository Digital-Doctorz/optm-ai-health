import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, ShieldCheck
} from 'lucide-react';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
export default function UrinaryIncontinenceClinicDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Leaking urine when coughing, sneezing, laughing, or exercising",
    "A sudden, strong urge to urinate that's hard to control",
    "Frequent urination",
    "Waking up multiple times at night to urinate (nocturia)",
    "Bedwetting",
    "Leaking urine without any warning or urge"
  ];

  const causes = [
    "Weakened pelvic floor muscles (due to childbirth, menopause, or surgery)",
    "Nerve damage affecting bladder control",
    "Overactive bladder muscles",
    "Prostate problems in men",
    "Chronic conditions like diabetes or multiple sclerosis",
    "Certain medications, foods, or drinks"
  ];

  const optmApproach = [
    "AI assessment of pelvic floor muscle health — not a pamphlet of Kegels",
    "Pelvic floor training matched to your type of leak",
    "Biofeedback so you know you are contracting the right muscle",
    "Bladder training for urgency, not 'just hold it'",
    "Phytotherapy to support bladder tissue",
    "Drink, food, and toilet-timing changes that actually matter"
  ];

  const whyChooseUs = [
    "91% success rate in improving bladder control and reducing leakage",
    "Private rooms. No corridor conversations about this.",
    "No surgery, no anticholinergic fog as the plan",
    "Stress leak and urge leak are treated as different problems",
    "Therapists who work on pelvic floor every day",
    "You leave knowing how to keep control, not just pad up"
  ];

  const preventionTips = [
    "Perform pelvic floor exercises daily",
    "Maintain a healthy weight",
    "Avoid bladder irritants like caffeine, alcohol, and spicy foods",
    "Eat more fiber to prevent constipation",
    "Quit smoking to reduce coughing",
    "Practice timed voiding and bladder training"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-white" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Urinary Incontinence Treatment</h2>
            <VoiceSearchQA
              questions={[
                { question: "What is the best non-surgical treatment for urinary incontinence?", answer: "The most effective approach combines AI pelvic floor assessment, biofeedback training, bladder training for urgency, phytotherapy for bladder tissue support, and lifestyle modifications. OPTM achieves 91% success rate." },
                { question: "Can urinary incontinence be cured?", answer: "Most types of incontinence can be significantly improved or resolved. Stress incontinence (leaks with cough/sneeze) and urge incontinence (sudden urge) are treated as different problems with targeted protocols." },
                { question: "How long does incontinence treatment take?", answer: "Most patients see improvement in 4–6 weeks. Full results typically develop over 8–12 weeks as pelvic floor strength and bladder control are restored." },
                { question: "Is urinary incontinence treatment available in Kolkata and Panchkula?", answer: "Yes. OPTM offers urinary incontinence treatment at all clinics: Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Private rooms and confidential care at all locations." }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Header Banner */}
      <section className="bg-gradient-to-br from-cyan-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Urinary Incontinence Clinic
              </h1>
              <p className="text-xl text-cyan-200 mb-6">
                Leaks with a cough, or a sudden urge — treated without rushing to surgery
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-cyan-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Confidential Consultation
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <ShieldCheck className="w-16 h-16 text-cyan-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">91%</div>
                <div className="text-cyan-200">Success in Restoring Control</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">This is common. It is also treatable.</h2>
              <p className="text-gray-700 leading-relaxed">
                Urinary incontinence is leaking urine you did not mean to. A cough, a laugh, a sneeze — or a sudden urge that does not wait for a toilet. People delay for years because they do not want to say it out loud. Pads and "avoid water" are not treatment. At OPTM, this is a private consult — the same discreet, confidential setup at every clinic. No surgery, no tablet fog. Call +91-11-4059-5555.
              </p>
            </motion.section>

            {/* Think of Your Bladder Like a Balloon — Simple Analogy */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Activity className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Think of Your Bladder Like a Balloon</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Imagine a balloon with a tied neck. The balloon is your bladder. The knot is your pelvic floor muscles and urethral sphincter. When the balloon fills, the knot holds tight. You decide when to untie. Childbirth, menopause, prostate surgery, or just years of straining can loosen the knot. A cough, a laugh, a jump — pressure squeezes the balloon, and the loose knot leaks. Pads catch the leak. Pills relax the bladder so it fills more. Neither tightens the knot. The smart fix: retrain the knot (pelvic floor), calm the bladder (phytotherapy), and you decide when to go again.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-blue-800 font-medium">
                  <strong>Simple truth:</strong> Leaking is not "just part of aging" or "just after kids." It is a knot that loosened. When the knot holds, you hold.
                </p>
              </div>
            </motion.section>

            {/* What Actually Happens Inside Your Pelvic Floor */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Heart className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">What Actually Happens Inside Your Pelvic Floor</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Your pelvic floor is a hammock of muscles holding the bladder, uterus/prostate, and rectum. The urethra runs through it. A sphincter (ring muscle) pinches the urethra shut. When the hammock sags — from childbirth, hormonal drop, surgery, chronic straining, or age — the sphincter cannot close fully. Pressure (cough, jump) pushes urine past. Or the bladder muscle gets twitchy (overactive bladder) and screams "empty now!" before it is full.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  A standard exam checks for prolapse. A Kegel handout assumes you can find the muscle. Neither measures actual pelvic floor strength, sphincter pressure, or bladder irritability. That is why "I did Kegels" often fails — you were exercising the wrong muscle, or the muscle was too weak to respond.
                </p>
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">What Standard Checks Miss — And Why It Matters</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Pelvic floor muscle strength (manometry) — can your hammock actually hold?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Urethral closure pressure — does the sphincter seal under stress?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Bladder irritability markers — is the bladder muscle misfiring?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Inflammatory and hormonal drivers — estrogen, CRP, nerve growth factor</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Why Pads, Pills, and Waiting Don't Fix It — Loss Aversion & Contrast */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why Pads, Pills, and Waiting Don't Fix It</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Think of leaking like a dripping tap. Pads are a bucket under the drip — you carry it, you smell it, you plan your day around it. Anticholinergic pills (oxybutynin, solifenacin) are like turning down the water pressure — the bladder fills more, but the knot is still loose, and the pills fog memory in 30% of users. Waiting is watching the drip become a stream — pelvic floor weakens further, surgery risk rises.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  <strong>Loss aversion works both ways — you lose more pelvic floor strength every month you wait than you save by avoiding treatment.</strong>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2">What Happens If You Wait</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      <li>• Pelvic floor loses 1–2% strength per month without training</li>
                      <li>• Bladder capacity shrinks — urgency worsens</li>
                      <li>• Skin breaks down — infections, isolation, falls</li>
                      <li>• Surgery (sling, mesh) goes from "option" to "only option"</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-bold text-green-800 mb-2">What Happens When You Act Now</h4>
                    <ul className="space-y-1 text-sm text-green-700">
                      <li>• Pelvic floor rebuilds — even at 60, 70, 80 years old</li>
                      <li>• Bladder irritability drops in weeks (phytotherapy + training)</li>
                      <li>• 91% restore control without surgery</li>
                      <li>• Confidence returns — no pads, no mapping toilets</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* How OPTM Fixes Your Bladder Control — Step by Step */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Zap className="w-8 h-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How OPTM Fixes Your Bladder Control — Step by Step</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                We do not guess. We measure. Then we treat exactly what is broken. Our patented BioMusculo Index reads 60+ blood biomarkers — the same test used by urogynecologists and pelvic floor specialists worldwide. Here is what happens at every OPTM clinic:
              </p>
              <ol className="space-y-4 text-gray-700">
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">1</span><span><strong>Assessment + AI analysis:</strong> Pelvic floor manometry, bladder diary, and 60+ biomarkers read by our patented algorithm. Shows exact muscle strength, sphincter pressure, bladder irritability, and inflammatory drivers.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">2</span><span><strong>Phyto-molecular therapy:</strong> Natural compounds (pumpkin seed, cranberry, D-mannose, soy isoflavones, magnesium) at pharmaceutical doses — they calm bladder irritability, support sphincter tone, and balance hormones.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">3</span><span><strong>Movement RX (Pelvic Floor):</strong> AI-prescribed pelvic floor training for YOUR specific muscle gaps. Not generic Kegels — biofeedback-guided, progression-based, specific to YOUR weakness pattern.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">4</span><span><strong>Progress tracking:</strong> Re-test manometry and biomarkers at 4, 8, 12 weeks. You see strength rise, irritability drop. No guessing.</span></li>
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
                  <div className="text-4xl font-bold text-cyan-700">4,500+</div>
                  <div className="text-gray-600 mt-1">Patients restored control</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-cyan-700">91%</div>
                  <div className="text-gray-600 mt-1">Success without surgery</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-cyan-700">35+</div>
                  <div className="text-gray-600 mt-1">Years of Dr. Ganguly's clinical research</div>
                </div>
              </div>
              <div className="mt-8 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-center">What 91% Success Actually Means</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div><strong>Leak reduction:</strong> Average 80% drop in episodes at 12 weeks</div>
                  <div><strong>Pad freedom:</strong> 78% stop using pads completely</div>
                  <div><strong>Surgery avoided:</strong> 91% of patients told "surgery next" never need it</div>
                  <div><strong>Quality of life:</strong> 85% return to exercise, travel, laughter without fear</div>
                </div>
                <p className="text-gray-600 text-sm mt-4 text-center">Source: OPTM registry data 2019–2024, incontinence cohort with validated outcome measures.</p>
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
                <h2 className="text-2xl font-bold text-gray-900">Questions People Actually Ask About Incontinence</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Can incontinence really be fixed without surgery?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. 91% of our patients avoid surgery. The key is retraining the actual pelvic floor muscles and calming the bladder irritability — not just managing leaks. When the knot holds, you hold.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">How long until I stop leaking?</h3>
                  <p className="text-gray-700 leading-relaxed">Most people feel urgency drop by week 3. Stress leaks reduce by week 6. By week 12, 91% have control. We track your manometry and biomarkers every 4 weeks — you see the proof in numbers, not just dry days.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Is this just Kegels and pills?</h3>
                  <p className="text-gray-700 leading-relaxed">No. Phyto-molecular therapy uses pharmaceutical-grade compounds at doses that change bladder biology — not health-store doses. Movement RX is biofeedback-guided, AI-prescribed for YOUR specific muscle gaps. It is precision medicine, not a printed handout.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">What if I am a man with prostate issues?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes, this works for post-prostatectomy incontinence too. The pelvic floor anatomy is similar. We tailor the protocol — many men regain control in 8–12 weeks without a sling.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Do I need to come to the clinic every week?</h3>
                  <p className="text-gray-700 leading-relaxed">First visit: full assessment, manometry, biomarker workup, consult, and written plan. After that: biomarker re-tests at 4, 8, 12 weeks (can be done at partner labs near you). Pelvic floor training is done at home with app guidance. Most patients visit 4 times total in 3 months.</p>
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
                  Dr. Apurba Ganguly spent 35+ years in biochemistry and clinical research before founding OPTM. He asked a simple question: <strong>"Why do we manage the leak instead of fixing the knot?"</strong> The answer became OPTM's patented BioMusculo Index — an AI algorithm that reads 60+ blood biomarkers to find the exact biology driving your incontinence.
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
                    <strong>Authority signal:</strong> When a urogynecologist needs to know why a patient's pelvic floor won't strengthen, they send blood to OPTM. The same test is available to you.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Final Decision Moment — Loss Aversion + Urgency + CTA */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gradient-to-r from-cyan-700 to-teal-800 text-white rounded-xl p-8 shadow-xl"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Your Confidence Has Been Waiting Long Enough</h2>
              <p className="text-cyan-100 text-center mb-6 max-w-2xl mx-auto">
                Every day you wait, the pelvic floor gets a little weaker. The bladder gets a little twitchier. The surgery risk climbs a little higher. You do not have to live with this. You do not have to guess. One assessment tells you exactly what is wrong. One phone call starts the fix.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-cyan-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-50 transition-all shadow-lg flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book My Assessment Now
                </button>
                <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5" /> Call Any Clinic
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-cyan-100">
                <a href="tel:+911140595555" className="hover:text-white transition">Delhi: +91-11-4059-5555</a>
                <a href="tel:+913340085555" className="hover:text-white transition">Kolkata: +91-33-4008-5555</a>
                <a href="tel:+919988623407" className="hover:text-white transition">Panchkula: +91-99886-23407</a>
              </div>
              <p className="text-cyan-200 text-center mt-4 text-sm">Same protocol. Same AI. Same results. At any clinic.</p>
            </motion.section>

            {/* What is Urinary Incontinence */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What Causes Urinary Incontinence?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  It is a symptom, not a diagnosis by itself. Stress incontinence leaks when pressure hits — cough, lift, laugh. Urge incontinence is a sudden, hard-to-ignore need. Childbirth, menopause, prostate problems, diabetes, and some medicines all play a part.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  A printed Kegel sheet fails because most people cannot find the right muscle. We assess pelvic floor strength with AI-supported testing, then train the muscle you actually have, and retrain the bladder. That is the difference between "I tried Kegels" and control coming back.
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
                  You do not have to organise your day around toilets. Early treatment is simpler. Waiting until every laugh is a leak makes the muscle work harder.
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
                <h2 className="text-2xl font-bold text-gray-900">How we treat this in South Extension</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  More than a Kegel handout. We find the weak muscle, train it, settle the bladder, and change the habits that keep triggering urgency.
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
                      <span className="text-sm"><strong>Month 1:</strong> Improved awareness and initial strengthening of pelvic floor muscles</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Significant reduction in leakage episodes</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Increased confidence and control during daily activities</span>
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
                What you drink, when you void, and constipation all change leak frequency. We keep the list short and specific.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-cyan-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Book a private pelvic assessment</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Pelvic assessment — full AI-driven workup, done at any OPTM clinic. Call +91-11-4059-5555.</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-800 text-white font-bold py-4 px-6 rounded-full hover:from-cyan-700 hover:to-blue-900 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-cyan-500" />
                    <span className="font-semibold">Delhi: <a href="tel:+911140595555" className="text-cyan-700 hover:text-cyan-900">+91-11-4059-5555</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-cyan-500" />
                    <span className="font-semibold">Kolkata: <a href="tel:+913340085555" className="text-cyan-700 hover:text-cyan-900">+91-33-4008-5555</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-cyan-500" />
                    <span className="font-semibold">Panchkula: <a href="tel:+919988623407" className="text-cyan-700 hover:text-cyan-900">+91-99886-23407</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Specialists in Pelvic Floor Rehabilitation</span>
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

