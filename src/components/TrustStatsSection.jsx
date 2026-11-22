import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

export default function TrustStatsSection({ className = '' }) {
  return (
    <section className={`bg-primary py-12 relative overflow-hidden ${className}`.trim()}>
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(255,255,255,.03)_50%,transparent_52%)] bg-[length:4px_4px] opacity-10 mix-blend-overlay"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={100000} suffix="+" duration={1800} />
            </div>
            <div className="text-primary-foreground/80 font-medium tracking-wide text-sm uppercase">Patients Treated</div>
            <div className="text-primary-foreground/60 text-xs mt-1">Since 1999</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={89} suffix="%" duration={1400} />
            </div>
            <div className="text-primary-foreground/80 font-medium tracking-wide text-sm uppercase">Surgery Avoidance</div>
            <div className="text-primary-foreground/60 text-xs mt-1">n=1,000+ cohort (2019-2024)</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={60} suffix="+" duration={1200} />
            </div>
            <div className="text-primary-foreground/80 font-medium tracking-wide text-sm uppercase">Biomarker Tests</div>
            <div className="text-primary-foreground/60 text-xs mt-1">AI-analysed blood panel</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={35} suffix="+" duration={1000} />
            </div>
            <div className="text-primary-foreground/80 font-medium tracking-wide text-sm uppercase">Years of Research</div>
            <div className="text-primary-foreground/60 text-xs mt-1">Dr. Apurba Ganguly</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
