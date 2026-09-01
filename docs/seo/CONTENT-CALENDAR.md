# OPTM Healthcare — Content Calendar & Priority

> Status: DRAFT (v1) · 2026-09-01 · Cadence targets: 4 blog posts/month after Phase 1. Every new page must be registered in `src/seo/keywords.js` + `faq-data.js` and pass content quality gates.

## 1. Thin-Content Expansion (Phase 1 — highest impact)

Target the knee cluster pages that currently render ~55KB (thin). Each must reach **≥800 unique words**, add the `Quick Answer` definition block, an H2/H3 structure with `<hr>` separators, tables in `<figure>`s, cited stats, FAQ, and a CTA block — per `src/seo/blog-format-template.md`.

| # | Page | Focus | Key stats/claims to cite |
|---|---|---|---|
| 1 | `/knee-pain` | Causes, when to see a specialist, non-surgical path | cohort 89%, AI 97% |
| 2 | `/knee-bursitis` | Prepatellar/anserine bursitis vs OA | anatomy + treatment ladder |
| 3 | `/knee-tendonitis` | Tendon vs cartilage pain; rehab protocol | exercise + phytotherapy |
| 4 | `/knee-cartilage-damage` | Grades of damage, regeneration evidence | cartilage regeneration |
| 5 | `/knee-cartilage-repair` | Repair vs replacement; who qualifies | 89% avoided surgery |
| 6 | `/knee-oa-natural-treatment` | Natural/retreat protocols w/ citations | inflammation biomarkers |
| 7 | `/knee-oa-reversal` | Root-cause reversal framing (science-backed wording) | n=1,000+ cohort |

Content rule: **no invented data** — every stat links to `/research`, pubmed-style source, or is labeled as internal cohort estimate.

## 2. Blog Publishing Calendar (next 12 recommended posts)

Use `getBlogIdeasForPath()` / `keywords.js` blogIdea fields as the source pool. Priorities by cluster:

| Month | Topic (Title) | Cluster | Keyword | Target URL |
|---|---|---|---|---|
| M1 | Why Your MRI Says "Normal" But You Still Hurt | Back/Spine | AI diagnostics | `/blog/` |
| M1 | Pain Specialist vs Orthopedic Surgeon vs Physio — Who to See | Conversion | pain management | `/blog/` |
| M2 | 7 Exercises That Help Knee Osteoarthritis (With Safety Rules) | Knee | osteoarthritis | `/blog/` |
| M2 | How to Reduce Inflammation Naturally: Food, Sleep, Biomarkers | Inflammation | inflammation | `/blog/` |
| M3 | Frozen Shoulder: Stages, Timeline, Non-Surgical Recovery | Shoulder | frozen shoulder | `/blog/` |
| M3 | Sciatica Warning Signs You Should Never Ignore | Spine | sciatica | `/blog/` |
| M4 | What Is the BioMusculo Index? AI-Powered Muscle Age Explained | AI/Tech | BioMusculo | `/blog/` |
| M4 | Chronic Pain and Sleep: Breaking the Cycle | Chronic pain | chronic pain sleep | `/blog/` |
| M5 | Posture Mistakes That Damage Your Spine (Office Workers) | Spine | cervical/spine | `/blog/` |
| M5 | Counting the Real Cost of Knee Replacement | Knee | knee replacement | `/blog/` |
| M6 | Regenerative Therapy Explained: What Works, What Doesn't | Regenerative | regenerative | `/blog/` |
| M6 | How to Choose a Pain Clinic in Kolkata/Delhi/Panchkula | Local | city guide | `/blog/` |

Publishing cadence: 2 posts/month in M1–M2, then 4/month. Every post: real `authorName` + `authorBio`, professional HTML format, FAQ block, ≥1 cited stat.

## 3. E-E-A-T & Authority Build (Phase 1–2)

- [x] Wire `authorName`/`authorBio` into blog Article schema + on-page rendering (Phase 1 fix, this session).
- [ ] `/about-us`: dedicated Dr. Apurba Ganguly section — credentials, registrations, 100k+ patients, publications, media appearances, links to `/research`, YouTube channel; add `Physician` schema enrichment.
- [ ] `/research`: publish cohort methodology + outcome stats with sources and "estimated/labelled" any data lacking a source.
- [ ] Author pages (optional Phase 3): per-doctor archive pages for the 3 other authors (Mukherjee/L. Singh/Verma/Ghosh).
- [ ] GBP posts weekly (per city): tips, results, clinic updates — plus photo library (Stories format), WhatsApp setup, video verification.

## 4. Local Content (Phase 1–2)

- [ ] Each city hub (`/delhi`, `/kolkata`, `/panchkula`): add local landmarks, neighborhoods, local testimonials, local team, local regulation/approach notes — target ≥600 unique words, 60%+ unique.
- [ ] City × condition pages (already exist): verify each ≥800 words + unique vs its sister cities (no find-replace location swaps only).
- [ ] Panchkula priority: lowest competition (see COMPETITOR-ANALYSIS §1.5) — invest first.

## 5. GEO / AI Readiness (ongoing)

- [ ] Keep `llms.txt` in sync with any new page (business info, key stats, FAQ links).
- [ ] Ensure every new page has a scannable `Quick Answer` definition block and Q&A pair for ChatGPT/Perplexity extraction.
- [ ] Add VideoObject + transcripts for the patient-stories playlist; extend to all embedded YouTube.
- [ ] Quarterly check: "cite OPTM in ChatGPT/Perplexity" for 20 target queries; log wins/gaps.

## 6. Reprocessing Rules

1. Write content in the source React page or blog JSON (Tailwind JIT ignores .json → keep inline styles in blog HTML).
2. Register new URLs in `keywords.js`, `constants.js` (titles/descriptions), `faq-data.js`, `routes.js` config as needed.
3. Re-run `npm run build` — confirm 0 failures, no loading spinners, schema count per page.
4. Commit with `SEO:` prefix, push to `main` (Netlify auto-deploys).