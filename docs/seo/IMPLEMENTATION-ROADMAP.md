# OPTM Healthcare — Implementation Roadmap

> Status: DRAFT (v1) · 2026-09-01 · Four phases. Phase 1 items already shipped this session are marked **[DONE]** with commit reference.

## Phase 1 — Foundation (Weeks 1–4)

**Goal: measure, stabilize, and fix E-E-A-T plumbing.**

### Technical / Data
- [ ] Verify GSC property + submit `sitemap-index.xml`; confirm all 127 URLs indexed. *(needs user access)*
- [ ] GA4: confirm tag, add `call`, `book`, `wa_click`, `form_submit` events; city-dimension.
- [ ] **[DONE]** Blog author wiring — `getBlogRoutes()` now maps `authorName`/`authorBio` into Article schema (routes.js). Prior: all 39 posts fell back to "Editorial Team".
- [ ] **[DONE]** Confirmed `/contact-us` and `/bio-musculo-index` render real content (stale "blocked" items resolved).
- [ ] **[DONE]** Confirmed no PascalCase internal links remain in components (only intentional data keys in SEO configs).
- [ ] Confirm `canonicalUrl()` trailing-slash consistency on all pages; run Rich Results / Schema validator on 3 templates (home, condition, blog).

### Content
- [ ] Expand 7 knee-cluster thin pages to ≥800 words (list in CONTENT-CALENDAR §1).
- [ ] Dr. Apurba Ganguly authority section on `/about-us` + enriched `Physician` schema.
- [ ] Publish research/cohort page with sourced stats.

### Local
- [ ] GBP verify Delhi/Kolkata/Panchkula; correct NAP + hours; WhatsApp; photo library; start review cadence (+3/wk per city).
- [ ] Citation sweep (Justdial, Practo, Lybrate, Apple Maps, OSM, Yelp) via manual/Apify.

**Exit criteria**: GSC+GA4 live; 7 knee pages expanded; author schema verified; GBP profiles verified.

## Phase 2 — Expansion (Weeks 5–12)

**Goal: content depth + internal linking + local authority.**

- [ ] Publish 8–12 blog posts (calendar M1–M3) with real authors + FAQ + cited stats.
- [ ] City hubs (`/delhi`, `/kolkata`, `/panchkula`): unique local content to ≥600 words / 60% unique.
- [ ] Panchkula lead-gen push (lowest competition) — unique pages, GBP posts, local citations.
- [ ] Internal linking: add contextual links from each condition page to best city page + related blog; fix any remaining PascalCase anchors in nav/footer/breadcrumbs (audit quarterly).
- [ ] Add VideoObject + transcripts for patient-stories; extend video sitemap.
- [ ] Review-velocity: +10/mo per city (GBP Stories format, QR cards in clinic).

**Exit criteria**: 150+ indexable URLs; blog cadence on track; GBP live with ≥30 new reviews/city.

## Phase 3 — Scale (Weeks 13–24)

**Goal: authority, links, GEO.**

- [ ] Digital PR / outreach: health portals, local news, medical directories, "best pain clinic in X" list submissions (no spam — editorial placements only).
- [ ] Apify/Ahrefs backlink + competitor-gap audit; build link targets (# NOT spam).
- [ ] GEO: quarterly "cite OPTM in ChatGPT/Perplexity" checks; optimize top-20 queries.
- [ ] Consider author archive pages; YMYL reviewer additions.
- [ ] CWV: LCP <2.0 s; image/next-gen format pass (WebP/AVIF), lazy-load offscreen.

**Exit criteria**: DR 20+ (est.), 1,200 top-100 keywords (est.), link growth 25+/month quality.

## Phase 4 — Authority (Months 7–12)

**Goal: category leadership + AI citations.**

- [ ] Thought-leadership: guest articles, conferences, medical journals, podcast appearances.
- [ ] Expand research corner: cohort updates, biomarker explainers, patient-outcome case studies.
- [ ] Scale content to 175 URLs (condition×city expansion respecting 30/50 location gates).
- [ ] Re-verify schema after every change; keep llms.txt + Dataset schema current.
- [ ] Quarterly competitor re-scan (Eshna, Manocha, Samobathi, Pain Medics) and pivot.

**Exit criteria**: 3,000 top-100 keywords (est.), 8,000 organic sessions/mo (est.), consistent AI citations ≥3 platforms on brand + condition queries.

## Dependency Map

```
GSC/GA4 (user access) ──► KPI baseline ──► all reporting
GBP verification (user) ─► local authority
Content approvals ─► thin-content + Dr. Ganguly stack  (biggest ranking lever)
Apify token ─► backlink/SERP/LLM gap analysis
```

## Risk Register

| Risk | Phase | Mitigation |
|---|---|---|
| No access to GSC/GA4 | 1 | Use labeled estimates; measurable proxies (GBP insights, call logs) |
| Medical content flagged thin/YMYL | 1–2 | 800-word gates + citations + author bios + disclaimers |
| Link building flagged spam | 3 | Editorial/directory/NGO placements only; never buy links |
| Location doorway pages | 2–4 | Unique-content gates; limit to true service areas |
| AI Overviews CTR erosion | 3–4 | GEO packaging + branded + call conversion focus |

## Recurring Ops (every build & push)
1. `npx puppeteer browsers install chrome` (Netlify build cmd equivalent locally as needed).
2. `node generate-sitemap.js && vite build && node prerender.js` → expect **0 failures**.
3. Spot-check: schema count = 1 `@graph`; no spinners; H1 correct.
4. `git add` → commit `SEO: <desc>` → push `main` → confirm Netlify deploy.