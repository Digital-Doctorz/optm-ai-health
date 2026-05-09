import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion } from 'framer-motion';

export default function DataVisualization({ 
  data, 
  title, 
  subtitle, 
  type = 'comparison',
  yLabel = 'Success Rate (%)'
}) {
  const defaultData = [
    { name: 'Traditional Surgery', value: 65, color: '#ef4444' },
    { name: 'OPTM Protocol', value: 92, color: '#22c55e' },
  ];

  const chartData = data || defaultData;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-100 shadow-lg rounded-xl">
          <p className="font-bold text-gray-900">{label}</p>
          <p className="text-sm text-gray-600">
            {payload[0].value}% Success Rate
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-lg p-6 md:p-8 my-8 border border-slate-100"
    >
      <div className="mb-6">
        <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 text-sm md:text-base">{subtitle}</p>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            layout="vertical"
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
            <XAxis type="number" domain={[0, 100]} hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              width={140}
              tick={{ fontSize: 12, fill: '#475569', fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
            <Bar 
              dataKey="value" 
              radius={[0, 4, 4, 0]} 
              barSize={40}
              animationDuration={1500}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color || (index === 1 ? '#22c55e' : '#94a3b8')} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-400 border-t border-slate-100 pt-4">
        <span>Source: OPTM Clinical Data (2024) vs. Industry Averages</span>
        <span>*Results may vary by patient</span>
      </div>
    </motion.div>
  );
}