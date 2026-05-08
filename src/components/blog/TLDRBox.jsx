import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Zap, 
  Target, 
  AlertCircle,
  Stethoscope
} from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Premium TL;DR Box Component
 * Optimized for Google AI Overviews (AIO) and user engagement
 */
export default function TLDRBox({ 
  items = null,
  problem,
  solution,
  timeline,
  successRate,
  bestFor,
  title = "Article At-A-Glance"
}) {
  // Handle the case where items is just an array of points
  const points = (items && items.points) || (Array.isArray(items) ? items : []);
  
  const displayItems = (items?.problem || problem) ? {
    problem: items?.problem || problem,
    solution: items?.solution || solution,
    timeline: items?.timeline || timeline,
    successRate: items?.successRate || successRate,
    bestFor: items?.bestFor || bestFor
  } : (points.length >= 4 ? {
    problem: points[0],
    solution: points[1],
    timeline: points[2],
    successRate: points[3],
    bestFor: points[4]
  } : null);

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
      value: displayItems.solution || 'AI-powered diagnosis + natural phytotherapy', 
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
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden bg-white border-2 border-green-600 rounded-2xl p-1 shadow-[0_20px_50px_rgba(0,109,68,0.15)] mb-12"
      data-speakable=""
    >
      {/* Premium Header Bar */}
      <div className="bg-green-600 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
          <h2 className="text-white font-bold text-lg uppercase tracking-wider">Quick Summary</h2>
        </div>
        <div className="hidden sm:block text-green-100 text-xs font-medium">
          3-Minute Read
        </div>
      </div>

      <div className="p-6 md:p-8">
        <h3 className="text-2xl font-black text-slate-900 mb-8 leading-tight">
          {title}
        </h3>

        <div className={isListMode ? "space-y-4" : "grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6"}>
          {isListMode ? (
            points.map((point, idx) => (
              <div key={idx} className="flex items-start group">
                <CheckCircle2 className="w-5 h-5 text-green-600 mr-4 flex-shrink-0 mt-1" />
                <p className="text-slate-700 font-medium leading-relaxed">{point}</p>
              </div>
            ))
          ) : (
            sections.map((section, idx) => (
              <div key={idx} className="flex items-start group">
                <div className={`${section.bgColor} p-3 rounded-xl mr-4 transition-transform group-hover:scale-110 duration-300`}>
                  <section.icon className={`w-5 h-5 ${section.color}`} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    {section.label}
                  </h4>
                  <p className="text-slate-700 font-medium leading-relaxed">
                    {section.value}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Call-out for trust */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center text-sm text-slate-500 italic">
          <CheckCircle2 className="w-4 h-4 text-green-600 mr-2" />
          Data verified by OPTM Research Department (2024 Study)
        </div>
      </div>

      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -z-10 opacity-50" />
    </motion.div>
  );
}