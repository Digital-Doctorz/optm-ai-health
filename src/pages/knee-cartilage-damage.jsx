import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Phone,
  CheckCircle,
  Microscope,
  Leaf,
  Users,
  Clock,
  Shield,
  Brain,
  Zap,
  ArrowRight,
  Stethoscope,
  Calendar,
} from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SpeakableSchema } from '@/components/SpeakableSchema';
import { getColorClasses } from '../lib/color-classes';
import { useLanguage } from '@/components/hooks/useLanguage';
import AnswerBlock from '@/components/AnswerBlock';
import PageFAQ from '@/components/PageFAQ';

export default function KneeCartilageDamagePage() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbSchema
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Knee Pain', url: '/knee-pain' },
          { name: 'Knee Cartilage Damage', url: '/knee-cartilage-damage' },
        ]}
      />

      <AnswerBlock
        answer={
          <>
            Knee articular cartilage cushions the ends of the thigh, shin, and kneecap bones so the joint glides smoothly under load. Wear or focal injury can occur from trauma, malalignment, muscle weakness, or osteoarthritis. Clinicians evaluate cartilage damage using MRI/X-ray grading (Grades 1–4) alongside inflammatory and muscle assessments to advise whether conservative care or orthopaedic surgical review is most suitable.
          </>
        }
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-rose-800 via-red-800 to-rose-950 text-white py-20 sm:py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-6">
              <Zap className="w-4 h-4" />
              Articular Cartilage Education & Assessment
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight max-w-4xl mx-auto">
              Knee Cartilage Damage: Symptoms, Diagnosis and Treatment Options
            </h1>
            <p className="text-lg sm:text-xl text-rose-100 max-w-3xl mx-auto mb-8 leading-relaxed">
              Because articular cartilage has no direct blood vessels, repair happens slowly and depends heavily on lowering joint inflammation and reducing abnormal mechanical load. Early clinical evaluation clarifies your cartilage grade and realistic care pathways.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-white text-rose-900 px-8 py-4 rounded-full font-bold text-base sm:text-lg hover:bg-rose-50 transition-all shadow-lg flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                {t('common.bookAssessment') || 'Book Assessment'}
              </button>
              <a
                href="tel:+919555955595"
                className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all"
              >
                <Phone className="w-5 h-5" /> Call +91-9555-9555-95
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What Knee Cartilage Does */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Knee Cartilage Does</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Articular cartilage is the smooth, resilient tissue lining the ends of the femur (thigh bone), tibia (shin bone), and underside of the patella (kneecap). Together with the meniscus and synovial fluid, it absorbs shock during walking, squatting, and stair climbing while allowing near-frictionless joint movement.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Healthy cartilage relies on chondrocytes (cartilage cells) nourished by synovial fluid rather than direct blood flow. When persistent mechanical stress or intra-articular inflammation outpaces cellular maintenance, the cartilage surface can soften, thin, or develop focal fissures.
            </p>
          </div>

          {/* Understanding Cartilage Grades */}
          <h3 className="text-2xl font-bold text-gray-900 mb-6">MRI Grading of Cartilage Damage</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                grade: 'Grade 1',
                desc: 'Early softening or swelling of the cartilage surface without deep fissures.',
                color: 'green',
                candidate: true,
                mri: 'Intact surface, signal softening',
              },
              {
                grade: 'Grade 2',
                desc: 'Superficial fissuring or fraying involving less than 50% of cartilage thickness.',
                color: 'yellow',
                candidate: true,
                mri: 'Partial-thickness defect <50%',
              },
              {
                grade: 'Grade 3',
                desc: 'Deeper fissuring reaching more than 50% thickness without exposing subchondral bone.',
                color: 'orange',
                candidate: true,
                mri: 'Deep defect >50%, bone intact',
              },
              {
                grade: 'Grade 4',
                desc: 'Full-thickness cartilage loss exposing underlying bone; requires careful orthopaedic review.',
                color: 'red',
                candidate: false,
                mri: 'Full-thickness loss / exposed bone',
              },
            ].map(({ grade, desc, color, candidate, mri }) => (
              <div
                key={grade}
                className={`bg-white rounded-xl p-5 border-2 ${candidate ? 'border-emerald-200' : 'border-rose-200'} shadow-sm`}
              >
                <div className={`text-lg font-bold mb-2 ${getColorClasses(color).text}`}>{grade}</div>
                <p className="text-gray-600 text-sm mb-3">{desc}</p>
                <div className="text-xs text-gray-500 mb-3 font-medium">Imaging: {mri}</div>
                <div className={`text-xs font-semibold ${candidate ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {candidate ? 'Often evaluated for conservative care' : 'Surgical evaluation often required'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Causes */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Common Causes of Cartilage Deterioration</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Previous Knee Injury',
                desc: 'Meniscal tears, ACL injuries, or patellar dislocations alter joint load distribution and can accelerate local cartilage wear years later.',
                icon: Shield,
              },
              {
                title: 'Muscle Weakness & Imbalance',
                desc: 'When quadriceps, hamstring, or gluteal muscles weaken, less shock is absorbed by muscle and greater compressive stress passes into cartilage.',
                icon: Users,
              },
              {
                title: 'Mechanical Malalignment',
                desc: 'Bow-legged or knock-kneed alignment concentrates body weight repeatedly on either the inner (medial) or outer knee compartment.',
                icon: Zap,
              },
              {
                title: 'Inflammatory & Metabolic Stress',
                desc: 'Chronic low-grade joint inflammation and metabolic factors can increase matrix-degrading enzymes within synovial fluid.',
                icon: Microscope,
              },
              {
                title: 'Age-Related Wear',
                desc: 'Chondrocyte turnover slows gradually with age, making recovery after repetitive heavy loading less efficient over time.',
                icon: Clock,
              },
              {
                title: 'Repetitive High-Impact Load',
                desc: 'Repeated deep squatting, jumping, or sudden increases in training load without supporting strength can irritate patellofemoral cartilage.',
                icon: Brain,
              },
            ].map(({ title, desc, icon: Icon }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-rose-700" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Symptoms, Diagnosis & Difference from OA */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 space-y-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-rose-50/60 rounded-2xl p-6 border border-rose-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Symptoms and Diagnosis</h2>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                Common symptoms of knee cartilage damage include deep joint aching after walking or stairs, intermittent swelling (effusion), stiffness after sitting, or a clicking or catching sensation behind the kneecap.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                Diagnosis typically combines physical ligament and tracking checks, weight-bearing X-rays to inspect joint spacing, MRI sequences to grade cartilage thickness and meniscal status, and — during OPTM assessments — blood biomarker profiling to evaluate systemic inflammation and muscle status.
              </p>
            </div>

            <div className="bg-emerald-50/60 rounded-2xl p-6 border border-emerald-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">How Cartilage Damage Differs from Osteoarthritis</h2>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                <strong>Focal cartilage damage</strong> may affect a specific patch of tissue after trauma or kneecap tracking stress while the rest of the knee remains relatively healthy.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong>Knee osteoarthritis (OA)</strong> is a broader degenerative condition affecting the entire joint organ — involving progressive cartilage thinning, bone spur (osteophyte) formation, subchondral bone changes, synovial inflammation, and peri-articular muscle loss. See our{' '}
                <Link to="/knee-osteoarthritis" className="text-emerald-800 font-semibold underline">
                  knee osteoarthritis guide
                </Link>{' '}
                for further detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Options & Clinician Discussion */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Available Treatment Options</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10">
            Management depends on cartilage grade, patient age, joint alignment, and symptom severity. Neither non-surgical nor surgical options work identically for every individual.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              {
                icon: Leaf,
                title: 'Non-Surgical Phyto-Molecular Care & Rehab',
                desc: 'At OPTM clinics, clinicians combine topical phyto-molecular therapy with progressive quadriceps/hip off-loading rehabilitation to calm inflammation and improve joint function without oral steroids or surgery.',
              },
              {
                icon: Users,
                title: 'Physiotherapy & Load Management',
                desc: 'Activity modification, low-impact conditioning, and targeted strength work remain foundational conservative steps for mild-to-moderate cartilage irritation.',
              },
              {
                icon: Stethoscope,
                title: 'Injections & Orthopaedic Surgery',
                desc: 'Viscosupplementation, short-term medical pain relief, or surgical options (microfracture, cartilage procedures, or replacement in advanced Grade 4 loss) may be discussed with an orthopaedic surgeon.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-rose-700" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What Patients Should Discuss With a Qualified Clinician</h2>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
              {[
                'Which compartment of the knee shows thinning (medial, lateral, or patellofemoral) and what grade it is on MRI.',
                'Whether a meniscal tear or ligament instability is contributing to mechanical catching or pain.',
                'Realistic non-surgical goals: symptom reduction and improved walking tolerance versus structural cartilage limitations in Grade 4 disease.',
                'How surrounding muscle strength, body weight, and footwear or gait mechanics affect knee load.',
                'Warning signs that warrant orthopaedic surgical evaluation rather than prolonged conservative care.',
                'Published evidence and observational outcomes available for review on our Research and Patient Stories pages.',
              ].map((q) => (
                <li key={q} className="flex items-start gap-2.5 bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                  <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <Link to="/research" className="font-semibold text-rose-700 hover:underline inline-flex items-center gap-1">
                Review published research <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/patient-stories" className="font-semibold text-rose-700 hover:underline inline-flex items-center gap-1">
                See documented patient stories <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SpeakableSchema
        cssSelectors={[
          '.voice-answer',
          '.voice-snippet',
          '.quick-answer',
          '[data-speakable="true"]',
        ]}
      />

      {/* FAQs */}
      <PageFAQ
        path="/knee-cartilage-damage"
        title="Knee Cartilage Damage FAQs"
        intro="Common questions about knee cartilage damage assessment and non-surgical care options at OPTM clinics."
      />

      {/* Internal Linking */}
      <section className="py-12 bg-gray-50 text-center border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-gray-500 text-sm mb-4">Explore related pages & clinic locations</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ['/knee-pain-treatment', 'Knee Pain Treatment Options'],
              ['/knee-osteoarthritis', 'Knee Osteoarthritis Care'],
              ['/kolkata', 'Kolkata Pain Clinic'],
              ['/panchkula', 'Panchkula Pain Clinic'],
              ['/delhi', 'Delhi Pain Clinic'],
              ['/about-us', 'About Us'],
              ['/contact-us', 'Contact Us'],
            ].map(([href, label]) => (
              <Link
                key={href}
                to={href}
                className="px-4 py-2 bg-white text-rose-800 rounded-full text-sm font-medium hover:bg-rose-50 border border-rose-200 transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-rose-700 to-red-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Discuss Your Knee MRI & Assessment Options</h2>
          <p className="text-rose-100 mb-8 text-base sm:text-lg">
            Schedule a clinical consultation at our Kolkata, Panchkula, or New Delhi clinics to review your cartilage grade, symptoms, and suitable next steps.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white text-rose-900 px-8 py-4 rounded-full font-bold text-base hover:bg-rose-50 transition-all shadow-xl inline-flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Book Assessment Consultation
            </button>
            <a
              href="tel:+919555955595"
              className="flex items-center justify-center gap-2 border-2 border-white/50 px-8 py-4 rounded-full font-bold text-base hover:bg-white/10 transition-all"
            >
              <Phone className="w-5 h-5" /> Call +91-9555-9555-95
            </a>
          </div>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}
