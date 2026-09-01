# OPTM Healthcare — Strategic SEO Plan

> Status: DRAFT (v1) · Owner: SEO · Doc created: 2026-09-01
> Companion docs: `COMPETITOR-ANALYSIS.md` · `CONTENT-CALENDAR.md` · `IMPLEMENTATION-ROADMAP.md` · `SITE-STRUCTURE.md`

## 1. Current Situation

- **Product**: Non-surgical, AI-biomarker-guided pain treatment by Dr. Apurba Ganguly — founded **2011**, 100,000+ patients, 89% surgery-avoidance cohort stat, BioMusculo Index + Advanced Phytotherapy + AI diagnostics.
- **Footprint**: 3 clinic cities — **Delhi, Kolkata, Panchkula**. Route base at the time of writing: **127 URLs in `sitemap.xml`** (88 static + 39 blog) plus `/sitemap`, `/llms.txt`, and non-indexable dashboard paths.
- **Technical state (already strong)**: full prerender pipeline (112-page class), single `@graph` JSON-LD per page, page-level FAQ video/service/condition schema, `llms.txt`, Dataset schema, AI-crawler-friendly `robots.txt`, image/video sitemap extensions.
- **Baseline data**: No GSC/GA4 access yet. All KPI baseline figures below are **labeled estimates** — do not cite externally until verified against real data. **First action items in the roadmap establish GSC + GA4.**

## 2. Positioning

**Claim the "AI-first, root-cause, non-surgical pain care" niche that no India competitor owns.**

- Competitors (Eshna, Samobathi, International Pain Centre) sell *interventional procedures* (RFA, PRP, nerve blocks). None sell an *AI-biomarker diagnosis* + *phytomolecular therapy* + *movement protocol* as a packaged root-cause system.
- Strength to press: **BioMusculo Index, 40+ biomarker AI panel, 97% diagnostic accuracy, 89% surgery-avoidance, patient outcomes + sources**.
- GEO angle: our corpus is already structured for LLM citation (llms.txt, Dataset schema, `CitedStat`/`source-ref`, FAQ blocks). Extend this into every new page.

## 3. Three-Pillar Strategy

### Pillar A — Local & Domain Authority (months 1–6)
- Build each city's NAP + LocalBusiness completeness (geo, hours, areaServed, priceRange) — **mostly done**; extend `areaServed` to named neighborhoods per street address (Delhi: South Extension/Neeti Bagh region analogue; Kolkata: Gariahat/Ballygunge/Dhakuria/Tollygunge; Panchkula: Sector 4).
- GBP: set up/verify Delhi, Kolkata, Panchkula profiles; weekly posts; photo/library; video verification; WhatsApp integration; review-generation loop (Stories format). Business-hours accuracy is a top-5 ranking factor (Whitespark 2026).
- Citations: consistent NAP across Justdial, Practo, Lybrate, Google Maps, Apple Maps, Yelp, OSM, medical directories. Apify backlink/local citation audit when token supplied.
- Reviews: target +10/mo per city, 4.9 avg maintained; add `AggregateRating` only where it reflects real, verifiable review counts.

### Pillar B — E-E-A-T & Content Depth (months 1–12)
- **Blog author wiring (HIGH IMPACT — fix in Phase 1):** 39 posts carry real `authorName` (24× Dr. Apurba Ganguly, Dr. S. Mukherjee, Dr. L. Singh, Dr. R. Verma, Dr. A. Ghosh) but Article JSON-LD currently falls back to "OPTM Healthcare Editorial Team". Wire `authorName` + `authorBio` into `getBlogRoutes()` and render author bios on blog posts.
- **Dr. Ganguly authority stack:** dedicated `/about-us` physician section with credentials, licenses/registrations, 100k+ patients, publications, media, research links; `Physician` schema enriched (sameAs, award, knowsAbout, memberOf). Blog posts by him = personal-brand signals.
- **Original research citations:** `/research` with the cohort methodology, 89%, 97%, "n=1,000+" labelled with sources; link from every claim.
- **YMYL cleanliness:** medical content reviewed-by attribution, no misleading claims, disclaimers, `MedicalWebPage`-type schema where appropriate.
- **Thin content:** expand the 7 knee/info pages from ~55KB to ≥800 words with unique, sourced sections (see CONTENT-CALENDAR).

### Pillar C — AI Search Readiness (GEO/AEO) (months 1–12)
- Continue llms.txt accuracy (done) — keep in sync on every content change.
- Structure every new page for extraction: definition block (`Quick Answer`), H2/Q&A pairs, cited stats with `<cite>`, tables, FAQs with answers in full sentences.
- VideoObject + video sitemap (done for 3 URLs) → extend to patient-stories playlist + YouTube channel embedding with transcripts.
- Track citations in ChatGPT / Perplexity / Gemini for brand + target queries (Apify LLM search actors).

## 4. Keyword Architecture

- Short-tail (30) + long-tail (30) already centralized in `src/seo/keywords.js` with per-page map (`PAGE_KEYWORD_MAP`). **Keep this file the SSOT**; every new page must be added here.
- Primary keyword → H1, title, first paragraph. Secondary → headings/alt/body. Long-tail → FAQ answers + internal-link anchors. Max 3–5 primary + 3–5 secondary per page (no stuffing).
- **Target clusters** (priority order):
  1. `knee osteoarthritis` / non-surgical knee (delhi/kolkata/panchkula)
  2. `sciatica` / `slipped disc` / chronic back pain (3 cities)
  3. `frozen shoulder`, `cervical spondylosis` (3 cities)
  4. `AI pain diagnosis`, `BioMusculo Index`, `biomarker` (differentiated, low competition)
  5. `regenerative`, `natural pain relief`, `phytotherapy`

## 5. KPI Targets (estimates until GSC/GA4 verified)

| Metric | Baseline (est.) | 3 Month | 6 Month | 12 Month |
|---|---|---|---|---|
| Organic sessions / month | 800 | 1,600 | 3,500 | 8,000 |
| Keywords ranked in top 100 | 300 | 600 | 1,200 | 3,000 |
| Keywords in top 10 | 25 | 60 | 150 | 400 |
| Indexed URLs (sitemap) | 127 | 150 | 160 | 175 |
| Domain Rating (Ahrefs, est.) | 15–20 | 20 | 25 | 30 |
| LCP (mobile) | <2.5 s | <2.0 s | <2.0 s | <1.8 s |
| Phone calls / month (est.) | 30 | 60 | 100 | 180 |
| Reviews (per city) | — | +30 | +60 | +120 |

*All baseline figures are engineering estimates; replace with GSC/GA4 numbers in Phase 1.*

## 6. Quality Gates (from local-service template)

| Page Type | Min Unique Words | Unique % |
|---|---|---|
| Primary city page (Delhi/Kolkata/Panchkula) | 600 | 60%+ |
| Service area / neighborhood | 500 | 40%+ |
| Service or condition page | 800 | **100%** |

- Location pages: ⚠️ WARNING at 30, 🛑 HARD STOP at 50. We run **3 city hubs + ~40 condition×city pages** — far under the gate, but **every location page must be locally unique** (landmarks, neighborhoods, local team, local testimonials, local regulations).
- No page ships to sitemap until it passes its gate (check in code review of content).

## 7. Measurement Plan

- **GSC**: verify property, submit `sitemap-index.xml`, monitor index coverage + performance weekly.
- **GA4**: verify existing tag; set up events for `call`, `book`, `wa_click`, `form_submit`; goal tracking per city.
- **GBP Insights**: calls, direction requests, profile views, photos — monthly.
- **Third-party**: Ahrefs/Semrush (rankings+links), Apify actors (SERP/local/backlinks/LLM mentions) once API token is available.
- **Screenshot discipline**: after every content change, re-run build + confirm no regression (this repo's prerender log counts pages / failures).

## 8. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| No verified baseline data | Build measurement in Phase 1; treat all initial KPIs as estimates |
| YMYL scrutiny of medical claims | Cite cohort/studies on every stat; reviewed-by attribution; disclaimers |
| Location bloat / doorway pages | Enforce unique-content gates; cap expansion to real clinic service areas |
| AI Overviews cutting CTR | Lean into GEO (llms.txt, structured answers) + branded intent + conversions (calls) |
| Competitor doctor-authority (Manocha/Eshna) | Dr. Ganguly authority stack + publication/research citations |

## 9. Immediate Next 5 Actions

1. Fix blog author wiring (`routes.js`) so Article schema + on-page bios use real `authorName`. *(implemented in this session)*
2. Add GSC + GA4; set conversion events. *(needs user access)*
3. Expand 7 thin knee/info pages to ≥800 words (see CONTENT-CALENDAR). *(needs approval)*
4. Build Dr. Ganguly authority section + enriched Physician schema. *(needs content approval)*
5. Update AGENTS.md — mark stale "blocked" items resolved; record author-wiring fix.