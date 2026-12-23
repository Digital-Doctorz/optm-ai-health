import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Phone,
  CheckCircle,
  MapPin,
  Clock,
  ArrowRight,
  AlertTriangle,
  Stethoscope,
  ClipboardList,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SpeakableSchema } from '@/components/SpeakableSchema';
import { useLanguage } from '@/components/hooks/useLanguage';
import AnswerBlock from '@/components/AnswerBlock';
import PageFAQ from '@/components/PageFAQ';

export default function KneePainTreatmentPage() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbSchema
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Knee Pain Overview', url: '/knee-pain' },
          { name: 'Knee Pain Treatment Options', url: '/knee-pain-treatment' },
        ]}
      />

      <AnswerBlock
        answer={
          <>
            Knee pain can stem from osteoarthritis, cartilage wear, tendonitis, bursitis, meniscal strain, or weakness in the supporting leg muscles. At OPTM Health Care clinics in Kolkata, Panchkula, and New Delhi, clinicians evaluate existing X-ray/MRI reports alongside physical assessment and a 60+ blood biomarker panel to recommend appropriate non-surgical care options or refer for surgical consultation when clinically indicated.
          </>
        }
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-800 via-green-800 to-emerald-950 text-white py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-6">
              <Stethoscope className="w-4 h-4" /> Clinical Assessment & Non-Surgical Knee Care
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight max-w-4xl mx-auto">
              Knee Pain: Causes, Assessment and Treatment Options
            </h1>
            <p className="text-lg sm:text-xl text-emerald-100 max-w-3xl mx-auto mb-8 leading-relaxed">
              Persistent knee pain affects walking, stairs, and daily independence. Understanding what is driving your symptoms — whether joint wear, tendon overload, inflammation, or muscle weakness — is the first step toward choosing safe, appropriate care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-white text-emerald-900 px-8 py-4 rounded-full font-bold text-base sm:text-lg hover:bg-emerald-50 transition-all shadow-lg"
              >
                <Calendar className="w-5 h-5" /> {t('common.bookAssessment') || 'Book Assessment'}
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

      {/* Common Causes */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Common Causes of Knee Pain</h2>
            <p className="text-gray-600 leading-relaxed">
              Knee discomfort rarely comes from one single factor. A structured evaluation helps separate joint-surface changes from soft-tissue irritation and muscular imbalance.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Knee Osteoarthritis',
                desc: 'Gradual thinning of articular cartilage, synovial irritation, and morning stiffness that commonly worsens with weight-bearing stairs or standing.',
                to: '/knee-osteoarthritis',
                linkLabel: 'Explore knee osteoarthritis care',
              },
              {
                title: 'Cartilage Wear & Chondromalacia',
                desc: 'Softening or focal defects of the knee cap or joint cartilage surface, frequently causing grinding sensations and deep aching.',
                to: '/knee-cartilage-damage',
                linkLabel: 'Understand cartilage damage',
              },
              {
                title: 'Tendonitis & Overload',
                desc: 'Inflammation of the patellar or quadriceps tendon from repetitive strain, weak supporting musculature, or sudden activity increases.',
                to: '/knee-tendonitis',
                linkLabel: 'Read about knee tendonitis',
              },
              {
                title: 'Knee Bursitis',
                desc: 'Swelling and localised tenderness in the fluid-filled bursae cushioning the joint, often aggravated by kneeling or repetitive friction.',
                to: '/knee-bursitis',
                linkLabel: 'Read about knee bursitis',
              },
              {
                title: 'Meniscal & Ligament Strain',
                desc: 'Twisting injuries or age-related meniscal degeneration leading to catching, joint-line soreness, or periodic stiffness.',
                to: '/treatments',
                linkLabel: 'View treated conditions',
              },
              {
                title: 'Muscle Weakness & Soft-Tissue Fibrosis',
                desc: 'Deconditioned quadriceps, hamstrings, or fibrotic soft tissue increase compressive load across the tibiofemoral and patellofemoral joint.',
                to: '/fibrosis-therapy',
                linkLabel: 'Learn about fibrosis therapy',
              },
            ].map((item) => (
              <div key={item.title} className="bg-gray-50 rounded-2xl p-6 border border-gray-200 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{item.desc}</p>
                </div>
                <Link to={item.to} className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800">
                  {item.linkLabel} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Knee Pain vs Osteoarthritis */}
      <section className="py-16 bg-emerald-50/50 border-y border-emerald-100">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Knee Pain vs. Knee Osteoarthritis</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Knee Pain (A Symptom)</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Knee pain is a broad symptom rather than a single diagnosis. It may arise from temporary overuse, bursitis, patellar tracking issues, referred pain from the hip or spine, or mild muscular tightness — often without significant structural cartilage loss on X-ray.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Knee Osteoarthritis (A Joint Condition)</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Knee osteoarthritis (OA) involves progressive articular cartilage wear, joint-space narrowing, low-grade synovitis, and weakness of peri-articular muscles. Early identification of both structural changes and inflammatory markers helps clinicians tailor conservative care before joint deformity advances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms, Assessment & Consultation */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <ClipboardList className="w-6 h-6 text-emerald-700" />
              Symptoms & Diagnostic Assessment
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
              Imaging alone (X-ray or MRI) captures structural spacing at a single point in time, yet pain severity often depends on active inflammation, muscle quality, and biomechanical load. Our assessment reviews:
            </p>
            <ul className="space-y-3 text-sm text-gray-700">
              {[
                'Symptom history: stair discomfort, post-rest stiffness, swelling, or night aching.',
                'Existing X-ray or MRI grading (e.g., Kellgren–Lawrence grades 1 to 4).',
                'Physical posture, gait asymmetry, and quadriceps/hip muscle strength.',
                '60+ blood biomarkers evaluating systemic inflammation, metabolic stress, and muscle enzyme activity.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-6 h-6 text-emerald-700" />
              What Happens During a Consultation
            </h2>
            <div className="space-y-4">
              {[
                {
                  step: '1. Clinical History & Physical Exam',
                  detail: 'Your clinician reviews previous prescriptions, injections, X-rays/MRIs, range of motion, and load-bearing pain triggers.',
                },
                {
                  step: '2. Biomarker & Root-Cause Evaluation',
                  detail: 'Where recommended, blood biomarker markers are analysed to clarify inflammatory or muscular drivers behind persistent symptoms.',
                },
                {
                  step: '3. Suitability & Care Plan Discussion',
                  detail: 'You receive a clear explanation of whether non-surgical care at OPTM is appropriate for your grade, expected timelines, and when surgical opinion should be prioritised.',
                },
              ].map((s) => (
                <div key={s.step} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{s.step}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Options & Limitations */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-700" />
                Available Treatment Options
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                Depending on the underlying diagnosis and severity, non-surgical knee management may involve:
              </p>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="bg-white p-4 rounded-xl border border-gray-200">
                  <strong>OPTM Phyto-Molecular Topical Therapy:</strong> Structured topical plant-based formulations combined with manual and pulse-therapy techniques to calm local inflammation and support peri-articular tissues without oral steroids or painkillers.
                </li>
                <li className="bg-white p-4 rounded-xl border border-gray-200">
                  <strong>Targeted Movement & Muscle Rehabilitation:</strong> Progressive strengthening of quadriceps, hamstrings, and hip stabilisers to reduce abnormal joint-surface compression.
                </li>
                <li className="bg-white p-4 rounded-xl border border-gray-200">
                  <strong>Conventional Medical & Surgical Pathways:</strong> Weight management, standard physiotherapy, short-term analgesic use under medical supervision, or orthopaedic surgical procedures (such as arthroscopy or total knee replacement) when structural collapse is severe.
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-3">Treatment Limitations & Patient Suitability</h2>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  Non-surgical care is not suitable for every knee condition, and no clinic can guarantee that every patient will avoid surgery. In OPTM Health Care&rsquo;s 2019–2024 internal observational cohort (n=1,000+ patients previously advised knee replacement), 89% avoided surgery, though individual outcomes depend on baseline grade, ligament stability, metabolic health, and adherence.
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Patients with severe Grade 4 bone-on-bone deformity, gross ligamentous instability, acute fractures, or locked displaced meniscal tears are evaluated honestly and referred for orthopaedic surgical care where indicated.
                </p>
              </div>

              <div className="bg-red-50 rounded-2xl p-6 border border-red-200">
                <h2 className="text-xl font-bold text-red-900 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-700" />
                  When to Seek Urgent Medical Attention
                </h2>
                <p className="text-sm text-red-900/90 leading-relaxed mb-2">
                  Consult an emergency physician or orthopaedic specialist promptly if you experience:
                </p>
                <ul className="list-disc pl-5 text-sm text-red-900/90 space-y-1">
                  <li>Sudden inability to bear weight or put pressure on the knee</li>
                  <li>Hot, markedly swollen, red knee accompanied by fever</li>
                  <li>True mechanical locking where the knee cannot straighten</li>
                  <li>Sudden severe trauma, deformity, or knee giving way repeatedly</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Locations & Related Links */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">OPTM Clinics for Knee Pain Assessment</h2>
          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            {[
              { city: 'Kolkata (Primary Hub)', addr: '145 Rash Behari Avenue, Gariahat, Kolkata 700029', hours: 'Mon–Sat: 10:00 AM – 8:00 PM', to: '/kolkata' },
              { city: 'Panchkula (Tricity)', addr: 'SCO 23, Sector 11, Panchkula 134109', hours: 'Mon–Sat: 9:30 AM – 6:30 PM', to: '/panchkula' },
              { city: 'New Delhi', addr: 'F-38, Block-F, South Extension-1, New Delhi 110049', hours: 'Mon–Sat: 9:00 AM – 6:00 PM', to: '/delhi' },
            ].map((clinic) => (
              <Link
                key={clinic.to}
                to={clinic.to}
                className="bg-emerald-50/60 hover:bg-emerald-50 rounded-2xl p-5 border border-emerald-100 transition-colors block"
              >
                <div className="flex items-center gap-2 font-bold text-emerald-800 mb-1">
                  <MapPin className="w-4 h-4" /> {clinic.city}
                </div>
                <p className="text-sm text-gray-700 mb-1">{clinic.addr}</p>
                <p className="text-xs text-gray-500">{clinic.hours}</p>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-500 text-sm mb-4">Related knee and diagnostic resources</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                ['/knee-osteoarthritis', 'Knee Osteoarthritis Care'],
                ['/knee-cartilage-damage', 'Knee Cartilage Damage'],
                ['/knee-bursitis', 'Knee Bursitis'],
                ['/knee-tendonitis', 'Knee Tendonitis'],
                ['/fibrosis-therapy', 'Muscle Fibrosis Therapy'],
                ['/about-us', 'About OPTM Health Care'],
                ['/contact-us', 'Contact All Clinics'],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  to={href}
                  className="px-4 py-2 bg-emerald-50 text-emerald-800 rounded-full text-sm font-medium hover:bg-emerald-100 border border-emerald-200 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <PageFAQ
        path="/knee-pain-treatment"
        title="Knee Pain Assessment & Treatment FAQs"
        intro="Answers to common patient questions about causes of knee pain, assessment, and suitability for non-surgical care."
      />

      <SpeakableSchema
        cssSelectors={[
          '.voice-answer',
          '.voice-snippet',
          '.quick-answer',
          '[data-speakable="true"]',
        ]}
      />

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-emerald-700 to-green-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Enquire About a Knee Pain Assessment</h2>
          <p className="text-emerald-100 mb-8 text-base sm:text-lg">
            Speak with our clinical desk or book an appointment at our Kolkata, Panchkula, or New Delhi clinics to review your symptoms and imaging.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white text-emerald-900 px-8 py-4 rounded-full font-bold text-base hover:bg-emerald-50 transition-all shadow-xl"
            >
              Book Appointment Assessment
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
