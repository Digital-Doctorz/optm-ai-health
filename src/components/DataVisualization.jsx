import React from 'react';
import { motion } from 'framer-motion';

export default function DataVisualization({
  data,
  title,
  subtitle,
  _type = 'comparison',
  _yLabel = 'Success Rate (%)'
}) {
  const defaultData = [
    { name: 'Traditional Surgery', value: 65, color: '#ef4444' },
    { name: 'OPTM Protocol', value: 92, color: '#22c55e' },
  ];

  const chartData = data || defaultData;
  const maxValue = Math.max(...chartData.map(d => d.value), 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-lg p-6 md:p-8 my-8 border border-slate-100"
    >
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">{title}</h3>}
          {subtitle && <p className="text-slate-600 text-sm md:text-base">{subtitle}</p>}
        </div>
      )}

      <div className="space-y-4">
        {chartData.map((entry, index) => (
          <motion.div
            key={`bar-${index}`}
            initial={{ width: 0 }}
            animate={{ width: `${(entry.value / maxValue) * 100}%` }}
            transition={{ delay: index * 0.1, duration: 0.8, ease: 'easeOut' }}
            className="group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-slate-900 w-40 md:w-48 flex-shrink-0">{entry.name}</span>
              <span className="text-2xl font-black text-slate-900">{entry.value}%</span>
            </div>
            <div className="h-8 md:h-10 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full flex items-center justify-end pr-3 transition-all duration-500"
                style={{
                  backgroundColor: entry.color || (index === 1 ? '#22c55e' : '#94a3b8'),
                  width: `${(entry.value / maxValue) * 100}%`
                }}
              >
                <span className="text-white font-bold text-sm md:text-base hidden sm:block">
                  {entry.value}%
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 text-xs text-slate-400 border-t border-slate-100 pt-4">
        <span>Source: OPTM Clinical Data (2024) vs. Industry Averages</span>
        <span className="ml-4">*Results may vary by patient</span>
      </div>
    </motion.div>
  );
}