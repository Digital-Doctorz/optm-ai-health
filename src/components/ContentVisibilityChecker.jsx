import { useEffect } from 'react';

/**
 * Content Visibility Checker
 * Scans for placeholder text, missing content, and broken elements
 */
export default function ContentVisibilityChecker() {
  useEffect(() => {
    // Only run in development or when explicitly enabled
    const isDevelopment = typeof window !== 'undefined' && window.location.hostname === 'localhost';
    
    if (isDevelopment) {
      // Check for common placeholder text
      const placeholderPatterns = [
        /lorem ipsum/i,
        /placeholder/i,
        /\[content\]/i,
        /\[image\]/i,
        /coming soon/i,
        /under construction/i,
        /testimonials\.successStoriesBadge/,
        /testimonials\.hearDirectlyTitle/,
        /undefined/,
        /\{t\(/
      ];

      const checkElement = (element) => {
        const text = element.textContent || '';
        return placeholderPatterns.some(pattern => pattern.test(text));
      };

      // Scan all text nodes
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        null,
        false
      );

      const issues = [];
      let node;
      while (node = walker.nextNode()) {
        const parent = node.parentElement;
        if (parent && checkElement(parent)) {
          issues.push({
            type: 'placeholder_text',
            element: parent,
            text: node.textContent.trim().substring(0, 50)
          });
        }
      }

      // Check for empty sections
      const sections = document.querySelectorAll('section, div[class*="section"]');
      sections.forEach(section => {
        if (section.children.length === 0 || section.textContent.trim().length < 10) {
          issues.push({
            type: 'empty_section',
            element: section,
            class: section.className
          });
        }
      });

      // Check for broken images
      const images = document.querySelectorAll('img');
      images.forEach(img => {
        if (!img.src || img.src === '' || img.src === window.location.href) {
          issues.push({
            type: 'broken_image',
            element: img,
            alt: img.alt || 'No alt text'
          });
        }
      });

      // Check for missing translations (translation keys visible)
      const translationKeyPattern = /[a-z]+\.[a-z]+/;
      document.querySelectorAll('*').forEach(el => {
        const text = el.textContent?.trim();
        if (text && translationKeyPattern.test(text) && text.includes('.')) {
          const words = text.split(' ');
          if (words.some(word => word.includes('.') && word.split('.').length === 2)) {
            issues.push({
              type: 'missing_translation',
              element: el,
              text: text.substring(0, 50)
            });
          }
        }
      });

      if (issues.length > 0) {
        console.warn('🔍 Content Visibility Issues Found:', issues);
        console.warn(`Found ${issues.length} potential content issues. Check console for details.`);
      } else {
        console.log('✅ No content visibility issues detected');
      }
    }
  }, []);

  return null;
}