import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import ServiceSchema from '@/components/ServiceSchema';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Wind, ChevronDown
} from 'lucide-react';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';

export default function FrozenShoulderTherapyDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    {
      question: "What is the success rate of frozen shoulder treatment at OPTM Delhi?",
      answer: "97% of our patients get useful shoulder movement back without surgery. We measure inflammation with AI biomarker tests, use phytotherapy on the stuck capsule, and stretch with Movement RX — not a forced manipulation under anaesthesia."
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
    }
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
    "97% success rate in restoring shoulder mobility without surgery",
    "No manipulation under anaesthesia",
    "No drugs, no injections as the plan",
    "We treat the capsule inflammation, not only the stiffness",
    "Usually faster than stretching a still-inflamed joint",
    "Shoulder work at F-38, South Extension-1 — call +91-11-4059-5555"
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
                Frozen Shoulder Therapy in South Extension, Delhi
              </h1>
              <p className="text-xl text-indigo-200 mb-6">
                Night pain and a stuck arm — treated without forcing the joint
              </p>
              <div className="bg-white/10 border border-white/20 rounded-xl p-5 mb-6">
                <p className="text-lg text-white leading-relaxed font-medium">
                  <strong className="text-indigo-200">If you cannot reach a shelf, wear a jacket, or sleep on that side, the capsule around the joint has likely stuck (adhesive capsulitis).</strong> Painkillers and steroid shots quiet it for a while. They do not free the capsule. At F-38, Block-F, South Extension-1 we measure the inflammation, treat it with phyto-molecular therapy, then restore motion with Movement RX. Useful movement often returns in 8–12 weeks — no surgery, no steroids, no wrenching under anaesthesia.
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
                <div className="text-3xl font-bold mb-2">97%</div>
                <div className="text-indigo-200">Mobility Restoration Success</div>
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
              Three stages: freezing (pain, motion fading), frozen (stiff, slightly less pain), thawing (motion creeping back). Left alone, that cycle can take 1–3 years. At this clinic we usually shorten it to 4–6 months, with a 97% success rate, without injections or surgery.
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
                It starts slowly. Then you cannot lie on that side. Then the arm will not lift. Doctors often say it will thaw in a year or two. That is true for some people. It is also a long time to need help putting on a shirt. Steroid shots and forced stretching while the capsule is still inflamed often make the next day worse. We treat the inflammation first, then the stiffness. Call +91-11-4059-5555 to come to F-38, South Extension-1.
              </p>
            </motion.section>

            {/* What is Frozen Shoulder */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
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
                  <div className="text-gray-600">Shoulder assessment at F-38, South Extension-1</div>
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
                    <span className="font-semibold">+91-11-4059-5555</span>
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
        description="97% mobility restoration without surgery. AI biomarker diagnostics + natural phytotherapy to dissolve adhesions + gentle Movement RX stretching. Drug-free and injection-free."
        url="/frozen-shoulder-therapy-delhi"
        serviceType="MedicalTherapy"
        conditions={["Frozen Shoulder", "Adhesive Capsulitis", "Shoulder Stiffness", "Shoulder Pain"]}
        successRate={97}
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

