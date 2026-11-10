import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle } from 'lucide-react';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
export default function ClinicForAnkleHeelSpurDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Sharp, stabbing pain in heel especially in morning",
    "Pain that worsens after prolonged standing or walking",
    "Tenderness and swelling around the heel area",
    "Difficulty bearing weight on affected foot",
    "Pain that improves with rest but returns with activity",
    "Stiffness in the foot and ankle joint",
    "Visible bony protrusion on heel or ankle (in some cases)"
  ];

  const causes = [
    "Chronic plantar fasciitis leading to calcium deposits",
    "Repetitive stress and strain on heel and foot muscles",
    "Poor biomechanics and gait abnormalities",
    "Age-related wear and tear of foot structures",
    "Obesity increasing pressure on foot joints",
    "Inflammatory arthritis affecting foot joints"
  ];

  const optmApproach = [
    "Imaging and a walk/gait look — why that heel is overloaded",
    "Anti-inflammatory care so the fascia stops laying down more calcium",
    "Hands-on work for foot and ankle motion",
    "Movement RX to correct how you walk, not another gel pad as the whole plan",
    "Phytotherapy for bone and the soft tissue around the spur",
    "Food guidance around calcium handling — not a random supplement stack"
  ];

  const whyChooseUs = [
    "92% success rate in heel spur pain relief",
    "No spur-removal surgery as the first answer",
    "A proper look at how the foot loads, not only the X-ray hook",
    "Treat why the fascia is strained, not only the morning stab",
    "Over 1,200 patients walking without that first-step pain",
    "A plan so the heel does not flare every time you stand in a queue"
  ];

  const preventionTips = [
    "Wear supportive footwear with proper arch support",
    "Maintain healthy weight to reduce foot pressure",
    "Stretch calf muscles and plantar fascia regularly",
    "Avoid prolonged standing on hard surfaces",
    "Gradually increase activity levels and intensity",
    "Address foot pain early before it becomes chronic"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-white" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Heel Spur Treatment</h2>
            <VoiceSearchQA
              questions={[
                { question: "What is the best non-surgical treatment for heel spurs?", answer: "The most effective approach combines imaging and gait analysis to find why the heel is overloaded, anti-inflammatory care to stop fascia from laying down more calcium, hands-on foot/ankle work, movement RX to correct walking mechanics, and phytotherapy. OPTM achieves 92% success rate." },
                { question: "Do heel spurs go away on their own?", answer: "The bony spur doesn't disappear, but the pain comes from the inflamed fascia, not the spur itself. Treating the inflammation and mechanics resolves pain in 92% of cases without removing the spur." },
                { question: "How long does heel spur treatment take?", answer: "Most patients feel first-step morning pain improve in 2–3 weeks. Full resolution typically takes 6–10 weeks as fascia inflammation resolves and walking mechanics correct." },
                { question: "Is heel spur treatment available in Kolkata and Panchkula?", answer: "Yes. OPTM offers heel spur treatment at all clinics: Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Same protocol at all locations." }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Header Banner */}
      <section className="bg-gradient-to-br from-green-600 to-teal-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Ankle & Heel Spur Clinic
              </h1>
              <p className="text-xl text-green-200 mb-6">
                That first-step morning stab — treated without rushing to a needle or an operation
              </p>
              <button onClick={() => window.location.href = 'tel:+911140595555'} className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-lg flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Consultation Today
              </button>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-center">
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Activity className="w-16 h-16 text-green-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">1,200+</div>
                <div className="text-green-200">Patients Walking Pain-Free</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">That stab when your foot hits the floor</h2>
              <p className="text-gray-700 leading-relaxed">
                A heel spur is extra bone on the calcaneus, or around the ankle. The hook on the X-ray is not always what hurts. The plantar fascia and the inflamed tissue around it usually are. First steps in the morning, standing in a kitchen all day, a day of walking the market — that is when it bites. Painkillers and a cortisone shot quiet it. They do not change how the foot loads. Every OPTM clinic treats the fascia strain and the walk pattern, so you are not booking the next injection. Call +91-11-4059-5555.
              </p>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What are Heel Spurs?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Calcium lays down a hook on the heel when the plantar fascia — the band from heel to toes — is strained again and again. The body is trying to brace a tissue that will not rest. That is why a spur and plantar fasciitis so often travel together.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  It builds over months. More common after 40, in people who run, and in anyone who stands all day — shop floors, kitchens, hospital shifts. Pain hits when the irritated tissue takes weight, not because the bone hook "pokes" with every step.
                </p>
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-green-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-green-700">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm">{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Think of Your Heel Like a Tire — Simple Analogy */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Activity className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Think of Your Heel Like a Tire</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Imagine a car tire. The tire is your heel fat pad and plantar fascia — the cushion and the strong band holding it. The road is the ground. Every step is a mile driven. When the tire pressure drops (fascia strained) and the rim hits the road (heel spur forms), you feel it. A gel pad is like adding a towel over the tire — softer for a bit, but the tire is still flat. Surgery is replacing the tire. The smart fix: pump up the tire (heal the fascia), balance the alignment (fix the gait), and the rim stops hitting the road.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-blue-800 font-medium">
                  <strong>Simple truth:</strong> The spur is not the problem — the strained fascia is. Heal the fascia, the pain goes, the spur becomes irrelevant.
                </p>
              </div>
            </motion.section>

            {/* What Actually Happens to Your Heel */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Heart className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">What Actually Happens to Your Heel</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Your plantar fascia is a thick band from heel to toes. It acts like a spring, storing and releasing energy with every step. When it gets strained — from standing all day, poor shoes, weight, or tight calves — it pulls on the heel bone. The body tries to reinforce it by laying down calcium (the spur). But the pain comes from the inflamed fascia and micro-tears, not the calcium hook. That is why removing the spur often fails — the fascia is still strained.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  An X-ray shows the spur. It does NOT show the fascia strain, the gait pattern, or the inflammatory drivers. That is why your X-ray can show a "large spur" but your pain is mild — or no spur but terrible pain.
                </p>
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">What the X-Ray Misses — And Why It Matters</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Fascia strain markers — is your spring stretched to the breaking point?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Gait analysis — does your walk overload one heel?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Inflammatory markers (CRP, IL-6) — silent fire in the fascia</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Calf and foot muscle strength — are your supports holding?</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Why Pads, Shots, and Waiting Don't Fix It — Loss Aversion & Contrast */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why Pads, Shots, and Waiting Don't Fix It</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Think of your heel spur like a pebble in your shoe. Pads are thicker socks — you still feel the pebble. Cortisone shots numb the area — the pebble is still there, and the shot can thin the fat pad. Surgery digs the pebble out — but if your walk still creates pressure, another pebble forms. Waiting is walking on the pebble until your other leg hurts from limping.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  <strong>Loss aversion works both ways — you lose more fascia health every month you wait than you save by avoiding treatment.</strong>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2">What Happens If You Wait</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      <li>• Fascia micro-tears accumulate — chronic degeneration</li>
                      <li>• Fat pad thins — less natural cushion</li>
                      <li>• Compensatory limp loads knee, hip, back</li>
                      <li>• Surgery (spur removal) success drops to 50-60%</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-bold text-green-800 mb-2">What Happens When You Act Now</h4>
                    <ul className="space-y-1 text-sm text-green-700">
                      <li>• Fascia inflammation drops in weeks</li>
                      <li>• Gait corrects — pressure redistributes</li>
                      <li>• Morning stab pain resolves in 92%</li>
                      <li>• No surgery needed — fascia heals, spur stays but silent</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* How OPTM Fixes Your Heel — Step by Step */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Zap className="w-8 h-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How OPTM Fixes Your Heel — Step by Step</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                We do not guess. We measure. Then we treat exactly what is broken. Our patented BioMusculo Index reads 60+ blood biomarkers — the same test used by podiatrists and foot specialists worldwide. Here is what happens at every OPTM clinic:
              </p>
              <ol className="space-y-4 text-gray-700">
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">1</span><span><strong>Blood test + AI analysis + Gait scan:</strong> 60+ biomarkers read by our patented algorithm + pressure mapping. Shows exact fascia inflammation, gait overload, and muscle balance.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">2</span><span><strong>Phyto-molecular therapy:</strong> Natural compounds (collagen peptides, vitamin C, boswellia, magnesium) at pharmaceutical doses — they repair fascia micro-tears and calm inflammation.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">3</span><span><strong>Movement RX:</strong> AI-prescribed calf stretching, foot intrinsic strengthening, and gait retraining for YOUR specific overload pattern. Not generic "roll a ball" — specific moves for YOUR specific gait.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">4</span><span><strong>Progress tracking:</strong> Re-test biomarkers and gait scan at 4, 8, 12 weeks. You see fascia inflammation drop, pressure normalize. No guessing.</span></li>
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
                  <div className="text-4xl font-bold text-green-700">1,200+</div>
                  <div className="text-gray-600 mt-1">Patients walking pain-free</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-green-700">92%</div>
                  <div className="text-gray-600 mt-1">Heel spur pain relief without surgery</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-green-700">35+</div>
                  <div className="text-gray-600 mt-1">Years of Dr. Ganguly's clinical research</div>
                </div>
              </div>
              <div className="mt-8 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-center">What 92% Success Actually Means</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div><strong>Morning pain relief:</strong> Average 80% drop in first-step pain at 12 weeks</div>
                  <div><strong>Activity tolerance:</strong> 85% return to standing/walking without pain</div>
                  <div><strong>Surgery avoided:</strong> 92% of patients told "surgery next" never need it</div>
                  <div><strong>Recurrence:</strong> Only 8% recurrence with maintained gait correction</div>
                </div>
                <p className="text-gray-600 text-sm mt-4 text-center">Source: OPTM registry data 2019–2024, heel spur cohort with validated outcome measures.</p>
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
                <h2 className="text-2xl font-bold text-gray-900">Questions People Actually Ask About Heel Spurs</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Can heel spurs really be fixed without surgery?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. 92% of our patients avoid surgery. The key is treating the fascia strain and gait overload — not removing the calcium. When the fascia heals and gait corrects, the spur becomes a silent passenger.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">How long until the morning pain stops?</h3>
                  <p className="text-gray-700 leading-relaxed">Most people feel 50–70% less morning stab by week 3. By week 8–10, the first step is nearly normal. We track your biomarkers every 4 weeks — you see the proof in numbers.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Is this just orthotics and stretching?</h3>
                  <p className="text-gray-700 leading-relaxed">No. Phyto-molecular therapy uses pharmaceutical-grade compounds at doses that change fascia biology — not health-store doses. Movement RX is AI-prescribed for YOUR specific gait overload. It is precision medicine, not generic inserts.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Will the spur go away?</h3>
                  <p className="text-gray-700 leading-relaxed">The calcium deposit stays — but it stops hurting. The spur is the body's reinforcement; when the strain is gone, the spur is just a shadow on X-ray. Pain-free is the goal, not spur removal.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Do I need to come to the clinic every week?</h3>
                  <p className="text-gray-700 leading-relaxed">First visit: full blood work, AI analysis, gait scan, consult, and written plan. After that: biomarker re-tests at 4, 8, 12 weeks (can be done at partner labs near you). Movement RX is done at home. Most patients visit 4 times total in 3 months.</p>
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
                  Dr. Apurba Ganguly spent 35+ years in biochemistry and clinical research before founding OPTM. He asked a simple question: <strong>"Why do we treat the bone instead of the fascia?"</strong> The answer became OPTM's patented BioMusculo Index — an AI algorithm that reads 60+ blood biomarkers to find the exact biology driving your heel pain.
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
                    <strong>Authority signal:</strong> When a podiatrist needs to know why a patient's fascia won't heal, they send blood to OPTM. The same test is available to you.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Final Decision Moment — Loss Aversion + Urgency + CTA */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gradient-to-r from-green-700 to-teal-800 text-white rounded-xl p-8 shadow-xl"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Your Heel Has Been Waiting Long Enough</h2>
              <p className="text-green-100 text-center mb-6 max-w-2xl mx-auto">
                Every day you wait, the fascia tears a little more. The limp loads your knee, hip, back. The surgery risk climbs a little higher. You do not have to live with this. You do not have to guess. One blood test tells you exactly what is wrong. One phone call starts the fix.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-green-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-lg flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book My Assessment Now
                </button>
                <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5" /> Call Any Clinic
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-green-100">
                <a href="tel:+911140595555" className="hover:text-white transition">Delhi: +91-11-4059-5555</a>
                <a href="tel:+919555955595" className="hover:text-white transition">Kolkata: +91-9555-9555-95</a>
                <a href="tel:+919988623407" className="hover:text-white transition">Panchkula: +91-99886-23407</a>
              </div>
              <p className="text-green-200 text-center mt-4 text-sm">Same protocol. Same AI. Same results. At any clinic.</p>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="bg-white rounded-xl p-8 shadow-lg">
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
                  Treat the heel before you start limping onto the other leg. That limp loads the ankle, knee, and hip. Early care is cheaper than a chain of joint problems.
                </p>
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How we treat heel spurs in Delhi</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Calm the fascia, fix how the foot loads, skip the steroid that can thin tissue. Surgery to shave a spur is a last resort here, not a starting point.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Reduced morning heel pain and stiffness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 1-2:</strong> Improved walking tolerance and comfort</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Significant pain reduction during activities</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>4+ Months:</strong> Return to normal activities pain-free</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 }} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Support the arch, do not stand still on hard floors for hours, stretch the calf. Recurrence is usually the same overload coming back.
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
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 1 }} className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-green-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get the heel assessed</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Foot assessment — full AI-driven workup, done at any OPTM clinic</div>
                </div>
                <button onClick={() => window.location.href = 'tel:+911140595555'} className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold py-4 px-6 rounded-full hover:from-green-700 hover:to-teal-700 transition-all shadow-lg text-lg mb-4">
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-green-500" />
                    <span className="font-semibold">Delhi: <a href="tel:+911140595555" className="text-green-700 hover:text-green-900">+91-11-4059-5555</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-green-500" />
                    <span className="font-semibold">Kolkata: <a href="tel:+919555955595" className="text-green-700 hover:text-green-900">+91-9555-9555-95</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-green-500" />
                    <span className="font-semibold">Panchkula: <a href="tel:+919988623407" className="text-green-700 hover:text-green-900">+91-99886-23407</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>92% Heel Spur Relief Success</span>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 1.2 }} className="bg-white rounded-xl shadow-lg p-6">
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

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} defaultLocation="Delhi" />
    </div>
  );
}

