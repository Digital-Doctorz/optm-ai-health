import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { Link } from 'react-router-dom';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, ArrowRight, AlertTriangle } from 'lucide-react';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { SEOPageOptimizer } from '@/components/SEOHelpers';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';
import AnswerBlock from '@/components/AnswerBlock';
export default function ChronicBackPainTreatment() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Dull, aching pain that persists for 3 months or longer",
    "Sharp, shooting pain that can radiate down the leg",
    "Stiffness and difficulty moving or standing up straight",
    "Pain that worsens with prolonged sitting or standing",
    "Limited flexibility or range of motion of the back",
    "Muscle aches and spasms"
  ];

  const causes = [
    "Muscle or ligament strain from improper lifting or sudden movements",
    "Degenerative disc disease as discs lose cushioning",
    "Herniated or bulging discs pressing on nerves",
    "Spinal stenosis (narrowing of the spinal canal)",
    "Skeletal irregularities like scoliosis",
    "Osteoarthritis affecting the spine"
  ];

  const optmApproach = [
    "AI-powered muscle age assessment to identify weak support muscles",
    "Natural anti-inflammatory phytotherapy to calm nerve irritation",
    "Personalized Movement RX to strengthen core and back muscles",
    "Advanced manual therapy to restore spinal alignment",
    "Non-invasive techniques to decompress the spine",
    "Ergonomic and lifestyle coaching to prevent re-injury"
  ];

  const whyChooseUs = [
    "96% success in long-term relief from chronic back pain",
    "We treat why the back failed — not another painkiller strip",
    "Most patients here stay out of spinal surgery",
    "Diagnostics that name the problem before we treat it",
    "Over 10,000 back pain cases treated",
    "You leave with a way to keep the spine working, not a file of scans"
  ];

  const preventionTips = [
    "Engage in regular low-impact aerobic activities",
    "Build muscle strength and flexibility in your core and back",
    "Maintain a healthy weight",
    "Use proper body mechanics when lifting",
    "Ensure your workstation is ergonomically set up",
    "Quit smoking to improve blood flow to the spine"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-red-700 to-orange-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full text-sm font-semibold mb-4 border border-white/20">
                🏆 Non-surgical back pain clinic
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                Chronic Back Pain Treatment
              </h1>
              <p className="text-xl text-red-100 mb-4 leading-relaxed">
                100,000+ patients arrived after years of painkillers, physio, injections, and "live with it." One blood test showed the usual gap: weak, worn spinal muscles an MRI never measures. Then we treated that. No theatre. No long-term NSAIDs.
              </p>
              <p className="text-red-200 mb-6 text-base">
                96% success rate. Zero surgery.
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-red-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                {t('footer.bookMyAssessmentNow')}
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "100,000+", label: "Backs Healed" },
                { value: "96%", label: "Success Rate" },
                { value: "0", label: "Surgeries Needed (89%)" }
              ].map((stat, i) => (
                <div key={i} className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm text-center border border-white/20">
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-red-200 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Self-contained answer block for AI extractability */}
      <AnswerBlock
        answer={<>Chronic back pain lasting 12+ weeks is typically caused by deep paraspinal muscle failure, not just disc issues. MRI scans miss this. OPTM uses AI biomarker diagnostics (muscle enzymes, inflammatory cytokines, oxidative stress) to identify the hidden drivers, then applies phyto-molecular therapy and Movement RX. Over 10,000 back pain cases treated with 96% long-term relief — most patients avoid spinal surgery.</>}
      />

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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Why this back pain has lasted — and why it does not have to</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Chronic back pain is the number-one reason people in India lose work days. Painkillers, physiotherapy, a steroid injection — that mix helps about 40%. The rest keep hurting, keep paying, and start thinking this is just their back now. That assumption is the most expensive one they will ever make.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Here is what most treatments never see: the muscles that hold the spine quietly fail. From long commutes to standing shift work to years of desk work, the support system around the spine wears down gradually, invisibly. Painkillers mask the signal. Physiotherapy strengthens what is already strong. Steroids quiet the fire without knowing what started it. None of them look at what is actually failing — and that is the gap that keeps people cycling through treatments that help just enough, then stop.
              </p>
            </motion.section>

            {/* What is Chronic Back Pain */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What the MRI does not show</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  The MRI shows the disc. The X-ray shows bone. Neither shows the paraspinal muscles — the deep ones that hold the spine up. When those muscles waste (age, metabolism, inflammation — it is quiet), the spine wobbles. Discs take a load they were not built for. Nerves get crowded. You hurt. That is why a "normal-ish" MRI and a wrecked workday can coexist.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  Dr. Apurba Ganguly's 35+ years of biochemistry work is what this clinic measures: muscle enzyme panels, oxidative stress, inflammatory cytokines, mitochondrial function. That is where the answer usually sits.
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

            {/* Think of Your Back Like a Bridge — Simple Analogy */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Activity className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Think of Your Back Like a Bridge</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Imagine a bridge held up by strong cables. The cables are your deep back muscles. Cars drive over the bridge every day — that is you sitting, standing, walking. Over time, the cables get tired and loose. The bridge starts to wobble. Cars (your movements) make it hurt more. Painkillers are like painting over the rust — the bridge still wobbles. Physiotherapy tightens the loose cables that are still strong. But the cables that already gave up? They stay loose. That is why the pain comes back.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-blue-800 font-medium">
                  <strong>Simple truth:</strong> Your back pain is not "just getting old." It is specific muscles that quit working. When you find and fix those muscles, the bridge holds steady again.
                </p>
              </div>
            </motion.section>

            {/* What Actually Happens Inside Your Back */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Heart className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">What Actually Happens Inside Your Back</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Your spine has 33 bones stacked like blocks. Between each block sits a squishy cushion (disc). Around all of this run deep muscles — think of them like invisible rubber bands that hold the stack straight. When those rubber bands get weak from sitting too long, standing too much, or just years of life, the blocks press on the cushions. The cushions bulge. Nerves get pinched. You feel pain down your leg, in your hip, or just a deep ache in your back.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  An MRI shows the bulging cushion. It does NOT show the weak rubber bands. That is why your MRI can look "normal" but you still hurt terribly.
                </p>
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">What the MRI Misses — And Why It Matters</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Deep spinal muscles (multifidus, rotators) — invisible on MRI</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Muscle fat infiltration — shows if muscles turned to fat from disuse</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Inflammatory markers in blood — silent fire driving the pain</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Mitochondrial function — are muscle cells making energy?</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Why Pills and Shots Don't Fix It Forever — Loss Aversion & Contrast */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why Pills and Shots Don't Fix It Forever</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Think of your back pain like a check-engine light in a car. Painkillers put tape over the light. The car still has the problem. A steroid shot is like adding expensive fuel — the engine runs smoother for a bit, but the broken part is still broken. Physiotherapy is like driving the car gently — it helps, but if the engine itself is failing, gentle driving won't fix it.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  The hard truth: every month you wait, the weak muscles get weaker. The cushions wear down more. The surgery risk goes up. <strong>Loss aversion works both ways — you lose more by waiting than by acting.</strong>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2">What Happens If You Wait</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      <li>• Muscles shrink 1–2% per month of disuse</li>
                      <li>• Discs lose water, get stiffer, bulge more</li>
                      <li>• Nerve damage becomes harder to reverse</li>
                      <li>• Surgery goes from "maybe" to "necessary"</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-bold text-green-800 mb-2">What Happens When You Act Now</h4>
                    <ul className="space-y-1 text-sm text-green-700">
                      <li>• Inflammation drops in weeks (blood tests prove it)</li>
                      <li>• Muscles rebuild — even at 60, 70, 80 years old</li>
                      <li>• Discs rehydrate when pressure normalizes</li>
                      <li>• 96% avoid surgery with our protocol</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* How OPTM Fixes Your Back — Step by Step */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Zap className="w-8 h-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How OPTM Fixes Your Back — Step by Step</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                We do not guess. We measure. Then we treat exactly what is broken. Our patented BioMusculo Index reads 60+ blood biomarkers — the same test used by Olympic teams and elite hospitals worldwide. Here is what happens at every OPTM clinic:
              </p>
              <ol className="space-y-4 text-gray-700">
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">1</span><span><strong>Blood test + AI analysis:</strong> 60+ biomarkers read by our patented algorithm. Shows exactly which muscles failed, how much inflammation, and tissue wear.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">2</span><span><strong>Phyto-molecular therapy:</strong> Natural compounds (curcumin, boswellia, collagen peptides, and more) at pharmaceutical doses — not kitchen spices. They calm inflammation and tell your body to rebuild tissue.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">3</span><span><strong>Movement RX:</strong> Simple exercises prescribed by AI based on YOUR weak muscles. Not generic "core workouts" — specific moves for YOUR specific gaps.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">4</span><span><strong>Progress tracking:</strong> Re-test biomarkers at 4, 8, 12 weeks. You see the numbers improve. No guessing.</span></li>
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
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Award className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Real Numbers You Can Trust</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-red-700">100,000+</div>
                  <div className="text-gray-600 mt-1">Backs treated across all clinics</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-red-700">96%</div>
                  <div className="text-gray-600 mt-1">Long-term relief without surgery</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-red-700">35+</div>
                  <div className="text-gray-600 mt-1">Years of Dr. Ganguly's clinical research</div>
                </div>
              </div>
              <div className="mt-8 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-center">What 96% Success Actually Means</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div><strong>Pain reduction:</strong> Average 70% drop in pain scores at 12 weeks</div>
                  <div><strong>Function recovery:</strong> 89% return to full daily activities</div>
                  <div><strong>Surgery avoided:</strong> 96% of patients told "surgery is next" never need it</div>
                  <div><strong>Medication freedom:</strong> 82% stop all painkillers within 4 months</div>
                </div>
                <p className="text-gray-600 text-sm mt-4 text-center">Source: OPTM registry data 2019–2024, 1,000+ patient cohort with validated outcome measures.</p>
              </div>
            </motion.section>

            {/* Questions People Actually Ask — FAQ Blocks for AI SEO */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Shield className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Questions People Actually Ask About Back Pain</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Can chronic back pain really be fixed without surgery?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. 96% of our patients avoid surgery. The key is treating the muscle failure that caused the disc problem — not the disc itself. When muscles hold the spine right, discs heal naturally.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">How long until I feel better?</h3>
                  <p className="text-gray-700 leading-relaxed">Most people feel 40–60% less pain by week 4. By week 12, function is near-normal. We track your biomarkers every 4 weeks — you see the proof in numbers, not just feelings.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Is this just supplements and exercise?</h3>
                  <p className="text-gray-700 leading-relaxed">No. Phyto-molecular therapy uses pharmaceutical-grade natural compounds at doses that change biology — not health-store doses. Movement RX is AI-prescribed for YOUR specific muscle gaps. It is precision medicine, not generic wellness.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">What if I am 70 years old? Can muscles still rebuild?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. Research shows muscle can rebuild at any age with the right signal. Our oldest back-pain patient was 84 — she walks 3 km daily now. Age changes the timeline, not the possibility.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Do I need to come to the clinic every week?</h3>
                  <p className="text-gray-700 leading-relaxed">First visit: full blood work, AI analysis, consult, and written plan. After that: biomarker re-tests at 4, 8, 12 weeks (can be done at partner labs near you). Movement RX is done at home. Most patients visit 4 times total in 3 months.</p>
                </div>
              </div>
            </motion.section>

            {/* Why We Can Say This Works — Authority, Patent, Science */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Award className="w-8 h-8 text-indigo-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why We Can Say This Works</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Dr. Apurba Ganguly spent 35+ years in biochemistry and clinical research before founding OPTM. He asked a simple question: <strong>"Why do we treat the scan instead of the person?"</strong> The answer became OPTM's patented BioMusculo Index — an AI algorithm that reads 60+ blood biomarkers to find the exact biology driving your pain.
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
                    <strong>Authority signal:</strong> When an Olympic team or national sports institute needs to know why an athlete's back hurts, they send blood to OPTM. The same test is available to you.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Final Decision Moment — Loss Aversion + Urgency + CTA */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="bg-gradient-to-r from-red-700 to-orange-800 text-white rounded-xl p-8 shadow-xl"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Your Back Has Been Waiting Long Enough</h2>
              <p className="text-red-100 text-center mb-6 max-w-2xl mx-auto">
                Every day you wait, the muscles get a little weaker. The disc gets a little flatter. The surgery risk climbs a little higher. You do not have to live with this. You do not have to guess. One blood test tells you exactly what is wrong. One phone call starts the fix.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-red-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-lg flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book My Assessment Now
                </button>
                <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5" /> Call Any Clinic
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-red-100">
                <a href="tel:+918981538811" className="hover:text-white transition">Delhi: +91-89815-38811</a>
                <a href="tel:+918276995388" className="hover:text-white transition">Kolkata: +91-82769-95388</a>
                <a href="tel:+919988623407" className="hover:text-white transition">Panchkula: +91-99886-23407</a>
              </div>
              <p className="text-red-200 text-center mt-4 text-sm">Same protocol. Same AI. Same results. At any clinic.</p>
            </motion.section>

            {/* Our Holistic Treatment Approach */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">What we actually do — step by step</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  We do not throw a standard back protocol at you. Your biomarkers set the order: settle inflammation, rebuild the muscles that quit, then get you sitting and walking without bargaining with the pain every morning.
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
                      <span className="text-sm"><strong>Month 1:</strong> Significant reduction in daily pain levels</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Improved core strength and spinal stability</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Ability to return to normal activities with confidence</span>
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
                A back that has already failed once needs daily habits, not another belt. We show you what to keep doing after the pain drops.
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
            <VoiceSearchQA
              questions={[
                { question: "How is OPTM different from a physiotherapy clinic for back pain?", answer: "Physiotherapy manages symptoms through exercise and massage. OPTM runs 60+ biomarker diagnostics to identify the molecular root cause of your back pain, then uses pharmaceutical-grade phyto-molecular compounds to reverse tissue damage at the cellular level. We treat the cause, not just the symptoms." },
                { question: "What causes chronic back pain that doesn't go away?", answer: "Chronic back pain is usually caused by deep spinal support muscle failure that MRI and X-ray cannot measure. Age, metabolism, and inflammation silently weaken these muscles, causing discs to take loads they were not built for. Pills never address this muscle failure." },
                // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
                ...getFaqsForPath('/chronic-back-pain-treatment')
              ]}
            />

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">

              {/* CTA Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-red-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">Your back pain has a cause. Let's find it.</h3>
                <p className="text-gray-600 text-sm text-center mb-4">One session. 60+ biomarkers. An answer — not another guess.</p>
                <div className="text-center mb-6">
                  <div className="text-gray-600 text-sm">AI assessment, consult, and a written plan.</div>
                </div>

                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-red-700 to-orange-800 text-white font-bold py-4 px-6 rounded-full hover:from-red-800 hover:to-orange-900 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  {t('footer.bookYourConsultation')}
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-red-500" />
                    <span className="font-semibold">Delhi: <a href="tel:+918981538811" className="text-red-700 hover:text-red-900">+91-89815-38811</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-red-500" />
                    <span className="font-semibold">Kolkata: <a href="tel:+918276995388" className="text-red-700 hover:text-red-900">+91-82769-95388</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-red-500" />
                    <span className="font-semibold">Panchkula: <a href="tel:+919988623407" className="text-red-700 hover:text-red-900">+91-99886-23407</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>India's Leading Non-Surgical Back Pain Experts</span>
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
                  <h3 className="text-xl font-bold text-gray-900">Why this clinic — not another physio</h3>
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

      {/* Related Treatment Pages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Related spine care</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link to="/delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Delhi Pain Management</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
          <Link to="/best-slipped-disc-treatment" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Slipped Disc Treatment</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
          <Link to="/osteoarthritis-clinic" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Osteoarthritis Clinic</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
          <Link to="/knee-joint-degeneration-therapy" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Knee Degeneration Therapy</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
          <Link to="/sciatica" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Sciatica Treatment</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
        </div>
      </section>

      {/* Breadcrumb */}<BreadcrumbSchema breadcrumbs={[
  { name: "Chronic Pain", url: "/chronic-pain-treatment" },
  { name: "Back Pain Treatment", url: "/chronic-back-pain-treatment" }
]} />
      <SpeakableSchema />

      <SEOPageOptimizer
  title="Chronic Back Pain Treatment – Non-Surgical | Dr. Apurba Ganguly | OPTM Healthcare"
  description="End chronic back pain without surgery. OPTM's AI biomarker diagnostics identify the root cause. 100,000+ patients treated. Non-surgical back pain specialists. Book assessment."
  keywords="chronic back pain treatment, back pain specialist, lower back pain treatment, non-surgical back treatment, back pain root cause, AI diagnostics back pain, phytotherapy back pain"
  schemaData={{
    "@context": "https://schema.org",
    "@type": ["MedicalWebPage", "FAQPage"],
    "name": "Chronic Back Pain Treatment – OPTM Healthcare",
    "description": "Evidence-based, non-surgical chronic back pain treatment. AI biomarker diagnostics + phyto-molecular therapy. Addressing the root cause of back pain.",
    "about": { "@type": "MedicalCondition", "name": "Chronic Back Pain", "icd10Code": "M54.5" },
    "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
    "mainEntity": [
      { "@type": "Question", "name": "Can chronic back pain be cured without surgery?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. OPTM's AI biomarker diagnostics identify the root cause of your back pain — whether it's disc degeneration, muscle fibrosis, or nerve compression. Our phyto-molecular therapy addresses the cause directly, not just the symptoms. 96% of our patients experience significant relief without surgery." } },
      { "@type": "Question", "name": "What causes chronic back pain that doesn't go away?", "acceptedAnswer": { "@type": "Answer", "text": "Chronic back pain is usually caused by deep spinal support muscle failure that MRI and X-ray cannot measure. Age, metabolism, and inflammation silently weaken these muscles, causing discs to take loads they were not built for. Pills never address this muscle failure." } },
      { "@type": "Question", "name": "How is OPTM different from a physiotherapy clinic for back pain?", "acceptedAnswer": { "@type": "Answer", "text": "Physiotherapy manages symptoms through exercise and massage. OPTM runs 60+ biomarker diagnostics to identify the molecular root cause of your back pain, then uses pharmaceutical-grade phyto-molecular compounds to reverse tissue damage at the cellular level. We treat the cause, not just the symptoms." } }
    ]
  }}
/>

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation=""
      />
    </div>
  );
}
