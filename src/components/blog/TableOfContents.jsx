import React, { useState, useEffect } from 'react';
import { List, ChevronRight } from 'lucide-react';

/**
 * Sticky Table of Contents Component
 * Auto-generates from H2 headings
 */
export default function TableOfContents({ headings = [] }) {
  const [activeId, setActiveId] = useState('');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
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
      const offset = 100;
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
    <div className="hidden lg:block">
      <div className="sticky top-24 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <div className="flex items-center mb-4">
          <List className="w-5 h-5 text-green-600 mr-2" />
          <h3 className="font-bold text-gray-900">Table of Contents</h3>
        </div>
        
        <nav className="space-y-2">
          {headings.map(({ id, title }, index) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center group ${
                activeId === id 
                  ? 'bg-green-100 text-green-800 font-semibold' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <ChevronRight className={`w-4 h-4 mr-2 flex-shrink-0 transition-transform ${
                activeId === id ? 'text-green-600' : 'text-gray-400 group-hover:text-gray-600'
              }`} />
              <span className="line-clamp-2">{title}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}