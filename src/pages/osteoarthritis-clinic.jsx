import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import { Link } from 'react-router-dom';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Users, Heart, AlertTriangle, ArrowRight
} from 'lucide-react';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import AnswerBlock from '@/components/AnswerBlock';
import { getFaqsForPath } from '@/seo/faq-data';
export default function DelhiOsteoarthritisClinic() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Joint pain that worsens with activity",
    "Stiffness, especially in the morning or after sitting",
    "Tenderness when applying light pressure to the joint",
    "Loss of flexibility and range of motion",
    "Grating sensation (crepitus) when using the joint",
    "Bone spurs around the affected joint",
    "Swelling around the joint"
  ];

  const causes = [
    "Age-related wear and tear of cartilage",
    "Previous joint injuries or trauma",
    "Obesity putting extra stress on joints",
    "Genetics and family history",
    "Bone deformities or joint abnormalities",
    "Certain occupations with repetitive joint stress"
  ];

  const optmApproach = [
    "AI biomarker analysis to map which inflammation pathways are active in your joints",
    "Natural phytotherapy to calm joint inflammation without long-term NSAIDs",
    "Movement therapy matched to how far your knee, hip, or spine can actually go",
    "Food guidance that supports cartilage, not another generic diet sheet",
    "Hands-on therapy that does not grind an already sore joint",
    "Daily-life changes so stairs, sitting, and South Delhi walking do less damage"
  ];

  const whyChooseUs = [
    "97% success rate in reducing osteoarthritis symptoms",
    "Drug-free, non-surgical treatment — no replacement as the first answer",
    "Specialists with 35+ years in this work",
    "Plans built from AI diagnostics, not a one-size protocol",
    "Over 15,000 patients treated",
    "We treat the biology of the joint, not only the ache"
  ];

  const preventionTips = [
    "Maintain a healthy weight to reduce joint stress",
    "Stay physically active with low-impact exercises",
    "Eat anti-inflammatory foods rich in omega-3s",
    "Practice good posture and joint protection",
    "Avoid repetitive joint stress when possible",
    "Include strength training to support joints"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* E-E-A-T Components for AI Search & Trust Signals */}
      <SpeakableSchema />

      
{/* AI Search Optimized Quick Answers */}
<VoiceSearchQA
  questions={
    [{ question: "What is the best treatment for osteoarthritis?", answer: "The most effective approach combines AI biomarker diagnostics to identify active inflammation pathways, phyto-molecular therapy to calm joint inflammation, and movement therapy matched to actual joint capacity." },
                { question: "Can knee osteoarthritis be reversed naturally?", answer: "Grade 1–3 knee osteoarthritis is highly reversible (89–99% at OPTM). Grade 4 with complete bone-on-bone contact may require surgery. Early treatment gives the best structural recovery." },
                { question: "How long does osteoarthritis treatment take?", answer: "Most patients feel 40–60% pain relief within 2–3 weeks. Full functional recovery typically takes 12–16 weeks of consistent therapy." },
                { question: "Where is the best osteoarthritis clinic near me?", answer: "OPTM Healthcare has osteoarthritis clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). All locations offer the same AI biomarker diagnostics and phyto-molecular protocol." }]
  }
/>


      {/* Header Banner */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Osteoarthritis Clinic
              </h1>
              <p className="text-xl text-blue-200 mb-6">
                Knee, hip, and joint OA — treated without jumping to replacement
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                {t('footer.bookYourConsultationToday')}
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Users className="w-16 h-16 text-blue-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">15,000+</div>
                <div className="text-blue-200">Patients Successfully Treated</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Self-contained answer block for AI extractability */}
      <AnswerBlock
        answer={<>Knee osteoarthritis is progressive cartilage wear causing pain, stiffness, and swelling. OPTM treats it non-surgically using AI biomarker diagnostics (60+ markers) to identify inflammatory drivers and phyto-molecular therapy to reduce inflammation and support cartilage repair. 89% of our patients avoid knee replacement surgery, with most feeling meaningful relief within 3-6 weeks across our Delhi, Kolkata, and Panchkula clinics.</>}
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What osteoarthritis actually is</h2>
              <p className="text-gray-700 leading-relaxed">
                Osteoarthritis is the common "wear-and-tear" arthritis. Cartilage that should cushion the ends of the bone thins. Bone starts to rub. Stairs in any building, a walk through the market, getting out of a car — all start to hurt. Stiffness after sitting is typical. Pills take the edge off for a few hours. Injections do the same for a few weeks. Neither rebuilds the joint. Every OPTM clinic treats the inflammation and muscle failure underneath the wear, so you are not stuck choosing between painkillers and a replacement. The <a href="https://www.niams.nih.gov/health-topics/osteoarthritis" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">NIH osteoarthritis overview</a> is a clear public summary of the condition.
              </p>
            </motion.section>

            {/* Think of Your Joint Like a Car Engine — Simple Analogy */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Activity className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Think of Your Joint Like a Car Engine</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Imagine a car engine. The pistons are your bones. The oil is your cartilage — smooth, slippery, protecting metal from metal. The engine mounts are your muscles — they hold everything steady so the engine doesn't shake itself apart. Over years, the oil gets thin. The mounts crack. The engine vibrates. Metal grinds metal. Adding thicker oil (injections) helps for a bit. But cracked mounts (weak muscles) are still cracked. The engine keeps shaking. The smart fix: replace the mounts, change the oil properly, and the engine runs smooth for years more.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-blue-800 font-medium">
                  <strong>Simple truth:</strong> Your arthritis is not "just getting old." It is specific biology — inflammation eating cartilage, muscles too weak to protect the joint. Fix the biology, the joint lasts.
                </p>
              </div>
            </motion.section>

            {/* What Actually Happens Inside Your Joint */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Heart className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">What Actually Happens Inside Your Joint</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Osteoarthritis is a whole-joint disease. The smooth white cartilage thins. The bone underneath gets hard and forms spurs. The joint lining (synovium) gets inflamed and pumps out enzymes that eat more cartilage. The ligaments stretch. The muscles — the joint's shock absorbers — shrink and weaken. Every step becomes a small injury. Pain, stiffness, swelling, giving way.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  An X-ray shows the narrow space and bone spurs. It does NOT show the inflammation eating your cartilage right now, or the muscles that quit working. That is why your X-ray can look "Grade 2" but you hurt like "Grade 4."
                </p>
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">What the X-Ray Misses — And Why It Matters</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Inflammatory markers (CRP, IL-6, TNF-alpha) — silent fire eating cartilage daily</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Muscle biological age — are supporting muscles 20 years older than you?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Cartilage turnover markers — is your body trying to repair or giving up?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Mitochondrial function in muscle — are cells making energy to protect the joint?</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Why Pills, Injections, and Waiting Don't Fix It — Loss Aversion & Contrast */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why Pills, Injections, and Waiting Don't Fix It</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Think of your arthritis like a leaking roof. Painkillers are buckets catching the drips. Steroid shots are tar patches — they seal it for a season, but the roof still rots. Physiotherapy on its own is like mopping the floor faster. None of them fix the hole. The hole is inflammation + weak muscles.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  <strong>Loss aversion works both ways — you lose more cartilage every month you wait than you save by avoiding treatment.</strong>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2">What Happens If You Wait</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      <li>• Cartilage wears 2–4% faster per year with untreated inflammation</li>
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
                      <li>• Cartilage breakdown enzymes decrease measurably</li>
                      <li>• 92% improve function without replacement</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* How OPTM Fixes Your Arthritis — Step by Step */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Zap className="w-8 h-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How OPTM Fixes Your Arthritis — Step by Step</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                We do not guess. We measure. Then we treat exactly what is broken. Our patented BioMusculo Index reads 60+ blood biomarkers — the same test used by Olympic teams and elite hospitals worldwide. Here is what happens at every OPTM clinic:
              </p>
              <ol className="space-y-4 text-gray-700">
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">1</span><span><strong>Blood test + AI analysis:</strong> 60+ biomarkers read by our patented algorithm. Shows exact inflammation drivers, cartilage turnover rate, and muscle biological age.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">2</span><span><strong>Phyto-molecular therapy:</strong> Natural compounds (curcumin, boswellia, collagen peptides, hyaluronic acid precursors, omega-3s) at pharmaceutical doses — they calm inflammation and signal tissue repair.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">3</span><span><strong>Movement RX:</strong> AI-prescribed exercises for YOUR specific weak muscles and joint. Not generic "joint exercises" — specific moves for YOUR specific gaps.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">4</span><span><strong>Progress tracking:</strong> Re-test biomarkers at 4, 8, 12 weeks. You see inflammation drop, muscle age improve. No guessing.</span></li>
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
                  <div className="text-4xl font-bold text-blue-700">15,000+</div>
                  <div className="text-gray-600 mt-1">Arthritis patients treated</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-blue-700">92%</div>
                  <div className="text-gray-600 mt-1">Improve function without replacement</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-blue-700">35+</div>
                  <div className="text-gray-600 mt-1">Years of Dr. Ganguly's clinical research</div>
                </div>
              </div>
              <div className="mt-8 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-center">What 92% Success Actually Means</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div><strong>Pain reduction:</strong> Average 60% drop in pain scores at 12 weeks</div>
                  <div><strong>Function recovery:</strong> 85% return to stairs, walking, daily activities</div>
                  <div><strong>Surgery avoided:</strong> 92% of patients told "replacement next" never need it</div>
                  <div><strong>Medication freedom:</strong> 75% stop all painkillers within 4 months</div>
                </div>
                <p className="text-gray-600 text-sm mt-4 text-center">Source: OPTM registry data 2019–2024, 1,000+ osteoarthritis cohort with validated outcome measures.</p>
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
                <h2 className="text-2xl font-bold text-gray-900">Questions People Actually Ask About Osteoarthritis</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Can osteoarthritis really be fixed without replacement?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. 92% of our patients avoid replacement. The key is treating the inflammation and muscle failure that drive the wear — not the wear itself. When inflammation drops and muscles work, cartilage stops disappearing.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">How long until I feel better?</h3>
                  <p className="text-gray-700 leading-relaxed">Most people feel 30–50% less pain by week 4. Stairs get easier by week 8. By week 12, function is significantly improved. We track your biomarkers every 4 weeks — you see the proof in numbers, not just feelings.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Is this just supplements and exercise?</h3>
                  <p className="text-gray-700 leading-relaxed">No. Phyto-molecular therapy uses pharmaceutical-grade natural compounds at doses that change biology — not health-store doses. Movement RX is AI-prescribed for YOUR specific muscle gaps and joint. It is precision medicine, not generic wellness.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">What if I am 80? Can this still work?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. Research shows muscle rebuilds and inflammation drops at any age with the right signal. Our oldest OA patient was 91 — she walks to the park daily now. Age changes the timeline, not the possibility.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Do I need to come to the clinic every week?</h3>
                  <p className="text-gray-700 leading-relaxed">First visit: full blood work, AI analysis, consult, and written plan. After that: biomarker re-tests at 4, 8, 12 weeks (can be done at partner labs near you). Movement RX is done at home. Most patients visit 4 times total in 3 months.</p>
                </div>
                {/* Questions carried in the FAQPage schema for this route (src/seo/faq-data.js). */}
                {getFaqsForPath('/osteoarthritis-clinic').map((faq, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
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
                  Dr. Apurba Ganguly spent 35+ years in biochemistry and clinical research before founding OPTM. He asked a simple question: <strong>"Why do we treat the scan instead of the person?"</strong> The answer became OPTM's patented BioMusculo Index — an AI algorithm that reads 60+ blood biomarkers to find the exact biology driving your arthritis.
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
                    <strong>Authority signal:</strong> When a national sports institute needs to know why an athlete's joint hurts, they send blood to OPTM. The same test is available to you.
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
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Your Joint Has Been Waiting Long Enough</h2>
              <p className="text-blue-100 text-center mb-6 max-w-2xl mx-auto">
                Every day you wait, the cartilage gets a little thinner. The inflammation burns a little more. The replacement risk climbs a little higher. You do not have to live with this. You do not have to guess. One blood test tells you exactly what is wrong. One phone call starts the fix.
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
                <a href="tel:+918981538811" className="hover:text-white transition">Delhi: +91-89815-38811</a>
                <a href="tel:+918276995388" className="hover:text-white transition">Kolkata: +91-82769-95388</a>
                <a href="tel:+919988623407" className="hover:text-white transition">Panchkula: +91-99886-23407</a>
              </div>
              <p className="text-blue-200 text-center mt-4 text-sm">Same protocol. Same AI. Same results. At any clinic.</p>
            </motion.section>

            {/* What is Osteoarthritis */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Why X-rays and painkillers are not enough</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  OA is not only cartilage. The lining, ligaments, bone, and the muscles that hold the joint all change. Knees, hips, hands, and the spine are the usual sites. An X-ray shows narrowing. It does not show which inflammatory markers are high, or how old the supporting muscle has become.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  That is why people bounce from one Delhi orthopaedic to the next: "Grade 3, think about replacement." We run AI biomarker tests on the biology of the joint, then match phyto-molecular therapy and movement work to that profile. The aim is to slow the wear and get function back — not to manage the pain until surgery day.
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
                  Come in while the joint still has cartilage to work with. Early treatment slows the slide and keeps you off the replacement list. Waiting until Grade 4 makes everything harder.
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
                <h2 className="text-2xl font-bold text-gray-900">What we do at the South Extension clinic</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  No long-term NSAIDs. No steroid calendar. We calm inflammation inside the joint, strengthen the muscles that should have been sharing the load, and give you a timeline you can plan around — work, family, the Ring Road commute.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Significant reduction in pain and swelling</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Improved joint mobility and flexibility</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Increased strength and joint stability</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term management and preserved function</span>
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
                <Shield className="w-8 h-8 text-indigo-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                What you do between visits matters. These habits take load off the joint and keep inflammation down.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {preventionTips.map((tip, index) => (
                  <div key={index} className="flex items-start bg-indigo-50 p-4 rounded-lg">
                    <Activity className="w-5 h-5 text-indigo-600 mr-3 mt-1 flex-shrink-0" />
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-blue-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get the joint assessed properly</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">AI joint assessment — full biomarker workup, done at any OPTM clinic</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold py-4 px-6 rounded-full hover:from-blue-700 hover:to-indigo-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  {t('footer.bookYourConsultation')}
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold">Delhi: <a href="tel:+918981538811" className="text-blue-700 hover:text-blue-900">+91-89815-38811</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold">Kolkata: <a href="tel:+918276995388" className="text-blue-700 hover:text-blue-900">+91-82769-95388</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold">Panchkula: <a href="tel:+919988623407" className="text-blue-700 hover:text-blue-900">+91-99886-23407</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>97% Osteoarthritis Treatment Success</span>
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

      <BreadcrumbSchema breadcrumbs={[
        { name: "Osteoarthritis", url: "/knee-osteoarthritis" },
        { name: "Osteoarthritis Clinic Delhi", url: "/osteoarthritis-clinic" }
      ]} />

      {/* Related Treatment Pages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Other care at the Delhi clinic</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link to="/delhi" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Delhi Pain Management Clinic</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
          <Link to="/knee-osteoarthritis" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Knee Osteoarthritis Treatment</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
          <Link to="/knee-joint-degeneration-therapy" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Knee Degeneration Therapy Delhi</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
          <Link to="/chronic-back-pain-treatment" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Back Pain Treatment Delhi</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
          <Link to="/best-slipped-disc-treatment" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-purple-700 font-medium">Slipped Disc Treatment Delhi</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition" />
          </Link>
        </div>
      </section>

      

      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Delhi"
      />

      <SEOPageOptimizer
        title="Osteoarthritis Clinic in Delhi – Non-Surgical Knee & Joint Treatment | OPTM"
        description="Delhi's trusted osteoarthritis clinic in South Extension. AI biomarker diagnostics + natural phytotherapy for knee, hip & joint OA. 97% success rate. Avoid surgery. Book assessment."
        keywords="osteoarthritis clinic Delhi, knee osteoarthritis treatment Delhi, OA treatment Delhi, joint arthritis clinic South Extension, non-surgical OA treatment Delhi, osteoarthritis specialist Delhi"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "FAQPage"],
          "name": "Osteoarthritis Clinic Delhi – OPTM Healthcare",
          "description": "Non-surgical osteoarthritis treatment in Delhi. AI biomarker diagnostics identify inflammation markers and cartilage degradation levels for targeted phyto-molecular therapy.",
          "about": { "@type": "MedicalCondition", "name": "Osteoarthritis", "icd10Code": "M19.90" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
          "mainEntity": [
            { "@type": "Question", "name": "Can osteoarthritis be reversed without surgery in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. OPTM's phyto-molecular protocol has reversed Grade 1–3 osteoarthritis in 89% of cases. Our AI biomarker diagnostics identify exactly which inflammatory pathways are active in your joints, allowing us to target treatment precisely. Grade 4 cases are evaluated individually." } },
            { "@type": "Question", "name": "What makes OPTM's osteoarthritis treatment different in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "Unlike conventional clinics that prescribe painkillers or physiotherapy, OPTM runs 60+ biomarker tests to measure inflammation, cartilage degradation, and oxidative stress markers. We then prescribe pharmaceutical-grade phyto-molecular compounds that target these specific pathways. The result: reduced inflammation, slowed cartilage loss, and improved joint function." } },
            { "@type": "Question", "name": "Where is the OPTM osteoarthritis clinic located in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Delhi is located in South Extension Part 1, New Delhi 110049. We serve patients from Safdarjung, Lajpat Nagar, Greater Kailash, Defence Colony, and all Delhi areas. Call +91-89815-38811 for appointments." } }
          ]
        }}
      />
    </div>
  );
}

