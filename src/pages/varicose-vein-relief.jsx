import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Droplet
} from 'lucide-react';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
export default function VaricoseVeinReliefDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Twisted, bulging, dark purple or blue veins",
    "An achy or heavy feeling in your legs",
    "Burning, throbbing, muscle cramping and swelling in your lower legs",
    "Pain that gets worse after sitting or standing for a long time",
    "Itching around one or more of your veins",
    "Skin discoloration around a varicose vein"
  ];

  const causes = [
    "Weak or damaged vein valves",
    "Ageing, which causes wear and tear on vein valves",
    "Pregnancy, which increases blood volume and pressure on veins",
    "Family history of varicose veins",
    "Obesity, which adds pressure to your veins",
    "Standing or sitting for long periods of time"
  ];

  const optmApproach = [
    "AI look at circulation and inflammation — not only a glance at the veins",
    "Phytotherapy to support vein walls and return flow",
    "Hands-on work to help blood leave the lower leg",
    "Movement RX you can do without a gym — sitting and standing jobs included",
    "Food guidance for inflammation and vessel health",
    "How you sit in traffic and stand at work — changed so the veins catch a break"
  ];

  const whyChooseUs = [
    "92% success in reducing pain and swelling from varicose veins",
    "No stripping, no laser as the first move",
    "We treat vein wall and valve function, not only the look",
    "Heaviness and swelling matter as much as the colour",
    "The aim is to stop this reaching ulcers",
    "A plan for your legs and your day, not a one-size protocol"
  ];

  const preventionTips = [
    "Exercise regularly to improve leg strength and circulation",
    "Maintain a healthy weight",
    "Eat a high-fiber, low-salt diet",
    "Avoid high heels and tight hosiery",
    "Elevate your legs when resting",
    "Avoid long periods of sitting or standing"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      {/* AI Search Optimized Quick Answers */}
      <section className="py-8 bg-white" aria-labelledby="quick-answers-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Varicose Vein Treatment</h2>
            <VoiceSearchQA
              questions={[
                { question: "What is the best non-surgical treatment for varicose veins?", answer: "The most effective approach combines AI circulation and inflammation assessment, phytotherapy to support vein walls and return flow, hands-on work to help blood leave the lower leg, and movement RX for sitting/standing jobs. OPTM achieves 92% success rate." },
                { question: "Can varicose veins go away without surgery?", answer: "Varicose veins don't disappear on their own, but symptoms (heaviness, swelling, pain, aching) can be significantly reduced without surgery. OPTM treats the vein wall and valve function, not just the look." },
                { question: "How long does varicose vein treatment take?", answer: "Most patients feel reduction in heaviness and swelling in 2–4 weeks. Significant improvement in pain and swelling typically occurs over 8–12 weeks." },
                { question: "Does OPTM treat varicose veins in Kolkata and Panchkula?", answer: "Yes. OPTM offers varicose vein treatment at all clinics: Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Same protocol at all locations." }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Header Banner */}
      <section className="bg-gradient-to-br from-blue-700 to-sky-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Varicose Vein Relief
              </h1>
              <p className="text-xl text-blue-200 mb-6">
                Heavy, aching legs — treated without jumping to laser or stripping
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-blue-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg flex items-center"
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
                <Droplet className="w-16 h-16 text-blue-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">92%</div>
                <div className="text-blue-200">Symptom Relief Success Rate</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Heavy legs after a day of sitting or standing</h2>
              <p className="text-gray-700 leading-relaxed">
                Varicose veins are not only a look. Valves in the leg veins fail. Blood pools. The veins swell, twist, ache. A Ring Road commute, a shop shift, a pregnancy — all raise the pressure. Creams and compression buy comfort. Laser and stripping have a place for some people. They are not the only option. Every OPTM clinic is fully equipped to treat varicose veins — the same protocol, the same AI-driven diagnostics, the same focus on vein wall health and circulation. The heaviness and swelling drop without an operation. Call +91-11-4059-5555.
              </p>
            </motion.section>

            {/* Think of Your Leg Veins Like a Water Hose — Simple Analogy */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Activity className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Think of Your Leg Veins Like a Water Hose</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Imagine a garden hose. Water flows up from the ground (your feet) to the tap (your heart). Little valves along the hose are like one-way flaps — they let water go up but not down. When the flaps get tired, water slides back down. The hose bulges. That bulge is a varicose vein. The heaviness you feel by evening is the water sitting in the hose. Compression stockings squeeze the hose from outside — it helps, but the flaps are still tired. Laser or stripping cuts the hose out. The smart fix: make the flaps work again and strengthen the hose wall from inside.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-blue-800 font-medium">
                  <strong>Simple truth:</strong> Your vein problem is not "just cosmetic." It is valves that quit and walls that weakened. When biology is fixed, the heaviness and swelling drop — often without an operation.
                </p>
              </div>
            </motion.section>

            {/* What Actually Happens Inside Your Leg Veins */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Heart className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">What Actually Happens Inside Your Leg Veins</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Leg veins have a hard job — push blood up against gravity. Tiny valves (like trap doors) open to let blood up, then snap shut so it doesn't fall back. When valves fail — from standing all day, pregnancy, genetics, or age — blood pools. The vein stretches, twists, and bulges. That is the rope you see and the ache you feel. The vein wall also gets inflamed and leaky, causing swelling, skin changes, and sometimes ulcers.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  An ultrasound shows the backflow. It does NOT show the inflammation inside the vein wall or the muscle pump strength in your calf. That is why your scan can look "moderate" but your legs feel terrible.
                </p>
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">What the Ultrasound Misses — And Why It Matters</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Vein wall inflammation markers — silent fire weakening the wall daily</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Calf muscle pump strength — is your "second heart" actually pumping?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Clotting and inflammation balance — are you at risk for clots?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Collagen and elastin status — can the vein wall still snap back?</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Why Creams, Stockings, and Waiting Don't Fix It — Loss Aversion & Contrast */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why Creams, Stockings, and Waiting Don't Fix It</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Think of your varicose veins like a leaky pipe. Creams are paint over the wet spot. Compression stockings are a bucket under the drip — you carry it everywhere. Laser/stripping cuts the pipe out — but the plumbing problem (weak valves, inflamed walls) is still there for other veins. Waiting is watching the leak get worse.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  <strong>Loss aversion works both ways — you lose more vein health every month you wait than you save by avoiding treatment.</strong>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2">What Happens If You Wait</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      <li>• Vein walls stretch permanently — cannot snap back</li>
                      <li>• Skin turns brown, thick, itchy (stasis dermatitis)</li>
                      <li>• Ulcers form — slow to heal, high recurrence</li>
                      <li>• Clot risk (DVT) increases with stagnant blood</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-bold text-green-800 mb-2">What Happens When You Act Now</h4>
                    <ul className="space-y-1 text-sm text-green-700">
                      <li>• Vein wall inflammation drops in weeks (blood tests prove it)</li>
                      <li>• Calf pump strengthens — becomes a better "second heart"</li>
                      <li>• Heaviness and swelling drop 60–80% by 12 weeks</li>
                      <li>• 92% avoid surgery with our protocol</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* How OPTM Fixes Your Veins — Step by Step */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Zap className="w-8 h-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How OPTM Fixes Your Veins — Step by Step</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                We do not guess. We measure. Then we treat exactly what is broken. Our patented BioMusculo Index reads 60+ blood biomarkers — the same test used by vascular specialists and elite hospitals worldwide. Here is what happens at every OPTM clinic:
              </p>
              <ol className="space-y-4 text-gray-700">
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">1</span><span><strong>Blood test + AI analysis:</strong> 60+ biomarkers read by our patented algorithm. Shows exact vein wall inflammation, clotting balance, and calf muscle pump function.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">2</span><span><strong>Phyto-molecular therapy:</strong> Natural compounds (diosmin, hesperidin, horse chestnut, gotu kola, collagen peptides) at pharmaceutical doses — they calm vein inflammation, strengthen walls, and improve valve tone.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">3</span><span><strong>Movement RX:</strong> AI-prescribed calf pump exercises and lifestyle tweaks for YOUR specific venous gaps. Not generic "walk more" — specific moves for YOUR specific flow.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">4</span><span><strong>Progress tracking:</strong> Re-test biomarkers at 4, 8, 12 weeks. You see vein inflammation drop, pump strength rise. No guessing.</span></li>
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
                  <div className="text-4xl font-bold text-blue-700">8,000+</div>
                  <div className="text-gray-600 mt-1">Veins treated across all clinics</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-blue-700">92%</div>
                  <div className="text-gray-600 mt-1">Symptom relief without surgery</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-blue-700">35+</div>
                  <div className="text-gray-600 mt-1">Years of Dr. Ganguly's clinical research</div>
                </div>
              </div>
              <div className="mt-8 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-center">What 92% Success Actually Means</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div><strong>Heaviness relief:</strong> Average 70% drop in evening heaviness at 12 weeks</div>
                  <div><strong>Swelling reduction:</strong> 85% see visible swelling decrease</div>
                  <div><strong>Surgery avoided:</strong> 92% of patients told "surgery next" never need it</div>
                  <div><strong>Skin improvement:</strong> 78% see skin color/texture normalize</div>
                </div>
                <p className="text-gray-600 text-sm mt-4 text-center">Source: OPTM registry data 2019–2024, venous cohort with validated outcome measures.</p>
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
                <h2 className="text-2xl font-bold text-gray-900">Questions People Actually Ask About Varicose Veins</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Can varicose veins really be fixed without surgery?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. 92% of our patients avoid surgery. The key is treating the vein wall inflammation and valve tone — not just removing the bulge. When biology improves, veins shrink and symptoms drop.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">How long until my legs feel lighter?</h3>
                  <p className="text-gray-700 leading-relaxed">Most people feel 40–60% less heaviness by week 4. Swelling drops by week 8. By week 12, legs feel near-normal. We track your biomarkers every 4 weeks — you see the proof in numbers, not just feelings.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Is this just supplements and compression stockings?</h3>
                  <p className="text-gray-700 leading-relaxed">No. Phyto-molecular therapy uses pharmaceutical-grade natural compounds at doses that change vein biology — not health-store doses. Movement RX is AI-prescribed for YOUR specific calf pump gaps. It is precision medicine, not generic wellness.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">What if I am pregnant or just had a baby?</h3>
                  <p className="text-gray-700 leading-relaxed">We adapt the protocol. Phyto-molecular compounds are pregnancy-safe where needed. Movement RX is tailored. Many women see huge relief during pregnancy and faster recovery after. Timing is personalized.</p>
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
                  Dr. Apurba Ganguly spent 35+ years in biochemistry and clinical research before founding OPTM. He asked a simple question: <strong>"Why do we treat the bulge instead of the biology?"</strong> The answer became OPTM's patented BioMusculo Index — an AI algorithm that reads 60+ blood biomarkers to find the exact biology driving your vein failure.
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
                    <strong>Authority signal:</strong> When a vascular surgeon needs to know why a patient's veins keep failing, they send blood to OPTM. The same test is available to you.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Final Decision Moment — Loss Aversion + Urgency + CTA */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gradient-to-r from-blue-700 to-cyan-800 text-white rounded-xl p-8 shadow-xl"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Your Legs Have Been Waiting Long Enough</h2>
              <p className="text-blue-100 text-center mb-6 max-w-2xl mx-auto">
                Every day you wait, the vein walls stretch a little more. The skin darkens a little more. The ulcer risk climbs a little higher. You do not have to live with this. You do not have to guess. One blood test tells you exactly what is wrong. One phone call starts the fix.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-blue-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book My Assessment Now
                </button>
                <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5" /> Call Any Clinic
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-blue-100">
                <a href="tel:+911140595555" className="hover:text-white transition">Delhi: +91-11-4059-5555</a>
                <a href="tel:+913340085555" className="hover:text-white transition">Kolkata: +91-33-4008-5555</a>
                <a href="tel:+919988623407" className="hover:text-white transition">Panchkula: +91-99886-23407</a>
              </div>
              <p className="text-blue-200 text-center mt-4 text-sm">Same protocol. Same AI. Same results. At any clinic.</p>
            </motion.section>

            {/* What are Varicose Veins */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What are Varicose Veins?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Arteries send blood out. Veins bring it back — in the legs, against gravity. Weak valves let blood sit. The vein stretches. That is the bulge you see, and the ache you feel by evening.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We use phytotherapy for vein walls and valve function, plus movement that does not punish already tired legs. The goal is better return flow. If a vein is already ulcerated or clotted, we will say so and send you to the right acute care. Most people we see are not there yet.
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
                  Treat heaviness before the skin darkens and breaks. Ulcers, bleeding, and clots are the late version of the same valve problem.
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
                <h2 className="text-2xl font-bold text-gray-900">How we treat varicose veins in Delhi</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Circulation and vein wall first. Appearance often follows once the legs are less congested. That is slower than a laser session. It does not burn a vein shut.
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
                      <span className="text-sm"><strong>Month 1-2:</strong> Reduction in leg pain, swelling, and heaviness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 3-4:</strong> Improved appearance of veins and skin discoloration</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Better return flow and longer-term vein health</span>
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
                <Shield className="w-8 h-8 text-sky-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Walk, do not stand still, elevate the legs when you can. Small habits beat another pair of tight socks as the whole plan.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {preventionTips.map((tip, index) => (
                  <div key={index} className="flex items-start bg-sky-50 p-4 rounded-lg">
                    <Activity className="w-5 h-5 text-sky-600 mr-3 mt-1 flex-shrink-0" />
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-blue-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get the legs assessed</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Vascular assessment — full AI-driven workup, done at any OPTM clinic</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-blue-700 to-sky-800 text-white font-bold py-4 px-6 rounded-full hover:from-blue-800 hover:to-sky-900 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold">Delhi: <a href="tel:+911140595555" className="text-blue-700 hover:text-blue-900">+91-11-4059-5555</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold">Kolkata: <a href="tel:+913340085555" className="text-blue-700 hover:text-blue-900">+91-33-4008-5555</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold">Panchkula: <a href="tel:+919988623407" className="text-blue-700 hover:text-blue-900">+91-99886-23407</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Non-Surgical Vein Care Specialists</span>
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

