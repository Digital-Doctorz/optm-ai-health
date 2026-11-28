import React from 'react';
import { motion } from 'framer-motion';

const STAT_SETS = {
  'AI in Healthcare': [
    { value: '97%', label: 'Diagnostic Accuracy', sub: 'vs 60% for imaging alone' },
    { value: '60+', label: 'Biomarkers Analysed', sub: 'per patient profile' },
    { value: '48hrs', label: 'Result Turnaround', sub: 'from blood draw to protocol' },
    { value: '1 Visit', label: 'Initial Assessment', sub: 'Includes checkup, diagnosis, consultation & registration' },
  ],
  'Treatment Guide': [
    { value: '94%', label: 'Success Rate', sub: 'Grade 3 OA — 42-day protocol' },
    { value: '42', label: 'Day Protocol', sub: 'measurable joint restoration' },
    { value: '88%', label: 'Maintain Results', sub: 'at 12-month follow-up' },
    { value: '0', label: 'Surgeries Required', sub: 'from initial AI assessment' },
  ],
  'Medical Research': [
    { value: '120+', label: 'Peer-Reviewed Papers', sub: 'international journals' },
    { value: '35+', label: 'Years of Research', sub: 'clinical practice since 1999' },
    { value: '1.2L+', label: 'Patient Cases', sub: 'in longitudinal dataset' },
    { value: '25+', label: 'Expert Centres', sub: 'globally recognised' },
  ],
  'Patient Stories': [
    { value: '1.2L+', label: 'Patients Restored', sub: 'since 1999' },
    { value: '92.4%', label: 'Success Rate', sub: 'clinical audits' },
    { value: '89%', label: 'Avoid Surgery', sub: 'after OPTM protocol' },
    { value: '1 Visit', label: 'First Step', sub: 'AI diagnostic assessment' },
  ],
  'Clinical Insights': [
    { value: '60%', label: 'Imaging Accuracy', sub: 'misses metabolic root cause' },
    { value: '60+', label: 'Biomarkers', sub: 'reveal the real diagnosis' },
    { value: '37%', label: 'Diagnostic Gap', sub: 'conventional vs OPTM' },
    { value: '3x', label: 'Faster Recovery', sub: 'with precision diagnosis' },
  ],
  'Regional Health': [
    { value: '3', label: 'Clinic Locations', sub: 'Delhi, Kolkata, Panchkula' },
    { value: '10K+', label: 'Local Patients', sub: 'per clinic annually' },
    { value: 'Same Week', label: 'Appointments', sub: 'all three clinics' },
    { value: '1 Visit', label: 'Initial Assessment', sub: 'Includes checkup, diagnosis, consultation & registration' },
  ],
  'Sports Medicine': [
    { value: '21 Days', label: 'Avg Return to Sport', sub: 'vs 6–8 weeks conventional' },
    { value: '0', label: 'Cortisone Required', sub: 'OPTM non-invasive protocol' },
    { value: '97%', label: 'Cellular Precision', sub: 'biomarker-guided treatment' },
    { value: '2x', label: 'Faster Recovery', sub: 'vs standard physiotherapy' },
  ],
  'Wellness': [
    { value: '88%', label: 'Maintain Improvement', sub: 'at 12-month follow-up' },
    { value: '3 Pillars', label: 'Lifestyle Protocol', sub: 'nutrition, movement, monitoring' },
    { value: '6–12 Months', label: 'Maintenance Programme', sub: 'post 42-day treatment' },
    { value: 'Lifetime', label: 'Joint Health Goal', sub: 'OPTM\'s mission' },
  ],
};

const DEFAULT_STATS = STAT_SETS['Treatment Guide'];

export default function BlogKeyStats({ category, _tldr }) {
  const stats = STAT_SETS[category] || DEFAULT_STATS;

  return (
    <div className="bg-slate-900 rounded-[32px] p-6 md:p-8">
      <p className="text-[10px] font-black text-[#00C853] uppercase tracking-[0.3em] mb-5">
        At a Glance — Key Figures
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300 group text-center"
          >
            <p className="text-2xl md:text-3xl font-black text-[#00C853] mb-1 group-hover:scale-110 transition-transform origin-center">
              {stat.value}
            </p>
            <p className="text-[11px] font-black text-white uppercase tracking-wider leading-tight mb-1">
              {stat.label}
            </p>
            <p className="text-[10px] text-white/40 font-medium leading-tight">
              {stat.sub}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}