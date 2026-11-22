import React from 'react';
import { motion } from 'framer-motion';
import { Microscope, ScanLine, ShieldCheck, ArrowUpRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const DEFAULT_HIGHLIGHTS = [
  {
    icon: Microscope,
    label: 'Cellular-Level Repair',
    text: 'Targets tissue regeneration, not just temporary symptom relief.',
  },
  {
    icon: ScanLine,
    label: 'Visible on Scans',
    text: 'Before-and-after structural improvements verifiable on X-ray and MRI.',
  },
  {
    icon: ShieldCheck,
    label: 'Scientifically Proven',
    text: 'Outcomes you can feel and evidence you can see.',
  },
];

const DEFAULT_PARAGRAPH = (
  <>
    Unlike therapies that only claim &ldquo;symptom relief,&rdquo;{' '}
    <strong>OPTM&rsquo;s breakthrough Phyto-Molecular Therapy</strong> actively rebuilds the health
    of your tissue, muscles, cartilage, nerves and synovial fluids and works at the cellular level,
    to show you results. This unique regenerative effect is why we are the only non-surgical clinic
    that can show verifiable, before-and-after structural improvements in X-ray and MRI scans{' '}
    <a
      href="https://www.researchgate.net/publication/329714011_A_novel_approach_for_failed_lumbar_spine_surgery_with_topical_phytotherapeutic_treatment_a_unique_case_study"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 transition-colors hover:text-emerald-800 hover:decoration-emerald-500"
    >
      www.researchgate.net
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
    . We don&rsquo;t just ask you to feel better; we prove it scientifically.
  </>
);

export default function PhytoMolecularProofSection({
  className = '',
  id = 'phyto-molecular-proof',
  eyebrow = 'Clinically Verifiable Regeneration',
  heading = 'Beyond Symptom Relief:',
  highlight = 'Tissue Regeneration Proven on X-Ray & MRI',
  paragraph = DEFAULT_PARAGRAPH,
  highlights = DEFAULT_HIGHLIGHTS,
  primaryBadge = 'Non-Surgical. Evidence-Based. Measurable.',
  secondaryBadge = 'Phyto-Molecular Therapy by OPTM',
}) {
  return (
    <section
      className={`relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20 ${className}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />
        <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-200 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-200 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            className="lg:col-span-7"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {eyebrow}
            </div>

            <h2
              id={`${id}-heading`}
              className="mt-5 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl lg:text-5xl"
            >
              {heading}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700">
                {highlight}
              </span>
            </h2>

            <p className="mt-6 max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg">
              {paragraph}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="inline-flex items-center rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm">
                {primaryBadge}
              </div>
              <div className="inline-flex items-center rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-800 shadow-sm">
                {secondaryBadge}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
            }}
          >
            <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 shadow-[0_20px_60px_-20px_rgba(16,185,129,0.35)] sm:p-6">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">
                Why Patients Trust the Results
              </p>
              <div className="mt-5 space-y-4">
                {highlights.map(({ icon: Icon, label, text }) => (
                  <motion.div
                    key={label}
                    variants={fadeUp}
                    className="flex gap-4 rounded-2xl border border-white/80 bg-white/80 p-4 backdrop-blur-sm"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 sm:text-base">{label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
