# Blog Post HTML Format Template
## Use this structure for all new blog narratives (narrative.content in blog-posts.json)

### Required Structure
Each blog post content must follow this exact structure:

---

```html
<!-- HOOK PARAGRAPH (1-2 sentences, no lead-in subheading) -->
<p style="font-size:1.25rem;line-height:1.75;color:#475569">Knee pain doesn't announce itself politely...</p>

<!-- DEFINITION BLOCK (always 2nd element) -->
<hr style="margin:3rem 0;border-color:#e2e8f0" />
<div class="blog-definition-block">
<p><strong>Quick Answer:</strong> One-sentence summary of the article...</p>
</div>

<!-- CONTENT SECTIONS -->
<hr style="margin:3rem 0;border-color:#e2e8f0" />
<h2 style="font-size:1.875rem;font-weight:900;color:#0f172a;margin:3rem 0 1.5rem;letter-spacing:-0.05em">Section Heading Here</h2>
<p style="margin-bottom:1rem;line-height:1.75;color:#475569">Body text...</p>
<p style="margin-bottom:1rem;line-height:1.75;color:#475569">More text with a <span class="cited-stat">94%</span> <cite class="source-ref"><a href="https://optmhealthcare.com/research#..." target="_blank" rel="noopener noreferrer">[Source]</a></cite> statistic.</p>

<!-- SUB-HEADINGS (use H3 for subsections) -->
<h3 style="font-size:1.5rem;font-weight:700;color:#0f172a;margin:2rem 0 1rem">Sub-section Heading</h3>

<!-- LISTS -->
<ul style="list-style:disc;padding-left:1.5rem;margin:1rem 0 2rem;line-height:1.75;color:#475569">
  <li style="margin-bottom:0.5rem"><strong style="font-weight:700;color:#0f172a">Item name:</strong> Description...</li>
</ul>

<!-- NUMBERED LISTS -->
<ol style="list-style:decimal;padding-left:1.5rem;margin:1rem 0 2rem;line-height:1.75;color:#475569">
  <li style="margin-bottom:0.5rem"><strong style="font-weight:700;color:#0f172a">Step name:</strong> Description...</li>
</ol>

<!-- TABLES (always wrapped in figure+figcaption) -->
<figure style="margin:2rem 0">
<figcaption style="text-align:center;font-size:0.875rem;color:#64748b;margin-bottom:0.75rem;font-style:italic">Table 1: Comparison Title</figcaption>
<div style="overflow-x:auto">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem">
  <thead>
    <tr style="background:#0f172a;color:#ffffff">
      <th style="padding:0.75rem 1rem;text-align:left;font-weight:700">Column A</th>
      <th style="padding:0.75rem 1rem;text-align:left;font-weight:700">Column B</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #e2e8f0">
      <td style="padding:0.75rem 1rem;color:#475569">Row item</td>
      <td style="padding:0.75rem 1rem;color:#475569">Value</td>
    </tr>
    <!-- highlight row: style="background:#f0fdf4;font-weight:600" -->
  </tbody>
</table>
</div>
</figure>

<!-- BLOCKQUOTES -->
<figure style="margin:2rem 0;padding:1.5rem;border-left:4px solid #00C853;background:#f8fafc;border-radius:1rem">
  <blockquote>
    <p style="color:#475569;font-size:1.125rem;line-height:1.75;font-style:italic;margin:0">"Quote text here..."</p>
  </blockquote>
  <figcaption style="margin-top:0.75rem;font-size:0.8rem;color:#64748b;text-align:right;font-weight:600;text-transform:uppercase;letter-spacing:0.05em">— <strong style="color:#0f172a">Author Name</strong>, Title</figcaption>
</figure>

<!-- HORIZONTAL RULES BETWEEN SECTIONS -->
<!-- Insert <hr> between every major section -->
<hr style="margin:3rem 0;border-color:#e2e8f0" />

<!-- FAQ SECTION -->
<hr style="margin:3rem 0;border-color:#e2e8f0" />
<h2 style="font-size:1.875rem;font-weight:900;color:#0f172a;margin:3rem 0 1.5rem;letter-spacing:-0.05em">Frequently Asked Questions</h2>
<h3 style="font-size:1.25rem;font-weight:700;color:#0f172a;margin:1.5rem 0 0.5rem">Q: Question?</h3>
<p style="margin-bottom:1rem;line-height:1.75;color:#475569">A: Answer...</p>

<!-- CTA BLOCK (always last element) -->
<div style="background:linear-gradient(135deg,#0f172a,#1e293b);border-radius:1rem;padding:2rem;text-align:center;margin:3rem 0">
  <h3 style="color:#ffffff;font-size:1.5rem;font-weight:700;margin:0 0 1rem">Ready to Start Your Pain-Free Journey?</h3>
  <p style="color:#94a3b8;margin:0 0 1.5rem">Book your AI biomarker diagnostic assessment today</p>
  <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
    <a href="tel:+919903369903" style="display:inline-block;background:#00C853;color:#ffffff;padding:0.75rem 2rem;border-radius:0.5rem;text-decoration:none;font-weight:600">Call +91 99033 69903</a>
    <a href="https://optmhealthcare.com/book-appointment" style="display:inline-block;background:transparent;color:#ffffff;padding:0.75rem 2rem;border:2px solid #ffffff;border-radius:0.5rem;text-decoration:none;font-weight:600">Book Appointment</a>
  </div>
</div>
```

### Inline Style Reference (no Tailwind in blog content)
| Element | Styles |
|---------|--------|
| H2 | `font-size:1.875rem;font-weight:900;color:#0f172a;margin:3rem 0 1.5rem;letter-spacing:-0.05em` |
| H3 | `font-size:1.5rem;font-weight:700;color:#0f172a;margin:2rem 0 1rem` (or `1.25rem` for FAQ Qs) |
| P | `margin-bottom:1rem;line-height:1.75;color:#475569` |
| <hr> | `margin:3rem 0;border-color:#e2e8f0` |
| <figure> | `margin:2rem 0` |
| <figure> blockquote | `padding:1.5rem;border-left:4px solid #00C853;background:#f8fafc;border-radius:1rem` |
| Table header | `background:#0f172a;color:#ffffff` |
| Table row | `border-bottom:1px solid #e2e8f0` |
| CTA container | `background:linear-gradient(135deg,#0f172a,#1e293b);border-radius:1rem;padding:2rem;text-align:center;margin:3rem 0` |
| Cited stat | `<span class="cited-stat">...</span>` with source: `<cite class="source-ref"><a href="..." target="_blank" rel="noopener noreferrer">[Source]</a></cite>` |

### Content Requirements
- **Hook:** 1-2 sentences, no subheading, immediately engaging
- **Definition block:** Always 2nd element with `Quick Answer:` — no trailing full stop on the lead-in sentence
- **Sections:** Every 200-400 words get an H2 heading; break at logical topic shifts
- **FAQ:** Always include 3-6 Q&A pairs before the CTA
- **CTA:** Always last element — gradient dark card with phone number + book link
- **Cited stats:** Wrap numbers with evidence in `<span class="cited-stat">` and add source citation via `<cite class="source-ref">`
- **Inline styles only:** No Tailwind utility classes (Vite JIT won't scan .json files)

### Word Count Guidelines
| Post Length | Sections | Tables | FAQ Pairs | Min Chars |
|------------|----------|--------|-----------|-----------|
| Short (info) | 3-4 | 0 | 3 | 2,500 |
| Medium (how-to) | 5-7 | 1 | 4-5 | 5,000 |
| Long (comprehensive) | 8-12 | 2-3 | 5-6 | 10,000+ |
