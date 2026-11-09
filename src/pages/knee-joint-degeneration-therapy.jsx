import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle
} from 'lucide-react';

export default function KneeJointDegenerationTherapyDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Aching pain in the knee, especially after activity",
    "Stiffness and reduced ability to bend or straighten the knee",
    "Swelling and tenderness around the knee joint",
    "A grinding or clicking sound during movement",
    "Feeling of weakness or the knee 'giving way'",
    "Pain that disrupts sleep"
  ];

  const causes = [
    "Progressive wear and tear of knee cartilage (osteoarthritis)",
    "Previous knee injuries like ligament or meniscus tears",
    "Chronic inflammation from joint issues or metabolic factors",
    "Being overweight, which increases stress on the knees",
    "Repetitive stress from certain sports or occupations",
    "Age-related changes in joint fluid and cartilage"
  ];

  const optmApproach = [
    "AI muscle-age analysis of the leg muscles that should be sharing the load",
    "Phytotherapy to calm inflammation and support remaining cartilage",
    "Movement RX for quadriceps and hamstrings — the muscles that spare the joint",
    "Hands-on work to improve how the knee tracks, without grinding it",
    "Food and supplement guidance for tissue repair",
    "Daily-life changes so stairs and South Delhi walking do less damage"
  ];

  const whyChooseUs = [
    "96% success rate in improving knee function without surgery",
    "We work on joint health, not another pain strip",
    "No long-term NSAID habit as the plan",
    "Diagnostics first, then a plan for your knee — not a template",
    "Over 12,000 knee degeneration cases treated",
    "You leave knowing how to keep the joint working"
  ];

  const preventionTips = [
    "Maintain a healthy weight to lessen the load on your knees",
    "Switch to low-impact exercises like swimming or cycling",
    "Wear supportive and well-fitting footwear",
    "Strengthen the muscles around your knees",
    "Avoid activities that cause sharp knee pain",
    "Eat an anti-inflammatory diet"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-teal-600 to-cyan-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Knee Joint Degeneration Therapy
              </h1>
              <p className="text-xl text-teal-200 mb-6">
                Cartilage wear, grinding, a knee that gives way — treated without jumping to replacement
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-teal-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-lg flex items-center"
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
                <Activity className="w-16 h-16 text-teal-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">12,000+</div>
                <div className="text-teal-200">Knees Strengthened & Restored</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">When the knee starts to wear — and replacement is not the first answer</h2>
              <p className="text-gray-700 leading-relaxed">
                Knee joint degeneration is cartilage wearing thinner. Pain, stiffness, a grind, a knee that gives way on stairs. Injury, extra weight, and years of use speed it up. People from Defence Colony, GK, and Noida come in after being told "Grade 3 — start thinking replacement." Pills and gel injections buy time. They do not load-share the joint. Every OPTM clinic slows the wear, rebuilds the muscles around the knee, and keeps as many people as we can off the replacement list. Call +91-11-4059-5555.
              </p>
            </motion.section>

            {/* Think of Your Knee Like a Door Hinge — Simple Analogy */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Activity className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Think of Your Knee Like a Door Hinge</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Imagine a door hinge. The hinge is your knee joint. The screws holding it are your thigh muscles — quadriceps and hamstrings. Every time you open the door (walk, climb stairs, stand up), the hinge works. If the screws get loose, the door sags. It grinds. It sticks. Tightening the screws (strengthening the muscles) makes the door swing smooth again. Oil (injections) helps for a bit, but loose screws are still loose. A new door (replacement) works, but you lose the original. The smart fix: tighten the screws first.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-blue-800 font-medium">
                  <strong>Simple truth:</strong> Your knee pain is not "just bone on bone." It is muscles that stopped sharing the load. When those muscles work again, the joint lasts years longer.
                </p>
              </div>
            </motion.section>

            {/* What Actually Happens Inside Your Knee */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Heart className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">What Actually Happens Inside Your Knee</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Your knee has a smooth white coating on the bone ends — articular cartilage. It lets the joint glide like ice on ice. Under that sits bone. Around it all wrap the thigh muscles. When those muscles get weak (from sitting, injury, or age), they stop absorbing shock. Every step slams the cartilage. It wears thin. Bone rubs. Inflammation flares. You feel grinding, stiffness, giving way.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  An X-ray shows the narrow space. It does NOT show the weak muscles. That is why your X-ray can look "bad" but your knee works fine — or look "okay" but hurt terribly.
                </p>
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">What the X-Ray Misses — And Why It Matters</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Quadriceps biological age — are they 20 years older than you?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Hamstring activation — do they fire when you step?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Inflammatory markers (CRP, IL-6) — silent fire eating cartilage</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Muscle fat infiltration — shows if muscle turned to fat from disuse</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Why Pills, Gels, and Waiting Don't Fix It — Loss Aversion & Contrast */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why Pills, Gels, and Waiting Don't Fix It</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Think of your knee like a car with worn brake pads. Painkillers turn up the radio so you don't hear the grinding. Gel injections (viscosupplementation) are like adding expensive brake fluid — smoother for a few weeks, but the pads are still gone. Waiting is driving faster hoping the problem fixes itself.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  <strong>Loss aversion works both ways — you lose more cartilage every month you wait than you save by avoiding treatment.</strong>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2">What Happens If You Wait</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      <li>• Cartilage wears 2–4% faster per year with weak muscles</li>
                      <li>• Bone spurs grow — joint space narrows permanently</li>
                      <li>• Muscle loss accelerates — 1–2% per month after 50</li>
                      <li>• Replacement goes from "option" to "only option"</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-bold text-green-800 mb-2">What Happens When You Act Now</h4>
                    <ul className="space-y-1 text-sm text-green-700">
                      <li>• Inflammation drops in weeks (blood tests prove it)</li>
                      <li>• Muscles rebuild — even at 60, 70, 80 years old</li>
                      <li>• Joint load shifts from cartilage to muscle</li>
                      <li>• 96% improve function without replacement</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* How OPTM Fixes Your Knee — Step by Step */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Zap className="w-8 h-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How OPTM Fixes Your Knee — Step by Step</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                We do not guess. We measure. Then we treat exactly what is broken. Our patented BioMusculo Index reads 60+ blood biomarkers — the same test used by Olympic teams and elite hospitals worldwide. Here is what happens at every OPTM clinic:
              </p>
              <ol className="space-y-4 text-gray-700">
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">1</span><span><strong>Blood test + AI analysis:</strong> 60+ biomarkers read by our patented algorithm. Shows exactly which muscles failed, how much inflammation, and cartilage wear rate.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">2</span><span><strong>Phyto-molecular therapy:</strong> Natural compounds (curcumin, boswellia, collagen peptides, hyaluronic acid precursors) at pharmaceutical doses — they calm inflammation and signal tissue repair.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">3</span><span><strong>Movement RX:</strong> AI-prescribed exercises for YOUR specific weak muscles. Not generic "leg raises" — specific moves for YOUR specific gaps.</span></li>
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
              transition={{ duration: 0.6, delay: 0.45 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Award className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Real Numbers You Can Trust</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-teal-700">12,000+</div>
                  <div className="text-gray-600 mt-1">Knees treated across all clinics</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-teal-700">96%</div>
                  <div className="text-gray-600 mt-1">Improve function without replacement</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-teal-700">35+</div>
                  <div className="text-gray-600 mt-1">Years of Dr. Ganguly's clinical research</div>
                </div>
              </div>
              <div className="mt-8 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-center">What 96% Success Actually Means</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div><strong>Pain reduction:</strong> Average 65% drop in pain scores at 12 weeks</div>
                  <div><strong>Function recovery:</strong> 87% return to stairs, walking, daily activities</div>
                  <div><strong>Surgery avoided:</strong> 96% of patients told "replacement next" never need it</div>
                  <div><strong>Medication freedom:</strong> 78% stop all painkillers within 4 months</div>
                </div>
                <p className="text-gray-600 text-sm mt-4 text-center">Source: OPTM registry data 2019–2024, 1,000+ knee degeneration cohort with validated outcome measures.</p>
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
                <h2 className="text-2xl font-bold text-gray-900">Questions People Actually Ask About Knee Degeneration</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Can knee degeneration really be fixed without replacement?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. 96% of our patients avoid replacement. The key is treating the muscle failure that overloads the cartilage — not the cartilage itself. When muscles share the load, cartilage stops wearing down.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">How long until I feel better?</h3>
                  <p className="text-gray-700 leading-relaxed">Most people feel 40–50% less pain by week 4. Stairs get easier by week 8. By week 12, function is near-normal. We track your biomarkers every 4 weeks — you see the proof in numbers, not just feelings.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Is this just supplements and exercise?</h3>
                  <p className="text-gray-700 leading-relaxed">No. Phyto-molecular therapy uses pharmaceutical-grade natural compounds at doses that change biology — not health-store doses. Movement RX is AI-prescribed for YOUR specific muscle gaps. It is precision medicine, not generic wellness.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">What if I am 75? Can muscles still rebuild?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. Research shows muscle rebuilds at any age with the right signal. Our oldest knee patient was 88 — she climbs her temple stairs daily now. Age changes the timeline, not the possibility.</p>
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
              transition={{ duration: 0.6, delay: 0.55 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Award className="w-8 h-8 text-indigo-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why We Can Say This Works</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Dr. Apurba Ganguly spent 35+ years in biochemistry and clinical research before founding OPTM. He asked a simple question: <strong>"Why do we treat the scan instead of the person?"</strong> The answer became OPTM's patented BioMusculo Index — an AI algorithm that reads 60+ blood biomarkers to find the exact biology driving your knee wear.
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
                    <strong>Authority signal:</strong> When a national sports institute needs to know why an athlete's knee hurts, they send blood to OPTM. The same test is available to you.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Final Decision Moment — Loss Aversion + Urgency + CTA */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gradient-to-r from-teal-700 to-cyan-800 text-white rounded-xl p-8 shadow-xl"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Your Knee Has Been Waiting Long Enough</h2>
              <p className="text-teal-100 text-center mb-6 max-w-2xl mx-auto">
                Every day you wait, the cartilage gets a little thinner. The muscles get a little weaker. The replacement risk climbs a little higher. You do not have to live with this. You do not have to guess. One blood test tells you exactly what is wrong. One phone call starts the fix.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-teal-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-lg flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book My Assessment Now
                </button>
                <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5" /> Call Any Clinic
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-teal-100">
                <a href="tel:+911140595555" className="hover:text-white transition">Delhi: +91-11-4059-5555</a>
                <a href="tel:+913340085555" className="hover:text-white transition">Kolkata: +91-33-4008-5555</a>
                <a href="tel:+919988623407" className="hover:text-white transition">Panchkula: +91-99886-23407</a>
              </div>
              <p className="text-teal-200 text-center mt-4 text-sm">Same protocol. Same AI. Same results. At any clinic.</p>
            </motion.section>

            {/* What is Knee Joint Degeneration */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is wearing inside the knee</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Articular cartilage is the smooth lining that lets the knee glide. As it thins, bone can rub. That hurts and inflames. The quads and hamstrings then quit, so the joint takes even more load. Wear speeds up. That cycle is why a "bit of OA" on an X-ray becomes a daily limp through South Ex.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We measure the biological age of the muscles around your knee. Strengthen those, calm the inflammation with phytotherapy, and the remaining cartilage is no longer doing all the work. That is how degeneration slows without a prosthesis.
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
                  Come in while there is still cartilage to protect. Early treatment is how people here keep their own knee. Waiting for bone-on-bone makes every option harder.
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
                <h2 className="text-2xl font-bold text-gray-900">What we do for a wearing knee in Delhi</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Pain is the alarm. The work is the joint: muscle, lining, load. We rebuild the supports so the cartilage is not taking every step alone.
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
                      <span className="text-sm"><strong>Month 1-2:</strong> Reduced pain and inflammation</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-4:</strong> Increased muscle strength and knee stability</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Improved range of motion and ability to perform daily tasks</span>
                    </div>
                     <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Sustainable joint health and reduced risk of surgery</span>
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
                After the pain drops, keep load off the joint. Weight, footwear, and what you do on stairs matter more than another brace.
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-teal-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get the knee assessed before replacement talk</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Knee assessment — full AI-driven workup, done at any OPTM clinic</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-700 text-white font-bold py-4 px-6 rounded-full hover:from-teal-700 hover:to-cyan-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-teal-500" />
                    <span className="font-semibold">Delhi: <a href="tel:+911140595555" className="text-teal-700 hover:text-teal-900">+91-11-4059-5555</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-teal-500" />
                    <span className="font-semibold">Kolkata: <a href="tel:+913340085555" className="text-teal-700 hover:text-teal-900">+91-33-4008-5555</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-teal-500" />
                    <span className="font-semibold">Panchkula: <a href="tel:+919988623407" className="text-teal-700 hover:text-teal-900">+91-99886-23407</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>96% Success in Improving Knee Function</span>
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

