import React, { useState, useEffect } from 'react';
import { List, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Sticky Table of Contents Component
 * Premium design with scroll spy and smooth transitions
 */
export default function TableOfContents({ 
  headings = [
    { id: 'overview', title: 'Scientific Overview' },
    { id: 'research', title: 'The Research Journey' },
    { id: 'science', title: 'Why OPTM Works' },
    { id: 'proof', title: 'Clinical Proof' },
    { id: 'comparison', title: 'Why We Are Better' },
    { id: 'locations', title: 'Our Clinics' },
    { id: 'faq', title: 'Common Questions' },
  ] 
}) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { 
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0.1
      }
    );

    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [headings]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 140;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  if (headings.length === 0) return null;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-sm bg-white/80">
      <div className="flex items-center mb-6">
        <div className="bg-green-100 p-2 rounded-lg mr-3">
          <List className="w-5 h-5 text-green-700" />
        </div>
        <h3 className="font-bold text-slate-900 text-lg">In this article</h3>
      </div>
      
      <nav className="space-y-1">
        {headings.map(({ id, title }, _index) => {
          const isActive = activeId === id;
          return (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all flex items-center group relative ${
                isActive 
                  ? 'text-green-700 font-bold' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-toc"
                  className="absolute left-0 w-1 h-6 bg-green-600 rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className={`transition-transform duration-200 ${isActive ? 'translate-x-2' : 'group-hover:translate-x-1'}`}>
                {title}
              </span>
              {isActive && (
                <ChevronRight className="w-4 h-4 ml-auto text-green-600 animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Quick Progress Indicator */}
      <div className="mt-8 pt-6 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <span>Read progress</span>
          <span className="font-medium text-green-600">
            {Math.round(((headings.findIndex(h => h.id === activeId) + 1) / headings.length) * 100) || 0}%
          </span>
        </div>
        <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-green-600"
            initial={{ width: 0 }}
            animate={{ 
              width: `${((headings.findIndex(h => h.id === activeId) + 1) / headings.length) * 100}%` 
            }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />
        </div>
      </div>
    </div>
  );
}