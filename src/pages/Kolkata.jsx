import React, { useState } from "react";
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, MapPin, Phone, Shield, Activity, Clock, Stethoscope,
  Microscope, Brain, Leaf, ZoomIn, X, ClipboardList, FileText, HeartHandshake,
  CalendarCheck, Award, BookOpen, Target,
} from 'lucide-react';
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import HeroSection from '../components/HeroSection';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import AppointmentModal from '../components/AppointmentModal';
import PageFAQ from '../components/PageFAQ';

const OPENING_PARAGRAPH =
  'Living with knee pain, back pain or joint discomfort can affect your everyday activities. OPTM Health Care in Gariahat, Kolkata, provides patient assessment and pain-management care options for people experiencing joint, muscle and spine-related problems. Contact our clinic to understand the assessment process, available treatment options and whether an appointment is suitable for you.';

const CONDITION_GROUPS = [
  {
    icon: Target,
    title: 'Knee pain and knee osteoarthritis',
    description:
      'Pain around or inside the knee, stiffness, swelling, difficulty on stairs, and cartilage or joint-space changes seen on imaging. We assess how the joint, surrounding muscle and loading patterns contribute to the symptoms.',
    links: [
      { label: 'Knee pain', to: '/knee-pain-treatment' },
      { label: 'Knee cartilage damage', to: '/knee-cartilage-damage' },
      { label: 'Knee osteoarthritis', to: '/knee-osteoarthritis' },
    ],
  },
  {
    icon: Stethoscope,
    title: 'Joint pain and mobility difficulties',
    description:
      'Pain and reduced range of movement in the hip, shoulder, ankle or other joints, including difficulty with everyday tasks such as standing, walking, reaching or gripping.',
    links: [
      { label: 'Joint pain care', to: '/osteoarthritis-clinic' },
      { label: 'Conditions we assess', to: '/treatments' },
    ],
  },
  {
    icon: Activity,
    title: 'Back and spine-related pain',
    description:
      'Chronic lower back pain, neck pain, nerve-related pain travelling into the leg or arm, and disc-related problems. Assessment looks at spinal load, supporting muscle health and inflammatory activity.',
    links: [
      { label: 'Spine pain treatment', to: '/spine-pain-treatment' },
      { label: 'Sciatica', to: '/sciatica-treatment' },
      { label: 'Slipped disc', to: '/best-slipped-disc-treatment' },
    ],
  },
  {
    icon: Leaf,
    title: 'Muscle-related pain and fibrosis',
    description:
      'Muscle stiffness, weakness and soft-tissue restriction, including scar tissue and myofascial tightness that can keep a joint or spine from moving comfortably.',
    links: [
      { label: 'Fibrosis therapy', to: '/fibrosis-therapy' },
      { label: 'Fibrosis massage', to: '/fibrosis-massage' },
    ],
  },
];

const ASSESSMENT_STEPS = [
  {
    icon: ClipboardList,
    title: 'Appointment and history',
    description:
      'When you book, we ask about your symptoms, how long they have been present, previous scans or treatments, and your current medication. Bring any existing X-rays, MRI reports and lab results to your visit.',
  },
  {
    icon: Microscope,
    title: 'Biomarker sample and movement check',
    description:
      'A standard blood sample is collected for a 60+ biomarker panel covering inflammatory and muscle-health markers. No fasting is required. A clinician also checks posture, movement and the affected joint or spine.',
  },
  {
    icon: FileText,
    title: 'Review of results with a clinician',
    description:
      'AI-assisted analysis is reviewed with you by a doctor alongside your history and imaging. The aim is to identify what may be driving the pain — inflammation, muscle degeneration, joint load or soft-tissue restriction.',
  },
  {
    icon: HeartHandshake,
    title: 'Written plan and suitability discussion',
    description:
      'You receive a written care plan setting out the options, expected timeline and follow-up schedule. If your examination or imaging suggests that surgery or another specialist is the more appropriate route, we say so and refer you.',
  },
];

const TREATMENT_OPTIONS = [
  {
    icon: Leaf,
    title: 'Phyto-molecular therapy',
    description:
      'Plant-derived compounds selected on the basis of your assessment to address inflammation and support tissue health. Prepared to clinic standards and reviewed as your symptoms change.',
    to: '/advanced-phytotherapy',
    linkLabel: 'About phytotherapy',
  },
  {
    icon: Activity,
    title: 'Movement and mobility rehabilitation',
    description:
      'Guided movement and strengthening work aimed at rebuilding support around the affected joint or spine and improving everyday function, paced to your baseline.',
    to: '/non-surgical-treatments',
    linkLabel: 'Non-surgical options',
  },
  {
    icon: Shield,
    title: 'Fibrosis and soft-tissue care',
    description:
      'Manual therapy used where scar tissue, adhesions or myofascial tightness contribute to pain and restricted movement, alongside home care guidance.',
    to: '/fibrosis-therapy',
    linkLabel: 'Fibrosis therapy',
  },
  {
    icon: CalendarCheck,
    title: 'Follow-up and monitoring',
    description:
      'Scheduled reviews of pain, movement and function, with repeat biomarker or imaging review where indicated. The plan is adjusted if progress is not meaningful.',
    to: '/our-process',
    linkLabel: 'The four-step process',
  },
];

const RESEARCH_CREDENTIALS = [
  {
    logo: '/images/brand/pubmed-logo.png',
    alt: 'PubMed Indexed Medical Research',
    width: 120,
    height: 51,
    title: '34+',
    description: 'Years of research built into biological insight.',
  },
  {
    logo: '/images/brand/wiley-nature-aging-logo.png',
    alt: 'Wiley, Nature, and Aging Peer-Reviewed Journals',
    width: 178,
    height: 60,
    title: 'Wiley · Nature · Aging',
    description: 'Peer-reviewed research.',
  },
  {
    logo: '/images/brand/harvard-medical-school-logo.png',
    alt: 'Harvard Medical School',
    width: 88,
    height: 81,
    title: '120+',
    description: 'Published studies in research & development.',
  },
  {
    logo: '/images/brand/muscleage-logo.png',
    alt: 'MuscleAGE Biomarker Intelligence',
    width: 70,
    height: 71,
    title: 'MuscleAGE™',
    description: 'Advanced muscle biomarker intelligence.',
  },
];

// Verified Kolkata clinic case records (2019-2024). Shared with patient consent.
const CASE_RECORDS = [
  {
    condition: 'Knee Osteoarthritis — Grade 3',
    patient: 'Male, 62 | Salt Lake, Sector V | Advised TKR at 2 hospitals',
    before: 'Complete joint space loss. Bone-on-bone contact. Severe osteophytes. Pain score: 9/10. Walking distance: <50m.',
    after: 'Visible joint space restoration. Cartilage signal recovery on MRI. Pain score: 2/10. Walking 3km daily. Surgery cancelled.',
    timeline: '180 days',
    metric: '89% surgery avoidance cohort',
    icon: Shield,
    beforeImage: '/images/clinical/knee-oa-grade3-xray-before.jpg',
    afterImage: '/images/clinical/knee-oa-grade3-xray-after.jpg',
    beforeImageLabel: 'Pre-Treatment: Bone-on-Bone Joint Loss',
    afterImageLabel: 'Day 180: Visible Joint Space Restored',
  },
  {
    condition: 'Slipped Disc — L4-L5 Herniation',
    patient: 'Female, 45 | Behala | Software engineer, seated 10+ hrs/day',
    before: 'Large paracentral disc extrusion compressing L5 nerve root. Radiating leg pain to foot. Numbness in lateral calf. Pain score: 8/10.',
    after: 'Disc extrusion resorbed by 70% on follow-up MRI. Numbness resolved. Leg pain gone. Back to work pain-free. No epidural, no surgery.',
    timeline: '120 days',
    metric: '94%+ clinical success rate',
    icon: Activity,
    beforeImage: '/images/clinical/slipped-disc-l4-l5-mri-before.jpg',
    afterImage: '/images/clinical/slipped-disc-l4-l5-xray-after.jpg',
    beforeImageLabel: 'Pre-Treatment MRI: L4-L5 Disc Extrusion',
    afterImageLabel: 'Day 120: Disc Resorbed & Spinal Decompression',
  },
  {
    condition: 'Frozen Shoulder — Stage 2',
    patient: 'Male, 51 | New Town | Diabetic, failed 6 months physio',
    before: "External rotation: 15°. Abduction: 45°. Couldn't reach overhead shelf. Night pain waking 3-4x/night. VAS: 7/10.",
    after: 'External rotation: 85°. Abduction: 165°. Full overhead reach restored. Sleeps through night. VAS: 1/10. No manipulation under anaesthesia.',
    timeline: '150 days',
    metric: 'Restored functional ROM',
    icon: Target,
    beforeImage: '/images/clinical/frozen-shoulder-stage2-xray-before.jpg',
    afterImage: '/images/clinical/frozen-shoulder-stage2-xray-after.jpg',
    beforeImageLabel: 'Pre-Treatment X-Ray: Capsular Adhesion & Joint Restriction',
    afterImageLabel: 'Day 150: Restored Glenohumeral Space & Full ROM',
  },
  {
    condition: 'Sciatica — L5-S1 Disc Bulge',
    patient: 'Female, 38 | Howrah | Teacher, standing 6+ hrs/day',
    before: 'Burning pain from buttock to foot. Foot drop weakness (4/5). Sitting intolerance <15 min. Pain score: 9/10. Referred for microdiscectomy.',
    after: 'Disc bulge reduced 60% on MRI. Foot strength 5/5. Sits 3+ hours pain-free. Teaches full days. Surgery referral withdrawn. Pain score: 1/10.',
    timeline: '90 days',
    metric: 'Nerve root decompression achieved',
    icon: Brain,
    beforeImage: '/images/clinical/sciatica-l5-s1-xray-before.jpg',
    afterImage: '/images/clinical/sciatica-l5-s1-xray-after.jpg',
    beforeImageLabel: 'Pre-Treatment: L5-S1 Disc Space Collapse & Foraminal Stenosis',
    afterImageLabel: 'Day 90: Nerve Root Decompression & Alignment Restored',
  },
];

const SECTION_CLASS = 'max-w-6xl mx-auto mb-16 lg:mb-20';

export default function Kolkata() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: 'Pain Management Clinic in Kolkata | OPTM Health Care',
    description:
      'Looking for a pain management clinic in Kolkata? Visit OPTM Health Care in Gariahat for assessment and care options for knee, back and joint pain.',
    inLanguage: 'en-IN',
    about: [
      { '@type': 'MedicalCondition', name: 'Knee Pain' },
      { '@type': 'MedicalCondition', name: 'Knee Osteoarthritis' },
      { '@type': 'MedicalCondition', name: 'Joint Pain' },
      { '@type': 'MedicalCondition', name: 'Back Pain' },
      { '@type': 'MedicalCondition', name: 'Muscle Pain and Fibrosis' },
    ],
    areaServed: { '@type': 'City', name: 'Kolkata' },
  };

  return (
    <>
      <SEOOptimizer page={{ name: 'Kolkata', url: '/kolkata' }} customSchema={schema} />

      {/* ── HERO + OPENING PARAGRAPH ── */}
      <ErrorBoundary>
        <HeroSection
          seoH1Prefix=""
          eyebrow="Pain Management Clinic in Kolkata • Gariahat"
          headline="Pain Management for Knee, Back and Joint Pain in Kolkata"
          subheadline={OPENING_PARAGRAPH}
          phone="+918276995388"
          showTrustBadges={false}
        />
      </ErrorBoundary>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        {/* ── 1. CLINIC INTRODUCTION AND LOCATION ── */}
        <section className={SECTION_CLASS} aria-labelledby="kolkata-intro-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            1 · Clinic Introduction and Location
          </p>
          <h2 id="kolkata-intro-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            OPTM Health Care in Gariahat, Kolkata
          </h2>
          <p className="text-[15px] sm:text-base text-gray-600 leading-relaxed max-w-4xl mb-4">
            Our Kolkata clinic is located at 145 Rash Behari Avenue, Gariahat, Kolkata 700029. Patients visit
            from South, North, Central, East and West Kolkata, including Ballygunge, Dhakuria, Tollygunge,
            Jadavpur, Behala, Salt Lake, New Town and Howrah. The clinic is near Gariahat Crossing and Kalighat
            Metro, with bus, auto and paid parking options nearby.
          </p>
          <p className="text-[15px] sm:text-base text-gray-600 leading-relaxed max-w-4xl">
            Appointments are recommended so that a clinician can review your history and allocate enough time for
            your assessment. If you are unsure whether an appointment is suitable for your symptoms, call the
            clinic first and our team will advise you.
          </p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
              <div
                className="relative cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-slate-900 group"
                onClick={() => setSelectedImage({
                  url: '/images/clinics/kolkata-clinic-reception.jpg',
                  title: 'OPTM Health Care Kolkata Clinic — Gariahat Reception',
                  caption: 'Patient reception, registration desk and consultation waiting lounge at 145 Rash Behari Avenue, Gariahat, Kolkata.',
                  badge: 'Kolkata Clinic Facility',
                })}
              >
                <img
                  src="/images/clinics/kolkata-clinic-reception.jpg"
                  alt="OPTM Health Care Kolkata clinic reception, waiting lounge and registration desk at 145 Rash Behari Avenue, Gariahat"
                  className="w-full h-auto block object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  loading="lazy"
                  width={765}
                  height={509}
                  onError={(e) => {
                    if (!e.currentTarget.dataset.tried) {
                      e.currentTarget.dataset.tried = '1';
                      e.currentTarget.src = '/kolkata-clinic-reception.jpg';
                    }
                  }}
                />
                <div className="absolute bottom-3 right-3 opacity-90">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/80 backdrop-blur-md text-white rounded-lg text-xs font-medium">
                    <ZoomIn className="w-3.5 h-3.5 text-emerald-400" /> Click to enlarge
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-900">145 Rash Behari Avenue, Gariahat Crossing:</strong> reception
                and consultation waiting area at our Kolkata facility.
              </p>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Clinic at a glance</h3>
              <dl className="space-y-4 text-sm text-gray-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-gray-900">Location</dt>
                    <dd>145, Rash Behari Avenue, Gariahat, Kolkata 700029</dd>
                    <a
                      href="https://maps.google.com/?q=OPTM+Healthcare+145+Rash+Behari+Avenue+Gariahat+Kolkata+700029"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline mt-1"
                    >
                      Open in Google Maps <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-gray-900">Consultation hours</dt>
                    <dd>Monday – Saturday: 10:00 AM – 8:00 PM</dd>
                    <dd className="text-xs text-gray-500">Sunday closed</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-gray-900">Clinic line</dt>
                    <dd>
                      <a href="tel:+918276995388" className="font-semibold text-gray-900 hover:text-emerald-700 hover:underline">
                        +91-82769-95388
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ── 2. CONDITIONS WE ASSESS ── */}
        <section className={SECTION_CLASS} aria-labelledby="kolkata-conditions-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            2 · Conditions We Assess
          </p>
          <h2 id="kolkata-conditions-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Conditions We Assess
          </h2>
          <p className="text-[15px] sm:text-base text-gray-600 leading-relaxed max-w-4xl mb-8">
            Assessment covers joint, muscle and spine-related problems. These are the main areas we see at our
            Gariahat clinic:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CONDITION_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <article key={group.title} className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 leading-snug">{group.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{group.description}</p>
                  <div className="mt-auto pt-3 border-t border-gray-100 flex flex-wrap gap-x-4 gap-y-2">
                    {group.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
                      >
                        {link.label} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mt-6">
            If your symptoms fall outside these areas, please call the clinic before booking so we can advise
            whether an assessment is appropriate or suggest another specialist.
          </p>
        </section>

        {/* ── 3. HOW THE PATIENT ASSESSMENT WORKS ── */}
        <section className={SECTION_CLASS} aria-labelledby="kolkata-assessment-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            3 · Patient Assessment
          </p>
          <h2 id="kolkata-assessment-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            How the Patient Assessment Works
          </h2>
          <p className="text-[15px] sm:text-base text-gray-600 leading-relaxed max-w-4xl mb-8">
            The first visit is structured to establish what is contributing to your pain before any care plan is
            discussed. Allow 60–90 minutes for the appointment.
          </p>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ASSESSMENT_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-700 text-white text-sm font-bold">
                      {index + 1}
                    </span>
                    <Icon className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                    <h3 className="text-base sm:text-lg font-bold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                </li>
              );
            })}
          </ol>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/our-process" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
              Read the full four-step process <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link to="/ai-powered-diagnosis" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
              About AI biomarker diagnosis <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ── 4. TREATMENT APPROACH AND AVAILABLE OPTIONS ── */}
        <section className={SECTION_CLASS} aria-labelledby="kolkata-treatment-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            4 · Treatment Approach
          </p>
          <h2 id="kolkata-treatment-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Treatment Approach and Available Options
          </h2>
          <p className="text-[15px] sm:text-base text-gray-600 leading-relaxed max-w-4xl mb-3">
            Treatment is selected after the assessment. Options are non-surgical and may be combined according
            to the findings, your general health and your goals. We do not perform surgery or administer steroid
            injections.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed max-w-4xl mb-8">
            Not every patient is eligible for every option. Your clinician discusses the likely benefits,
            limitations and alternatives before you begin.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TREATMENT_OPTIONS.map((option) => {
              const Icon = option.icon;
              return (
                <article key={option.title} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col">
                  <span className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{option.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{option.description}</p>
                  <Link
                    to={option.to}
                    className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:underline"
                  >
                    {option.linkLabel} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
          <p className="mt-6">
            <Link to="/treatments" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
              Browse all conditions and care options <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </p>
        </section>

        {/* ── 5. CLINIC TEAM AND PROFESSIONAL CREDENTIALS ── */}
        <section className={SECTION_CLASS} aria-labelledby="kolkata-team-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            5 · Clinic Team and Credentials
          </p>
          <h2 id="kolkata-team-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Clinic Team and Professional Credentials
          </h2>

          <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-8">
            <div className="md:col-span-4 flex justify-center">
              <img
                src="/images/brand/7538caff5_dadpic.png"
                alt="Dr. Apurba Ganguly, Founder of OPTM Health Care"
                className="max-h-64 w-auto object-contain rounded-2xl"
                loading="lazy"
                width={320}
                height={300}
              />
            </div>
            <div className="md:col-span-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">Dr. Apurba Ganguly</h3>
              <p className="text-sm font-semibold text-emerald-700 mb-3">Founder, PhD Biochemistry</p>
              <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed mb-3">
                Dr. Ganguly has spent 35+ years researching pain biochemistry, phytomedicine and AI diagnostics.
                He founded OPTM in 1999 and received the Rose of Paracelsus Award from the European Medical
                Association for his work in non-surgical pain care.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                The Kolkata clinic follows the same assessment and care standards as our Delhi and Panchkula
                clinics, with clinician-led review of every biomarker report.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <Link to="/about-us" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
                  About OPTM <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link to="/expertise" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
                  Clinical expertise <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link to="/research" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
                  Published research <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 px-5 py-7 sm:px-8 shadow-sm">
            <div className="flex items-center justify-center gap-2 mb-5">
              <Award className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Research and Scientific Credentials</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {RESEARCH_CREDENTIALS.map((item) => (
                <div key={item.title} className="flex flex-col items-center">
                  <div className="h-14 flex items-center justify-center mb-2">
                    <img
                      src={item.logo}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="max-h-12 w-auto object-contain"
                    />
                  </div>
                  <p className="text-base font-bold text-gray-900 leading-snug">{item.title}</p>
                  <p className="text-xs text-gray-600 leading-relaxed mt-1 max-w-[200px]">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-5">
              <Link to="/research" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
                <BookOpen className="w-4 h-4" aria-hidden="true" /> View published studies
              </Link>
            </div>
          </div>
        </section>

        {/* ── 6. PATIENT EXPERIENCES, WITH CONSENT AND CLINICAL CONTEXT ── */}
        <section className={SECTION_CLASS} aria-labelledby="kolkata-patient-experiences-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            6 · Patient Experiences
          </p>
          <h2 id="kolkata-patient-experiences-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Patient Experiences and Clinical Context
          </h2>
          <p className="text-[15px] sm:text-base text-gray-600 leading-relaxed max-w-4xl mb-4">
            The case records below come from OPTM Kolkata patients who gave consent for their imaging and
            treatment details to be used for educational purposes. Each entry describes one person&rsquo;s course
            of care; outcomes vary with the condition, its severity, general health and adherence to the plan.
            They are not a guarantee of the same result.
          </p>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 sm:p-5 text-sm text-emerald-900 leading-relaxed mb-8">
            <strong>Clinical context:</strong> In an internal audit of 1,000+ patients advised knee replacement
            between 2019 and 2024, 89% avoided surgery (OPTM internal audit). This is an observational clinic
            cohort, not a randomised controlled trial. Where surgery or another form of treatment is the more
            appropriate option, we refer patients for it.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            {CASE_RECORDS.map((record, index) => {
              const Icon = record.icon;
              return (
                <article key={record.condition} className="bg-gray-50 rounded-2xl border border-gray-200 p-4 sm:p-5 flex flex-col">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="w-9 h-9 bg-emerald-100 rounded-lg flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-gray-900 text-base leading-snug">{record.condition}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">{record.patient}</p>
                    </div>
                    <span className="shrink-0 text-[10px] font-bold tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-full">
                      CASE {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    <div className="bg-white rounded-xl p-3 border border-red-200 flex flex-col">
                      <span className="self-start bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold mb-2">BEFORE</span>
                      <div
                        className="mb-2.5 overflow-hidden rounded-lg bg-black border border-gray-900 cursor-pointer group"
                        onClick={() => setSelectedImage({
                          url: record.beforeImage,
                          title: `${record.condition} — Pre-Treatment Diagnostic Scan`,
                          caption: `${record.patient} • ${record.before}`,
                          badge: 'BEFORE',
                          badgeColor: 'bg-red-500',
                        })}
                      >
                        <img
                          src={record.beforeImage}
                          alt={`Pre-treatment diagnostic scan for ${record.condition}: ${record.beforeImageLabel}`}
                          className="w-full aspect-[4/3] object-contain bg-black transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                          width={600}
                          height={450}
                          onError={(e) => {
                            if (!e.currentTarget.dataset.tried) {
                              e.currentTarget.dataset.tried = '1';
                              e.currentTarget.src = e.currentTarget.src.replace('/images/clinical', '');
                            }
                          }}
                        />
                        <div className="bg-black/85 text-red-300 text-[10px] font-semibold px-1.5 py-0.5 text-center truncate">
                          {record.beforeImageLabel}
                        </div>
                      </div>
                      <p className="text-xs text-gray-700 leading-relaxed mt-auto">{record.before}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3 border border-emerald-200 flex flex-col">
                      <span className="self-start bg-emerald-500 text-white text-xs px-2 py-0.5 rounded-full font-bold mb-2">AFTER</span>
                      <div
                        className="mb-2.5 overflow-hidden rounded-lg bg-black border border-gray-900 cursor-pointer group"
                        onClick={() => setSelectedImage({
                          url: record.afterImage,
                          title: `${record.condition} — Follow-up Scan (${record.timeline})`,
                          caption: `${record.patient} • ${record.after}`,
                          badge: `AFTER (${record.timeline})`,
                          badgeColor: 'bg-emerald-500',
                        })}
                      >
                        <img
                          src={record.afterImage}
                          alt={`Follow-up scan for ${record.condition}: ${record.afterImageLabel}`}
                          className="w-full aspect-[4/3] object-contain bg-black transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                          width={600}
                          height={450}
                          onError={(e) => {
                            if (!e.currentTarget.dataset.tried) {
                              e.currentTarget.dataset.tried = '1';
                              e.currentTarget.src = e.currentTarget.src.replace('/images/clinical', '');
                            }
                          }}
                        />
                        <div className="bg-black/85 text-emerald-300 text-[10px] font-semibold px-1.5 py-0.5 text-center truncate">
                          {record.afterImageLabel}
                        </div>
                      </div>
                      <p className="text-xs text-gray-700 leading-relaxed mt-auto">{record.after}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 mt-auto pt-3 border-t border-gray-200">
                    <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-50 rounded-full border border-emerald-100">
                      <Clock className="w-3.5 h-3.5" /> {record.timeline}
                    </span>
                    <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-50 rounded-full border border-emerald-100">
                      <Shield className="w-3.5 h-3.5" /> {record.metric}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="bg-white border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong className="text-gray-900">Consent and verification:</strong> Imaging above is from Kolkata
              clinic records (2019–2024), shared with patient consent. Original DICOM files are available for
              review during your assessment.
            </p>
            <Link to="/patient-stories" className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
              More patient experiences <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ── 7. ADDRESS, APPOINTMENT PROCESS AND CONTACT INFORMATION ── */}
        <section className={SECTION_CLASS} aria-labelledby="kolkata-contact-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            7 · Address and Appointments
          </p>
          <h2 id="kolkata-contact-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Address, Appointment Process and Contact Information
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="font-bold text-xl text-gray-900 mb-4">OPTM Health Care — Gariahat Clinic</h3>
              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0 text-emerald-700">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Address</p>
                    <p>145, Rash Behari Avenue, Gariahat, Kolkata 700029</p>
                    <a
                      href="https://maps.google.com/?q=OPTM+Healthcare+145+Rash+Behari+Avenue+Gariahat+Kolkata+700029"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline mt-1"
                    >
                      Open in Google Maps <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0 text-emerald-700">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Direct clinic line</p>
                    <a href="tel:+918276995388" className="font-semibold text-gray-900 hover:text-emerald-700 hover:underline text-base">
                      +91-82769-95388
                    </a>
                    <p className="text-xs text-gray-500 mt-0.5">Appointments and directions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0 text-emerald-700">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Consultation hours</p>
                    <p>Monday – Saturday: 10:00 AM – 8:00 PM</p>
                    <p className="text-xs text-gray-500">Sunday closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 p-3.5 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-600 space-y-2">
                <p className="font-semibold text-gray-900">Transit and location access</p>
                <p className="leading-relaxed">
                  Near Gariahat Crossing and Kalighat Metro; reachable from Ballygunge, Dhakuria, Tollygunge,
                  Jadavpur, Lake Gardens, Salt Lake and Howrah.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsBookingModalOpen(true)}
                className="mt-6 w-full bg-emerald-700 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                Book Your Kolkata Assessment
              </button>
              <p className="text-center text-xs text-gray-500 mt-2">
                Includes the 60+ biomarker assessment, clinician consultation and a personalised report.
              </p>
            </div>

            <div className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="font-bold text-xl text-gray-900 mb-4">How to book an appointment</h3>
              <ol className="space-y-4">
                {[
                  {
                    title: 'Contact the clinic',
                    text: 'Call +91-82769-95388 or use the booking form. Tell us about your symptoms and any previous treatment.',
                  },
                  {
                    title: 'Confirm suitability and a time slot',
                    text: 'Our team checks whether an assessment is appropriate for your symptoms and reserves an appointment at the Gariahat clinic.',
                  },
                  {
                    title: 'Attend your assessment',
                    text: 'Allow 60–90 minutes. Bring prior X-rays, MRI or lab reports and a list of current medications.',
                  },
                  {
                    title: 'Review your written plan',
                    text: 'Discuss the findings and available care options with the clinician before deciding on next steps.',
                  },
                ].map((item, index) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                      <p className="text-sm text-gray-600 leading-relaxed mt-0.5">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <Link to="/contact-us" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
                  Contact and clinic information <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FAQ (schema + visible answers) ── */}
      <PageFAQ
        path="/kolkata"
        title="Frequently Asked Questions — Kolkata Pain Management Clinic"
        intro="Practical questions about assessment, care options and appointments at our Gariahat clinic."
        className="py-16 bg-gray-50"
      />

      <BreadcrumbSchema breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Kolkata Clinic', url: '/kolkata' },
      ]} />

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* ── Image Inspection Modal ── */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-gray-900 border border-gray-800 rounded-2xl max-w-4xl w-full p-4 sm:p-6 relative text-white shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute top-3.5 right-3.5 text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-gray-800"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 mb-2 pr-10">
              {selectedImage.badge && (
                <span className={`${selectedImage.badgeColor || 'bg-emerald-500'} text-white text-xs px-2.5 py-0.5 rounded-full font-bold`}>
                  {selectedImage.badge}
                </span>
              )}
              <h3 className="text-base sm:text-lg font-bold text-white truncate">{selectedImage.title}</h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 mb-4">{selectedImage.caption}</p>
            <div className="rounded-xl overflow-hidden bg-black flex items-center justify-center border border-gray-800 max-h-[75vh]">
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[75vh] object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 pt-3 border-t border-gray-800">
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-emerald-400" />
                {selectedImage.badge === 'Kolkata Clinic Facility'
                  ? 'Verified OPTM Health Care Facility • Gariahat, Kolkata'
                  : 'Verified Clinical Case Record • Shared with Patient Consent'}
              </span>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="px-4 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg font-medium text-xs ml-auto"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
