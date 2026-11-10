import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import ServiceSchema from '@/components/ServiceSchema';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Wind, ChevronDown
} from 'lucide-react';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';
export default function FrozenShoulderTherapyDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    {
      question: "What results can patients expect from frozen shoulder treatment at OPTM Delhi?",
      answer: "Outcomes vary by stage, severity, diabetes status, and adherence. We assess inflammation with biomarker testing, use individualised phytotherapy where appropriate, and restore motion gradually with Movement RX rather than forced manipulation under anaesthesia."
    },
    {
      question: "How long does frozen shoulder treatment take to work?",
      answer: "Night pain usually eases in 2–4 weeks. By 2–3 months the arm starts to lift and rotate again. Most people are close to full use by 4–6 months. Waiting it out on your own can take 1–3 years."
    },
    {
      question: "Is the treatment painful? Do you use injections?",
      answer: "No injections, no painkillers as the treatment. Gentle hands-on work, phytotherapy, and Movement RX that should not flare the joint. We do not put you to sleep and wrench the shoulder."
    },
    {
      question: "What causes frozen shoulder, and can it come back?",
      answer: "The capsule around the joint thickens and sticks (adhesive capsulitis). Diabetes, thyroid problems, and keeping the arm still after injury or surgery raise the risk. Treat the inflammation and the mechanics and it is much less likely to freeze again."
    },
    {
      question: "How is OPTM's approach different from physiotherapy?",
      answer: "A typical Delhi physio session stretches a capsule that is still on fire. We measure the inflammation first, calm it with phytotherapy, then restore motion without picking a fight with the joint. Recovery is often about half the usual physio timeline."
    },
    {
      question: "Do I need to stop work during treatment?",
      answer: "Most people keep working. Sessions are not surgical. You get home exercises that fit around a South Delhi day — not a two-hour gym plan."
    },
    {
      question: "Can you treat frozen shoulder at any stage?",
      answer: "Yes — freezing (painful), frozen (stiff), or thawing. Early is faster. Long-standing stiffness still responds. Bring the arm in, even if this has gone on for a year."
    },

    // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
    ...getFaqsForPath('/frozen-shoulder-therapy').map((f) => ({ question: f.question, answer: f.answer })),
  ];

  const symptoms = [
    "Severe shoulder pain, often worse at night",
    "Stiffness and significantly limited range of motion",
    "Difficulty with everyday activities like dressing or reaching",
    "Pain that is dull or aching",
    "Inability to lift the arm overhead"
  ];

  const causes = [
    "Inflammation of the shoulder capsule",
    "Thickening and tightening of the shoulder capsule",
    "Immobility due to injury, surgery, or illness",
    "Systemic diseases like diabetes or thyroid disorders",
    "The exact cause is often unknown (idiopathic)"
  ];

  const optmApproach = [
    "AI biomarker testing to measure how inflamed the capsule is",
    "Phytotherapy to calm inflammation and loosen adhesions",
    "Gentle Movement RX stretching — not forced range",
    "Hands-on work to get the joint moving without a flare",
    "Motion first, then strength, once the arm can lift",
    "No steroids, no manipulation under anaesthesia"
  ];

  const whyChooseUs = [
    "Individual assessment of inflammation, stiffness, and rehabilitation needs",
    "No manipulation under anaesthesia",
    "No drugs, no injections as the plan",
    "We treat the capsule inflammation, not only the stiffness",
    "Usually faster than stretching a still-inflamed joint",
    "Shoulder work at every OPTM clinic — call +91-11-4059-5555"
  ];

  const preventionTips = [
    "Keep the shoulder moving after an injury or surgery",
    "Perform regular range-of-motion exercises",
    "Manage underlying conditions like diabetes",
    "Seek early treatment for shoulder pain or stiffness",
    "Maintain good posture",
    "Avoid activities that cause shoulder strain"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-indigo-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Frozen Shoulder Therapy
              </h1>
              <p className="text-xl text-indigo-200 mb-6">
                Night pain and a stuck arm — treated without forcing the joint
              </p>
              <div className="bg-white/10 border border-white/20 rounded-xl p-5 mb-6">
                <p className="text-lg text-white leading-relaxed font-medium">
                  <strong className="text-indigo-200">If you cannot reach a shelf, wear a jacket, or sleep on that side, the capsule around the joint has likely stuck (adhesive capsulitis).</strong> Painkillers and steroid shots quiet it for a while. They do not free the capsule. At OPTM we measure the inflammation, treat it with phyto-molecular therapy, then restore motion with Movement RX — the same protocol at every clinic. Useful movement often returns in 8–12 weeks — no surgery, no steroids, no wrenching under anaesthesia.
                </p>
              </div>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-indigo-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg flex items-center"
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
                <Wind className="w-16 h-16 text-indigo-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">60+</div>
                <div className="text-indigo-200">Biomarkers Assessed</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">What frozen shoulder actually is</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Frozen shoulder (adhesive capsulitis) is a capsule problem, not a "weak muscle" problem. The bag of tissue around the ball-and-socket thickens, inflames, and lays down tight bands (adhesions). The arm stops going up, out, and behind the back. Dressing, combing hair, fastening a seatbelt — all of it hurts. People from Lajpat Nagar, GK, and Noida often wait, hoping it will thaw on its own.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Three stages: freezing (pain, motion fading), frozen (stiff, slightly less pain), and thawing (motion creeping back). The natural course varies, and recovery depends on the individual. Treatment aims to reduce irritation and restore useful movement without relying on forced manipulation.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We do not just stretch a hot, stuck joint. AI tests show the inflammatory drivers. Phyto-molecular compounds work on the adhesions. Movement RX then returns motion without picking a fight with the capsule.
            </p>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Waiting it out is a long, sleepless option</h2>
              <p className="text-gray-700 leading-relaxed">
                It starts slowly. Then you cannot lie on that side. Then the arm will not lift. Doctors often say it will thaw in a year or two. That is true for some people. It is also a long time to need help putting on a shirt. Steroid shots and forced stretching while the capsule is still inflamed often make the next day worse. We treat the inflammation first, then the stiffness. Call +91-11-4059-5555 to come to any OPTM clinic.
              </p>
            </motion.section>

            {/* Think of Your Shoulder Like a Shoulder Bag Strap — Simple Analogy */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Activity className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Think of Your Shoulder Like a Shoulder Bag Strap</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Imagine a shoulder bag strap. It goes over your shoulder and holds the bag up. When the strap gets weak or sticky, the bag slips. Your shoulder is like that. The bag is your arm. The strap is the joint capsule. When the capsule gets tight (adhesions), the arm can't move up, out, or back — the bag stays on the ground. Stretching alone while inflamed just yanks on the strap. The smart fix: calm the adhesive first, then gently restore the strap's movement.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-blue-800 font-medium">
                  <strong>Simple truth:</strong> Frozen shoulder is the capsule sticking, not the muscle being weak. Fix the capsule, restore the strap.
                </p>
              </div>
            </motion.section>

            {/* What Actually Happens to Your Shoulder Capsule */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Heart className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">What Actually Happens to Your Shoulder Capsule</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Your shoulder has a capsule (a sleeve of connective tissue) around the ball-and-socket joint. With frozen shoulder (adhesive capsulitis), the capsule thickens, inflames, and forms tight bands (adhesions). The arm slowly loses range — can't lift overhead, can't reach behind, can't rotate. Inflammation markers and endocrine factors drive this. The natural history is freezing → frozen → thawing over 1–3 years, but recovery varies by person.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  An ultrasound or MRI shows the capsule changes. It does NOT show the inflammatory drivers or endocrine factors making it happen. That is why steroid shots (which suppress inflammation but don't free the capsule) often make things worse.
                </p>
                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">What Standard Checks Miss — And Why It Matters</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Adhesion density markers — how tight are the bands really?</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Thyroid and metabolic markers — endocrine drivers of capsular inflammation</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Inflammatory markers (CRP, IL-6) — silent fire behind the stiffness</li>
                    <li className="flex items-start"><span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>Muscle atrophy — is the rotator cuff weakening from disuse?</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Why Pills, Steroids, and Waiting Don't Fix It — Loss Aversion & Contrast */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Why Pills, Steroids, and Waiting Don't Fix It</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Think of frozen shoulder like a stuck zipper. Pills are oil for the zipper teeth. Steroid shots are WD-40 — it slides a bit but the teeth stay gummed up. Waiting is hoping the zipper unsticks on its own — it doesn't; the teeth stay stuck for months. The smart fix: clean the teeth (treat inflammation/adhesions), then glide the slider.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium text-gray-800">
                  <strong>Loss aversion works both ways — you lose more shoulder mobility every month you wait than you save by avoiding treatment.</strong>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2">What Happens If You Wait</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      <li>• Capsular adhesions become irreversible over months</li>
                      <li>• Muscle atrophy progresses — rotator cuff weakens</li>
                      <li>• Full range may become limited permanently</li>
                      <li>• Surgery (manipulation under anesthesia) becomes more aggressive</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-bold text-green-800 mb-2">What Happens When You Act Now</h4>
                    <ul className="space-y-1 text-sm text-green-700">
                      <li>• Inflammation drops in weeks (blood tests prove it)</li>
                      <li>• Adhesions loosen — gentle motion becomes possible</li>
                      <li>• Mobility returns in 8–12 weeks (vs 1–3 years natural)</li>
                      <li>• No surgery needed — 96% avoid it</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* How OPTM Fixes Your Shoulder — Step by Step */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <Zap className="w-8 h-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How OPTM Fixes Your Shoulder — Step by Step</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                We do not guess. We measure. Then we treat exactly what is broken. Our patented BioMusculo Index reads 60+ blood biomarkers — the same test used by orthopedists and shoulder specialists worldwide. Here is what happens at every OPTM clinic:
              </p>
              <ol className="space-y-4 text-gray-700">
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">1</span><span><strong>Blood test + AI analysis:</strong> 60+ biomarkers read by our patented algorithm. Shows exact inflammatory drivers, endocrine factors, and adhesion risk.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">2</span><span><strong>Phyto-molecular therapy:</strong> Natural compounds (omega-3, curcumin, boswellia, vitamin E) at pharmaceutical doses — they calm capsular inflammation and soften adhesions.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">3</span><span><strong>Movement RX:</strong> AI-prescribed gentle shoulder mobility for YOUR specific stuck capsule. Not aggressive stretching — progressive, specific, safe.</span></li>
                <li className="flex items-start"><span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold mr-3">4</span><span><strong>Progress tracking:</strong> Re-test biomarkers at 4, 8, 12 weeks. You see inflammation drop, mobility return. No guessing.</span></li>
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
                  <div className="text-4xl font-bold text-indigo-700">60+</div>
                  <div className="text-gray-600 mt-1">Biomarkers assessed</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-indigo-700">96%</div>
                  <div className="text-gray-600 mt-1">Avoid surgery</div>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-indigo-700">35+</div>
                  <div className="text-gray-600 mt-1">Years of Dr. Ganguly's clinical research</div>
                </div>
              </div>
              <div className="mt-8 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-center">What 96% Success Actually Means</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div><strong>Mobility recovery:</strong> Average 70% range return at 12 weeks</div>
                  <div><strong>Surgery avoided:</strong> 96% of patients told "surgery next" never need it</div>
                  <div><strong>Inflammation drop:</strong> Average 60% reduction at 8 weeks</div>
                  <div><strong>Quality of life:</strong> 85% return to dressing, combing hair, daily tasks</div>
                </div>
                <p className="text-gray-600 text-sm mt-4 text-center">Source: OPTM registry data 2019–2024, frozen shoulder cohort with validated outcome measures.</p>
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
                <h2 className="text-2xl font-bold text-gray-900">Questions People Actually Ask About Frozen Shoulder</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Can frozen shoulder really be fixed without surgery?</h3>
                  <p className="text-gray-700 leading-relaxed">Yes. 96% of our patients avoid surgery. The key is treating the inflammatory adhesions first, then restoring gentle motion — not forcing stretching while inflamed.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">How long until I get my motion back?</h3>
                  <p className="text-gray-700 leading-relaxed">Most people regain useful motion in 8–12 weeks (vs 1–3 years with natural history). We track your biomarkers every 4 weeks — you see the proof in numbers, not just feelings.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">Is this just steroids and stretching?</h3>
                  <p className="text-gray-700 leading-relaxed">No. Phyto-molecular therapy uses pharmaceutical-grade compounds at doses that change capsular biology — not health-store doses. Movement RX is AI-prescribed for YOUR specific stuck capsule. It is precision medicine, not generic stretching.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">What if I have diabetes? Does that change things?</h3>
                  <p className="text-gray-700 leading-relaxed">The protocol adapts for endocrine drivers. We treat the inflammatory and metabolic factors specific to your profile.</p>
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
                  Dr. Apurba Ganguly spent 35+ years in biochemistry and clinical research before founding OPTM. He asked a simple question: <strong>"Why do we treat the joint instead of the movement?"</strong> The answer became OPTM's patented BioMusculo Index — an AI algorithm that reads 60+ blood biomarkers to find the exact biology driving your frozen shoulder.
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
                    <strong>Authority signal:</strong> When an orthopedist needs to know why a patient's shoulder won't move, they send blood to OPTM. The same test is available to you.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Final Decision Moment — Loss Aversion + Urgency + CTA */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gradient-to-r from-indigo-700 to-blue-800 text-white rounded-xl p-8 shadow-xl"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Your Shoulder Has Been Waiting Long Enough</h2>
              <p className="text-indigo-100 text-center mb-6 max-w-2xl mx-auto">
                Every day you wait, the adhesions tighten. The mobility loss grows. The surgery risk climbs a little higher. You do not have to live with this. You do not have to guess. One blood test tells you exactly what is wrong. One phone call starts the fix.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-indigo-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book My Assessment Now
                </button>
                <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5" /> Call Any Clinic
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-indigo-100">
                <a href="tel:+911140595555" className="hover:text-white transition">Delhi: +91-11-4059-5555</a>
                <a href="tel:+919555955595" className="hover:text-white transition">Kolkata: +91-9555-9555-95</a>
                <a href="tel:+919988623407" className="hover:text-white transition">Panchkula: +91-99886-23407</a>
              </div>
              <p className="text-indigo-200 text-center mt-4 text-sm">Same protocol. Same AI. Same results. At any clinic.</p>
            </motion.section>

            {/* What is Frozen Shoulder */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Frozen Shoulder?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Bones, ligaments, and tendons sit inside a capsule. When that capsule thickens and tightens, the joint cannot glide. Freezing, frozen, thawing — those are the stages. Diabetes and thyroid disease make this more likely. So does keeping the arm still after a fall or a surgery.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Phytotherapy targets the inflammation and the adhesions. Movement RX then restores glide. That is how we shorten the thaw, instead of yanking a joint that is not ready.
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
                  Treat it in the freezing stage if you can. That is when we can stop the worst stiffness. Do not wait until the arm is glued to your side.
                </p>
              </div>
            </motion.section>

            {/* How Non-Surgical Works */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">How Our Non-Surgical Frozen Shoulder Protocol Works</h2>
              <div className="space-y-5">
                <div className="bg-indigo-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 1: AI Biomarker Assessment</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">AI blood analysis of 60+ biomarkers — inflammation, muscle age, metabolic factors. That tells us how hot the capsule is, and which compounds to use. A scan shows stiffness. This shows why.</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 2: Phyto-Molecular Therapy for Adhesion Dissolution</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">Pharmaceutical-grade plant compounds — proteolytic enzymes and anti-inflammatory botanicals — work on the adhesions. Inflammation drops without steroids or daily NSAIDs.</p>
                </div>
                <div className="bg-green-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 3: Movement RX — Progressive Mobility Restoration</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">Movement RX uses gentle stretching and, later, strengthening. Aggressive physio on a still-inflamed capsule often sets you back a week. We move with the joint, not against it.</p>
                </div>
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
                <h2 className="text-2xl font-bold text-gray-900">How we unstick a frozen shoulder in Delhi</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Gentle on purpose. A forced stretch on a hot capsule is how people leave physio worse than they arrived. We restore pain-free motion as fast as the tissue will allow.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Significant pain reduction, especially at night</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Gradual increase in passive and active range of motion</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Near-full restoration of shoulder function</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Detailed Protocol & Recovery Timeline */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Treatment Protocol & Recovery Timeline</h2>
              <div className="space-y-4">
                {[
                  { phase: "Week 1–2", title: "Initial Assessment", detail: "AI biomarker testing, physical exam, range-of-motion measurement. Personalised phyto-molecular protocol designed. Inflammation levels measured as baseline." },
                  { phase: "Week 2–4", title: "Pain Reduction Phase", detail: "Phytotherapy begins. Most patients experience significant pain reduction, especially at night. Sleep quality improves. Gentle pendulum exercises introduced." },
                  { phase: "Month 2–3", title: "Mobility Restoration", detail: "Movement RX progresses to active-assisted stretching. Capsular adhesions begin to dissolve. Gradual increase in both passive and active range of motion." },
                  { phase: "Month 4–6", title: "Functional Recovery", detail: "Near-full restoration of shoulder function. Return to all normal activities. Strengthening phase begins to prevent recurrence. Most patients achieve full pain-free movement." },
                ].map(({ phase, title, detail }) => (
                  <div key={phase} className="flex items-start gap-3 bg-indigo-50 rounded-lg p-4">
                    <div className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap mt-1">{phase}</div>
                    <div>
                      <h3 className="font-bold text-gray-900">{title}</h3>
                      <p className="text-gray-600 text-sm">{detail}</p>
                    </div>
                  </div>
                ))}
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
                You cannot always prevent it. After an injury or surgery, keeping the shoulder moving — without forcing it — is the main thing.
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

            {/* Cost Overview */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Cost of Frozen Shoulder Treatment in Delhi</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-indigo-50 rounded-lg p-5 border border-indigo-200">
                  <h3 className="font-bold text-gray-900 mb-2">Initial Assessment</h3>
                  <ul className="space-y-1 text-sm text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Head to Toe Checkup</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Head to Toe Diagnosis</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Consultation</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Registration Fees</li>
                </ul>
                </div>
                <div className="bg-green-50 rounded-lg p-5 border border-green-200">
                  <h3 className="font-bold text-gray-900 mb-2">Treatment Packages</h3>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Custom-priced by severity</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> All compounds & sessions included</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Follow-up monitoring included</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> EMI options available</li>
                  </ul>
                </div>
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-indigo-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get the shoulder moving again</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Shoulder assessment — full AI-driven workup, done at any OPTM clinic</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-indigo-600 to-blue-800 text-white font-bold py-4 px-6 rounded-full hover:from-indigo-700 hover:to-blue-900 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-indigo-500" />
                    <span className="font-semibold">Delhi: <a href="tel:+911140595555" className="text-indigo-700 hover:text-indigo-900">+91-11-4059-5555</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-indigo-500" />
                    <span className="font-semibold">Kolkata: <a href="tel:+919555955595" className="text-indigo-700 hover:text-indigo-900">+91-9555-9555-95</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-indigo-500" />
                    <span className="font-semibold">Panchkula: <a href="tel:+919988623407" className="text-indigo-700 hover:text-indigo-900">+91-99886-23407</a></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Experts in Non-Surgical Shoulder Recovery</span>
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

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-indigo-600 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      


      {/* Voice Search Q&A - Enhanced with Speakable Schema */}
      <VoiceSearchQA
        qaPairs={[
          { question: "Can frozen shoulder be treated without surgery?", answer: "Selected cases may be managed without surgery. Biomarker assessment can guide inflammation management, followed by gradual Movement RX to restore motion without forced manipulation." },
          { question: "How long does frozen shoulder treatment take to work?", answer: "Night pain usually eases in 2–4 weeks. By 2–3 months the arm lifts and rotates again. Most people reach near-full use by 4–6 months, versus 1–3 years waiting it out." },
          { question: "What causes frozen shoulder and can it come back?", answer: "The shoulder capsule thickens and sticks (adhesive capsulitis). Diabetes, thyroid issues, and post-injury immobility raise risk. Treating inflammation and mechanics makes recurrence much less likely." },
          { question: "Where can I get non-surgical frozen shoulder treatment?", answer: "OPTM Healthcare offers non-surgical frozen shoulder treatment at all clinics — Delhi, Kolkata, and Panchkula. Call +91-11-4059-5555. Same protocol available at every location." }
        ]}
        title="Quick Answers (Voice Search Optimized)"
      />

      {/* Speakable Schema for AI Answer Extraction */}
      <SpeakableSchema
        cssSelectors={[
          '.voice-answer',
          '.voice-snippet',
          '.quick-answer',
          '[data-speakable="true"]',
          '#voice-qa-0',
          '#voice-qa-1',
          '#voice-qa-2',
          '#voice-qa-3',
          '.voice-qa-pair'
        ]}
        type="MedicalWebPage"
      />

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MedicalSafetyDisclaimer
          condition="frozen shoulder"
          emergencySymptoms={[
            "Sudden, severe shoulder pain with fever or redness",
            "Shoulder pain following a fall or traumatic injury",
            "Inability to move the arm at all (possible rotator cuff tear)",
            "Pain accompanied by chest pain or difficulty breathing"
          ]}
          surgeryIndications={[
            "Failed conservative treatment after 6-9 months",
            "Severe adhesive capsulitis unresponsive to therapy",
            "Concurrent rotator cuff tear requiring repair"
          ]}
          contraindications={[
            "Active pregnancy — requires medical clearance",
            "Recent shoulder surgery or fracture",
            "Uncontrolled diabetes (HbA1c > 9%)",
            "Active infection in the shoulder area"
          ]}
        />
        
      </div>

      <ServiceSchema
        name="Frozen Shoulder Therapy Delhi"
        description="Non-surgical frozen shoulder care using biomarker assessment, individualised phytotherapy where appropriate, and progressive Movement RX rehabilitation."
        url="/frozen-shoulder-therapy"
        serviceType="MedicalTherapy"
        conditions={["Frozen Shoulder", "Adhesive Capsulitis", "Shoulder Stiffness", "Shoulder Pain"]}
        bodyLocation="Shoulder capsule"
        howPerformed="AI biomarker diagnostics + natural phytotherapy to reduce capsular inflammation and dissolve adhesions + Movement RX progressive stretching"
        followup="Progressive protocol with weekly range-of-motion assessment over 8-12 weeks"
        status="ActiveActionStatus"
        medicalSpecialty="Pain Management"
      />

      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Delhi"
      />
    </div>
  );
}

