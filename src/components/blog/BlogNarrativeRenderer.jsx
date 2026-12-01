import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, TrendingUp, CheckCircle2, Lightbulb } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import DOMPurify from 'dompurify';

/**
 * True when content is a full HTML article (blog-posts.json format).
 * Those must be rendered with dangerouslySetInnerHTML — never as escaped text.
 */
function looksLikeHtmlDocument(raw = '') {
  const t = String(raw || '').trim();
  if (!t) return false;
  if (/^<[a-zA-Z!/?]/.test(t)) return true;
  const blockTags = (t.match(/<\/?(?:p|div|h[1-6]|hr|ul|ol|li|blockquote|table|section|article|strong|em|a|span)\b/gi) || []).length;
  return blockTags >= 3;
}

/**
 * Repair common authoring glitches from \n\n splits:
 * - Orphan attribute blocks where `<div` was lost: `style="...">` → `<div style="...">`
 */
function repairBrokenHtml(html = '') {
  let out = String(html || '');
  // Orphan opening: block starts with style=/class=/id= and ends attributes with >
  out = out.replace(
    /(^|\n\n)(\s*)((?:style|class|id)=["'][\s\S]*?["'][^>]*>)/gi,
    (match, sep, space, attrs) => {
      // Only repair if it doesn't already start with a tag
      if (/^\s*</.test(attrs)) return match;
      return `${sep}${space}<div ${attrs}`;
    }
  );
  // Same at the very start of the string
  if (/^(style|class|id)=/i.test(out.trim()) && !out.trim().startsWith('<')) {
    out = out.replace(/^\s*/, (ws) => `${ws}<div `);
  }
  // Repair mangled CTA openers: <div "background: → <div style="background:
  out = out.replace(/<div\s+("background:)/gi, '<div style=$1');
  out = out.replace(/<div\s+('background:)/gi, "<div style=$1");
  return out;
}

function containsHtmlTags(text = '') {
  return /<\/?[a-zA-Z][^>]*>/.test(text);
}

// Parses narrative content into rich blocks
// Supports: ##Heading ##, **bold**, >callout>, HTML blocks
function parseContent(raw = '') {
  const paragraphs = raw.split('\n\n').filter(Boolean);
  return paragraphs.map((p, i) => {
    const trimmed = p.trim();

    // HTML Block — tag start, orphan attributes, OR any fragment that contains tags
    // (plain-text + inline/block HTML was previously escaped as React text → raw code on page)
    if (
      trimmed.startsWith('<') ||
      /^(style|class|id|data-|href|src|alt|rel|target)=/i.test(trimmed) ||
      containsHtmlTags(trimmed)
    ) {
      let text = trimmed;
      if (/^(style|class|id)=/i.test(text) && !text.startsWith('<')) {
        text = `<div ${text}`;
      }
      return { type: 'html', text, key: i };
    }

    // ## Section heading
    if (trimmed.startsWith('**') && trimmed.endsWith('**') && trimmed.split('\n').length === 1) {
      const text = trimmed.replace(/\*\*/g, '');
      return { type: 'heading', text, key: i };
    }

    // Bold intro line followed by body (starts with **)
    if (trimmed.startsWith('**')) {
      const lines = trimmed.split('\n');
      const firstLine = lines[0].replace(/\*\*/g, '').replace(/:$/, '');
      const rest = lines.slice(1).join(' ').trim() || '';
      if (rest) return { type: 'highlight', title: firstLine, body: rest, key: i };
      // If no body, it's just a bold heading paragraph
      return { type: 'heading', text: firstLine, key: i };
    }

    // Inline bold handling: **text** within paragraphs
    return { type: 'paragraph', text: trimmed, key: i };
  });
}

function renderInlineBold(text) {
  if (!text) return null;
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-black text-slate-900">{part.slice(2, -2)}</strong>;
    }
    // Handle em dashes used as bullet-like items (—)
    if (part.startsWith('— ')) {
      return <span key={i} className="text-[#00C853] font-bold">{part}</span>;
    }
    return <span key={i}>{part}</span>;
  });
}

const calloutColors = [
  'border-l-[#00C853] bg-green-50',
  'border-l-blue-500 bg-blue-50',
  'border-l-amber-500 bg-amber-50',
  'border-l-purple-500 bg-purple-50',
];

export default function BlogNarrativeRenderer({ title, content, relatedLinks = [] }) {
  const raw = content || '';
  const isHtmlArticle = looksLikeHtmlDocument(raw);
  const blocks = isHtmlArticle ? null : parseContent(raw);
  let highlightCount = 0;

  return (
    <article className="w-full max-w-4xl">
      {/* Article Title: only show for plain markdown articles (Hero already renders title for HTML articles) */}
      {!isHtmlArticle && (
        <>
          <div className="flex items-center gap-6 mb-8 opacity-10">
            <div className="h-px w-10 md:w-20 bg-slate-900" />
            <BookOpen className="w-6 h-6 md:w-8 md:h-8" />
            <div className="h-px flex-1 bg-slate-900" />
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-10 text-slate-900 leading-[1.1] tracking-tighter">
            {title}
          </h2>
        </>
      )}

      {/* Full HTML articles (blog-posts.json) — rendered directly so tags never escape and opacity is always 100% */}
      {isHtmlArticle ? (
        <div
          className="blog-html-content w-full text-slate-700 font-medium leading-relaxed space-y-4 [&_h2]:text-slate-900 [&_h3]:text-slate-900 [&_a]:text-[#004D40] [&_a]:underline"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(repairBrokenHtml(raw)) }}
        />
      ) : (
        /* Markdown / legacy plain-text blocks */
        <div className="space-y-8">
          {blocks.map((block) => {
            if (block.type === 'heading') {
              return (
                <motion.h3
                  key={block.key}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight pt-4 border-t-2 border-slate-100"
                >
                  {block.text}
                </motion.h3>
              );
            }

            if (block.type === 'highlight') {
              const colorClass = calloutColors[highlightCount % calloutColors.length];
              highlightCount++;
              return (
                <motion.div
                  key={block.key}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`border-l-4 pl-6 py-4 rounded-r-2xl ${colorClass}`}
                >
                  <p className="text-sm font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" />
                    {block.title}
                  </p>
                  <p className="text-slate-700 text-lg font-medium leading-relaxed">
                    {renderInlineBold(block.body)}
                  </p>
                </motion.div>
              );
            }

            if (block.type === 'html') {
              return (
                <motion.div
                  key={block.key}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="w-full text-slate-700 font-medium"
                  dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(block.text) }}
                />
              );
            }

            // Normal paragraph
            return (
              <motion.p
                key={block.key}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative pl-6 md:pl-12 border-l-4 border-slate-100 hover:border-[#00C853] transition-all duration-700 group text-slate-700 text-lg md:text-xl leading-[1.7] font-medium"
              >
                <span className="absolute -left-[4px] md:-left-[8px] top-0 w-[4px] md:w-[8px] h-full bg-[#00C853] scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-700 pointer-events-none" />
                {renderInlineBold(block.text)}
              </motion.p>
            );
          })}
        </div>
      )}

      {/* Internal Cross-Links Section */}
      {relatedLinks && relatedLinks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 bg-gradient-to-br from-slate-900 to-[#004D40] rounded-[32px] p-8 md:p-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#00C853] rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#004D40]" />
            </div>
            <div>
              <Badge className="bg-[#00C853]/20 text-[#00C853] border-[#00C853]/30 border text-[10px] font-black uppercase tracking-widest">
                Explore Further
              </Badge>
              <p className="text-white font-black text-sm mt-1">Related Clinical Resources</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedLinks.map((link, i) => (
              <Link
                key={i}
                to={link.href}
                className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#00C853]/40 rounded-2xl px-4 py-3 text-sm font-bold text-white/80 hover:text-white transition-all duration-300 group"
              >
                <CheckCircle2 className="w-4 h-4 text-[#00C853] flex-shrink-0" />
                <span className="flex-1">{link.label}</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#00C853]" />
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </article>
  );
}
