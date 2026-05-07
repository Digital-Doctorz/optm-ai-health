import React, { useState, useEffect } from 'react';
import { List } from 'lucide-react';

export default function BlogPostTOC({ headings }) {
  const [activeId, setActiveId] = useState('');
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0% -35% 0%' }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) observer.observe(element);
    });

    const handleScroll = () => {
      setIsSticky(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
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

  return (
    <nav 
      className={`bg-white border border-gray-200 rounded-lg p-6 mb-8 transition-all ${
        isSticky ? 'lg:sticky lg:top-24' : ''
      }`}
    >
      <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
        <List className="w-5 h-5 mr-2 text-green-600" />
        Table of Contents
      </h2>
      <ul className="space-y-2">
        {headings.map((heading, index) => (
          <li key={heading.id}>
            <button
              onClick={() => scrollToSection(heading.id)}
              className={`text-left w-full py-2 px-3 rounded-md transition-colors ${
                activeId === heading.id
                  ? 'bg-green-100 text-green-800 font-semibold'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {index + 1}. {heading.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}