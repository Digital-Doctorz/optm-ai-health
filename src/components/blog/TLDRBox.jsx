import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Zap, 
  Target, 
  AlertCircle,
  Stethoscope,
  Activity
} from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Premium TL;DR Box Component
 * Optimized for Google AI Overviews (AIO) and user engagement
 */
export default function TLDRBox({ 
  items = null,
  problem = "Chronic Joint Pain & Mobility Limitations",
  solution = "AI-powered diagnosis + natural phytotherapy",
  timeline = "Significant improvement within 4-6 weeks",
  successRate = "92% clinical success in joint restoration",
  bestFor = "Patients looking to avoid surgery",
  title = "Article At-A-Glance"
}) {
  // Ultra-safe data extraction
  const points = (items && typeof items === 'object' && !Array.isArray(items) && items.points) 
    ? items.points 
    : (Array.isArray(items) ? items : []);
  
  // Guard against malformed items object
  const hasCustomTLDR = items && typeof items === 'object' && !Array.isArray(items) && (items.problem || items.solution || items.result);
  
  const displayItems = (hasCustomTLDR || problem) ? {
    problem: (items && typeof items === 'object' && !Array.isArray(items) && items.problem) || problem,
    solution: (items && typeof items === 'object' && !Array.isArray(items) && items.solution) || solution,
    timeline: (items && typeof items === 'object' && !Array.isArray(items) && items.timeline) || timeline,
    successRate: (items && typeof items === 'object' && !Array.isArray(items) && items.successRate) || successRate,
    bestFor: (items && typeof items === 'object' && !Array.isArray(items) && items.bestFor) || bestFor
  } : null;

  const sections = displayItems ? [
    { 
      label: 'The Challenge', 
      value: displayItems.problem, 
      icon: AlertCircle, 
      color: 'text-red-600', 
      bgColor: 'bg-red-50' 
    },
    { 
      label: 'The Solution', 
      value: displayItems.solution, 
      icon: Stethoscope, 
      color: 'text-green-600', 
      bgColor: 'bg-green-50' 
    },
    { 
      label: 'Recovery Timeline', 
      value: displayItems.timeline, 
      icon: Clock, 
      color: 'text-blue-600', 
      bgColor: 'bg-blue-50' 
    },
    { 
      label: 'Proven Success', 
      value: displayItems.successRate, 
      icon: TrendingUp, 
      color: 'text-purple-600', 
      bgColor: 'bg-purple-50' 
    },
    { 
      label: 'Best Candidates', 
      value: displayItems.bestFor, 
      icon: Target, 
      color: 'text-amber-600', 
      bgColor: 'bg-amber-50' 
    }
  ].filter(s => s.value) : [];

  // Fallback to simple points if no structured data
  const isListMode = sections.length === 0 && points.length > 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative overflow-hidden bg-white border border-slate-200 rounded-[32px] p-1 shadow-[0_30px_60px_rgba(0,0,0,0.08)] mb-16"
      data-speakable=""
    >
      {/* Premium Header Bar */}
      <div className="bg-[#004D40] px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Zap className="w-5 h-5 text-[#00C853] fill-[#00C853]" />
          <h2 className="text-white font-black text-xs uppercase tracking-[0.3em]">Article Briefing</h2>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-[#00C853] text-[10px] font-black uppercase tracking-widest">
          <Clock className="w-3.5 h-3.5" />
          3-Minute Read
        </div>
      </div>

      <div className="p-8 md:p-12">
        <h3 className="text-2xl font-black text-slate-900 mb-8 leading-tight">
          {title}
        </h3>

        <div className={isListMode ? "space-y-6" : "grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"}>
          {isListMode ? (
            points.map((point, idx) => (
              <div key={idx} className="flex items-start group">
                <div className="w-6 h-6 bg-green-50 rounded-lg flex items-center justify-center mr-4 mt-0.5 flex-shrink-0 group-hover:bg-[#00C853]/10 transition-colors">
                  <CheckCircle2 className="w-4 h-4 text-[#00C853]" />
                </div>
                <p className="text-slate-600 font-bold text-lg leading-relaxed">{point}</p>
              </div>
            ))
          ) : (
            sections.map((section, idx) => (
              <div key={idx} className="flex items-start group">
                <div className={`${section.bgColor} p-4 rounded-2xl mr-5 transition-all group-hover:scale-110 group-hover:shadow-lg duration-500`}>
                  <section.icon className={`w-6 h-6 ${section.color}`} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">
                    {section.label}
                  </h4>
                  <p className="text-slate-700 font-bold text-lg leading-snug">
                    {section.value}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Call-out for trust */}
        <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
          <Activity className="w-4 h-4 text-[#00C853] mr-3" />
          Medically Verified by OPTM Research Department (2024 Study)
        </div>
      </div>

      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -z-10 opacity-50" />
    </motion.div>
  );
}